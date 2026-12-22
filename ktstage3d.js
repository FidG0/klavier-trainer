(()=>{var $h=0,Sc=1,Qh=2;var ca=1,ed=2,hs=3,gn=0,Vt=1,en=2,Pi=0,ds=1,At=2,Mc=3,wc=4,td=5;var _r=100,nd=101,id=102,rd=103,sd=104,ad=200,od=201,ld=202,cd=203,Tc=204,Ac=205,ud=206,hd=207,dd=208,fd=209,pd=210,md=211,gd=212,vd=213,xd=214,ao=0,oo=1,Yr=2,jr=3,lo=4,co=5,uo=6,ho=7,Rc=0,bd=1,yd=2,Nn=0,Ec=1,Cc=2,Lc=3,Pc=4,Ic=5,kc=6,Fc=7,uc="attached",_d="detached",Nc=300,Sr=301,fs=302,Lo=303,Po=304,Xi=1e3,kn=1001,Zr=1002,kt=1003,Io=1004;var Mr=1005;var vt=1006,ps=1007;var tn=1008;var Sn=1009,Bc=1010,Dc=1011,ms=1012,ko=1013,Xn=1014,En=1015,nn=1016,Fo=1017,No=1018,wr=1020,Uc=35902,zc=35899,Oc=1021,Gc=1022,Mn=1023,Si=1026,Ii=1027,Bo=1028,Do=1029,Qi=1030,Uo=1031;var zo=1033,ua=33776,ha=33777,da=33778,fa=33779,Oo=35840,Go=35841,Ho=35842,Vo=35843,Wo=36196,Ko=37492,qo=37496,Xo=37488,Yo=37489,pa=37490,jo=37491,Zo=37808,Jo=37809,$o=37810,Qo=37811,el=37812,tl=37813,nl=37814,il=37815,rl=37816,sl=37817,al=37818,ol=37819,ll=37820,cl=37821,ul=36492,hl=36494,dl=36495,fl=36283,pl=36284,ma=36285,ml=36286;var dr=2300,fr=2301,ro=2302,hc=2303,dc=2400,fc=2401,pc=2402,Sd=2500;var Hc=0,ga=1,gs=2,Md=3200;var va=0,wd=1,ki="",Ot="srgb",Qt="srgb-linear",Us="linear",it="srgb";var so=7680;var Td=519,Ad=512,Rd=513,Ed=514,Vc=515,Cd=516,Ld=517,Wc=518,Kc=519,qc=35044;var Xc="300 es",Fn=2e3,Jr=2001;function np(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=$r("canvas");return i.style.display="block",i}var dh={},Qr=null;function zs(...i){let e="THREE."+i.shift();Qr?Qr("log",e,...i):console.log(e,...i)}function Id(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=Id(i);let e="THREE."+i.shift();if(Qr)Qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=Id(i);let e="THREE."+i.shift();if(Qr)Qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hr(...i){let e=i.join(" ");e in dh||(dh[e]=!0,Re(...i))}function kd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Fd={[ao]:ao,[Yr]:uo,[lo]:lo,[jr]:co,[oo]:oo,[uo]:Yr,[ho]:ho,[co]:jr},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,Bs=Math.PI/180,pr=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Yc(i,e){return(i%e+e)%e}function rp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function sp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function ap(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function op(i,e=1){return e-Math.abs(Yc(i,e*2)-e)}function lp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function up(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hp(i,e){return i+Math.random()*(e-i)}function dp(i){return i*(.5-Math.random())}function fp(i){i!==void 0&&(fh=i);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pp(i){return i*Bs}function mp(i){return i*pr}function gp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zc(i,e){if(e.constructor===Float32Array)return i;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jc(i,e){if(e.constructor===Float32Array)return i;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vl={DEG2RAD:Bs,RAD2DEG:pr,generateUUID:ti,clamp:Xe,euclideanModulo:Yc,mapLinear:rp,inverseLerp:sp,lerp:Ds,damp:ap,pingpong:op,smoothstep:lp,smootherstep:cp,randInt:up,randFloat:hp,randFloatSpread:dp,seededRandom:fp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:vp,floorPowerOfTwo:jc,setQuaternionFromProperEuler:xp,normalize:Jc,denormalize:Zc},Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(h!==x||l!==d||c!==f||u!==g){let m=l*d+c*f+u*g+h*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);p=Math.sin(p*y)/S,o=Math.sin(o*y)/S,l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+x*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new O,ph=new Ut,De=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=r[0],m=r[3],p=r[6],y=r[1],S=r[4],M=r[7],T=r[2],R=r[5],v=r[8];return s[0]=a*x+o*y+l*T,s[3]=a*m+o*S+l*R,s[6]=a*p+o*M+l*v,s[1]=c*x+u*y+h*T,s[4]=c*m+u*S+h*R,s[7]=c*p+u*M+h*v,s[2]=d*x+f*y+g*T,s[5]=d*m+f*S+g*R,s[8]=d*p+f*M+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new De,mh=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===it&&(r.r=_i(r.r),r.g=_i(r.g),r.b=_i(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(r.r=Xr(r.r),r.g=Xr(r.g),r.b=Xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?Us:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qt]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:it,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var Ke=bp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kr,fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=$r("canvas")),kr.width=e.width,kr.height=e.height;let r=kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=_i(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yp=0,es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Hl(r[a].image)):s.push(Hl(r[a]))}else s=Hl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var _p=0,Vl=new O,Lt=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,r=kn,s=vt,a=tn,o=Mn,l=Sn,c=i.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ti(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Nc;Lt.DEFAULT_ANISOTROPY=1;var at=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(f+1)/2,T=(p+1)/2,R=(u+d)/4,v=(h+x)/4,_=(g+m)/4;return S>M&&S>T?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=R/n,s=v/n):M>T?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=R/r,s=_/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=v/s,r=_/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Lt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new es(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,g,x,m)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),a=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,Mp)}lookAt(e,t,n){let r=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Oi.crossVectors(n,wn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Oi.crossVectors(n,wn)),Oi.normalize(),ka.crossVectors(wn,Oi),r[0]=Oi.x,r[4]=ka.x,r[8]=wn.x,r[1]=Oi.y,r[5]=ka.y,r[9]=wn.y,r[2]=Oi.z,r[6]=ka.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],S=n[7],M=n[11],T=n[15],R=r[0],v=r[4],_=r[8],F=r[12],L=r[1],P=r[5],k=r[9],C=r[13],E=r[2],N=r[6],G=r[10],U=r[14],te=r[3],H=r[7],j=r[11],ie=r[15];return s[0]=a*R+o*L+l*E+c*te,s[4]=a*v+o*P+l*N+c*H,s[8]=a*_+o*k+l*G+c*j,s[12]=a*F+o*C+l*U+c*ie,s[1]=u*R+h*L+d*E+f*te,s[5]=u*v+h*P+d*N+f*H,s[9]=u*_+h*k+d*G+f*j,s[13]=u*F+h*C+d*U+f*ie,s[2]=g*R+x*L+m*E+p*te,s[6]=g*v+x*P+m*N+p*H,s[10]=g*_+x*k+m*G+p*j,s[14]=g*F+x*C+m*U+p*ie,s[3]=y*R+S*L+M*E+T*te,s[7]=y*v+S*P+M*N+T*H,s[11]=y*_+S*k+M*G+T*j,s[15]=y*F+S*C+M*U+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],y=l*f-c*d,S=o*f-c*h,M=o*d-l*h,T=a*f-c*u,R=a*d-l*u,v=a*h-o*u;return t*(x*y-m*S+p*M)-n*(g*y-m*T+p*R)+r*(g*S-x*T+p*v)-s*(g*M-x*R+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=t*o-n*a,S=t*l-r*a,M=t*c-s*a,T=n*l-r*o,R=n*c-s*o,v=r*c-s*l,_=u*x-h*g,F=u*m-d*g,L=u*p-f*g,P=h*m-d*x,k=h*p-f*x,C=d*p-f*m,E=y*C-S*k+M*P+T*L-R*F+v*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return e[0]=(o*C-l*k+c*P)*N,e[1]=(r*k-n*C-s*P)*N,e[2]=(x*v-m*R+p*T)*N,e[3]=(d*R-h*v-f*T)*N,e[4]=(l*L-a*C-c*F)*N,e[5]=(t*C-r*L+s*F)*N,e[6]=(m*M-g*v-p*S)*N,e[7]=(u*v-d*M+f*S)*N,e[8]=(a*k-o*L+c*_)*N,e[9]=(n*L-t*k-s*_)*N,e[10]=(g*R-x*M+p*y)*N,e[11]=(h*M-u*R-f*y)*N,e[12]=(o*F-a*P-l*_)*N,e[13]=(t*P-n*F+r*_)*N,e[14]=(x*S-g*T-m*y)*N,e[15]=(u*T-h*S+d*y)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,g=s*h,x=a*u,m=a*h,p=o*h,y=l*c,S=l*u,M=l*h,T=n.x,R=n.y,v=n.z;return r[0]=(1-(x+p))*T,r[1]=(f+M)*T,r[2]=(g-S)*T,r[3]=0,r[4]=(f-M)*R,r[5]=(1-(d+p))*R,r[6]=(m+y)*R,r[7]=0,r[8]=(g+S)*v,r[9]=(m-y)*v,r[10]=(1-(d+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Fr.set(r[0],r[1],r[2]).length(),o=Fr.set(r[4],r[5],r[6]).length(),l=Fr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Vn.copy(this);let c=1/a,u=1/o,h=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Fn,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===Fn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Jr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Fn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===Fn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Jr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new O,Vn=new Fe,Sp=new O(0,0,0),Mp=new O(1,1,1),Oi=new O,ka=new O,wn=new O,vh=new Fe,xh=new Ut,Mi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wp=0,bh=new O,Nr=new Ut,mi=new Fe,Fa=new O,Rs=new O,Tp=new O,Ap=new Ut,yh=new O(1,0,0),_h=new O(0,1,0),Sh=new O(0,0,1),Mh={type:"added"},Rp={type:"removed"},Br={type:"childadded",child:null},Wl={type:"childremoved",child:null},St=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Mi,n=new Ut,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new De}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(yh,e)}rotateY(e){return this.rotateOnAxis(_h,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yh,e)}translateY(e){return this.translateOnAxis(_h,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Rs,Fa,this.up):mi.lookAt(Fa,Rs,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),Nr.setFromRotationMatrix(mi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),Br.child=e,this.dispatchEvent(Br),Br.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rp),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new O(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ep={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=Yc(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Kl(a,s,e+1/3),this.g=Kl(a,s,e),this.b=Kl(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=Ot){function n(s){s!==void 0&&parseFloat(s)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Ke.workingToColorSpace(ln.copy(this),e),Math.round(Xe(ln.r*255,0,255))*65536+Math.round(Xe(ln.g*255,0,255))*256+Math.round(Xe(ln.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(ln.copy(this),t);let n=ln.r,r=ln.g,s=ln.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ot){Ke.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,r=ln.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Na);let n=Ds(Gi.h,Na.h,t),r=Ds(Gi.s,Na.s,t),s=Ds(Gi.l,Na.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new be;be.NAMES=Nd;var Yi=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new O,gi=new O,ql=new O,vi=new O,Dr=new O,Ur=new O,wh=new O,Xl=new O,Yl=new O,jl=new O,Zl=new at,Jl=new at,$l=new at,qi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wn.subVectors(e,t),r.cross(Wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Wn.subVectors(r,t),gi.subVectors(n,t),ql.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(gi),l=Wn.dot(ql),c=gi.dot(gi),u=gi.dot(ql),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Zl.setScalar(0),Jl.setScalar(0),$l.setScalar(0),Zl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Zl,s.x),a.addScaledVector(Jl,s.y),a.addScaledVector($l,s.z),a}static isFrontFacing(e,t,n,r){return Wn.subVectors(n,t),gi.subVectors(e,t),Wn.cross(gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Wn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Dr.subVectors(r,n),Ur.subVectors(s,n),Xl.subVectors(e,n);let l=Dr.dot(Xl),c=Ur.dot(Xl);if(l<=0&&c<=0)return t.copy(n);Yl.subVectors(e,r);let u=Dr.dot(Yl),h=Ur.dot(Yl);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Dr,a);jl.subVectors(e,s);let f=Dr.dot(jl),g=Ur.dot(jl);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ur,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return wh.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(wh,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Dr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(s,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),Da.subVectors(this.max,Es),zr.subVectors(e.a,Es),Or.subVectors(e.b,Es),Gr.subVectors(e.c,Es),Hi.subVectors(Or,zr),Vi.subVectors(Gr,Or),or.subVectors(zr,Gr);let t=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-or.z,or.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,or.z,0,-or.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-or.y,or.x,0];return!Ql(t,zr,Or,Gr,Da)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,zr,Or,Gr,Da))?!1:(Ua.crossVectors(Hi,Vi),t=[Ua.x,Ua.y,Ua.z],Ql(t,zr,Or,Gr,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new O,new O,new O,new O,new O,new O,new O,new O],Kn=new O,Ba=new An,zr=new O,Or=new O,Gr=new O,Hi=new O,Vi=new O,or=new O,Es=new O,Da=new O,Ua=new O,lr=new O;function Ql(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){lr.fromArray(i,s);let o=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),u=n.dot(lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Dt=new O,za=new Ce,Cp=0,_t=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?gl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.array)}};var Hs=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Yt=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lp=new An,Cs=new O,ec=new O,bn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Cs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(ec)),this.expandByPoint(Cs.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pp=0,In=new Fe,tc=new St,Hr=new O,Tn=new An,Ls=new An,Xt=new O,Ht=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?Vs:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new De().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Tn.min,Ls.min),Tn.expandByPoint(Xt),Xt.addVectors(Tn.max,Ls.max),Tn.expandByPoint(Xt)):(Tn.expandByPoint(Ls.min),Tn.expandByPoint(Ls.max))}Tn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Xt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xt.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),Xt.add(Hr)),r=Math.max(r,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new O,l[F]=new O;let u=new O,h=new O,d=new O,f=new Ce,g=new Ce,x=new Ce,m=new O,p=new O;function y(F,L,P){c[F]=c[L]=c[P]=1,u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,P),f.fromBufferAttribute(s,F),g.fromBufferAttribute(s,L),x.fromBufferAttribute(s,P),h.sub(u),d.sub(u),g.sub(f),x.sub(f);let k=1/(g.x*x.y-x.x*g.y);isFinite(k)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(k),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(k),o[F].add(m),o[L].add(m),o[P].add(m),l[F].add(p),l[L].add(p),l[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,L=S.length;F<L;++F){let P=S[F],k=P.start,C=P.count;for(let E=k,N=k+C;E<N;E+=3)y(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let M=new O,T=new O,R=new O,v=new O;function _(F){R.fromBufferAttribute(r,F),v.copy(R);let L=o[F];M.copy(L),M.sub(R.multiplyScalar(R.dot(L))).normalize(),T.crossVectors(v,L);let k=T.dot(l[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,k)}for(let F=0,L=n.count;F<L;++F)c[F]&&_(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new _t(d,u,h)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ns=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Th(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Th(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Th(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fn=new O,is=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?gl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){zs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.data.array)}},nc=new O,Ip=new O,kp=new De,qn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nc.subVectors(n,t).cross(Ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(nc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kp.getNormalMatrix(e),r=this.coplanarPoint(nc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fp=0,pn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=ds,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new O,ic=new O,Oa=new O,Ga=new O,mr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ic.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Ga.copy(this.origin).sub(ic);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),o=Ga.dot(this.direction),l=-Ga.dot(Oa),c=Ga.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ic).addScaledVector(Oa,d),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),r=bi.dot(bi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=n.x-a.x,y=n.y-a.y,S=n.z-a.z,M=Math.abs(l),T=Math.abs(c),R=Math.abs(u),v,_,F,L,P,k,C,E,N,G,U,te;if(M>=T&&M>=R?(F=l,k=h,N=g,te=p,l>=0?(v=c,_=u,L=d,P=f,C=x,E=m,G=y,U=S):(v=u,_=c,L=f,P=d,C=m,E=x,G=S,U=y)):T>=R?(F=c,k=d,N=x,te=y,c>=0?(v=u,_=l,L=f,P=h,C=m,E=g,G=S,U=p):(v=l,_=u,L=h,P=f,C=g,E=m,G=p,U=S)):(F=u,k=f,N=m,te=S,u>=0?(v=l,_=c,L=h,P=d,C=g,E=x,G=p,U=y):(v=c,_=l,L=d,P=h,C=x,E=g,G=y,U=p)),F===0)return null;let H=v/F,j=_/F,ie=1/F,ye=L-H*k,Ie=P-j*k,Q=C-H*N,fe=E-j*N,_e=G-H*te,Le=U-j*te,ge=_e*fe-Le*Q,Ue=ye*Le-Ie*_e,ht=Q*Ie-fe*ye;if(r){if(ge<0||Ue<0||ht<0)return null}else if((ge<0||Ue<0||ht<0)&&(ge>0||Ue>0||ht>0))return null;let ke=ge+Ue+ht;if(ke===0)return null;let Qe=ie*(ge*k+Ue*N+ht*te);return(ke>0?Qe<0:Qe>0)?null:this.at(Qe/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ah=new Fe,cr=new mr,Ha=new bn,Rh=new O,Va=new O,Wa=new O,Ka=new O,rc=new O,qa=new O,Eh=new O,Xa=new O,xt=class extends St{constructor(e=new Ht,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){qa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(rc.fromBufferAttribute(h,e),a?qa.addScaledVector(rc,u):qa.addScaledVector(rc.sub(t),u))}t.add(qa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),cr.copy(e.ray).recast(e.near),!(Ha.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Ha,Rh)===null||cr.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Ah.copy(s).invert(),cr.copy(e.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=S;M<T;M+=3){let R=o.getX(M),v=o.getX(M+1),_=o.getX(M+2);r=Ya(this,p,e,n,c,u,h,R,v,_),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);r=Ya(this,a,e,n,c,u,h,y,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=S;M<T;M+=3){let R=M,v=M+1,_=M+2;r=Ya(this,p,e,n,c,u,h,R,v,_),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,S=m+1,M=m+2;r=Ya(this,a,e,n,c,u,h,y,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Np(i,e,t,n,r,s,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===gn,o),l===null)return null;Xa.copy(o),Xa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:i}}function Ya(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Va),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Ka);let u=Np(i,e,t,n,Va,Wa,Ka,Eh);if(u){let h=new O;qi.getBarycoord(Eh,Va,Wa,Ka,h),r&&(u.uv=qi.getInterpolatedAttribute(r,o,l,c,h,new Ce)),s&&(u.uv1=qi.getInterpolatedAttribute(s,o,l,c,h,new Ce)),a&&(u.normal=qi.getInterpolatedAttribute(a,o,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};qi.getNormal(Va,Wa,Ka,d.normal),u.face=d,u.barycoord=h}return u}var Ps=new at,Ch=new at,Lh=new at,Bp=new at,Ph=new Fe,ja=new O,sc=new bn,Ih=new Fe,ac=new mr,gr=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uc,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingSphere.expandByPoint(ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(r),e.ray.intersectsSphere(sc)!==!1&&(Ih.copy(r).invert(),ac.copy(e.ray).applyMatrix4(Ih),!(this.boundingBox!==null&&ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ac)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_d?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ch.fromBufferAttribute(r.attributes.skinIndex,e),Lh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ps.copy(t),t.set(0,0,0,0)):(Ps.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ps.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Lh.getComponent(s);if(a!==0){let o=Ch.getComponent(s);Ph.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Bp.copy(Ps).applyMatrix4(Ph),a)}}return t.isVector4&&(t.w=Ps.w),t.applyMatrix4(this.bindMatrixInverse)}},rs=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},ji=class extends Lt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=kt,u=kt,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kh=new Fe,Dp=new Fe,Ws=class i{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Dp;kh.multiplyMatrices(o,t[s]),kh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ji(t,e,e,Mn,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Re("Skeleton: No bone found with UUID:",s),a=new rs),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},cn=class extends _t{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new Fe,Fh=new Fe,Za=[],Nh=new An,Up=new Fe,Is=new xt,ks=new bn,Ks=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Nh.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),ks.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),e.ray.intersectsSphere(ks)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Vr),Fh.multiplyMatrices(n,Vr),Is.matrixWorld=Fh,Is.raycast(e,Za);for(let a=0,o=Za.length;a<o;a++){let l=Za[a];l.instanceId=s,l.object=this,t.push(l)}Za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(r*this.count),r,this.count,Bo,En));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new bn,zp=new Ce(.5,.5),Ja=new O,Zi=class{constructor(e=new qn,t=new qn,n=new qn,r=new qn,s=new qn,a=new qn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],S=s[13],M=s[14],T=s[15];if(r[0].setComponents(c-a,f-u,p-g,T-y).normalize(),r[1].setComponents(c+a,f+u,p+g,T+y).normalize(),r[2].setComponents(c+o,f+h,p+x,T+S).normalize(),r[3].setComponents(c-o,f-h,p-x,T-S).normalize(),n)r[4].setComponents(l,d,m,M).normalize(),r[5].setComponents(c-l,f-d,p-m,T-M).normalize();else if(r[4].setComponents(c-l,f-d,p-m,T-M).normalize(),t===Fn)r[5].setComponents(c+l,f+d,p+m,T+M).normalize();else if(t===Jr)r[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=zp.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ja.x=r.normal.x>0?e.max.x:e.min.x,Ja.y=r.normal.y>0?e.max.y:e.min.y,Ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bh=new Fe,go=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Bh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Zi),n[r].setFromProjectionMatrix(Bh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Zi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ss=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vo=new O,xo=new O,Dh=new Fe,Fs=new mr,$a=new bn,oc=new O,Uh=new O,vr=class extends St{constructor(e=new Ht,t=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)vo.fromBufferAttribute(t,r-1),xo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=vo.distanceTo(xo);e.setAttribute("lineDistance",new Yt(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),$a.radius+=s,e.ray.intersectsSphere($a)===!1)return;Dh.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(Dh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=u.getX(x),y=u.getX(x+1),S=Qa(this,e,Fs,l,p,y,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=Qa(this,e,Fs,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=Qa(this,e,Fs,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Qa(this,e,Fs,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Qa(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(vo.fromBufferAttribute(o,r),xo.fromBufferAttribute(o,s),t.distanceSqToSegment(vo,xo,oc,Uh)>n)return;oc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oc);if(!(c<e.near||c>e.far))return{distance:c,point:Uh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zh=new O,Oh=new O,qs=class extends vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)zh.fromBufferAttribute(t,r),Oh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+zh.distanceTo(Oh);e.setAttribute("lineDistance",new Yt(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xs=class extends vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},as=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gh=new Fe,mc=new mr,eo=new bn,to=new O,Ys=class extends St{constructor(e=new Ht,t=new as){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),eo.radius+=s,e.ray.intersectsSphere(eo)===!1)return;Gh.copy(r).invert(),mc.copy(e.ray).applyMatrix4(Gh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);to.fromBufferAttribute(h,m),Hh(to,m,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f;g<x;g++)to.fromBufferAttribute(h,g),Hh(to,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Hh(i,e,t,n,r,s,a){let o=mc.distanceSqToPoint(i);if(o<t){let l=new O;mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var js=class extends Lt{constructor(e=[],t=Sr,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},os=class extends Lt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends Lt{constructor(e,t,n=Xn,r,s,a,o=kt,l=kt,c,u=Si,h=1){if(u!==Si&&u!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zs=class extends wi{constructor(e,t=Xn,n=Sr,r,s,a=kt,o=kt,l,c=Si){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Js=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends Ht{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function g(x,m,p,y,S,M,T,R,v,_,F){let L=M/v,P=T/_,k=M/2,C=T/2,E=R/2,N=v+1,G=_+1,U=0,te=0,H=new O;for(let j=0;j<G;j++){let ie=j*P-C;for(let ye=0;ye<N;ye++){let Ie=ye*L-k;H[x]=Ie*y,H[m]=ie*S,H[p]=E,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[p]=R>0?1:-1,u.push(H.x,H.y,H.z),h.push(ye/v),h.push(1-j/_),U+=1}}for(let j=0;j<_;j++)for(let ie=0;ie<v;ie++){let ye=d+ie+N*j,Ie=d+ie+N*(j+1),Q=d+(ie+1)+N*(j+1),fe=d+(ie+1)+N*j;l.push(ye,Ie,fe),l.push(Ie,Q,fe),te+=6}o.addGroup(f,te,F),f+=te,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $s=class i extends Ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*d-a;for(let S=0;S<c;S++){let M=S*h-s;g.push(M,-y,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let S=y+c*p,M=y+c*(p+1),T=y+1+c*(p+1),R=y+1+c*p;f.push(S,M,R),f.push(M,T,R)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Vh(r))r.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Vh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let r in n)e[r]=n[r]}return e}function Vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Op(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Ar={clone:Tr,merge:un},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=Op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new O().fromArray(r.value);break;case"v4":this.uniforms[n].value=new at().fromArray(r.value);break;case"m3":this.uniforms[n].value=new De().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bo=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xr=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends xr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qs=class extends pn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yo=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ns(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vp(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Wh(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function Wp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Qn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends Qn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fc:s=e,o=2*t-n;break;case pc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:a=e,l=2*n-t;break;case pc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let T=0;T!==o;++T)s[T]=p*a[u+T]+y*a[c+T]+S*a[l+T]+M*a[h+T];return s}},Mo=class extends Qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},wo=class extends Qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},To=class extends Qn{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(r-t),x=1-g;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*g;return s}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=f*d+g*2,y=h[p],S=h[p+1],M=e*d+g*2,T=u[M],R=u[M+1],v=qp(n,t,y,T,r);s[g]=Bd(v,x,S,R,m)}return s}};function Bd(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Kp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function qp(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Bd(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Kp(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var _n=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ns(e.settings)&&(n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new To(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ns(this.settings)&&(Kh(this.settings.inTangents,e),Kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ns(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&ip(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ro,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ns(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Kh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=fr;var Ti=class extends _n{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=dr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};ea.prototype.ValueTypeName="color";var Ai=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};Ai.prototype.ValueTypeName="number";var Ao=class extends Qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ut.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ri=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};Ri.prototype.ValueTypeName="quaternion";Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends _n{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=dr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};$i.prototype.ValueTypeName="vector";var ta=class{constructor(e="",t=-1,n=[],r=Sd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Yp(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(_n.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=Vp(l);l=Wh(l,1,u),c=Wh(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Ai(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xp(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return $i;case"color":return ea;case"quaternion":return Ri;case"bool":case"boolean":return Ti;case"string":return Ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Yp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xp(i.type);if(i.times===void 0){let n=[],r=[];Wp(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ns(i.settings)&&(t.settings={inTangents:Ki(i.settings.inTangents,Float32Array),outTangents:Ki(i.settings.outTangents,Float32Array)}),t}var Jn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Xh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Xh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ro=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new Ro,ei=class{constructor(e){this.manager=e!==void 0?e:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},gc=class extends Error{constructor(e,t){super(e),this.response=t}},ls=class extends ei{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Jn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:r});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=yi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:S,value:M})=>{if(S)p.close();else{x+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let R=0,v=u.length;R<v;R++){let _=u[R];_.onProgress&&_.onProgress(T)}p.enqueue(M),y()}},S=>{p.error(S)})}}});return new Response(m)}else throw new gc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Jn.add(`file:${e}`,c);let u=yi[e];delete yi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=yi[e];if(u===void 0)throw this.manager.itemError(e),c;delete yi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=new WeakMap,Eo=class extends ei{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Wr.get(a);h===void 0&&(h=[],Wr.set(a,h)),h.push({onLoad:t,onError:r})}return a}let o=$r("img");function l(){u(),t&&t(this);let h=Wr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Wr.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Jn.remove(`image:${e}`);let d=Wr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Wr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Jn.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var na=class extends ei{constructor(e){super(e)}load(e,t,n,r){let s=new Lt,a=new Eo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},br=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ia=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lc=new Fe,Yh=new O,jh=new O,cs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yh),jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Jr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new O,io=new Ut,Zn=new O,ra=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,io,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(no,io,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new O,Zh=new Ce,Jh=new Ce,$t=class extends ra{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,Jh),t.subVectors(Jh,Zh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vc=class extends cs{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sa=class extends br{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xc=class extends cs{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},aa=class extends br{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new xc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rn=class extends ra{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bc=class extends cs{constructor(){super(new Rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ci=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Li=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var cc=new WeakMap,oa=class extends ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{cc.has(a)===!0?(r&&r(cc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),cc.set(l,c),Jn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Kr=-90,qr=1,us=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(Kr,qr,e,t);r.layers=this.layers,this.add(r);let s=new $t(Kr,qr,e,t);s.layers=this.layers,this.add(s);let a=new $t(Kr,qr,e,t);a.layers=this.layers,this.add(a);let o=new $t(Kr,qr,e,t);o.layers=this.layers,this.add(o);let l=new $t(Kr,qr,e,t);l.layers=this.layers,this.add(l);let c=new $t(Kr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Co=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},la=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=jp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function jp(){this._document.hidden===!1&&this.reset()}var Qc="\\[\\]\\.:\\/",Zp=new RegExp("["+Qc+"]","g"),eu="[^"+Qc+"]",Jp="[^"+Qc.replace("\\.","")+"]",$p=/((?:WC+[\/:])*)/.source.replace("WC",eu),Qp=/(WCOD+)?/.source.replace("WCOD",Jp),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),n0=new RegExp("^"+$p+Qp+e0+t0+"$"),i0=["material","materials","bones","map"],yc=class{constructor(e,t,n){let r=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(e){let t=n0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);i0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=yc;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gb=new Float32Array(1);var _c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function tu(i,e,t,n){let r=r0(n);switch(t){case Oc:return i*e;case Bo:return i*e/r.components*r.byteLength;case Do:return i*e/r.components*r.byteLength;case Qi:return i*e*2/r.components*r.byteLength;case Uo:return i*e*2/r.components*r.byteLength;case Gc:return i*e*3/r.components*r.byteLength;case Mn:return i*e*4/r.components*r.byteLength;case zo:return i*e*4/r.components*r.byteLength;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case Vo:return Math.max(i,16)*Math.max(e,8)/4;case Oo:case Ho:return Math.max(i,8)*Math.max(e,8)/2;case Wo:case Ko:case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:case pa:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case hl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ma:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r0(i){switch(i){case Sn:case Bc:return{byteLength:1,components:1};case ms:case Dc:case nn:return{byteLength:2,components:1};case Fo:case No:return{byteLength:2,components:4};case Xn:case ko:case En:return{byteLength:4,components:1};case Uc:case zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function af(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function a0(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,y0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,P0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,om=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_g=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Tg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ag=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Eg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Pg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ig=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ug=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:o0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:u0,alphatest_fragment:h0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:v0,beginnormal_vertex:x0,bsdfs:b0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:E0,color_vertex:C0,common:L0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:k0,emissivemap_fragment:F0,emissivemap_pars_fragment:N0,colorspace_fragment:B0,colorspace_pars_fragment:D0,envmap_fragment:U0,envmap_common_pars_fragment:z0,envmap_pars_fragment:O0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:$0,envmap_vertex:H0,fog_vertex:V0,fog_pars_vertex:W0,fog_fragment:K0,fog_pars_fragment:q0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:Y0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Z0,lights_pars_begin:J0,lights_toon_fragment:Q0,lights_toon_pars_fragment:em,lights_phong_fragment:tm,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:rm,lights_fragment_begin:sm,lights_fragment_maps:am,lights_fragment_end:om,lightprobes_pars_fragment:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:vm,metalnessmap_pars_fragment:xm,morphinstance_vertex:bm,morphcolor_vertex:ym,morphnormal_vertex:_m,morphtarget_pars_vertex:Sm,morphtarget_vertex:Mm,normal_fragment_begin:wm,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Rm,normal_vertex:Em,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:km,opaque_fragment:Fm,packing:Nm,premultiplied_alpha_fragment:Bm,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:zm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Km,skinbase_vertex:qm,skinning_pars_vertex:Xm,skinning_vertex:Ym,skinnormal_vertex:jm,specularmap_fragment:Zm,specularmap_pars_fragment:Jm,tonemapping_fragment:$m,tonemapping_pars_fragment:Qm,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:rg,worldpos_vertex:sg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:ug,cube_frag:hg,depth_vert:dg,depth_frag:fg,distance_vert:pg,distance_frag:mg,equirect_vert:gg,equirect_frag:vg,linedashed_vert:xg,linedashed_frag:bg,meshbasic_vert:yg,meshbasic_frag:_g,meshlambert_vert:Sg,meshlambert_frag:Mg,meshmatcap_vert:wg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Rg,meshphong_vert:Eg,meshphong_frag:Cg,meshphysical_vert:Lg,meshphysical_frag:Pg,meshtoon_vert:Ig,meshtoon_frag:kg,points_vert:Fg,points_frag:Ng,shadow_vert:Bg,shadow_frag:Dg,sprite_vert:Ug,sprite_frag:zg},ve={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},ii={basic:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:un([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:un([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new be(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:un([ve.points,ve.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:un([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:un([ve.common,ve.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:un([ve.sprite,ve.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:un([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:un([ve.lights,ve.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ii.physical={uniforms:un([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var xl={r:0,b:0,g:0},Og=new Fe,of=new De;of.set(-1,0,0,0,1,0,0,0,1);function Gg(i,e,t,n,r,s){let a=new be(0),o=r===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(y){let S=!1,M=f(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let M=f(S);M&&M.isCubeTexture?(c===void 0&&(c=new xt(new Ji(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Tr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=Ke.getTransfer(M.colorSpace)!==it,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xt(new $s(2,2),new ut({name:"BackgroundMaterial",uniforms:Tr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(M.colorSpace)!==it,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(xl,$c(i)),t.buffers.color.setClear(xl.r,xl.g,xl.b,S,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:x,dispose:p}}function Hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(P,k,C,E,N){let G=!1,U=h(P,E,C,k);s!==U&&(s=U,c(s.object)),G=f(P,E,C,N),G&&g(P,E,C,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(P,k,C,E),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,k,C,E){let N=E.wireframe===!0,G=n[k.id];G===void 0&&(G={},n[k.id]=G);let U=P.isInstancedMesh===!0?P.id:0,te=G[U];te===void 0&&(te={},G[U]=te);let H=te[C.id];H===void 0&&(H={},te[C.id]=H);let j=H[N];return j===void 0&&(j=d(l()),H[N]=j),j}function d(P){let k=[],C=[],E=[];for(let N=0;N<t;N++)k[N]=0,C[N]=0,E[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:C,attributeDivisors:E,object:P,attributes:{},index:null}}function f(P,k,C,E){let N=s.attributes,G=k.attributes,U=0,te=C.getAttributes();for(let H in te)if(te[H].location>=0){let ie=N[H],ye=G[H];if(ye===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),ie===void 0||ie.attribute!==ye||ye&&ie.data!==ye.data)return!0;U++}return s.attributesNum!==U||s.index!==E}function g(P,k,C,E){let N={},G=k.attributes,U=0,te=C.getAttributes();for(let H in te)if(te[H].location>=0){let ie=G[H];ie===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let ye={};ye.attribute=ie,ie&&ie.data&&(ye.data=ie.data),N[H]=ye,U++}s.attributes=N,s.attributesNum=U,s.index=E}function x(){let P=s.newAttributes;for(let k=0,C=P.length;k<C;k++)P[k]=0}function m(P){p(P,0)}function p(P,k){let C=s.newAttributes,E=s.enabledAttributes,N=s.attributeDivisors;C[P]=1,E[P]===0&&(i.enableVertexAttribArray(P),E[P]=1),N[P]!==k&&(i.vertexAttribDivisor(P,k),N[P]=k)}function y(){let P=s.newAttributes,k=s.enabledAttributes;for(let C=0,E=k.length;C<E;C++)k[C]!==P[C]&&(i.disableVertexAttribArray(C),k[C]=0)}function S(P,k,C,E,N,G,U){U===!0?i.vertexAttribIPointer(P,k,C,N,G):i.vertexAttribPointer(P,k,C,E,N,G)}function M(P,k,C,E){x();let N=E.attributes,G=C.getAttributes(),U=k.defaultAttributeValues;for(let te in G){let H=G[te];if(H.location>=0){let j=N[te];if(j===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ie=j.normalized,ye=j.itemSize,Ie=e.get(j);if(Ie===void 0)continue;let Q=Ie.buffer,fe=Ie.type,_e=Ie.bytesPerElement,Le=fe===i.INT||fe===i.UNSIGNED_INT||j.gpuType===ko;if(j.isInterleavedBufferAttribute){let ge=j.data,Ue=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ht=j.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ke=0;ke<H.locationSize;ke++)p(H.location+ke,ge.meshPerAttribute);P.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ke=0;ke<H.locationSize;ke++)m(H.location+ke);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ke=0;ke<H.locationSize;ke++)S(H.location+ke,ye/H.locationSize,fe,ie,Ue*_e,(ht+ye/H.locationSize*ke)*_e,Le)}else{if(j.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)p(H.location+ge,j.meshPerAttribute);P.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ge=0;ge<H.locationSize;ge++)m(H.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ge=0;ge<H.locationSize;ge++)S(H.location+ge,ye/H.locationSize,fe,ie,ye*_e,ye/H.locationSize*ge*_e,Le)}}else if(U!==void 0){let ie=U[te];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(H.location,ie);break;case 3:i.vertexAttrib3fv(H.location,ie);break;case 4:i.vertexAttrib4fv(H.location,ie);break;default:i.vertexAttrib1fv(H.location,ie)}}}}y()}function T(){F();for(let P in n){let k=n[P];for(let C in k){let E=k[C];for(let N in E){let G=E[N];for(let U in G)u(G[U].object),delete G[U];delete E[N]}}delete n[P]}}function R(P){if(n[P.id]===void 0)return;let k=n[P.id];for(let C in k){let E=k[C];for(let N in E){let G=E[N];for(let U in G)u(G[U].object),delete G[U];delete E[N]}}delete n[P.id]}function v(P){for(let k in n){let C=n[k];for(let E in C){let N=C[E];if(N[P.id]===void 0)continue;let G=N[P.id];for(let U in G)u(G[U].object),delete G[U];delete N[P.id]}}}function _(P){for(let k in n){let C=n[k],E=P.isInstancedMesh===!0?P.id:0,N=C[E];if(N!==void 0){for(let G in N){let U=N[G];for(let te in U)u(U[te].object),delete U[te];delete N[G]}delete C[E],Object.keys(C).length===0&&delete n[k]}}}function F(){L(),a=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Vg(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Wg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Mn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Sn&&v!==En&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Re("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:R}}function Kg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new qn,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,S=y*4,M=p.clippingState||null;l.value=M,M=u(g,d,S,f);for(let T=0;T!==S;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==x;++S,M+=4)a.copy(h[S]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ya=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new js(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ji(5,5,5),s=new ut({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Pi});s.uniforms.tEquirect.value=t;let a=new xt(r,s),o=t.minFilter;return t.minFilter===tn&&(t.minFilter=vt),new us(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ud=256,qg=3,Xg=20,lf=256,cf=16,Yg=3,jg=new O,Zg=new be,yl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new us(1,10,null),this._boxMesh=new xt(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=jg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Zg));let m=new us(n,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ud,jc(e))}_fromTexture(e,t){e.mapping===Sr||e.mapping===fs?this._setSize(e.image.length===0?Ud:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zd(e,!1,!1),n=Math.log2(e)-qg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Sr||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jg(),this._integrationMaterial=$g());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yg)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function zd(i,e,t){return new ya(i,{minFilter:tn,generateMipmaps:e,type:nn,colorSpace:Qt,depthBuffer:t})}function _a(i,e,t){return new ut({name:i,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:Vt,blending:Pi,depthTest:!1,depthWrite:!1})}function Jg(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $g(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qg(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Od(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gd(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ev(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Lo||f===Po)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new ya(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Lo||f===Po,x=f===Sr||f===fs;if(g||x){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new yl(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new yl(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Lo?d.mapping=Sr:f===Po&&(d.mapping=fs),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function tv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&hr("WebGLRenderer: "+n+" extension not supported."),r}}}function nv(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let x=s.get(g);x&&(e.remove(x),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?Vs:Hs,M=new S(Math.ceil(y/3)*6,1),T=M.array;if(x!==null){let v=x.array;p=x.version;for(let _=0,F=0;_<y;_+=3){let L=v[_+0],P=v[_+1],k=v[_+2];T[F++]=L,T[F++]=P,T[F++]=P,T[F++]=k,T[F++]=k,T[F++]=L}}else{p=m.version;for(let v=0,_=0;v<y;v+=3){let F=v+0,L=v+1,P=v+2;T[_++]=F,T[_++]=L,T[_++]=L,T[_++]=P,T[_++]=P,T[_++]=F}}M.version=p;let R=s.get(g);R&&e.remove(R),s.set(g,M)}function d(g){let x=s.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&h(g)}else h(g);return s.get(g)}function f(){for(let g in r){let x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function iv(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function rv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sv(i,e,t){let n=new WeakMap,r=new at;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let F=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*T*4*h),v=new Os(R,M,T,h);v.type=En,v.needsUpdate=!0;let _=S*4;for(let L=0;L<h;L++){let P=m[L],k=p[L],C=y[L],E=M*T*4*L;for(let N=0;N<P.count;N++){let G=N*_;f===!0&&(r.fromBufferAttribute(P,N),R[E+G+0]=r.x,R[E+G+1]=r.y,R[E+G+2]=r.z,R[E+G+3]=0),g===!0&&(r.fromBufferAttribute(k,N),R[E+G+4]=r.x,R[E+G+5]=r.y,R[E+G+6]=r.z,R[E+G+7]=0),x===!0&&(r.fromBufferAttribute(C,N),R[E+G+8]=r.x,R[E+G+9]=r.y,R[E+G+10]=r.z,R[E+G+11]=C.itemSize===4?r.w:1)}}d={count:h,texture:v,size:new Ce(M,T)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function av(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var ov={[Ec]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Pc]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function lv(i,e,t,n,r,s){let a=new Gt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ht;u.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let h=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new xt(u,h),f=new Rn(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,y=null,S=[],M=!1;this.setSize=function(T,R){a.setSize(T,R),o!==null&&o.setSize(T,R),l!==null&&l.setSize(T,R);for(let v=0;v<S.length;v++){let _=S[v];_.setSize&&_.setSize(T,R)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let R=a.width,v=a.height;S.length>0&&o===null&&(o=new Gt(R,v,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(R,v,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let _=r===!0&&S.some(F=>F.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new wi(R,v),s===!0&&(c.format=Ii,c.type=wr)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let F=0;F<S.length;F++){let L=S[F];L.setSize&&L.setSize(R,v),_&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,R){if(m||T.toneMapping===Nn&&S.length===0)return!1;if(y=R,R!==null){let v=R.width,_=R.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return M===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Nn,!0},this.hasRenderPass=function(){return M},this.end=function(T,R){T.toneMapping=p,m=!0;let v=a,_=o;for(let F=0;F<S.length;F++){let L=S[F];L.enabled!==!1&&(L.render(T,_,v,R),L.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,h.defines={},Ke.getTransfer(g)===it&&(h.defines.SRGB_TRANSFER="");let F=ov[x];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var uf=new Lt,hf=new wi(1,1),df=new Zs(1),ff=new Os,pf=new mo,mf=new js,Hd=[],Vd=[],Wd=new Float32Array(16),Kd=new Float32Array(9),qd=new Float32Array(4);function xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Hd[r];if(s===void 0&&(s=new Float32Array(r),Hd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sl(i,e){let t=Vd[e];t===void 0&&(t=new Int32Array(e),Vd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Wt(t,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),Kt(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Wt(t,n))return;Kd.set(n),i.uniformMatrix3fv(this.addr,!1,Kd),Kt(t,n)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Wt(t,n))return;Wd.set(n),i.uniformMatrix4fv(this.addr,!1,Wd),Kt(t,n)}}function gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Ml(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function wv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Ml(hf):s=uf,t.setTexture2D(e||s,r)}function Tv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||pf,r)}function Av(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ml(df):s=mf,t.setTextureCube(e||s,r)}function Rv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ff,r)}function Ev(i){switch(i){case 5126:return cv;case 35664:return uv;case 35665:return hv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return vv;case 35668:case 35672:return xv;case 35669:case 35673:return bv;case 5125:return yv;case 36294:return _v;case 36295:return Sv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Cv(i,e){i.uniform1fv(this.addr,e)}function Lv(i,e){let t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function Pv(i,e){let t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){let t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function kv(i,e){let t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fv(i,e){let t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nv(i,e){let t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bv(i,e){i.uniform1iv(this.addr,e)}function Dv(i,e){i.uniform2iv(this.addr,e)}function Uv(i,e){i.uniform3iv(this.addr,e)}function zv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function Gv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function Vv(i,e){i.uniform4uiv(this.addr,e)}function Wv(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ml(hf):a=uf;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Kv(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||pf,s[a])}function qv(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ml(df):a=mf;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Xv(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ff,s[a])}function Yv(i){switch(i){case 5126:return Cv;case 35664:return Lv;case 35665:return Pv;case 35666:return Iv;case 35674:return kv;case 35675:return Fv;case 35676:return Nv;case 5124:case 35670:return Bv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return zv;case 5125:return Ov;case 36294:return Gv;case 36295:return Hv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}var ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function Xd(i,e){i.seq.push(e),i.map[e.id]=e}function jv(i,e,t){let n=i.name,r=n.length;for(nu.lastIndex=0;;){let s=nu.exec(n),a=nu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Xd(t,c===void 0?new ru(o,i,e):new su(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new au(o),Xd(t,h)),t=h}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jv(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zv=37297,Jv=0;function $v(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jd=new De;function Qv(i){Ke._getMatrix(jd,Ke.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Us:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+$v(i.getShaderSource(e),o)}else return s}function ex(i,e){let t=Qv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tx={[Ec]:"Linear",[Cc]:"Reinhard",[Lc]:"Cineon",[Pc]:"ACESFilmic",[kc]:"AgX",[Fc]:"Neutral",[Ic]:"Custom"};function nx(i,e){let t=tx[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new O;function ix(){Ke.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function sx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ax(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ba(i){return i!==""}function Jd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $d(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(ox,lx)}function lx(i,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ou(t)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(cx,ux)}function ux(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ef(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hx={[ca]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function dx(i){return hx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fx={[fs]:"ENVMAP_MODE_REFRACTION"};function px(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mx={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[bd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function gx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mx[i.combine]||"ENVMAP_BLENDING_NONE"}function vx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=dx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=px(t),h=gx(t),d=rx(t),f=sx(s),g=r.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ba).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(x=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Nn?nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),a=ou(a),a=Jd(a,t),a=$d(a,t),o=ou(o),o=Jd(o,t),o=$d(o,t),a=Qd(a),o=Qd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+x+a,S=p+m+o,M=Yd(r,r.VERTEX_SHADER,y),T=Yd(r,r.FRAGMENT_SHADER,S);r.attachShader(g,M),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(L){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(g)||"",k=r.getShaderInfoLog(M)||"",C=r.getShaderInfoLog(T)||"",E=P.trim(),N=k.trim(),G=C.trim(),U=!0,te=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,M,T);else{let H=Zd(r,M,"vertex"),j=Zd(r,T,"fragment");Be("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+E+`
`+H+`
`+j)}else E!==""?Re("WebGLProgram: Program Info Log:",E):(N===""||G==="")&&(te=!1);te&&(L.diagnostics={runnable:U,programLog:E,vertexShader:{log:N,prefix:x},fragmentShader:{log:G,prefix:m}})}r.deleteShader(M),r.deleteShader(T),v=new vs(r,g),_=ax(r,g)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(g,Zv)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var xx=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cu(e),t.set(e,n)),n}},cu=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function bx(i){return i===Qi||i===pa||i===ma}function yx(i,e,t,n,r,s){let a=new Gs,o=new lu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,_,F,L,P,k){let C=L.fog,E=P.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||N,G),te=d[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&Re("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let j=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ie=j!==void 0?j.length:0,ye=0;E.morphAttributes.position!==void 0&&(ye=1),E.morphAttributes.normal!==void 0&&(ye=2),E.morphAttributes.color!==void 0&&(ye=3);let Ie,Q,fe,_e;if(te){let me=ii[te];Ie=me.vertexShader,Q=me.fragmentShader}else{Ie=v.vertexShader,Q=v.fragmentShader;let me=o.getVertexShaderStage(v),et=o.getFragmentShaderStage(v);o.update(v,me,et),fe=me.id,_e=et.id}let Le=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ue=P.isInstancedMesh===!0,ht=P.isBatchedMesh===!0,ke=!!v.map,Qe=!!v.matcap,nt=!!U,We=nt&&U.isPMREMTexture===!0,Nt=!!v.aoMap,Pt=!!v.lightMap,dt=!!v.bumpMap&&v.wireframe===!1,bt=!!v.normalMap,Pn=!!v.displacementMap,It=!!v.emissiveMap,jt=!!v.metalnessMap,Zt=!!v.roughnessMap,hn=v.anisotropy>0,z=v.clearcoat>0,vn=v.diffuseRoughness>0,st=v.dispersion>0,ct=v.retroreflectivity>0,ue=v.iridescence>0,ft=v.sheen>0,Pe=v.transmission>0,Ne=hn&&!!v.anisotropyMap,A=z&&!!v.clearcoatMap,b=z&&!!v.clearcoatNormalMap,D=z&&!!v.clearcoatRoughnessMap,ee=vn&&!!v.diffuseRoughnessMap,Y=ue&&!!v.iridescenceMap,le=ue&&!!v.iridescenceThicknessMap,he=ft&&!!v.sheenColorMap,Z=ft&&!!v.sheenRoughnessMap,J=!!v.specularMap,ce=!!v.specularColorMap,I=!!v.specularIntensityMap,$=Pe&&!!v.transmissionMap,X=Pe&&!!v.thicknessMap,ae=!!v.gradientMap,se=!!v.alphaMap,oe=v.alphaTest>0,Se=!!v.alphaHash,Ge=!!v.extensions,re=Nn;v.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(re=i.toneMapping);let Ee=We?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Oe={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:Q,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:ht,batchingColor:ht&&P._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&P.instanceColor!==null,instancingMorph:Ue&&P.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ke,matcap:Qe,envMap:nt,envMapMode:nt&&U.mapping,envMapPMREM:We,envMapMaxLod:We?Ee.length-1:null,envMapSize:We?Ee[0].width:null,aoMap:Nt,lightMap:Pt,bumpMap:dt,normalMap:bt,displacementMap:Pn,emissiveMap:It,normalMapObjectSpace:bt&&v.normalMapType===wd,normalMapTangentSpace:bt&&v.normalMapType===va,packedNormalMap:bt&&v.normalMapType===va&&bx(v.normalMap.format),metalnessMap:jt,roughnessMap:Zt,anisotropy:hn,anisotropyMap:Ne,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:D,diffuseRoughness:vn,diffuseRoughnessMap:ee,dispersion:st,retroreflection:ct,iridescence:ue,iridescenceMap:Y,iridescenceThicknessMap:le,sheen:ft,sheenColorMap:he,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ce,specularIntensityMap:I,transmission:Pe,transmissionMap:$,thicknessMap:X,gradientMap:ae,opaque:v.transparent===!1&&v.blending===ds&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:oe,alphaHash:Se,combine:v.combine,mapUv:ke&&f(v.map.channel),aoMapUv:Nt&&f(v.aoMap.channel),lightMapUv:Pt&&f(v.lightMap.channel),bumpMapUv:dt&&f(v.bumpMap.channel),normalMapUv:bt&&f(v.normalMap.channel),displacementMapUv:Pn&&f(v.displacementMap.channel),emissiveMapUv:It&&f(v.emissiveMap.channel),metalnessMapUv:jt&&f(v.metalnessMap.channel),roughnessMapUv:Zt&&f(v.roughnessMap.channel),anisotropyMapUv:Ne&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:ce&&f(v.specularColorMap.channel),specularIntensityMapUv:I&&f(v.specularIntensityMap.channel),transmissionMapUv:$&&f(v.transmissionMap.channel),thicknessMapUv:X&&f(v.thicknessMap.channel),alphaMapUv:se&&f(v.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(bt||hn),vertexNormals:!!E.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!E.attributes.uv&&(ke||se),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||E.attributes.normal===void 0&&bt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ye,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:k.filter(me=>me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:ke&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===it,decodeVideoTextureEmissive:It&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===it,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===en,flipSided:v.side===Vt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ge&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&v.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)_.push(F),_.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(m(_,v),p(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function m(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function p(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let _=d[v.type],F;if(_){let L=ii[_];F=Ar.clone(L.uniforms)}else F=v.uniforms;return F}function S(v,_){let F=u.get(_);return F!==void 0?++F.usedTimes:(F=new vx(i,_,v,r),c.push(F),u.set(_,F)),F}function M(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function R(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:R}}function _x(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Sx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,m,p){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=p),e++,y}function l(d,f,g,x,m,p,y){y.reversedDepth===!0&&(m=-m);let S=o(d,f,g,x,m,p);g.transmission>0?n.push(S):g.transparent===!0?r.push(S):t.push(S)}function c(d,f,g,x,m,p){let y=o(d,f,g,x,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||Sx),n.length>1&&n.sort(f||tf),r.length>1&&r.sort(f||tf)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Mx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new nf,i.set(n,[a])):r>=s.length?(a=new nf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new be};break;case"SpotLight":t={position:new O,direction:new O,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Tx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ax=0;function Rx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ex(i){let e=new wx,t=Tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new Fe,a=new Fe;function o(c){let u=0,h=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,S=0,M=0,T=0,R=0,v=0,_=0,F=0,L=0;c.sort(Rx);for(let k=0,C=c.length;k<C;k++){let E=c[k],N=E.color,G=E.intensity,U=E.distance,te=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Qi?te=E.shadow.map.texture:te=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=N.r*G,h+=N.g*G,d+=N.b*G;else if(E.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(E.sh.coefficients[H],G);L++}else if(E.isSunLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,ie=t.get(E);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=te;let ye=j.getViewportCount();for(let Ie=0;Ie<ye;Ie++)n.sunShadowMatrix[x+Ie]=j.getMatrix(Ie),n.sunShadowCascade[x+Ie]=j._cascadeData[Ie];x+=ye,g++}n.sun[f]=H,f++}else if(E.isDirectionalLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,ie=t.get(E);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=E.shadow.matrix,T++}n.directional[m]=H,m++}else if(E.isSpotLight){let H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(N).multiplyScalar(G),H.distance=U,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[y]=H;let j=E.shadow;if(E.map&&(n.spotLightMap[_]=E.map,_++,j.updateMatrices(E),E.castShadow&&F++),n.spotLightMatrix[y]=j.matrix,E.castShadow){let ie=t.get(E);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=te,v++}y++}else if(E.isRectAreaLight){let H=e.get(E);H.color.copy(N).multiplyScalar(G),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=H,S++}else if(E.isPointLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let j=E.shadow,ie=t.get(E);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=te,n.pointShadowMatrix[p]=E.shadow.matrix,R++}n.point[p]=H,p++}else if(E.isHemisphereLight){let H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(G),H.groundColor.copy(E.groundColor).multiplyScalar(G),n.hemi[M]=H,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==S||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==R||P.numSpotShadows!==v||P.numSpotMaps!==_||P.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-F,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=L,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=y,P.rectAreaLength=S,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=R,P.numSpotShadows=v,P.numSpotMaps=_,P.numLightProbes=L,n.version=Ax++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function rf(i){let e=new Ex(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new rf(i),e.set(r,[o])):s>=a.length?(o=new rf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ix=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],kx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],sf=new Fe,xa=new O,iu=new O;function Fx(i,e,t){let n=new Zi,r=new Ce,s=new Ce,a=new at,o=new yo,l=new _o,c={},u=t.maxTextureSize,h={[gn]:Vt,[Vt]:gn,[en]:en},d=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Lx,fragmentShader:Px}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let p=this.type;this.render=function(R,v,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===ed&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ca);let F=i.getRenderTarget(),L=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Pi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let C=p!==this.type;C&&v.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(N=>N.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,N=R.length;E<N;E++){let G=R[E],U=G.shadow;if(U===void 0){Re("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let te=U.getFrameExtents();r.multiply(te),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,U.mapSize.y=s.y));let H=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===hs){if(G.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Gt(r.x,r.y,{format:Qi,type:nn,minFilter:vt,magFilter:vt,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new wi(r.x,r.y,En),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=Si,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=kt,U.map.depthTexture.magFilter=kt}else G.isPointLight?(U.map=new ya(r.x),U.map.depthTexture=new Zs(r.x,Xn)):(U.map=new Gt(r.x,r.y),U.map.depthTexture=new wi(r.x,r.y,Xn)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=Si,this.type===ca?(U.map.depthTexture.compareFunction=H?Wc:Vc,U.map.depthTexture.minFilter=vt,U.map.depthTexture.magFilter=vt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=kt,U.map.depthTexture.magFilter=kt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,_);let ie=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let ye=0;ye<j;ye++){let Ie=U.getCamera(ye);if(G.isPointLight){let Q=U.camera,fe=U.matrix,_e=G.distance||Q.far;_e!==Q.far&&(Q.far=_e,Q.updateProjectionMatrix()),xa.setFromMatrixPosition(G.matrixWorld),Q.position.copy(xa),iu.copy(Q.position),iu.add(Ix[ye]),Q.up.copy(kx[ye]),Q.lookAt(iu),Q.updateMatrixWorld(),fe.makeTranslation(-xa.x,-xa.y,-xa.z),sf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(sf,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(U.map),i.clear());let Q=U.getViewport(ye);a.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),k.viewport(a)}n=U.getFrustum(ye),M(v,_,Ie,G,ie,this.type)}U.isPointLightShadow!==!0&&this.type===hs&&y(U,_),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,L,P)};function y(R,v){let _=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new Gt(r.x,r.y,{format:Qi,type:nn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(v,null,_,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(v,null,_,f,x,null)}function S(R,v,_,F){let L=null,P=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)L=P;else if(L=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=L.uuid,C=v.uuid,E=c[k];E===void 0&&(E={},c[k]=E);let N=E[C];N===void 0&&(N=L.clone(),E[C]=N,v.addEventListener("dispose",T)),L=N}if(L.visible=v.visible,L.wireframe=v.wireframe,F===hs?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:h[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,_.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=i.properties.get(L);k.light=_}return L}function M(R,v,_,F,L,P){if(R.visible===!1)return;if(R.layers.test(L)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&P===hs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let E=e.update(R),N=R.material;if(Array.isArray(N)){let G=E.groups;for(let U=0,te=G.length;U<te;U++){let H=G[U],j=N[H.materialIndex];if(j&&j.visible){let ie=S(R,j,F,P);R.onBeforeShadow(i,R,v,_,E,ie,H),i.renderBufferDirect(_,null,E,ie,R,H),R.onAfterShadow(i,R,v,_,E,ie,H)}}}else if(N.visible){let G=S(R,N,F,P);R.onBeforeShadow(i,R,v,_,E,G,null),i.renderBufferDirect(_,null,E,G,R,null),R.onAfterShadow(i,R,v,_,E,G,null)}}let C=R.children;for(let E=0,N=C.length;E<N;E++)M(C[E],v,_,F,L,P)}function T(R){R.target.removeEventListener("dispose",T);for(let _ in c){let F=c[_],L=R.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function Nx(i,e){function t(){let I=!1,$=new at,X=null,ae=new at(0,0,0,0);return{setMask:function(se){X!==se&&!I&&(i.colorMask(se,se,se,se),X=se)},setLocked:function(se){I=se},setClear:function(se,oe,Se,Ge,re){re===!0&&(se*=Ge,oe*=Ge,Se*=Ge),$.set(se,oe,Se,Ge),ae.equals($)===!1&&(i.clearColor(se,oe,Se,Ge),ae.copy($))},reset:function(){I=!1,X=null,ae.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,X=null,ae=null,se=null;return{setReversed:function(oe){if($!==oe){let Se=e.get("EXT_clip_control");oe?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),$=oe;let Ge=se;se=null,this.setClear(Ge)}},getReversed:function(){return $},setTest:function(oe){oe?ge(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(oe){X!==oe&&!I&&(i.depthMask(oe),X=oe)},setFunc:function(oe){if($&&(oe=Fd[oe]),ae!==oe){switch(oe){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case lo:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=oe}},setLocked:function(oe){I=oe},setClear:function(oe){se!==oe&&(se=oe,$&&(oe=1-oe),i.clearDepth(oe))},reset:function(){I=!1,X=null,ae=null,se=null,$=!1}}}function r(){let I=!1,$=null,X=null,ae=null,se=null,oe=null,Se=null,Ge=null,re=null;return{setTest:function(Ee){I||(Ee?ge(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Ee){$!==Ee&&!I&&(i.stencilMask(Ee),$=Ee)},setFunc:function(Ee,Oe,me){(X!==Ee||ae!==Oe||se!==me)&&(i.stencilFunc(Ee,Oe,me),X=Ee,ae=Oe,se=me)},setOp:function(Ee,Oe,me){(oe!==Ee||Se!==Oe||Ge!==me)&&(i.stencilOp(Ee,Oe,me),oe=Ee,Se=Oe,Ge=me)},setLocked:function(Ee){I=Ee},setClear:function(Ee){re!==Ee&&(i.clearStencil(Ee),re=Ee)},reset:function(){I=!1,$=null,X=null,ae=null,se=null,oe=null,Se=null,Ge=null,re=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,S=null,M=null,T=null,R=null,v=null,_=new be(0,0,0),F=0,L=!1,P=null,k=null,C=null,E=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,te=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=te>=1):H.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=te>=2);let j=null,ie={},ye=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Q=new at().fromArray(ye),fe=new at().fromArray(Ie);function _e(I,$,X,ae){let se=new Uint8Array(4),oe=i.createTexture();i.bindTexture(I,oe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<X;Se++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D($+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return oe}let Le={};Le[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(jr),dt(!1),bt(Sc),ge(i.CULL_FACE),Nt(Pi);function ge(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Ue(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function ht(I,$){return d[I]!==$?(i.bindFramebuffer(I,$),d[I]=$,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=$),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=$),!0):!1}function ke(I,$){let X=g,ae=!1;if(I){X=f.get($),X===void 0&&(X=[],f.set($,X));let se=I.textures;if(X.length!==se.length||X[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Se=se.length;oe<Se;oe++)X[oe]=i.COLOR_ATTACHMENT0+oe;X.length=se.length,ae=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ae=!0);ae&&i.drawBuffers(X)}function Qe(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let nt={[_r]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};nt[rd]=i.MIN,nt[sd]=i.MAX;let We={[ad]:i.ZERO,[od]:i.ONE,[ld]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function Nt(I,$,X,ae,se,oe,Se,Ge,re,Ee){if(I===Pi){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(ge(i.BLEND),m=!0),I!==td){if(I!==p||Ee!==L){if((y!==_r||T!==_r)&&(i.blendEquation(i.FUNC_ADD),y=_r,T=_r),Ee)switch(I){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case At:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",I);break}else switch(I){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case At:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",I);break}S=null,M=null,R=null,v=null,_.set(0,0,0),F=0,p=I,L=Ee}return}se=se||$,oe=oe||X,Se=Se||ae,($!==y||se!==T)&&(i.blendEquationSeparate(nt[$],nt[se]),y=$,T=se),(X!==S||ae!==M||oe!==R||Se!==v)&&(i.blendFuncSeparate(We[X],We[ae],We[oe],We[Se]),S=X,M=ae,R=oe,v=Se),(Ge.equals(_)===!1||re!==F)&&(i.blendColor(Ge.r,Ge.g,Ge.b,re),_.copy(Ge),F=re),p=I,L=!1}function Pt(I,$){I.side===en?Ue(i.CULL_FACE):ge(i.CULL_FACE);let X=I.side===Vt;$&&(X=!X),dt(X),I.blending===ds&&I.transparent===!1?Nt(Pi):Nt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let ae=I.stencilWrite;o.setTest(ae),ae&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),It(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function bt(I){I!==$h?(ge(i.CULL_FACE),I!==k&&(I===Sc?i.cullFace(i.BACK):I===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),k=I}function Pn(I){I!==C&&(U&&i.lineWidth(I),C=I)}function It(I,$,X){I?(ge(i.POLYGON_OFFSET_FILL),(E!==$||N!==X)&&(E=$,N=X,a.getReversed()&&($=-$,X=-X),i.polygonOffset($,X))):Ue(i.POLYGON_OFFSET_FILL)}function jt(I){I?ge(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function Zt(I){I===void 0&&(I=i.TEXTURE0+G-1),j!==I&&(i.activeTexture(I),j=I)}function hn(I,$,X){X===void 0&&(j===null?X=i.TEXTURE0+G-1:X=j);let ae=ie[X];ae===void 0&&(ae={type:void 0,texture:void 0},ie[X]=ae),(ae.type!==I||ae.texture!==$)&&(j!==X&&(i.activeTexture(X),j=X),i.bindTexture(I,$||Le[I]),ae.type=I,ae.texture=$)}function z(){let I=ie[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function vn(){try{i.compressedTexImage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function ct(){try{i.texSubImage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function ue(){try{i.texSubImage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function Ne(){try{i.texStorage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function A(){try{i.texStorage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){Be("WebGLState:",I)}}function D(){try{i.texImage3D(...arguments)}catch(I){Be("WebGLState:",I)}}function ee(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function Y(I,$){h[I]!==$&&(i.pixelStorei(I,$),h[I]=$)}function le(I){Q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function he(I){fe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),fe.copy(I))}function Z(I,$){let X=c.get($);X===void 0&&(X=new WeakMap,c.set($,X));let ae=X.get(I);ae===void 0&&(ae=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ae,ae),X.set(I,ae))}function J(I,$,X){let se=c.get($).get(I);l[se]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,X),l[se]=X)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,ie={},d={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,S=null,M=null,T=null,R=null,v=null,_=new be(0,0,0),F=0,L=!1,P=null,k=null,C=null,E=null,N=null,Q.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Ue,bindFramebuffer:ht,drawBuffers:ke,useProgram:Qe,setBlending:Nt,setMaterial:Pt,setFlipSided:dt,setCullFace:bt,setLineWidth:Pn,setPolygonOffset:It,setScissorTest:jt,activeTexture:Zt,bindTexture:hn,unbindTexture:z,compressedTexImage2D:vn,compressedTexImage3D:st,texImage2D:b,texImage3D:D,pixelStorei:Y,getParameter:ee,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ne,texStorage3D:A,texSubImage2D:ct,texSubImage3D:ue,compressedTexSubImage2D:ft,compressedTexSubImage3D:Pe,scissor:le,viewport:he,reset:ce}}function Bx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return m?new OffscreenCanvas(A,b):$r("canvas")}function y(A,b,D){let ee=1,Y=Ne(A);if((Y.width>D||Y.height>D)&&(ee=D/Math.max(Y.width,Y.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let le=Math.floor(ee*Y.width),he=Math.floor(ee*Y.height);d===void 0&&(d=p(le,he));let Z=b?p(le,he):d;return Z.width=le,Z.height=he,Z.getContext("2d").drawImage(A,0,0,le,he),Re("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+le+"x"+he+")."),Z}else return"data"in A&&Re("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function S(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(A,b,D,ee,Y,le=!1){if(A!==null){if(i[A]!==void 0)return i[A];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(D===i.FLOAT&&(Z=i.R32F),D===i.HALF_FLOAT&&(Z=i.R16F),D===i.UNSIGNED_BYTE&&(Z=i.R8),D===i.UNSIGNED_SHORT&&he&&(Z=he.R16_EXT),D===i.SHORT&&he&&(Z=he.R16_SNORM_EXT)),b===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Z=i.R8UI),D===i.UNSIGNED_SHORT&&(Z=i.R16UI),D===i.UNSIGNED_INT&&(Z=i.R32UI),D===i.BYTE&&(Z=i.R8I),D===i.SHORT&&(Z=i.R16I),D===i.INT&&(Z=i.R32I)),b===i.RG&&(D===i.FLOAT&&(Z=i.RG32F),D===i.HALF_FLOAT&&(Z=i.RG16F),D===i.UNSIGNED_BYTE&&(Z=i.RG8),D===i.UNSIGNED_SHORT&&he&&(Z=he.RG16_EXT),D===i.SHORT&&he&&(Z=he.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Z=i.RG8UI),D===i.UNSIGNED_SHORT&&(Z=i.RG16UI),D===i.UNSIGNED_INT&&(Z=i.RG32UI),D===i.BYTE&&(Z=i.RG8I),D===i.SHORT&&(Z=i.RG16I),D===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),D===i.UNSIGNED_INT&&(Z=i.RGB32UI),D===i.BYTE&&(Z=i.RGB8I),D===i.SHORT&&(Z=i.RGB16I),D===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),D===i.UNSIGNED_INT&&(Z=i.RGBA32UI),D===i.BYTE&&(Z=i.RGBA8I),D===i.SHORT&&(Z=i.RGBA16I),D===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(D===i.UNSIGNED_SHORT&&he&&(Z=he.RGB16_EXT),D===i.SHORT&&he&&(Z=he.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let J=le?Us:Ke.getTransfer(Y);D===i.FLOAT&&(Z=i.RGBA32F),D===i.HALF_FLOAT&&(Z=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Z=J===it?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&he&&(Z=he.RGBA16_EXT),D===i.SHORT&&he&&(Z=he.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(A,b){let D;return A?b===null||b===Xn||b===wr?D=i.DEPTH24_STENCIL8:b===En?D=i.DEPTH32F_STENCIL8:b===ms&&(D=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xn||b===wr?D=i.DEPTH_COMPONENT24:b===En?D=i.DEPTH_COMPONENT32F:b===ms&&(D=i.DEPTH_COMPONENT16),D}function _(A,b){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==kt&&A.minFilter!==vt?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function F(A){let b=new WeakRef(A);n.get(A).__ref=b,g.add(b),x.register(A,b,b)}function L(A){let b=n.get(A).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function P(A){C(A.target)}function k(A){E(A.target)}function C(A){A.removeEventListener("dispose",P),L(A),G(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function E(A){A.removeEventListener("dispose",k),L(A),te(A)}function N(){for(let A of g){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?E(b):C(b))}g.clear(),h.clear()}function G(A){let b=n.get(A);if(b.__webglInit===void 0)return;let D=A.source,ee=f.get(D);if(ee){let Y=ee[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&U(A),Object.keys(ee).length===0&&f.delete(D)}n.remove(A)}function U(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let D=A.source,ee=f.get(D);delete ee[b.__cacheKey],a.memory.textures--}function te(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let D=A.depthTexture;if(D&&D.renderTarget===A&&C(D),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let le=0;le<b.__webglFramebuffer[Y].length;le++)i.deleteFramebuffer(b.__webglFramebuffer[Y][le]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=A.textures;for(let Y=0,le=ee.length;Y<le;Y++){let he=n.get(ee[Y]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(ee[Y])}n.remove(A)}let H=0;function j(){H=0}function ie(){return H}function ye(A){H=A}function Ie(){let A=H;return A>=r.maxTextures&&Re("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,A}function Q(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function fe(A,b){let D=n.get(A);if(A.isVideoTexture&&ft(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&D.__version!==A.version){let ee=A.image;if(ee===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(D,A,b);return}}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+b)}function _e(A,b){let D=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){Pt(D,A,b);return}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+b)}function Le(A,b){let D=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){Pt(D,A,b);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+b)}function ge(A,b){let D=n.get(A);if(A.version>0&&D.__version!==A.version){dt(D,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+b)}let Ue={[Xi]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},ht={[kt]:i.NEAREST,[Io]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[ps]:i.LINEAR_MIPMAP_NEAREST,[tn]:i.LINEAR_MIPMAP_LINEAR},ke={[Ad]:i.NEVER,[Kc]:i.ALWAYS,[Rd]:i.LESS,[Vc]:i.LEQUAL,[Ed]:i.EQUAL,[Wc]:i.GEQUAL,[Cd]:i.GREATER,[Ld]:i.NOTEQUAL};function Qe(A,b){if(b.type===En&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===vt||b.magFilter===ps||b.magFilter===Mr||b.magFilter===tn||b.minFilter===vt||b.minFilter===ps||b.minFilter===Mr||b.minFilter===tn)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ue[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ue[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ue[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ht[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ke[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==Mr&&b.minFilter!==tn||b.type===En&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function nt(A,b){let D=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",P),F(b));let ee=b.source,Y=f.get(ee);Y===void 0&&(Y={},f.set(ee,Y));let le=Q(b);if(le!==A.__cacheKey){Y[le]===void 0&&(Y[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),Y[le].usedTimes++;let he=Y[A.__cacheKey];he!==void 0&&(Y[A.__cacheKey].usedTimes--,he.usedTimes===0&&U(b)),A.__cacheKey=le,A.__webglTexture=Y[le].texture}return D}function We(A,b,D){return Math.floor(Math.floor(A/D)/b)}function Nt(A,b,D,ee){let le=A.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,D,ee,b.data);else{le.sort((I,$)=>I.start-$.start);let he=0;for(let I=1;I<le.length;I++){let $=le[he],X=le[I],ae=$.start+$.count,se=We(X.start,b.width,4),oe=We($.start,b.width,4);X.start<=ae+1&&se===oe&&We(X.start+X.count-1,b.width,4)===se?$.count=Math.max($.count,X.start+X.count-$.start):(++he,le[he]=X)}le.length=he+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,$=le.length;I<$;I++){let X=le[I],ae=Math.floor(X.start/4),se=Math.ceil(X.count/4),oe=ae%b.width,Se=Math.floor(ae/b.width),Ge=se,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,oe,Se,Ge,re,D,ee,b.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Pt(A,b,D){let ee=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=i.TEXTURE_3D);let Y=nt(A,b),le=b.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+D);let he=n.get(le);if(le.version!==he.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let re=Ke.getPrimaries(Ke.workingColorSpace),Ee=b.colorSpace===ki?null:Ke.getPrimaries(b.colorSpace),Oe=b.colorSpace===ki||re===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=y(b.image,!1,r.maxTextureSize);J=Pe(b,J);let ce=s.convert(b.format,b.colorSpace),I=s.convert(b.type),$=R(b.internalFormat,ce,I,b.normalized,b.colorSpace,b.isVideoTexture);Qe(ee,b);let X,ae=b.mipmaps,se=b.isVideoTexture!==!0,oe=he.__version===void 0||Y===!0,Se=le.dataReady,Ge=_(b,J);if(b.isDepthTexture)$=v(b.format===Ii,b.type),oe&&(se?t.texStorage2D(i.TEXTURE_2D,1,$,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,ce,I,null));else if(b.isDataTexture)if(ae.length>0){se&&oe&&t.texStorage2D(i.TEXTURE_2D,Ge,$,ae[0].width,ae[0].height);for(let re=0,Ee=ae.length;re<Ee;re++)X=ae[re],se?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,X.width,X.height,ce,I,X.data):t.texImage2D(i.TEXTURE_2D,re,$,X.width,X.height,0,ce,I,X.data);b.generateMipmaps=!1}else se?(oe&&t.texStorage2D(i.TEXTURE_2D,Ge,$,J.width,J.height),Se&&Nt(b,J,ce,I)):t.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,ce,I,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){se&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,$,ae[0].width,ae[0].height,J.depth);for(let re=0,Ee=ae.length;re<Ee;re++)if(X=ae[re],b.format!==Mn)if(ce!==null)if(se){if(Se)if(b.layerUpdates.size>0){let Oe=tu(X.width,X.height,b.format,b.type);for(let me of b.layerUpdates){let et=X.data.subarray(me*Oe/X.data.BYTES_PER_ELEMENT,(me+1)*Oe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,me,X.width,X.height,1,ce,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,J.depth,ce,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,$,X.width,X.height,J.depth,0,X.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,J.depth,ce,I,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,$,X.width,X.height,J.depth,0,ce,I,X.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{se&&oe&&t.texStorage2D(i.TEXTURE_2D,Ge,$,ae[0].width,ae[0].height);for(let re=0,Ee=ae.length;re<Ee;re++)X=ae[re],b.format!==Mn?ce!==null?se?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,X.width,X.height,ce,X.data):t.compressedTexImage2D(i.TEXTURE_2D,re,$,X.width,X.height,0,X.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,X.width,X.height,ce,I,X.data):t.texImage2D(i.TEXTURE_2D,re,$,X.width,X.height,0,ce,I,X.data)}else if(b.isDataArrayTexture)if(se){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,$,J.width,J.height,J.depth),Se)if(b.layerUpdates.size>0){let re=tu(J.width,J.height,b.format,b.type);for(let Ee of b.layerUpdates){let Oe=J.data.subarray(Ee*re/J.data.BYTES_PER_ELEMENT,(Ee+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,J.width,J.height,1,ce,I,Oe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,I,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,ce,I,J.data);else if(b.isData3DTexture)se?(oe&&t.texStorage3D(i.TEXTURE_3D,Ge,$,J.width,J.height,J.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,I,J.data)):t.texImage3D(i.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,ce,I,J.data);else if(b.isFramebufferTexture){if(oe)if(se)t.texStorage2D(i.TEXTURE_2D,Ge,$,J.width,J.height);else{let re=J.width,Ee=J.height;for(let Oe=0;Oe<Ge;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,$,re,Ee,0,ce,I,null),re>>=1,Ee>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),J.parentNode!==re){re.appendChild(J),h.add(b),re.onpaint=Ee=>{let Oe=Ee.changedElements;for(let me of h)Oe.includes(me.image)&&(me.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Oe=i.RGBA,me=i.RGBA,et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Oe,me,et,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(se&&oe){let re=Ne(ae[0]);t.texStorage2D(i.TEXTURE_2D,Ge,$,re.width,re.height)}for(let re=0,Ee=ae.length;re<Ee;re++)X=ae[re],se?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ce,I,X):t.texImage2D(i.TEXTURE_2D,re,$,ce,I,X);b.generateMipmaps=!1}else if(se){if(oe){let re=Ne(J);t.texStorage2D(i.TEXTURE_2D,Ge,$,re.width,re.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,I,J)}else t.texImage2D(i.TEXTURE_2D,0,$,ce,I,J);S(b)&&b.mipmapsAutoUpdate===!0&&M(ee),he.__version=le.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function dt(A,b,D){if(b.image.length!==6)return;let ee=nt(A,b),Y=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+D);let le=n.get(Y);if(Y.version!==le.__version||ee===!0){t.activeTexture(i.TEXTURE0+D);let he=Ke.getPrimaries(Ke.workingColorSpace),Z=b.colorSpace===ki?null:Ke.getPrimaries(b.colorSpace),J=b.colorSpace===ki||he===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,$=[];for(let me=0;me<6;me++)!ce&&!I?$[me]=y(b.image[me],!0,r.maxCubemapSize):$[me]=I?b.image[me].image:b.image[me],$[me]=Pe(b,$[me]);let X=$[0],ae=s.convert(b.format,b.colorSpace),se=s.convert(b.type),oe=R(b.internalFormat,ae,se,b.normalized,b.colorSpace),Se=b.isVideoTexture!==!0,Ge=le.__version===void 0||ee===!0,re=Y.dataReady,Ee=_(b,X);Qe(i.TEXTURE_CUBE_MAP,b);let Oe;if(b.isDepthTexture){if(oe=v(b.format===Ii,b.type),Ge)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,X.width,X.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,X.width,X.height,0,ae,se,null)}else if(ce){Se&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,oe,X.width,X.height);for(let me=0;me<6;me++){Oe=$[me].mipmaps;for(let et=0;et<Oe.length;et++){let wt=Oe[et];b.format!==Mn?ae!==null?Se?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,et,0,0,wt.width,wt.height,ae,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,et,oe,wt.width,wt.height,0,wt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,et,0,0,wt.width,wt.height,ae,se,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,et,oe,wt.width,wt.height,0,ae,se,wt.data)}}}else{if(Oe=b.mipmaps,Se&&Ge){Oe.length>0&&Ee++;let me=Ne($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,oe,me.width,me.height)}for(let me=0;me<6;me++)if(I){Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,$[me].width,$[me].height,ae,se,$[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,$[me].width,$[me].height,0,ae,se,$[me].data);for(let et=0;et<Oe.length;et++){let Gn=Oe[et].image[me].image;Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,et+1,0,0,Gn.width,Gn.height,ae,se,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,et+1,oe,Gn.width,Gn.height,0,ae,se,Gn.data)}}else{Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ae,se,$[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,ae,se,$[me]);for(let et=0;et<Oe.length;et++){let wt=Oe[et];Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,et+1,0,0,ae,se,wt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,et+1,oe,ae,se,wt.image[me])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),le.__version=Y.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function bt(A,b,D,ee,Y,le){let he=s.convert(D.format,D.colorSpace),Z=s.convert(D.type),J=R(D.internalFormat,he,Z,D.normalized,D.colorSpace),ce=n.get(b),I=n.get(D);if(I.__renderTarget=b,!ce.__hasExternalTextures){let $=Math.max(1,b.width>>le),X=Math.max(1,b.height>>le);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,le,J,$,X,b.depth,0,he,Z,null):t.texImage2D(Y,le,J,$,X,0,he,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Y,I.__webglTexture,0,ct(b)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,Y,I.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(A,b,D){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let ee=b.depthTexture,Y=ee&&ee.isDepthTexture?ee.type:null,le=v(b.stencilBuffer,Y),he=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(b),le,b.width,b.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(b),le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,A)}else{let ee=b.textures;for(let Y=0;Y<ee.length;Y++){let le=ee[Y],he=s.convert(le.format,le.colorSpace),Z=s.convert(le.type),J=R(le.internalFormat,he,Z,le.normalized,le.colorSpace);ue(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(b),J,b.width,b.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(A,b,D){let ee=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(b.depthTexture);Y.__renderTarget=b;let le=ee?b.depthTexture.image[0]:b.depthTexture.image;(!Y.__webglTexture||le.width!==b.width||le.height!==b.height)&&(le.width=b.width,le.height=b.height,b.depthTexture.needsUpdate=!0),ee?ge(b.depthTexture,0):fe(b.depthTexture,0);let he=Y.__webglTexture,Z=ct(b),J=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,ce=b.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Si)ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else if(b.depthTexture.format===Ii)ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(A){let b=n.get(A),D=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",Y)};ee.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=ee}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(D)for(let ee=0;ee<6;ee++)It(b.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?It(b.__webglFramebuffer[0],A,0):It(b.__webglFramebuffer,A,0);else if(D){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=i.createRenderbuffer(),Pn(b.__webglDepthbuffer[ee],A,!1);else{let Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,le)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Pn(b.__webglDepthbuffer,A,!1);else{let Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(A,b,D){let ee=n.get(A);b!==void 0&&bt(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&jt(A)}function hn(A){let b=A.texture,D=n.get(A),ee=n.get(b);A.addEventListener("dispose",k),F(A);let Y=A.textures,le=A.isWebGLCubeRenderTarget===!0,he=Y.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=b.version,a.memory.textures++),le){D.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){D.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)D.__webglFramebuffer[Z][J]=i.createFramebuffer()}else D.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){D.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)D.__webglFramebuffer[Z]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(he)for(let Z=0,J=Y.length;Z<J;Z++){let ce=n.get(Y[Z]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ue(A)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Z=0;Z<Y.length;Z++){let J=Y[Z];D.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[Z]);let ce=s.convert(J.format,J.colorSpace),I=s.convert(J.type),$=R(J.internalFormat,ce,I,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),X=ct(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,D.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Pn(D.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)bt(D.__webglFramebuffer[Z][J],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else bt(D.__webglFramebuffer[Z],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Z=0,J=Y.length;Z<J;Z++){let ce=Y[Z],I=n.get(ce),$=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,I.__webglTexture),Qe($,ce),bt(D.__webglFramebuffer,A,ce,i.COLOR_ATTACHMENT0+Z,$,0),S(ce)&&M($)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ee.__webglTexture),Qe(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)bt(D.__webglFramebuffer[J],A,b,i.COLOR_ATTACHMENT0,Z,J);else bt(D.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Z,0);S(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&jt(A)}function z(A){let b=A.textures;for(let D=0,ee=b.length;D<ee;D++){let Y=b[D];if(S(Y)&&Y.mipmapsAutoUpdate===!0){let le=T(A),he=n.get(Y).__webglTexture;t.bindTexture(le,he),M(le),t.unbindTexture()}}}let vn=[];function st(A){if(A.samples>0){if(ue(A)===!1){let b=A.textures,D=A.width,ee=A.height,Y=i.COLOR_BUFFER_BIT,le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(A),Z=b.length>1;if(Z)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let I=n.get(b[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,D,ee,0,0,D,ee,Y,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+ce),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&vn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let I=n.get(b[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ct(A){return Math.min(r.maxSamples,A.samples)}function ue(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ft(A){let b=a.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Pe(A,b){let D=A.colorSpace,ee=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||D!==Qt&&D!==ki&&(Ke.getTransfer(D)===it?(ee!==Mn||Y!==Sn)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",D)),b}function Ne(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=ye,this.setTexture2D=fe,this.setTexture2DArray=_e,this.setTexture3D=Le,this.setTextureCube=ge,this.rebindTextures=Zt,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ue,this.dispose=N}function Dx(i,e){function t(n,r=ki){let s,a=Ke.getTransfer(r);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===Mn)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===ua||n===ha||n===da||n===fa)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Go||n===Ho||n===Vo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Ko||n===qo||n===Xo||n===Yo||n===pa||n===jo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wo||n===Ko)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xo)return s.COMPRESSED_R11_EAC;if(n===Yo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return s.COMPRESSED_RG11_EAC;if(n===jo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zo||n===Jo||n===$o||n===Qo||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Zo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===hl||n===dl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ul)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===ma||n===ml)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Js(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:Ux,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends $n{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new uu,p={},y=t.getContextAttributes(),S=null,M=null,T=[],R=[],v=new Ce,_=null,F=null,L=new $t;L.viewport=new at;let P=new $t;P.viewport=new at;let k=[L,P],C=new Co,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let fe=T[Q];return fe===void 0&&(fe=new ts,T[Q]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Q){let fe=T[Q];return fe===void 0&&(fe=new ts,T[Q]=fe),fe.getGripSpace()},this.getHand=function(Q){let fe=T[Q];return fe===void 0&&(fe=new ts,T[Q]=fe),fe.getHandSpace()};function G(Q){let fe=R.indexOf(Q.inputSource);if(fe===-1)return;let _e=T[fe];_e!==void 0&&(_e.update(Q.inputSource,Q.frame,c||a),_e.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",te);for(let Q=0;Q<T.length;Q++){let fe=R[Q];fe!==null&&(R[Q]=null,T[Q].disconnect(fe))}E=null,N=null,m.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(S),f=null,d=null,h=null,r=null,M=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),F!==null){let Q=F.camera;Q.fov=F.fov,Q.zoom=F.zoom,Q.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",U),r.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Ii:Si,Le=y.stencil?wr:Xn);let Ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Gt(d.textureWidth,d.textureHeight,{format:Mn,type:Sn,depthTexture:new wi(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,_e),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Gt(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ie.setContext(r),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(Q){for(let fe=0;fe<Q.removed.length;fe++){let _e=Q.removed[fe],Le=R.indexOf(_e);Le>=0&&(R[Le]=null,T[Le].disconnect(_e))}for(let fe=0;fe<Q.added.length;fe++){let _e=Q.added[fe],Le=R.indexOf(_e);if(Le===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=R.length){R.push(_e),Le=Ue;break}else if(R[Ue]===null){R[Ue]=_e,Le=Ue;break}if(Le===-1)break}let ge=T[Le];ge&&ge.connect(_e)}}function H(Q,fe){fe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(fe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let fe=Q.near,_e=Q.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),C.near=P.near=L.near=fe,C.far=P.far=L.far=_e,(E!==C.near||N!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),E=C.near,N=C.far),C.layers.mask=Q.layers.mask|6,L.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;let Le=Q.parent,ge=C.cameras;H(C,Le);for(let Ue=0;Ue<ge.length;Ue++)H(ge[Ue],Le);C.projectionMatrix.copy(L.projectionMatrix),C.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&Q.isPerspectiveCamera&&(F={camera:Q,fov:Q.fov,zoom:Q.zoom}),j(Q,C,Le)};function j(Q,fe,_e){_e===null?Q.matrix.copy(fe.matrixWorld):(Q.matrix.copy(_e.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(fe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(fe.projectionMatrix),Q.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=pr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Q){return p[Q]};let ie=null;function ye(Q,fe){if(u=fe.getViewerPose(c||a),g=fe,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Le=!1;_e.length!==C.cameras.length&&(C.cameras.length=0,Le=!0);for(let ke=0;ke<_e.length;ke++){let Qe=_e[ke],nt=null;if(f!==null)nt=f.getViewport(Qe);else{let Nt=h.getViewSubImage(d,Qe);nt=Nt.viewport,ke===0&&(e.setRenderTargetTextures(M,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(M))}let We=k[ke];We===void 0&&(We=new $t,We.layers.enable(ke),We.viewport=new at,k[ke]=We),We.matrix.fromArray(Qe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Qe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(nt.x,nt.y,nt.width,nt.height),ke===0&&(C.matrix.copy(We.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Le===!0&&C.cameras.push(We)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let ke=h.getDepthInformation(_e[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,r.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let ke=0;ke<_e.length;ke++){let Qe=_e[ke].camera;if(Qe){let nt=p[Qe];nt||(nt=new Js,p[Qe]=nt);let We=h.getCameraImage(Qe);nt.sourceTexture=We}}}}for(let _e=0;_e<T.length;_e++){let Le=R[_e],ge=T[_e];Le!==null&&ge!==void 0&&ge.update(Le,fe,c||a)}ie&&ie(Q,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Ie=new af;Ie.setAnimationLoop(ye),this.setAnimationLoop=function(Q){ie=Q},this.dispose=function(){}}},Ox=new Fe,gf=new De;gf.set(-1,0,0,0,1,0,0,0,1);function Gx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$c(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Hx(i,e,t,n){let r={},s={};function a(y,S){let M=S.program;n.uniformBlockBinding(y,M,r[y.id])}function o(y,S){let M=r[y.id];M===void 0&&(g(y),M=l(y),r[y.id]=M,y.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(y,T);let R=e.render.frame;s[y.id]!==R&&(c(y),s[y.id]=R)}function l(y){let S=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=r[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,v=M.length;R<v;R++){let _=M[R];if(Array.isArray(_))for(let F=0,L=_.length;F<L;F++)u(_[F],R,F,T);else u(_,R,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,S,M,T){if(d(y,S,M,T)===!0){let R=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let F=0;F<v.length;F++){let L=v[F],P=x(L,!0);h(L,y.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}function h(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function d(y,S,M,T){let R=y.value,v=S+"_"+M;if(Array.isArray(R)){T[v]===void 0&&(T[v]=[]);let _=T[v],F=!1;for(let L=0;L<R.length;L++)f(R[L],_,L)===!0&&(F=!0);return F}return f(R,T,v)}function f(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let T=S[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let S=y.uniforms,M=0,T=16;for(let v=0,_=S.length;v<_;v++){let F=Array.isArray(S[v])?S[v]:[S[v]];for(let L=0,P=F.length;L<P;L++){let k=F[L],C=Array.isArray(k.value)?k.value:[k.value],E=Array.isArray(S[v])||Array.isArray(k.value),N=M;for(let U=0,te=C.length;U<te;U++){let H=C[U],j=x(H,E),ie=M%T,ye=ie%j.boundary,Ie=ie+ye;M+=ye,Ie!==0&&T-Ie<j.storage&&(M+=T-Ie),U===0&&(N=M),M+=j.storage}let G=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new G((M-N)/Float32Array.BYTES_PER_ELEMENT),k.__offset=N}}let R=M%T;return R>0&&(M+=T-R),y.__size=M,y.__cache={},this}function x(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:p}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Wx(){return ni===null&&(ni=new ji(Vx,16,16,Qi,nn),ni.name="DFG_LUT",ni.minFilter=vt,ni.magFilter=vt,ni.wrapS=kn,ni.wrapT=kn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var _l=class{constructor(e={}){let{canvas:t=Pd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,m=new Set([zo,Uo,Do]),p=new Set([Sn,Xn,ms,wr,Fo,No]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,R=null,v=[],_=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,P=!1,k=null,C=null,E=null,N=null;this._outputColorSpace=Ot;let G=0,U=0,te=null,H=-1,j=null,ie=new at,ye=new at,Ie=null,Q=new be(0),fe=0,_e=t.width,Le=t.height,ge=1,Ue=null,ht=null,ke=new at(0,0,_e,Le),Qe=new at(0,0,_e,Le),nt=!1,We=new Zi,Nt=new go,Pt=!1,dt=!1,bt=new Fe,Pn=new O,It=new at,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function hn(){return te===null?ge:1}let z=n;function vn(w,B){return t.getContext(w,B)}let st,ct,ue,ft,Pe,Ne,A,b,D,ee,Y,le,he,Z,J,ce,I,$,X,ae,se,oe,Se;try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",me,!1),z===null){let B="webgl2";if(z=vn(B,w),z===null)throw vn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(w){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Be("WebGLRenderer: "+w.message),w}function Ge(){st=new tv(z),st.init(),se=new Dx(z,st),ct=new Wg(z,st,e,se),ue=new Nx(z,st),ct.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),C=z.createFramebuffer(),E=z.createFramebuffer(),N=z.createFramebuffer(),ft=new rv(z),Pe=new _x,Ne=new Bx(z,st,ue,Pe,ct,se,ft),A=new ev(L),b=new a0(z),oe=new Hg(z,b),D=new nv(z,b,ft,oe),ee=new av(z,D,b,oe,ft),$=new sv(z,ct,Ne),J=new Kg(Pe),Y=new yx(L,A,st,ct,oe,J),le=new Gx(L,Pe),he=new Mx,Z=new Cx(st),I=new Gg(L,A,ue,ee,g,l),ce=new Fx(L,ee,ct),Se=new Hx(z,ft,ct,ue),X=new Vg(z,st,ft),ae=new iv(z,st,ft),ft.programs=Y.programs,L.capabilities=ct,L.extensions=st,L.properties=Pe,L.renderLists=he,L.shadowMap=ce,L.state=ue,L.info=ft}x!==Sn&&(F=new lv(x,t.width,t.height,o,r,s));let re=new hu(L,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(_e,Le,!1))},this.getSize=function(w){return w.set(_e,Le)},this.setSize=function(w,B,q=!0){if(re.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=w,Le=B,t.width=Math.floor(w*ge),t.height=Math.floor(B*ge),q===!0&&(t.style.width=w+"px",t.style.height=B+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(_e*ge,Le*ge).floor()},this.setDrawingBufferSize=function(w,B,q){_e=w,Le=B,ge=q,t.width=Math.floor(w*q),t.height=Math.floor(B*q),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(x===Sn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(ke)},this.setViewport=function(w,B,q,V){w.isVector4?ke.set(w.x,w.y,w.z,w.w):ke.set(w,B,q,V),ue.viewport(ie.copy(ke).multiplyScalar(hn()).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,B,q,V){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,B,q,V),ue.scissor(ye.copy(Qe).multiplyScalar(hn()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(w){ue.setScissorTest(nt=w)},this.setOpaqueSort=function(w){Ue=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,q=!0){let V=0;if(w){let K=!1;if(te!==null){let pe=te.texture.format;K=m.has(pe)}if(K){let pe=te.texture.type,Me=p.has(pe),de=I.getClearColor(),xe=I.getClearAlpha(),Ae=de.r,ze=de.g,Ye=de.b;Me?(y[0]=Ae,y[1]=ze,y[2]=Ye,y[3]=xe,z.clearBufferuiv(z.COLOR,0,y)):(S[0]=Ae,S[1]=ze,S[2]=Ye,S[3]=xe,z.clearBufferiv(z.COLOR,0,S))}else V|=z.COLOR_BUFFER_BIT}B&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),I.dispose(),he.dispose(),Z.dispose(),Ne.dispose(),Pe.dispose(),A.dispose(),ee.dispose(),D.dispose(),oe.dispose(),Se.dispose(),Y.dispose(),re.dispose(),re.removeEventListener("sessionstart",Ir),re.removeEventListener("sessionend",ih),rr.stop()};function Ee(w){w.preventDefault(),zs("WebGLRenderer: Context Lost."),P=!0}function Oe(){zs("WebGLRenderer: Context Restored."),P=!1;let w=ft.autoReset,B=ce.enabled,q=ce.autoUpdate,V=ce.needsUpdate,K=ce.type;Ge(),ft.autoReset=w,ce.enabled=B,ce.autoUpdate=q,ce.needsUpdate=V,ce.type=K}function me(w){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){let B=w.target;B.removeEventListener("dispose",et),wt(B)}function wt(w){Gn(w),Pe.remove(w)}function Gn(w){let B=Pe.get(w).programs;B!==void 0&&(B.forEach(function(q){Y.releaseProgram(q)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,q,V,K,pe){B===null&&(B=jt);let Me=K.isMesh&&K.matrixWorld.determinantAffine()<0,de=Qf(w,B,q,V,K);ue.setMaterial(V,Me);let xe=q.index,Ae=1;if(V.wireframe===!0){if(xe=D.getWireframeAttribute(q),xe===void 0)return;Ae=2}let ze=q.drawRange,Ye=q.attributes.position,we=ze.start*Ae,je=(ze.start+ze.count)*Ae;pe!==null&&(we=Math.max(we,pe.start*Ae),je=Math.min(je,(pe.start+pe.count)*Ae)),xe!==null?(we=Math.max(we,0),je=Math.min(je,xe.count)):Ye!=null&&(we=Math.max(we,0),je=Math.min(je,Ye.count));let Bt=je-we;if(Bt<0||Bt===1/0)return;oe.setup(K,V,de,q,xe);let gt,pt=X;if(xe!==null&&(gt=b.get(xe),pt=ae,pt.setIndex(gt)),K.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*hn()),pt.setMode(z.LINES)):pt.setMode(z.TRIANGLES);else if(K.isLine){let sn=V.linewidth;sn===void 0&&(sn=1),ue.setLineWidth(sn*hn()),K.isLineSegments?pt.setMode(z.LINES):K.isLineLoop?pt.setMode(z.LINE_LOOP):pt.setMode(z.LINE_STRIP)}else K.isPoints?pt.setMode(z.POINTS):K.isSprite&&pt.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(st.get("WEBGL_multi_draw"))pt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let sn=K._multiDrawStarts,Te=K._multiDrawCounts,dn=K._multiDrawCount,tt=xe?b.get(xe).bytesPerElement:1,sr=Pe.get(V).currentProgram.getUniforms();for(let an=0;an<dn;an++)sr.setValue(z,"_gl_DrawID",an),pt.render(sn[an]/tt,Te[an])}else if(K.isInstancedMesh)pt.renderInstances(we,Bt,K.count);else if(q.isInstancedBufferGeometry){let sn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,sn);pt.renderInstances(we,Bt,Te)}else pt.render(we,Bt)};function di(w,B,q,V){k!==null&&w.isNodeMaterial&&k.setObject(V,w),Pt===!0&&J.setState(w,q,!1),w.transparent===!0&&w.side===en&&w.forceSinglePass===!1?(w.side=Vt,w.needsUpdate=!0,As(w,B,V),w.side=gn,w.needsUpdate=!0,As(w,B,V),w.side=en):As(w,B,V)}this.compile=function(w,B,q=null){q===null&&(q=w),k!==null&&k.renderStart(w,B,q),R=Z.get(q),R.init(B),_.push(R),q.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),w!==q&&w.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),R.setupLights(),k!==null&&k.updateLights(R.state.lightsArray),dt=this.localClippingEnabled,Pt=J.init(this.clippingPlanes,dt),Pt===!0&&J.setGlobalState(this.clippingPlanes,B),k!==null&&ce.render(R.state.shadowsArray,q,B);let V=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let pe=K.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let de=pe[Me];di(de,q,B,K),V.add(de)}else di(pe,q,B,K),V.add(pe)}),R=_.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(w,B,q=null){let V=this.compile(w,B,q);return new Promise(K=>{function pe(){if(V.forEach(function(Me){let xe=Pe.get(Me).currentProgram;(xe===void 0||xe.isReady())&&V.delete(Me)}),V.size===0){K(w);return}setTimeout(pe,10)}st.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ui=null;function fi(w){Ui&&Ui(w)}function Ir(){rr.stop()}function ih(){rr.start()}let rr=new af;rr.setAnimationLoop(fi),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(w){Ui=w,re.setAnimationLoop(w),w===null?rr.stop():rr.start()},re.addEventListener("sessionstart",Ir),re.addEventListener("sessionend",ih),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(w,B);let q=re.enabled===!0&&re.isPresenting===!0,V=F!==null&&(te===null||q)&&F.begin(L,te);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(B),B=re.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,B,te),R=Z.get(w,_.length),R.init(B),R.state.textureUnits=Ne.getTextureUnits(),_.push(R),bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Nt.setFromArrayCamera(B):We.setFromProjectionMatrix(bt,Fn,B.reversedDepth),dt=this.localClippingEnabled,Pt=J.init(this.clippingPlanes,dt),T=he.get(w,v.length),T.init(),v.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Me=L.xr.getDepthSensingMesh();Me!==null&&zl(Me,B,-1/0,L.sortObjects)}zl(w,B,0,L.sortObjects),T.finish(),k!==null&&k.updateLights(R.state.lightsArray),L.sortObjects===!0&&T.sort(Ue,ht),Zt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Zt&&I.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&J.beginShadows();let K=R.state.shadowsArray;if(ce.render(K,w,B),Pt===!0&&J.endShadows(),(V&&F.hasRenderPass())===!1){let Me=T.opaque,de=T.transmissive;if(R.setupLights(),B.isArrayCamera){let xe=B.cameras;if(de.length>0)for(let Ae=0,ze=xe.length;Ae<ze;Ae++){let Ye=xe[Ae];sh(Me,de,w,Ye)}Zt&&I.render(w);for(let Ae=0,ze=xe.length;Ae<ze;Ae++){let Ye=xe[Ae];rh(T,w,Ye,Ye.viewport)}}else de.length>0&&sh(Me,de,w,B),Zt&&I.render(w),rh(T,w,B)}te!==null&&U===0&&(Ne.updateMultisampleRenderTarget(te),Ne.updateRenderTargetMipmap(te)),V&&F.end(L),w.isScene===!0&&w.onAfterRender(L,w,B),oe.resetDefaultState(),H=-1,j=null,_.pop(),_.length>0?(R=_[_.length-1],Ne.setTextureUnits(R.state.textureUnits),Pt===!0&&J.setGlobalState(L.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,k!==null&&k.renderEnd()};function zl(w,B,q,V){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)R.pushLight(w),w.castShadow&&R.pushShadow(w);else if(w.isSprite){let Me=B.isArrayCamera?Nt:We;if(!w.frustumCulled||w.intersectsFrustum(Me)){V&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(bt);let de=ee.update(w),xe=w.material;xe.visible&&T.push(w,de,xe,q,It.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Me=B.isArrayCamera?Nt:We;if(!w.frustumCulled||w.intersectsFrustum(Me)){let de=ee.update(w),xe=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),It.copy(de.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(bt)),Array.isArray(xe)){let Ae=de.groups;for(let ze=0,Ye=Ae.length;ze<Ye;ze++){let we=Ae[ze],je=xe[we.materialIndex];je&&je.visible&&T.push(w,de,je,q,It.z,we,B)}}else xe.visible&&T.push(w,de,xe,q,It.z,null,B)}}}let pe=w.children;for(let Me=0,de=pe.length;Me<de;Me++)zl(pe[Me],B,q,V)}function rh(w,B,q,V){let{opaque:K,transmissive:pe,transparent:Me}=w;R.setupLightsView(q),Pt===!0&&J.setGlobalState(L.clippingPlanes,q),V&&ue.viewport(ie.copy(V)),K.length>0&&Pa(K,B,q),pe.length>0&&Pa(pe,B,q),Me.length>0&&Pa(Me,B,q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function sh(w,B,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[V.id]===void 0){let we=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[V.id]=new Gt(1,1,{generateMipmaps:!0,type:we?nn:Sn,minFilter:tn,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let pe=R.state.transmissionRenderTarget[V.id],Me=V.viewport||ie;pe.setSize(Me.z*L.transmissionResolutionScale,Me.w*L.transmissionResolutionScale);let de=L.getRenderTarget(),xe=L.getActiveCubeFace(),Ae=L.getActiveMipmapLevel();L.setRenderTarget(pe),L.getClearColor(Q),fe=L.getClearAlpha(),fe<1&&L.setClearColor(16777215,.5),L.clear(),Zt&&I.render(q);let ze=L.toneMapping;L.toneMapping=Nn;let Ye=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),R.setupLightsView(V),Pt===!0&&J.setGlobalState(L.clippingPlanes,V),Pa(w,q,V),Ne.updateMultisampleRenderTarget(pe),Ne.updateRenderTargetMipmap(pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let je=0,Bt=B.length;je<Bt;je++){let gt=B[je],{object:pt,geometry:sn,material:Te,group:dn}=gt;if(Te.side===en&&pt.layers.test(V.layers)){let tt=Te.side;Te.side=Vt,Te.needsUpdate=!0,ah(pt,q,V,sn,Te,dn),Te.side=tt,Te.needsUpdate=!0,we=!0}}we===!0&&(Ne.updateMultisampleRenderTarget(pe),Ne.updateRenderTargetMipmap(pe))}L.setRenderTarget(de,xe,Ae),L.setClearColor(Q,fe),Ye!==void 0&&(V.viewport=Ye),L.toneMapping=ze}function Pa(w,B,q){let V=B.isScene===!0?B.overrideMaterial:null;for(let K=0,pe=w.length;K<pe;K++){let Me=w[K],{object:de,geometry:xe,group:Ae}=Me,ze=Me.material;ze.allowOverride===!0&&V!==null&&(ze=V),de.layers.test(q.layers)&&ah(de,B,q,xe,ze,Ae)}}function ah(w,B,q,V,K,pe){k!==null&&K.isNodeMaterial&&k.setObject(w,K),w.onBeforeRender(L,B,q,V,K,pe),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(L,B,q,V,w,pe),K.transparent===!0&&K.side===en&&K.forceSinglePass===!1?(K.side=Vt,K.needsUpdate=!0,L.renderBufferDirect(q,B,V,K,w,pe),K.side=gn,K.needsUpdate=!0,L.renderBufferDirect(q,B,V,K,w,pe),K.side=en):L.renderBufferDirect(q,B,V,K,w,pe),w.onAfterRender(L,B,q,V,K,pe)}function oh(w){let B=0;for(let q of w)q.texture!==null&&B++;return B}function As(w,B,q){B.isScene!==!0&&(B=jt);let V=Pe.get(w),K=R.state.lights,pe=R.state.shadowsArray,Me=K.state.version,de=Y.getParameters(w,K.state,pe,B,q,R.state.lightProbeGridArray),xe=Y.getProgramCacheKey(de),Ae=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=A.get(w.envMap||V.environment,ze),V.envMapRotation=V.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ae===void 0&&(w.addEventListener("dispose",et),Ae=new Map,V.programs=Ae,V.programVariants=new Map);let Ye=Ae.get(xe);if(Ye!==void 0){if(V.currentProgram===Ye&&V.lightsStateVersion===Me)return ch(w,de),Ye}else de.uniforms=Y.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,q,de),w.onBeforeCompile(de,L),Ye=Y.acquireProgram(de,xe),Ae.set(xe,Ye),V.uniforms=de.uniforms;let we=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=J.uniform),ch(w,de),V.needsLights=tp(w),V.lightsStateVersion=Me,V.needsLights&&(we.ambientLightColor.value=K.state.ambient,we.lightProbe.value=K.state.probe,we.sunLights.value=K.state.sun,we.sunLightShadows.value=K.state.sunShadow,we.directionalLights.value=K.state.directional,we.directionalLightShadows.value=K.state.directionalShadow,we.spotLights.value=K.state.spot,we.spotLightShadows.value=K.state.spotShadow,we.rectAreaLights.value=K.state.rectArea,we.ltc_1.value=K.state.rectAreaLTC1,we.ltc_2.value=K.state.rectAreaLTC2,we.pointLights.value=K.state.point,we.pointLightShadows.value=K.state.pointShadow,we.hemisphereLights.value=K.state.hemi,we.sunShadowMatrix.value=K.state.sunShadowMatrix,we.sunShadowCascade.value=K.state.sunShadowCascade,we.directionalShadowMatrix.value=K.state.directionalShadowMatrix,we.spotLightMatrix.value=K.state.spotLightMatrix,we.spotLightMap.value=K.state.spotLightMap,we.pointShadowMatrix.value=K.state.pointShadowMatrix),V.numLightProbeGrids=oh(R.state.lightProbeGridArray),V.currentProgram=Ye,V.uniformsList=null,Ye}function $f(w,B,q,V,K){let pe=Pe.get(w),Me=pe.currentProgram.id+","+V+","+K,de=pe.programVariants.get(Me);return de===void 0?(de=As(w,B,q),pe.programVariants.set(Me,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=V,pe.toneMapping=K),de}function lh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=vs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ch(w,B){let q=Pe.get(w);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Qf(w,B,q,V,K){B.isScene!==!0&&(B=jt),Ne.resetTextureUnits();let pe=B.fog,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,de=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ke.workingColorSpace,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ae=A.get(V.envMap||Me,xe),ze=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!q.morphAttributes.position,je=!!q.morphAttributes.normal,Bt=!!q.morphAttributes.color,gt=Nn;V.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(gt=L.toneMapping);let pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,sn=pt!==void 0?pt.length:0,Te=Pe.get(V),dn=R.state.lights;if(Pt===!0&&(dt===!0||w!==j)){let Tt=w===j&&V.id===H;J.setState(V,w,Tt)}let tt=!1,sr=!1;V.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==dn.state.version||K.isBatchedMesh&&Te.batching===!1||!K.isBatchedMesh&&Te.batching===!0||K.isBatchedMesh&&Te.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Te.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Te.instancing===!1||!K.isInstancedMesh&&Te.instancing===!0||K.isSkinnedMesh&&Te.skinning===!1||!K.isSkinnedMesh&&Te.skinning===!0||K.isInstancedMesh&&Te.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Te.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Te.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Te.instancingMorph===!1&&K.morphTexture!==null||Te.envMap!==Ae||V.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==ze||Te.vertexTangents!==Ye||Te.morphTargets!==we||Te.morphNormals!==je||Te.morphColors!==Bt||Te.morphTargetsCount!==sn||Te.numLightProbeGrids!==oh(R.state.lightProbeGridArray)?tt=!0:(Te.outputColorSpace!==de||Te.toneMapping!==gt)&&(sr=!0):(tt=!0,Te.__version=V.version);let an=Te.currentProgram;(tt===!0||sr===!0)&&(an=sr===!0?$f(V,B,K,de,gt):As(V,B,K),k&&V.isNodeMaterial&&k.onUpdateProgram(V,an,Te));let Ia=!1,zi=!1,ar=!1,$e=an.getUniforms(),Jt=Te.uniforms;if(ue.useProgram(an.program)&&(Ia=!0,zi=!0,ar=!0),V.id!==H&&(H=V.id,zi=!0),Ia||j!==w){ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),$e.setValue(z,"projectionMatrix",w.projectionMatrix),$e.setValue(z,"viewMatrix",w.matrixWorldInverse);let qt=$e.map.cameraPosition;qt!==void 0&&qt.setValue(z,Pn.setFromMatrixPosition(w.matrixWorld)),ct.logarithmicDepthBuffer&&$e.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&$e.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,zi=!0,ar=!0)}if(Te.needsLights&&(dn.state.sunShadowMap.length>0&&$e.setValue(z,"sunShadowMap",dn.state.sunShadowMap,Ne),dn.state.directionalShadowMap.length>0&&$e.setValue(z,"directionalShadowMap",dn.state.directionalShadowMap,Ne),dn.state.spotShadowMap.length>0&&$e.setValue(z,"spotShadowMap",dn.state.spotShadowMap,Ne),dn.state.pointShadowMap.length>0&&$e.setValue(z,"pointShadowMap",dn.state.pointShadowMap,Ne)),K.isSkinnedMesh){$e.setOptional(z,K,"bindMatrix"),$e.setOptional(z,K,"bindMatrixInverse");let Tt=K.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),$e.setValue(z,"boneTexture",Tt.boneTexture,Ne))}K.isBatchedMesh&&($e.setOptional(z,K,"batchingTexture"),$e.setValue(z,"batchingTexture",K._matricesTexture,Ne),$e.setOptional(z,K,"batchingIdTexture"),$e.setValue(z,"batchingIdTexture",K._indirectTexture,Ne),$e.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&$e.setValue(z,"batchingColorTexture",K._colorsTexture,Ne));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&$.update(K,q,an),(zi||Te.receiveShadow!==K.receiveShadow)&&(Te.receiveShadow=K.receiveShadow,$e.setValue(z,"receiveShadow",K.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(Jt.envMapIntensity.value=B.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Wx()),zi){if($e.setValue(z,"toneMappingExposure",L.toneMappingExposure),Te.needsLights&&ep(Jt,ar),pe&&V.fog===!0&&le.refreshFogUniforms(Jt,pe),le.refreshMaterialUniforms(Jt,V,ge,Le,R.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Tt=M,qt=0;for(let pi of R.state.lightProbeGridArray)pi.texture!==null&&(Tt.textures[qt]=pi.texture,Tt.min[qt]=pi.boundingBox.min,Tt.max[qt]=pi.boundingBox.max,Tt.resolution[qt]=pi.resolution,qt++);for(let pi in Tt)Tt[pi].length=qt;Jt.probesSH.value=Tt.textures,Jt.probesMin.value=Tt.min,Jt.probesMax.value=Tt.max,Jt.probesResolution.value=Tt.resolution}vs.upload(z,lh(Te),Jt,Ne)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vs.upload(z,lh(Te),Jt,Ne),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&$e.setValue(z,"center",K.center),$e.setValue(z,"modelViewMatrix",K.modelViewMatrix),$e.setValue(z,"normalMatrix",K.normalMatrix),$e.setValue(z,"modelMatrix",K.matrixWorld),V.uniformsGroups!==void 0){let Tt=V.uniformsGroups;for(let qt=0,pi=Tt.length;qt<pi;qt++){let hh=Tt[qt];Se.update(hh,an),Se.bind(hh,an)}}return an}function ep(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function tp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(w,B,q){let V=Pe.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Pe.get(w.texture).__webglTexture=B,Pe.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let q=Pe.get(w);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,q=0){te=w,G=B,U=q;let V=null,K=!1,pe=!1;if(w){let de=Pe.get(w);if(de.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(z.FRAMEBUFFER,de.__webglFramebuffer),ie.copy(w.viewport),ye.copy(w.scissor),Ie=w.scissorTest,ue.viewport(ie),ue.scissor(ye),ue.setScissorTest(Ie),H=-1;return}else if(de.__webglFramebuffer===void 0)Ne.setupRenderTarget(w);else if(de.__hasExternalTextures)Ne.rebindTextures(w,Pe.get(w.texture).__webglTexture,Pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ze=w.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&Pe.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(w)}}let xe=w.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(pe=!0);let Ae=Pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ae[B])?V=Ae[B][q]:V=Ae[B],K=!0):w.samples>0&&Ne.useMultisampledRTT(w)===!1?V=Pe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ae)?V=Ae[q]:V=Ae,ie.copy(w.viewport),ye.copy(w.scissor),Ie=w.scissorTest}else ie.copy(ke).multiplyScalar(ge).floor(),ye.copy(Qe).multiplyScalar(ge).floor(),Ie=nt;if(q!==0&&(V=C),ue.bindFramebuffer(z.FRAMEBUFFER,V)&&ue.drawBuffers(w,V),ue.viewport(ie),ue.scissor(ye),ue.setScissorTest(Ie),K){let de=Pe.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,de.__webglTexture,q)}else if(pe){let de=B;for(let xe=0;xe<w.textures.length;xe++){let Ae=Pe.get(w.textures[xe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+xe,Ae.__webglTexture,q,de)}}else if(w!==null&&q!==0){let de=Pe.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,q)}H=-1};function uh(w){let B=Pe.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=ct.textureFormatReadable(w.format),B.__typeReadable=ct.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,q,V,K,pe,Me,de=0){if(!(w&&w.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(xe=xe[Me],Array.isArray(xe)&&(xe=xe[0])),xe){ue.bindFramebuffer(z.FRAMEBUFFER,xe);try{let Ae=w.textures[de],ze=Ae.format,Ye=Ae.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+de);let we=uh(Ae);if(we.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-V&&q>=0&&q<=w.height-K&&z.readPixels(B,q,V,K,se.convert(ze),se.convert(Ye),pe)}finally{let Ae=te!==null?Pe.get(te).__webglFramebuffer:null;ue.bindFramebuffer(z.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(w,B,q,V,K,pe,Me,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(xe=xe[Me],Array.isArray(xe)&&(xe=xe[0])),xe)if(B>=0&&B<=w.width-V&&q>=0&&q<=w.height-K){ue.bindFramebuffer(z.FRAMEBUFFER,xe);let Ae=w.textures[de],ze=Ae.format,Ye=Ae.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+de);let we=uh(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,je),z.bufferData(z.PIXEL_PACK_BUFFER,pe.byteLength,z.STREAM_READ),z.readPixels(B,q,V,K,se.convert(ze),se.convert(Ye),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Bt=te!==null?Pe.get(te).__webglFramebuffer:null;ue.bindFramebuffer(z.FRAMEBUFFER,Bt);let gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await kd(z,gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,je),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(je),z.deleteSync(gt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,q=0){let V=Math.pow(2,-q),K=Math.floor(w.image.width*V),pe=Math.floor(w.image.height*V),Me=B!==null?B.x:0,de=B!==null?B.y:0;Ne.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,Me,de,K,pe),ue.unbindTexture()},this.copyTextureToTexture=function(w,B,q=null,V=null,K=0,pe=0){let Me,de,xe,Ae,ze,Ye,we,je,Bt,gt=w.isCompressedTexture?w.mipmaps[pe]:w.image;if(q!==null)Me=q.max.x-q.min.x,de=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,ze=q.min.y,Ye=q.isBox3?q.min.z:0;else{let $e=Math.pow(2,-K);Me=Math.floor(gt.width*$e),de=Math.floor(gt.height*$e),w.isDataArrayTexture?xe=gt.depth:w.isData3DTexture?xe=Math.floor(gt.depth*$e):xe=1,Ae=0,ze=0,Ye=0}V!==null?(we=V.x,je=V.y,Bt=V.z):(we=0,je=0,Bt=0);let pt=se.convert(B.format),sn=se.convert(B.type),Te;B.isData3DTexture?(Ne.setTexture3D(B,0),Te=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ne.setTexture2DArray(B,0),Te=z.TEXTURE_2D_ARRAY):(Ne.setTexture2D(B,0),Te=z.TEXTURE_2D),ue.activeTexture(z.TEXTURE0),ue.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),ue.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ue.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let dn=ue.getParameter(z.UNPACK_ROW_LENGTH),tt=ue.getParameter(z.UNPACK_IMAGE_HEIGHT),sr=ue.getParameter(z.UNPACK_SKIP_PIXELS),an=ue.getParameter(z.UNPACK_SKIP_ROWS),Ia=ue.getParameter(z.UNPACK_SKIP_IMAGES);ue.pixelStorei(z.UNPACK_ROW_LENGTH,gt.width),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt.height),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,Ae),ue.pixelStorei(z.UNPACK_SKIP_ROWS,ze),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,Ye);let zi=w.isDataArrayTexture||w.isData3DTexture,ar=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let $e=Pe.get(w),Jt=Pe.get(B),Hn=Pe.get($e.__renderTarget),Tt=Pe.get(Jt.__renderTarget);ue.bindFramebuffer(z.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let qt=0;qt<xe;qt++)zi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(w).__webglTexture,K,Ye+qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(B).__webglTexture,pe,Bt+qt)),z.blitFramebuffer(Ae,ze,Ae+Me,ze+de,we,je,we+Me,je+de,z.DEPTH_BUFFER_BIT,z.NEAREST);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Pe.has(w)){let $e=Pe.get(w),Jt=Pe.get(B);ue.bindFramebuffer(z.READ_FRAMEBUFFER,E),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let Hn=0;Hn<xe;Hn++)zi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$e.__webglTexture,K,Ye+Hn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$e.__webglTexture,K),ar?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Jt.__webglTexture,pe,Bt+Hn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Jt.__webglTexture,pe),K!==0?z.blitFramebuffer(Ae,ze,Ae+Me,ze+de,we,je,we+Me,je+de,z.COLOR_BUFFER_BIT,z.NEAREST):ar?z.copyTexSubImage3D(Te,pe,we,je,Bt+Hn,Ae,ze,Me,de):z.copyTexSubImage2D(Te,pe,we,je,Ae,ze,Me,de);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ar?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Te,pe,we,je,Bt,Me,de,xe,pt,sn,gt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Te,pe,we,je,Bt,Me,de,xe,pt,gt.data):z.texSubImage3D(Te,pe,we,je,Bt,Me,de,xe,pt,sn,gt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pe,we,je,Me,de,pt,sn,gt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pe,we,je,gt.width,gt.height,pt,gt.data):z.texSubImage2D(z.TEXTURE_2D,pe,we,je,Me,de,pt,sn,gt);ue.pixelStorei(z.UNPACK_ROW_LENGTH,dn),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,tt),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,sr),ue.pixelStorei(z.UNPACK_SKIP_ROWS,an),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,Ia),pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Te),ue.unbindTexture()},this.initRenderTarget=function(w){Pe.get(w).__webglFramebuffer===void 0&&Ne.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ne.setTextureCube(w,0):w.isData3DTexture?Ne.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ne.setTexture2DArray(w,0):Ne.setTexture2D(w,0),ue.unbindTexture()},this.resetState=function(){G=0,U=0,te=null,ue.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Kx=new Rn(-1,1,1,-1,0,1),du=class extends Ht{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},qx=new du,ys=class{constructor(e){this._mesh=new xt(qx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Kx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var _s=class extends Yn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ar.clone(e.uniforms),this.material=new ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ys(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sa=class extends Yn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},wl=class extends Yn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ma=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new Gt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _s(bs),this.copyPass.material.blending=Pi,this.timer=new la}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sa!==void 0&&(a instanceof Sa?n=!0:a instanceof wl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wa=class extends Yn{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new be}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var vf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ss=class i extends Yn{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gt(s,a,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Gt(s,a,{type:nn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Gt(s,a,{type:nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=vf;this.highPassUniforms=Ar.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ar.clone(bs.uniforms),this.blendMaterial=new ut({uniforms:this.copyUniforms,vertexShader:bs.vertexShader,fragmentShader:bs.fragmentShader,premultipliedAlpha:!0,blending:At,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new be,this._oldClearAlpha=1,this._basic=new yn,this._fsQuad=new ys(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ce(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let r=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new ut({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ss.BlurDirectionX=new Ce(1,0);Ss.BlurDirectionY=new Ce(0,1);function fu(i,e){if(e===Hc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===gs||e===ga){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===gs)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Tl(i){let e=new Map,t=new Map,n=i.clone();return xf(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function xf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)xf(i.children[n],e.children[n],t)}var Al=class extends ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Rl(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rl(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fu(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ci.extractUrlBase(e);a=Ci.resolveURL(c,this.path)}else a=Ci.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ls(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Mf){try{a[qe.KHR_BINARY_GLTF]=new Nu(e)}catch(h){r&&r(h);return}s=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Hu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:a[h]=new xu;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[h]=new Bu(s,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[h]=new Du;break;case qe.KHR_MESH_QUANTIZATION:a[h]=new Uu;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Xx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Rt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vu=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Qt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new aa(u),c.distance=h;break;case"spot":c=new sa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ri(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},xu=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return yn}extendParams(e,t,n){let r=[];e.color=new be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ot))}return Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},yu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(s,s)}return Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(s[0],s[1],s[2],Qt),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Eu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(s[0],s[1],s[2],Qt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Iu=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ku=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Rl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},Fu=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new Fe,m=new O,p=new Ut,y=new O(1,1,1),S=new Ks(g.geometry,g.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),S.setMatrixAt(T,x.compose(m,p,y));let M=null;for(let T in l)if(T==="_COLOR_0"){let R=l[T];S.instanceColor=new cn(R.array,R.itemSize,R.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let v=S.geometry;M=new Ht,M.name=v.name;for(let _ in v.attributes)M.setAttribute(_,v.attributes[_]);for(let _ in v.morphAttributes)M.morphAttributes[_]=v.morphAttributes[_];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(let _ of v.groups)M.addGroup(_.start,_.count,_.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),S.geometry=M}let R=l[T];M.setAttribute(T,new cn(R.array,R.itemSize,R.normalized))}St.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Mf="glTF",Ta=12,bf={JSON:1313821514,BIN:5130562},Nu=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ta,s=new DataView(e,Ta),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===bf.JSON){let c=new Uint8Array(e,Ta+a,o);this.content=n.decode(c)}else if(l===bf.BIN){let c=Ta+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Ou[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Ou[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Ms[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},o,c,Qt,d)})})}},Du=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Uu=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},El=class extends Qn{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,y=1-m,S=p-d+h;for(let M=0;M!==o;M++){let T=a[x+M+o],R=a[x+M+l]*u,v=a[g+M+o],_=a[g+M]*u;s[M]=y*T+S*R+m*v+p*_}return s}},Yx=new Ut,zu=class extends El{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Yx.fromArray(s).normalize().toArray(s),s}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yf={9728:kt,9729:vt,9984:Io,9985:ps,9986:Mr,9987:tn},_f={33071:kn,33648:Zr,10497:Xi},pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ou={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jx={CUBICSPLINE:void 0,LINEAR:fr,STEP:dr},mu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gn})),i.DefaultMaterial}function Rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Jx(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function $x(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qx(i){let e,t=i.extensions&&i.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gu(t.attributes):e=i.indices+":"+gu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+gu(i.targets[n]);return e}function gu(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function e1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var t1=new Fe,Hu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new na(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new oa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ls(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Rr(s,o,r),ri(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Ci.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=pu[r.type],o=Ms[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new _t(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=pu[r.type],c=Ms[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,S=t.cache.get(y);S||(x=new c(o,p*f,r.count*f/u),S=new ns(x,f/u),t.cache.add(y,S)),m=new is(S,l,d%f/u,g)}else o===null?x=new c(r.count*l):x=new c(o,d,r.count*l),m=new _t(x,l,g);if(r.sparse!==void 0){let p=pu.SCALAR,y=Ms[r.sparse.indices.componentType],S=r.sparse.indices.byteOffset||0,M=r.sparse.values.byteOffset||0,T=new y(a[1],S,r.sparse.count*p),R=new c(a[2],M,r.sparse.count*l);o!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,_=T.length;v<_;v++){let F=T[v];if(m.setX(F,R[v*l]),l>=2&&m.setY(F,R[v*l+1]),l>=3&&m.setZ(F,R[v*l+2]),l>=4&&m.setW(F,R[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return u.magFilter=yf[d.magFilter]||vt,u.minFilter=yf[d.minFilter]||tn,u.wrapS=_f[d.wrapS]||Xi,u.wrapT=_f[d.wrapT]||Xi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==vt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let p=new Lt(m);p.needsUpdate=!0,f(p)}),t.load(Ci.resolveURL(d,s.path),x,void 0,g)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),ri(d,a),d.userData.mimeType=a.mimeType||e1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new as,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ss,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[qe.KHR_MATERIALS_UNLIT]){let h=r[qe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Qt),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ot)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=en);let u=s.alphaMode||mu.OPAQUE;if(u===mu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===mu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==yn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ce(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==yn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==yn){let h=s.emissiveFactor;o.emissive=new be().setRGB(h[0],h[1],h[2],Qt)}return s.emissiveTexture!==void 0&&a!==yn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ot)),Promise.all(c).then(function(){let h=new a(o);return s.name&&(h.name=s.name),ri(h,s),t.associations.set(h,{materials:e}),s.extensions&&Rr(r,h,s),h})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Sf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Qx(c),h=r[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Sf(new Ht,c,t),c.mode===Bn.TRIANGLE_STRIP?d=d.then(f=>fu(f,ga)):c.mode===Bn.TRIANGLE_FAN&&(d=d.then(f=>fu(f,gs))),r[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Zx(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=a[f],p,y=c[f];if(m.mode===Bn.TRIANGLES||m.mode===Bn.TRIANGLE_STRIP||m.mode===Bn.TRIANGLE_FAN||m.mode===void 0){let S=s.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&M?new gr(x,y):new xt(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Bn.LINES)p=new qs(x,y);else if(m.mode===Bn.LINE_STRIP)p=new vr(x,y);else if(m.mode===Bn.LINE_LOOP)p=new Xs(x,y);else if(m.mode===Bn.POINTS)p=new Ys(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&$x(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),ri(p,s),m.extensions&&Rr(r,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&Rr(r,h[0],s),h[0];let d=new xn;s.extensions&&Rr(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(vl.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Rn(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Fe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ws(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],g=r.samplers[f.sampler],x=f.target,m=x.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let S=0,M=d.length;S<M;S++){let T=d[S],R=f[S],v=g[S],_=x[S],F=m[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let L=n._createAnimationTracks(T,R,v,_,F);if(L)for(let P=0;P<L.length;P++)p.push(L[P])}let y=new ta(s,void 0,p);return ri(y,r),y})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,t1)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new rs:c.length>1?u=new xn:c.length===1?u=c[0]:u=new St,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),ri(u,s),s.extensions&&Rr(n,u,s),s.matrix!==void 0){let h=new Fe;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new xn;n.name&&(s.name=r.createUniqueName(n.name)),ri(s,n),n.extensions&&Rr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(Tl(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof pn||d instanceof Lt)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}er[s.path]===er.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(er[s.path]){case er.weights:u=Ai;break;case er.rotation:u=Ri;break;case er.translation:case er.scale:u=$i;break;default:n.itemSize===1?u=Ai:u=$i;break}let h=r.interpolation!==void 0?jx[r.interpolation]:fr,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let x=new u(l[f]+"."+er[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gu(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ri?zu:El;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function n1(i,e,t){let n=e.attributes,r=new An;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){let u=Gu(Ms[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new O,l=new O;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Gu(Ms[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new bn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Sf(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Ou[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return Ke.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),ri(i,e),n1(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Jx(i,e.targets,t):i})}var Lf=38*Math.PI/180,li=Math.sin(Lf),ci=Math.cos(Lf),Er=.95,si=16,ot=64,ai=[1,1,.975,.93,.86,.77,.66,.54,.41,.28,.14],Vu=[70,110,132,146,154,158,161,163,164,165,165.5],Wu=14,oi=20;var Cl=.74,Ku=5,i1=[30,50,64,70,64,58],r1=`
attribute vec3 aUV;            /* Stelle entlang des Fingers, Lage rundum (1 oben), Gelenk */
attribute float aF;            /* 0..4 Finger, 5 Handfl\xE4che, 6 Handgelenk */
uniform float uOw, uFlat, uSin, uCos;
uniform vec2 uSh;              /* Schattenversatz je H\xF6he */
uniform vec2 uKeyY;            /* Tastenbereich auf dem Bildschirm (Schatten nur dort) */
varying vec3 vN; varying vec3 vUV; varying float vF; varying float vY; varying float vZ; varying float vMy; varying float vWx; varying float vMx;
void main(){
  vec3 p = position; vMy = position.y; vMx = position.x;
#ifdef HULL
  p += normal * uOw * (1.0 + 0.7 * aUV.z);
#endif
#ifdef GLOWH
  p += normal * uOw * 3.2;
#endif
  vec4 w = modelMatrix * vec4(p, 1.0);
#ifdef SHADOW
  float h = max(0.0, w.z);
  vZ = h;
  w.xy += uSh * h; w.z = 0.35;      /* knapp \xFCber den wei\xDFen Tasten; gleiche H\xF6he: kein doppeltes Abdunkeln */
#endif
  vN = normalize(normalMatrix * normal);   /* Blickraum: z zeigt zur Kamera */
  vUV = aUV; vF = aF; vY = -(w.y * uSin + w.z * uCos); vWx = w.x;
#ifndef SHADOW
  vZ = position.z;
#endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,s1=`
uniform vec3 uLightC, uBase, uMid, uShadow, uNail, uRim, uOut, uKey, uPink; uniform vec2 uKeyY;
uniform float uPr[5]; uniform float uSEnd[5]; uniform float uPip[5]; uniform float uDip[5];
uniform vec2 uFade, uWf; uniform float uAlpha, uRimK, uHullK;
varying vec3 vN; varying vec3 vUV; varying float vF; varying float vY; varying float vZ; varying float vMy; varying float vWx; varying float vMx;
uniform vec2 uKn[4];
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw;
float band(float d, float t){ float e = max(0.01, fwidth(d) * 1.2); return smoothstep(t - e, t + e, d); }
void main(){
  float fade = uAlpha * (1.0 - smoothstep(uFade.x, uFade.y, vY));
  fade *= 1.0 - smoothstep(uWf.x, uWf.y, vMy);   /* weicher \xDCbergang ins Durchsichtige am Handgelenk, kein Unterarm */
#ifdef MIRRORH
  float mfd = clamp(1.0 - (vY - uKeyY.y) / 90.0, 0.0, 1.0) * step(uKeyY.y, vY);
  gl_FragColor = vec4(mix(uBase, uRim, 0.25) * 0.3 * fade * mfd * mfd, 0.3 * fade * mfd * mfd);
  return;
#endif
#ifdef SHADOW
  /* 15 % deckend, nahe an der Taste dunkler und sch\xE4rfer; nur auf der Klaviatur */
  float onKeys = step(uKeyY.x, vY) * step(vY, uKeyY.y);
  gl_FragColor = vec4(0.0, 0.0, 0.0, mix(0.34, 0.15, smoothstep(0.0, 30.0, vZ)) * fade * onKeys);
  return;
#endif
#ifdef HULL
  /* am Handgelenk keine Kontur: dort l\xE4uft die Hand ins Durchsichtige aus (und von vorn s\xE4he man in die offene R\xF6hre) */
  if (vF > 5.5 || (vF > 4.5 && vMy > 428.0)) discard;   /* Handgelenk ohne Kontur: es l\xE4uft weich ins Durchsichtige aus */
  gl_FragColor = vec4(uOut * fade * uHullK, fade * uHullK);
  return;
#endif
#ifdef GLOWH
  if (vF > 5.5) discard;
  gl_FragColor = vec4(uRim * 0.12 * fade * uRimK, 0.0);
  return;
#endif
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 L = normalize(vec3(-0.62, 0.32, 0.72));   /* Hauptlicht von links: Finger bekommen eine klare Schattenseite */
  float d = dot(n, L);
  /* drei Hautt\xF6ne mit weichen \xDCberg\xE4ngen (Toon, aber nicht hart wie ein Comic) */
  float soft = vF > 4.5 ? 0.11 : 0.09;   /* drei Stufen mit weichen \xDCberg\xE4ngen wie auf den Bildern */
  vec3 c = mix(uShadow, uMid, smoothstep(0.3 - soft, 0.3 + soft, d));
  c = mix(c, uBase, smoothstep(0.62 - soft, 0.62 + soft, d));
  c = mix(c, uLightC, smoothstep(0.9 - soft, 0.9 + soft, d));
  int fi = int(vF + 0.5);
  float pr = 0.0, sEnd = 1.0, pip = 0.5, dip = 0.75;
  for (int i = 0; i < 5; i++) if (i == fi) { pr = uPr[i]; sEnd = uSEnd[i]; pip = uPip[i]; dip = uDip[i]; }
  if (vF < 4.5) {
    float s = vUV.x, top = vUV.y;
    /* Fingernagel: oben auf dem Endglied, mit hellem Rand vorn */
    float nl = fi == 0 ? 0.24 : 0.2;
    float inN = smoothstep(sEnd - nl - 0.01, sEnd - nl + 0.01, s) * smoothstep(0.62, 0.72, top) * (1.0 - smoothstep(sEnd + 0.06, sEnd + 0.08, s));
    vec3 nc = mix(uNail, vec3(1.0, 0.95, 0.92), 0.35 * band(d, 0.6));
    c = mix(c, nc, inN);
    float nEdge = inN * (1.0 - smoothstep(0.0, 0.012, abs(s - (sEnd - nl)))) ;
    c = mix(c, uShadow, nEdge * 0.7);
    /* Gelenkfalten: kurze dunkle Striche quer \xFCber dem Finger */
    if (fi > 0) {
      float cr = max(exp(-pow((s - pip) / 0.012, 2.0)), 0.7 * exp(-pow((s - dip) / 0.01, 2.0)));
      c = mix(c, uOut, cr * smoothstep(0.35, 0.85, top) * 0.7);
      /* gebeugter Finger: der Kn\xF6chel am Mittelgelenk f\xE4ngt Licht, Mittel- und Endglied liegen etwas im Schatten */
      c = mix(c, uLightC, exp(-pow((s - pip - 0.035) / 0.045, 2.0)) * smoothstep(0.2, 0.8, top) * 0.45);
      c = mix(c, uMid, 0.35 * smoothstep(pip + 0.03, pip + 0.1, s) * (1.0 - smoothstep(sEnd - 0.1, sEnd, s)));
    }
    /* warmes Rosa in den Kuppen und auf den Kn\xF6cheln (Masterprompt 5.1) */
    c = mix(c, c * uPink, smoothstep(sEnd - 0.14, sEnd + 0.02, s) * 0.55);
    if (fi > 0) c = mix(c, c * uPink, exp(-pow((s - pip) / 0.05, 2.0)) * smoothstep(0.3, 0.9, top) * 0.4);
    /* Notenlicht: die gedr\xFCckte Kuppe leuchtet in der Farbe ihrer Taste */
    float tip = smoothstep(sEnd - 0.25, sEnd + 0.05, s);
    c = mix(c, mix(uKey, vec3(1.0), 0.45), pr * tip * 0.55);
    c += mix(uKey, vec3(1.0), 0.5) * pr * smoothstep(sEnd - 0.08, sEnd + 0.06, s) * 0.22;
  }
  /* Kn\xF6chel auf dem Handr\xFCcken etwas heller */
  if (vF > 4.5 && vF < 5.5) {
    float kn = smoothstep(121.0, 130.0, vZ); c = mix(c, uLightC, kn * 0.3); c = mix(c, c * uPink, kn * 0.35);
  }
  /* Glanzlicht: weicher heller Fleck oben auf Handr\xFCcken und Fingern (gl\xE4nzendes Zeichentrick-Material) */
  {
    vec3 Hh = normalize(normalize(vec3(-0.62, 0.32, 0.72)) + vec3(0.0, -0.35, 1.0));
    float sp = pow(max(dot(n, Hh), 0.0), 26.0);
    c = mix(c, mix(uLightC, vec3(1.0), 0.55), smoothstep(0.35, 0.75, sp) * 0.55 * step(vF, 5.5));
  }
  /* Handgelenk dunkelt zum Auslaufen hin ab, damit kein heller Stummel bleibt */
  c = mix(c, uShadow * 0.55, smoothstep(392.0, 470.0, vMy) * 0.75);
  /* farbiges Licht der klingenden Tasten f\xE4llt von unten auf Kuppen und Finger */
  vec3 kl = vec3(0.0);
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = (vWx - uAct[j].x) / max(1.0, uKw * 1.3);
    kl += uActCol[j] * exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.3);
  }
  float low = exp(-max(0.0, vZ) / 60.0) * step(vF, 5.5) * (1.0 - smoothstep(330.0, 420.0, vMy));   /* nur Finger und vordere Hand, nicht das Handgelenk */
  c += kl * low * 0.55;
  c = mix(c, c * (vec3(0.6) + kl * 0.8), min(1.0, length(kl)) * low * 0.25);
  /* \xC4rmel: dunkler Stoff mit zwei T\xF6nen, B\xFCndchen-Kante und Randlicht in der Handfarbe */
  if (vF > 6.5) {
    vec3 cloth = mix(vec3(0.07, 0.06, 0.1), vec3(0.17, 0.15, 0.24), smoothstep(0.35, 0.45, d));
    cloth = mix(cloth, vec3(0.24, 0.21, 0.32), smoothstep(0.82, 0.88, d) * 0.6);
    cloth = mix(cloth, vec3(0.03, 0.03, 0.05), smoothstep(12.0, 3.0, abs(vUV.x - 770.0)) * 0.6);   /* Naht am B\xFCndchen */
    float frc = 1.0 - clamp(n.z, 0.0, 1.0);
    cloth += uRim * smoothstep(0.45, 0.95, frc) * 0.6 * uRimK;
    gl_FragColor = vec4(cloth * fade, fade);
    return;
  }
  /* Randlicht in der Handfarbe des Themas, kr\xE4ftig */
  float fr = 1.0 - clamp(n.z, 0.0, 1.0);
  float rim = smoothstep(0.35, 0.85, fr) * uRimK;
  c = mix(c, mix(uRim, vec3(1.0), 0.3), rim * 0.95);
  c += uRim * smoothstep(0.6, 1.0, fr) * 0.25 * uRimK;
  gl_FragColor = vec4(c * fade, fade);
}`;function Fi(i){return{value:[i[0]/255,i[1]/255,i[2]/255]}}var qu=class{constructor(e,t){this.H=e,this.name=t;let n=window.KTHand,r=n.F;this.fs=r.map((g,x)=>{let m=n.WM[g.n][6]*.47,p=1-m/g.L;return{S:x===0?[-.95,-.82,-.66,-.46,-.26,-.08,.08,.22,g.pip-.06,g.pip,g.pip+.06,.7,.82,p-.04,p]:[-.16,-.06,.03,.12,.22,.33,g.pip-.05,g.pip,g.pip+.05,.6,g.dip-.04,g.dip,g.dip+.04,p-.05,p],capR:m,sEnd:p}});let s=this.fs[0].S.length+Ku;this.nFin=s*si,this.nPalm=ai.length*ot+1,this.nWr=Wu*oi;let a=5*this.nFin+this.nPalm+this.nWr;this.pos=new Float32Array(a*3),this.uv=new Float32Array(a*3),this.fi=new Float32Array(a);let o=[];for(let g=0;g<5;g++){let x=g*this.nFin;for(let m=0;m<s-1;m++)for(let p=0;p<si;p++){let y=x+m*si+p,S=x+m*si+(p+1)%si,M=y+si,T=S+si;o.push(y,M,S,S,M,T)}for(let m=0;m<this.nFin;m++)this.fi[x+m]=g}let l=5*this.nFin;for(let g=0;g<ai.length-1;g++)for(let x=0;x<ot;x++){let m=l+g*ot+x,p=l+g*ot+(x+1)%ot,y=m+ot,S=p+ot;o.push(m,y,p,p,y,S)}let c=l+ai.length*ot;for(let g=0;g<ot;g++)o.push(l+(ai.length-1)*ot+g,c,l+(ai.length-1)*ot+(g+1)%ot);for(let g=0;g<this.nPalm;g++)this.fi[l+g]=5;let u=l+this.nPalm;for(let g=0;g<Wu-1;g++)for(let x=0;x<oi;x++){let m=u+g*oi+x,p=u+g*oi+(x+1)%oi,y=m+oi,S=p+oi;o.push(m,y,p,p,y,S)}for(let g=0;g<this.nWr;g++)this.fi[u+g]=6;this.po=l,this.wo=u;let h=new Ht;h.setAttribute("position",new _t(this.pos,3).setUsage(35048)),h.setAttribute("aUV",new _t(this.uv,3).setUsage(35048)),h.setAttribute("aF",new _t(this.fi,1)),h.setIndex(o),this.g=h,this.flip=!1;let d=e.U,f=(g,x,m,p)=>{let y=new ut({vertexShader:r1,fragmentShader:s1,uniforms:d,defines:g,side:x,transparent:!0,depthTest:!0,depthWrite:p,depthFunc:Yr});y.premultipliedAlpha=!0;let S=new xt(h,y);return S.frustumCulled=!1,S.renderOrder=m,S};this.group=new xn,this.group.matrixAutoUpdate=!1,this.body=f({},gn,3,!0),this.hull=f({HULL:1},Vt,2,!0),this.shadow=f({SHADOW:1},gn,1,!0),this.glow=f({GLOWH:1},Vt,1.5,!1),this.glow.material.blending=2,this.group.add(this.shadow,this.glow,this.hull,this.body),this.mirror=f({MIRRORH:1},gn,-.5,!1),this.mirrorG=new xn,this.mirrorG.matrixAutoUpdate=!1,this.mirrorG.add(this.mirror),e.scene.add(this.mirrorG),e.scene.add(this.group),this.on=!1}build(e,t,n){let r=this.sig||(this.sig=new Float64Array(32)),s=C=>e.pr&&e.pr[C]||0,a=C=>e.bk&&e.bk[C]||0,o=r[31]===1&&r[0]===(e.thumb||0)&&r[30]===t&&r[29]===n;for(let C=0;C<5&&o;C++)(r[1+C]!==e.d[C]||r[6+C]!==e.k[C]||r[11+C]!==s(C)||r[16+C]!==a(C))&&(o=!1);if(o)return;r[0]=e.thumb||0,r[30]=t,r[29]=n,r[31]=1;for(let C=0;C<5;C++)r[1+C]=e.d[C],r[6+C]=e.k[C],r[11+C]=s(C),r[16+C]=a(C);let l=window.KTHand,c=l.bones(e),u=this.pos,h=this.uv;if(this.U)for(let C=1;C<5;C++)this.U.uKn.value[(C-1)*2]=c[C].B[0],this.U.uKn.value[(C-1)*2+1]=c[C].B[1]+10;for(let C=0;C<5;C++){let E=c[C],N=E.fx,G=N.La,U=this.fs[C],te=C*this.nFin*3,H=C===0,j=this.sn||(this.sn=[0,0,0]);for(let A=0;A<N.cs.length;A++)j[A]=Math.sqrt(Math.max(0,1-N.cs[A]*N.cs[A]));let ie=N.cut,ye=ie.length-1,Ie=(H?96:150)*Cl,Q=A=>{if(A<=0)return H?Ie-8*Math.max(0,-A):Ie;let b=Ie;for(let D=1;D<=ye;D++){let ee=ie[D-1],Y=ie[D];if(A<=Y)return b-(A-ee)*G*j[D-1];b-=(Y-ee)*G*j[D-1]}return b-(A-U.sEnd)*G*j[ye-1]},fe=e.pr&&e.pr[C]||0,_e=e.bk&&e.bk[C]||0,Le=U.capR*.78+_e*(n||0)/(t||1)+(1-fe)*(H?16:24),ge=Q(U.sEnd),Ue=Le-ge,ht=E.f.pip,ke=H?10:34*(.7+.3*fe),Qe=ht*.5,nt=12+6*(1-fe),We=Ie+nt,Nt=E.f.dip,Pt=H?A=>{if(A<=0)return Q(A);let b=Math.min(1,Math.max(0,(A-Qe)/(U.sEnd-Qe))),D=b*b*(3-2*b);return Q(A)+Ue*D+ke*Math.exp(-Math.pow((A-ht)/.2,2))}:A=>{if(A<=0)return Ie;if(A<=ht){let Y=A/ht;return Ie+nt*Y*Y*(3-2*Y)}let b=Math.min(1.25,(A-ht)/Math.max(.05,U.sEnd-ht)),D=Math.max(0,(A-Nt)/Math.max(.05,U.sEnd-Nt)),ee=.55*Math.pow(Math.min(b,1),1.25)+.45*Math.min(1,D)*Math.min(1,D)+(b>1?(b-1)*1.6:0);return We-(We-Le)*ee},dt=(A,b)=>{let D=N.P(A);return b[0]=E.B[0]+E.u[0]*D,b[1]=E.B[1]+E.u[1]*D,b[2]=Pt(A),b};{let A=this.J||(this.J=[0,1,2,3,4].map(()=>[[0,0,0],[0,0,0],[0,0,0],[0,0,0]])),b=A[C],D=U.sEnd+U.capR/G*.85;H?(dt(U.S[0],b[0]),dt(0,b[1]),dt(E.f.pip,b[2]),dt(D,b[3])):(dt(0,b[0]),dt(E.f.pip,b[1]),dt(E.f.dip,b[2]),dt(D,b[3])),b[3][2]+=U.capR*2.4,b[2][2]+=U.capR*1.2,b[1][2]+=U.capR*.5,(this.Jpr||(this.Jpr=[1,1,1,1,1]))[C]=fe}let bt=this.ca||(this.ca=[0,0,0]),Pn=this.cb||(this.cb=[0,0,0]),It=this.cc||(this.cc=[0,0,0]),jt=this.tt||(this.tt=[0,0,0]),Zt=H?-.75:0,hn=(A,b,D,ee,Y,le,he,Z)=>{let J=E.n[0],ce=E.n[1],I=0,$=D[1]*I-D[2]*ce,X=D[2]*J-D[0]*I,ae=D[0]*ce-D[1]*J;ae<0&&($=-$,X=-X,ae=-ae);let se=Math.hypot($,X,ae)||1;$/=se,X/=se,ae/=se;let oe=Math.cos(Zt),Se=Math.sin(Zt),Ge=J*oe+$*Se,re=ce*oe+X*Se,Ee=I*oe+ae*Se,Oe=-J*Se+$*oe,me=-ce*Se+X*oe,et=-I*Se+ae*oe;for(let wt=0;wt<si;wt++){let Gn=wt/si*Math.PI*2,di=Math.cos(Gn),Ui=Math.sin(Gn),fi=te+(A*si+wt)*3,Ir=di<0?Y*.82:Y;u[fi]=b[0]+Ge*ee*Ui+Oe*Ir*di,u[fi+1]=b[1]+re*ee*Ui+me*Ir*di,u[fi+2]=b[2]+Ee*ee*Ui+et*Ir*di,h[fi]=le,h[fi+1]=di*Math.cos(Zt)+Ui*Math.sin(Zt)*(H?1:0),h[fi+2]=Z,H||(h[fi+1]=di)}},z=A=>{let b=dt(A-.025,bt),D=dt(A+.025,Pn),ee=Math.hypot(D[0]-b[0],D[1]-b[1],D[2]-b[2])||1;return jt[0]=(D[0]-b[0])/ee,jt[1]=(D[1]-b[1])/ee,jt[2]=(D[2]-b[2])/ee,jt},vn=i1;for(let A=0;A<U.S.length;A++){let b=U.S[A],D=H&&b<0?vn[A]/2:l.halfW(E.f,Math.max(0,b));!H&&b<0&&(D=l.WM[E.f.n][0]/2),H||(D*=1+.035*N.fl*Math.max(0,1-Math.abs(b-E.f.pip)/.09));let ee=Math.max(Math.exp(-Math.pow((b-E.f.pip)/.05,2)),Math.exp(-Math.pow((b-E.f.dip)/.05,2)),Math.exp(-Math.pow(b/.06,2))),Y=(H?.92:.9)*(1-.2*Math.max(0,Math.min(1,b/Math.max(.3,U.sEnd)))),le=z(b);hn(A,dt(b,It),le,D*Y,D*Y*(H&&b<0?.55:.8),b,1,ee)}let st=U.sEnd,ct=dt(st,this.ce||(this.ce=[0,0,0])),ue=z(st-.02),ft=this.te||(this.te=[0,0,0]);ft[0]=ue[0],ft[1]=ue[1],ft[2]=ue[2];let Pe=l.halfW(E.f,st)*.9*(H?.92:.9)*.8,Ne=U.S.length;for(let A=1;A<=Ku;A++){let b=A/Ku*Math.PI/2,D=Math.cos(b),ee=Math.sin(b),Y=It;Y[0]=ct[0]+ft[0]*U.capR*ee,Y[1]=ct[1]+ft[1]*U.capR*ee,Y[2]=ct[2]+ft[2]*U.capR*ee;let le=1-.22*fe*ee;hn(Ne+A-1,Y,ft,Math.max(.3,Pe*D*(1+.06*fe)),Math.max(.3,Pe*.8*D*le),st+U.capR/G*ee,1,0)}}let d=l.palmGeom(c,e),f=d.palm,g=d.web,x=this.ol||(this.ol=[]);x.length=0;let m=this.wb||(this.wb=Array.from({length:5},()=>[0,0])),p=f.length-8;for(let C=0;C<=p;C++)x.push(f[C]);x.push(g.Pi);for(let C=1;C<6;C++){let E=C/6,N=1-E,G=m[C-1];G[0]=N*N*N*g.Pi[0]+3*N*N*E*g.c1[0]+3*N*E*E*g.c2[0]+E*E*E*g.Pt[0],G[1]=N*N*N*g.Pi[1]+3*N*N*E*g.c1[1]+3*N*E*E*g.c2[1]+E*E*E*g.Pt[1],x.push(G)}x.push(g.Pt);for(let C=p+2;C<f.length;C++)x.push(f[C]);let y=a1(x,ot),S=256,M=338,T=this.po*3,R=(C,E)=>{let N=0;for(let te=1;te<5;te++){let H=c[te].B,j=(C-H[0])*(C-H[0])+(E-H[1])*(E-H[1]);N+=13*Math.exp(-j/576)}let G=c[0].at(-.5,0),U=(C-G[0])*(C-G[0])+(E-G[1])*(E-G[1]);return N+=6*Math.exp(-U/2025),N},v=this.xy||(this.xy=new Float32Array(ai.length*ot*2)),_=ai.length;for(let C=0;C<_;C++)for(let E=0;E<ot;E++){let N=y[E*2],G=y[E*2+1],U=ai[C],te=(C*ot+E)*2;v[te]=S+(N-S)*U,v[te+1]=M+(G-M)*U}for(let C=0;C<12;C++)for(let E=2;E<_;E++)for(let N=0;N<ot;N++){let G=(E*ot+N)*2,U=(E*ot+(N+1)%ot)*2,te=(E*ot+(N+ot-1)%ot)*2,H=((E-1)*ot+N)*2,j=E+1<_?((E+1)*ot+N)*2:-1,ie=j>=0?v[j]:S+(v[G]-S)*.5,ye=j>=0?v[j+1]:M+(v[G+1]-M)*.5;v[G]=v[G]*.2+.8*(v[U]+v[te]+v[H]+ie)/4,v[G+1]=v[G+1]*.2+.8*(v[U+1]+v[te+1]+v[H+1]+ye)/4}for(let C=0;C<ai.length;C++)for(let E=0;E<ot;E++){let N=T+(C*ot+E)*3,G=(C*ot+E)*2,U=v[G],te=v[G+1],H=te>330?330+(te-330)*.8:te,j=.78+.22*(1-wf(380,470,H));u[N]=U,u[N+1]=H,u[N+2]=(Vu[C]+(C>1?R(U,H):0))*(C>0?j:1)*Cl,h[N]=0,h[N+1]=1,h[N+2]=C===1?.6:0}let F=T+ai.length*ot*3;u[F]=S,u[F+1]=M,u[F+2]=Vu[Vu.length-1]*(.78+.22*(1-wf(380,470,M)))*Cl,h[F]=0,h[F+1]=1,h[F+2]=0;let L=this.wo*3,P=[400,428,456,482,506,528,548,566,582,596,608,618,626,632];for(let C=0;C<Wu;C++){let E=P[C],N=Math.min(1,(E-400)/232),G=74-6*N,U=(42-4*N)*.85,te=(120-22*N)*Cl;for(let H=0;H<oi;H++){let j=H/oi*Math.PI*2,ie=L+(C*oi+H)*3;u[ie]=262+Math.sin(j)*G,u[ie+1]=E,u[ie+2]=te+Math.cos(j)*U,h[ie]=E,h[ie+1]=Math.cos(j),h[ie+2]=0}}let k=this.g;return k.attributes.position.needsUpdate=!0,k.attributes.aUV.needsUpdate=!0,k.computeVertexNormals(),c}};function wf(i,e,t){let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}var Ll={dx:new Float64Array(512),dy:new Float64Array(512),L:new Float64Array(513),out:new Float32Array(256)};function a1(i,e){let t=i.length,n=Math.min(8,Math.floor(511/t)),r=Ll.dx,s=Ll.dy,a=Ll.L,o=Ll.out,l=0;for(let h=0;h<t;h++){let d=i[(h-1+t)%t],f=i[h],g=i[(h+1)%t],x=i[(h+2)%t];for(let m=0;m<n;m++){let p=m/n,y=p*p,S=y*p;r[l]=.5*(2*f[0]+(-d[0]+g[0])*p+(2*d[0]-5*f[0]+4*g[0]-x[0])*y+(-d[0]+3*f[0]-3*g[0]+x[0])*S),s[l]=.5*(2*f[1]+(-d[1]+g[1])*p+(2*d[1]-5*f[1]+4*g[1]-x[1])*y+(-d[1]+3*f[1]-3*g[1]+x[1])*S),l++}}a[0]=0;for(let h=1;h<=l;h++){let d=h-1,f=h%l;a[h]=a[h-1]+Math.hypot(r[f]-r[d],s[f]-s[d])}let c=a[l],u=0;for(let h=0;h<e;h++){let d=h/e*c;for(;u<l-1&&a[u+1]<d;)u++;let f=(u+1)%l,g=(d-a[u])/Math.max(1e-6,a[u+1]-a[u]);o[h*2]=r[u]+(r[f]-r[u])*g,o[h*2+1]=s[u]+(s[f]-s[u])*g}return o}var ws={src:null,loading:!1,failed:!1};function o1(i){ws.loading||(ws.loading=!0,new Al().load(i||"hand3d.glb",e=>{ws.src=e.scene},void 0,()=>{ws.failed=!0}))}var Aa=[["thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip"]].concat(["index","middle","ring","pinky"].map(i=>["-finger-phalanx-proximal","-finger-phalanx-intermediate","-finger-phalanx-distal","-finger-tip"].map(e=>i+e))),Tf=new O,Af=new O,l1=new O,Rf=new Ut,Ef=new Ut,r2=new Ut,Cf=new Fe,c1=new Fe,Xu=class{constructor(e){this.root=Tl(ws.src),this.root.matrixAutoUpdate=!1,this.B={},this.root.traverse(o=>{o.isBone&&(this.B[o.name]=o),o.isSkinnedMesh&&(this.mesh=o,o.frustumCulled=!1)}),this.rest={};for(let o in this.B)this.rest[o]=this.B[o].quaternion.clone();this.restP={};for(let o in this.B)this.restP[o]=this.B[o].position.clone();this.root.matrix.identity(),this.root.updateMatrixWorld(!0),this.rp={};for(let o in this.B)this.rp[o]=new O().setFromMatrixPosition(this.B[o].matrixWorld);this.U={uRimC:{value:new be(1,1,1)},uRimK:{value:.7},uKeyC:{value:new be(1,1,1)},uPr:{value:0},uEdgeM:{value:new be(.86,.6,.4)},uEdgeK:{value:.5},uAct:{value:new Float32Array(64)},uActCol:{value:new Float32Array(48)},uActN:{value:0},uKw:{value:20},uDpr:{value:2},uH:{value:800},uKT:{value:600},uKL:{value:0}};let t=new ji(new Uint8Array([128,128,128,255,182,182,182,255,228,228,228,255,255,255,255,255]),4,1,Mn);t.minFilter=t.magFilter=vt,t.needsUpdate=!0;let n=new Qs({color:15255976,gradientMap:t,side:gn,transparent:!0,depthWrite:!0}),r=this.U;n.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vPy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPy = position.y;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vPy; uniform vec3 uRimC; uniform float uRimK; uniform float uPr; uniform vec3 uEdgeM; uniform float uEdgeK; uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw, uDpr, uH, uKT, uKL;
vec3 keyLight() { vec2 fp = vec2(gl_FragCoord.x, uH * uDpr - gl_FragCoord.y) / uDpr; vec3 kl = vec3(0.0); for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (fp.x - uAct[j].x) / max(1.0, uKw * 1.35); kl += uActCol[j] * exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.3); } return min(kl, vec3(1.3)) * exp(-max(0.0, fp.y - uKT) / max(1.0, uKw * 4.0)) * uKL; }`).replace("#include <color_fragment>",`#include <color_fragment>
  { float fe = 1.0 - abs(normalize(vNormal).z); diffuseColor.rgb *= mix(vec3(1.0), uEdgeM, smoothstep(0.3, 0.85, fe) * uEdgeK); vec3 kL = keyLight(); float kA = clamp(max(kL.r, max(kL.g, kL.b)), 0.0, 1.0); vec3 kC = kL / max(0.001, max(kL.r, max(kL.g, kL.b))); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(kC, vec3(1.0), 0.18) * 1.05, kA * 0.72); }   /* Runde 44 (Pr\xFCfer r50: H\xE4nde ohne Tastenlicht, Haut L 173 bis 182 #EAA871 S\xE4ttigung 0,50; Referenz Thema 3 L 144 #E0762D 0,75, Vorbildvideo: die Hand \xFCber der klingenden Taste leuchtet in deren Farbe): Finger \xFCber einer klingenden Taste f\xE4rben sich in der Notenfarbe, nach unten zur Handfl\xE4che auslaufend */   /* Runde 19: Randt\xF6nung vor dem Licht, die Lichtkante bleibt obenauf */`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float fr = pow(1.0 - abs(normalize(vNormal).z), 2.0); totalEmissiveRadiance += uRimC * (smoothstep(0.22, 0.55, fr) * 0.35 + smoothstep(0.42, 0.72, fr) * 1.2) * uRimK; totalEmissiveRadiance += keyLight() * (0.2 + 0.5 * smoothstep(0.3, 0.75, fr)); }   /* Runde 24 (Pr\xFCfer r30: H\xE4nde ohne sichtbare Lichtkante, nur dunkle Kontur #532E16; Referenz Thema 3 und 5: schmale helle Kante in der Handfarbe): breiter Schein schw\xE4cher, schmale Kante deutlich heller */   /* Runde 16 (Pr\xFCfer r21: hellste 5 % #F0B381 statt #FDDA87): schmale helle Lichtkante au\xDFen dazu */`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
  { float L = dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11)); gl_FragColor.rgb = max(vec3(0.0), vec3(L) + (gl_FragColor.rgb - vec3(L)) * mix(1.75, 1.05, smoothstep(0.5, 0.85, L))); }   /* Runde 19 (Pr\xFCfer r24: H\xE4nde flach, Vorlage Licht #FCD199 bis Schatten #C67440): Schattenseite warm und satt statt grau */
  gl_FragColor.a *= 1.0 - smoothstep(0.042, 0.058, vPy);`)};let s=new yn({color:3810850,side:Vt,transparent:!0,depthWrite:!1});s.onBeforeCompile=o=>{o.uniforms.uOw=this.U.uOw,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vPy; uniform float uOw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPy = position.y;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
  transformed += normalize(objectNormal) * uOw;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vPy;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
  gl_FragColor.a *= 1.0 - smoothstep(0.0, 0.03, vPy);`)},this.U.uOw={value:.0011};let a=new gr(this.mesh.geometry,s);a.bind(this.mesh.skeleton,this.mesh.bindMatrix),a.frustumCulled=!1,a.renderOrder=this.mesh.renderOrder-.1,this.mesh.parent.add(a),this.ol=a,this.omat=s,this.mesh.material=n,this.mat=n,e.add(this.root)}anat(e,t){let n=this.rp;if(!this.LR){this.LR=Aa.map(h=>[0,1,2].map(d=>n[h[d+1]].distanceTo(n[h[d]])));let l=n["index-finger-phalanx-proximal"].clone().sub(n["pinky-finger-phalanx-proximal"]).normalize(),c=n["middle-finger-phalanx-proximal"].clone().sub(n.wrist).normalize(),u=new O().crossVectors(c,l).normalize();u.x<0&&u.negate(),this.UP=u,this.LAT=l,this.FW=c,this.NAT=Aa.map(h=>n[h[3]].clone().sub(n[h[0]]).dot(l))}let r=this.UP,s=this.LAT,a=new O,o=new O;for(let l=0;l<5;l++){let c=e[l],u=t?t[l]||0:1,h=c[0],d=c[3];if(u<.5){let k=a.copy(d).sub(h).dot(s),C=(l===0?.75:.85)*(1-u*2),E=l===0?this.NAT[0]*.25:0,N=(E-k)*C;for(let G=1;G<4;G++)c[G].addScaledVector(s,N*G/3)}if(l===0)continue;let f=this.LR[l];a.copy(d).sub(h);let g=a.dot(r),x=g*.55;o.copy(a).addScaledVector(r,-g);let m=o.length();d.addScaledVector(r,x-g),m<1e-6?(o.copy(this.FW),m=1e-6):o.multiplyScalar(1/m);let p=(k,C)=>{let E=.75*C,N=f[0]*Math.cos(k),G=-f[0]*Math.sin(k);return N+=f[1]*Math.cos(k+C),G-=f[1]*Math.sin(k+C),N+=f[2]*Math.cos(k+C+E),G-=f[2]*Math.sin(k+C+E),(N-m)*(N-m)+(G-x)*(G-x)+6e-5*C*C},y=.2,S=.8,M=1e9;for(let k=0;k<=20;k++)for(let C=0;C<=20;C++){let E=-.05+k*.025,N=.1+C*.0225,G=p(E,N);G<M&&(M=G,y=E,S=N)}let T=.04;for(let k=0;k<4;k++,T*=.5)for(let C=-2;C<=2;C++)for(let E=-2;E<=2;E++){let N=Math.min(.45,Math.max(-.05,y+C*T)),G=Math.min(.55,Math.max(.1,S+E*T)),U=p(N,G);U<M&&(M=U,y=N,S=G)}let R=.75*S,v=[y,y+S,y+S+R];typeof window<"u"&&window.__rigDbg&&(window.__rigDbg.ab||(window.__rigDbg.ab=[])).push([l,+y.toFixed(2),+S.toFixed(2),+Math.sqrt(M).toFixed(3),+m.toFixed(3),+x.toFixed(3),f.map(k=>+k.toFixed(3))]);let _=0,F=0;for(let k=0;k<3;k++)_+=f[k]*Math.cos(v[k]),F-=f[k]*Math.sin(v[k]),c[k+1].copy(h).addScaledVector(o,_).addScaledVector(r,F);let L=c[3].distanceTo(d),P=f[0]+f[1]+f[2];if(L>P*.04&&d.distanceTo(h)>c[3].distanceTo(h)){let k=Math.min(1,(L-P*.04)/(P*.2));c[3].lerp(d,.6*k),c[2].lerp(c[2].clone().add(a.copy(d).sub(c[3]).multiplyScalar(.5)),.6*k)}}}pose(e,t,n,r){let s=this.B,a=this.rp;for(let T in s)s[T].quaternion.copy(this.rest[T]),s[T].position.copy(this.restP[T]);this.root.matrix.identity(),this.root.updateMatrixWorld(!0);let o=(T,R,v,_,F,L)=>{let P=Tf.set(R[0]-v[0],R[1]-v[1],R[2]-v[2]).normalize(),k=Af.set(_[0]-T[0],_[1]-T[1],_[2]-T[2]);k.addScaledVector(P,-P.dot(k)).normalize();let C=l1.crossVectors(P,k);return C.dot(F)<0&&C.negate(),L.makeBasis(P,k,C),L},l=T=>[T.x,T.y,T.z],c=o(l(a.wrist),l(a["index-finger-phalanx-proximal"]),l(a["pinky-finger-phalanx-proximal"]),l(a["middle-finger-phalanx-proximal"]),new O(1,0,0),Cf),u=o(t,e[1][0],e[4][0],e[2][0],new O(0,0,1),c1.clone()),h=a.wrist.distanceTo(a["middle-finger-phalanx-proximal"]),f=Math.hypot(e[2][0][0]-t[0],e[2][0][1]-t[1],e[2][0][2]-t[2])/h*1.12,g=u.multiply(Cf.clone().transpose()),x=new Fe().makeTranslation(t[0],t[1],t[2]).multiply(g).multiply(new Fe().makeScale(f,f,f)).multiply(new Fe().makeTranslation(-a.wrist.x,-a.wrist.y,-a.wrist.z)),m=x.clone().invert(),p=e.map(T=>T.map(R=>new O(R[0],R[1],R[2]).applyMatrix4(m)));this.anat(p,r);let y=this.armInv||(this.armInv=s.wrist.parent.matrixWorld.clone().invert()),S=this.armQ||(this.armQ=new Ut().setFromRotationMatrix(s.wrist.parent.matrixWorld).invert());if(!this.rwq){this.rwq={};for(let T in s)this.rwq[T]=s[T].getWorldQuaternion(new Ut)}for(let T=0;T<5;T++){let R=Aa[T];for(let v=0;v<4;v++){let _=s[R[v]],F=p[T][v],L;if(v<3){let P=Tf.copy(a[R[v+1]]).sub(a[R[v]]).normalize(),k=Af.copy(p[T][v+1]).sub(F);k.lengthSq()<1e-14?k.copy(P):k.normalize(),Rf.setFromUnitVectors(P,k),L=Ef.copy(this.rwq[R[v]]).premultiply(Rf),this.lastQ=(this.lastQ||new Ut).copy(L)}else L=Ef.copy(this.lastQ);_.position.copy(F).applyMatrix4(y),_.quaternion.copy(S).multiply(L)}}this.root.updateMatrixWorld(!0);let M=0;this.errs=[];for(let T=0;T<5;T++){let R=new O().setFromMatrixPosition(s[Aa[T][3]].matrixWorld),v=new O().setFromMatrixPosition(s[Aa[T][0]].matrixWorld),_=R.distanceTo(p[T][3])*f;this.errs.push([+_.toFixed(1),+(v.distanceTo(p[T][0])*f).toFixed(1)]),M=Math.max(M,_)}this.err=M,this.root.matrix.multiplyMatrices(n,x),this.root.matrixWorldNeedsUpdate=!0,this.root.updateMatrixWorld(!0)}},Pl=class{constructor(e){this.R=e,this.scene=new Yi,this.cam=new Rn(0,1,0,-1,-1e5,1e5),this.cam.position.set(0,0,0),this.cam.up.set(0,li,ci),this.cam.lookAt(new O(0,ci,-li)),this.deck=new Yu(this.scene),this.scene.add(new ia(16773864,9067098,1.05));let t=new yr(16775408,2.5);t.position.set(-.45,-.55,1.5),this.scene.add(t),this.rigs={},o1();let n={light:[255,222,196],top:[244,194,156],mid:[222,158,120],dark:[172,104,76],nail:[252,224,210]};this.st=n,this.U={uLightC:Fi(n.light),uBase:Fi(n.top),uMid:Fi(n.mid),uShadow:Fi(n.dark),uNail:Fi(n.nail),uRim:Fi([164,107,255]),uOut:Fi([58,38,34]),uKey:Fi([255,255,255]),uPink:Fi([255,214,214]),uKeyY:{value:[0,1e5]},uPr:{value:[0,0,0,0,0]},uSEnd:{value:[1,1,1,1,1]},uPip:{value:[.5,.5,.5,.5,.5]},uDip:{value:[.7,.7,.7,.7,.7]},uKn:{value:new Float32Array(8)},uAct:{value:new Float32Array(64)},uActCol:{value:new Float32Array(48)},uActN:{value:0},uKw:{value:20},uFade:{value:[1e5,100001]},uWf:{value:[440,505]},uAlpha:{value:1},uRimK:{value:1},uHullK:{value:1},uOw:{value:3},uSh:{value:[0,0]},uFlat:{value:0},uSin:{value:li},uCos:{value:ci}},this.hands={},this.used={},this.mat=new Fe}ensure(e){if(!this.hands[e]){let t={scene:this.scene,U:{}};for(let s in this.U){let a=this.U[s].value;t.U[s]={value:Array.isArray(a)?a.slice():a}}let n=new qu(t,e);n.U=t.U;let r=window.KTHand.F;n.fs.forEach((s,a)=>{t.U.uSEnd.value[a]=s.sEnd,t.U.uPip.value[a]=r[a].pip,t.U.uDip.value[a]=r[a].dip}),this.hands[e]=n}return this.hands[e]}begin(){this.used={}}warm(e){this.deck.show(!0),this.deck.refl=!0,this.deck.show(!0),window.KTHand&&window.KTHand.palmGeom&&["L","R","Lg","Rg"].forEach(t=>{let n=this.ensure(t);n.build({thumb:0,d:[0,0,0,0,0],k:[1,1,1,1,1],pr:[0,0,0,0,0]},1,0),n.group.visible=!0,n.mirrorG.visible=!0}),e.compile(this.scene,this.cam);for(let t in this.hands)this.hands[t].group.visible=!1,this.hands[t].mirrorG.visible=!1;this.deck.show(!1)}set(e,t,n,r){if(!window.KTHand||!window.KTHand.palmGeom)return;let s=this.ensure(e),a=r.U||1;s.build(t,a,this.deck.hb),this.mat.set(n[0],n[2],0,n[4],-n[1]/li,-n[3]/li,0,-n[5]/li,0,0,a,0,0,0,0,1),s.group.matrix.copy(this.mat),s.group.matrixWorldNeedsUpdate=!0;let o=-this.deck.u.uZw.value*1.05;this.mflip=this.mflip||new Fe,this.mflip.set(1,0,0,0,0,1,0,0,0,0,-1,2*o,0,0,0,1),s.mirrorG.matrix.multiplyMatrices(this.mflip,this.mat),s.mirrorG.matrixWorldNeedsUpdate=!0,s.mirrorG.visible=!1;let l=s.U,c=(d,f)=>{d[0]=f[0]/255,d[1]=f[1]/255,d[2]=f[2]/255};c(l.uRim.value,r.col),c(l.uKey.value,r.key||r.col);let u=r.skin||this.st;if(r.tint){let d=r.tint,f=r.col,g=(y,S,M)=>[y[0]+(S[0]-y[0])*M,y[1]+(S[1]-y[1])*M,y[2]+(S[2]-y[2])*M],x=[255,255,255],m=[34,18,40],p=(y,S)=>g(y,S,d);c(l.uLightC.value,p(u.light,g(f,x,.6))),c(l.uBase.value,p(u.top,g(f,x,.3))),c(l.uMid.value,p(u.mid,g(f,x,.04))),c(l.uShadow.value,p(u.dark,g(f,m,.42))),c(l.uNail.value,p(u.nail,g(f,x,.72))),c(l.uOut.value,r.ghost?g(f,x,.35):g(f,m,.78)),c(l.uPink.value,[255,236,236]),r.ghost&&(c(l.uShadow.value,g(f,x,.15)),c(l.uMid.value,g(f,x,.35)),c(l.uBase.value,g(f,x,.55)))}else c(l.uLightC.value,u.light),c(l.uBase.value,u.top),c(l.uMid.value,u.mid),c(l.uShadow.value,u.dark),c(l.uNail.value,u.nail),c(l.uOut.value,[58,38,34]),c(l.uPink.value,[255,214,214]);l.uHullK.value=r.hullK||1,s.shadow.visible=!r.ghost,s.glow.visible=!r.ghost,r.ghost&&!s.ghostSet&&(s.ghostSet=!0,[s.body,s.hull].forEach(d=>{d.renderOrder+=10,d.material.blending=2,d.material.depthWrite=!1})),r.keyY&&(l.uKeyY.value[0]=r.keyY[0],l.uKeyY.value[1]=r.keyY[1]);for(let d=0;d<5;d++)l.uPr.value[d]=t.pr&&t.pr[d]||0;if(l.uFade.value[0]=r.fade?r.fade[0]:1e5,l.uFade.value[1]=r.fade?r.fade[1]:100001,l.uAlpha.value=r.alpha==null?1:r.alpha,l.uOw.value=(r.ow||1.6)/a,l.uSh.value[0]=.18,l.uSh.value[1]=.6,l.uRimK.value=r.rim==null?1:r.rim,s.group.visible=!0,ws.src&&r.rig!==!1&&s.J){let d=this.rigs[e]||(this.rigs[e]=new Xu(this.scene)),f=[262,432,86];d.pose(s.J,f,this.mat,s.Jpr),typeof window<"u"&&window.__rigDbg&&(window.__rigDbg[e]=JSON.parse(JSON.stringify(s.J)));let g=T=>new be(T[0]/255,T[1]/255,T[2]/255),x=r.tint||0,m=g([250,214,190]),p=g(r.col||[255,255,255]),y=Math.max(0,Math.min(1,((r.col||[0,0,0])[2]-(r.col||[0,0,0])[0])/160)),S=p.clone().lerp(new be(1,1,1),.18*(1-y)),M=Math.max(0,Math.min(1,((r.col||[0,0,0])[2]-(r.col||[0,0,0])[1])/90));if(d.mat.color.copy(g([250,204,150])).lerp(S,r.ghost?.78:.27+.22*y+.14*M*(1-y)),y>.3){let T={};d.mat.color.getHSL(T),d.mat.color.setHSL(T.h,Math.min(1,T.s*1.2+.05),T.l)}d.omat.color.copy(g(r.ghost?[70,40,60]:[138,74,48])).lerp(p,r.ghost?.72:.28),d.omat.opacity=r.ghost?Math.min(1,(r.ga||0)*.9):(r.alpha==null?1:r.alpha)*.9,d.ol.visible=!0,d.U.uOw.value=r.ghost?.0015:6e-4,d.U.uRimC.value.copy(p).lerp(new be(1,.97,.82),.4),d.U.uRimK.value=(r.ghost?.9:.72)*(r.rim==null?1:Math.max(.4,r.rim)),d.U.uEdgeM.value.setRGB(.86,.6,.4).lerp(new be(.62,.68,.94),y),d.U.uEdgeK.value=r.ghost?0:.5,d.mat.opacity=r.alpha==null?1:r.alpha,d.mat.depthWrite=!r.ghost,d.mat.blending=1,d.root.visible=!0,d.used=!0,s.body.visible=!1,s.hull.visible=!1,s.glow.visible=!1,s.shadow.visible=!1,s.mirrorG&&(s.mirrorG.visible=!1)}else s.body.visible=!0,s.hull.visible=!0,this.rigs[e]&&(this.rigs[e].root.visible=!1);this.used[e]=!0}act(e,t,n){for(let r in this.hands){let s=this.hands[r].U;s.uAct.value=e.uAct.value,s.uActCol.value=e.uActCol.value,s.uActN.value=e.uActN.value,s.uKw.value=t}for(let r in this.rigs){let s=this.rigs[r].U;s.uAct.value=e.uAct.value,s.uActCol.value=e.uActCol.value,s.uActN.value=e.uActN.value,s.uKw.value=t,s.uDpr.value=this.R.getPixelRatio(),s.uH.value=this.H||800,n&&(s.uKT.value=n.keyTop),s.uKL.value=n&&n.fx?1:0}}end(){for(let e in this.hands)this.used[e]||(this.hands[e].group.visible=!1,this.hands[e].mirrorG.visible=!1,this.rigs[e]&&(this.rigs[e].root.visible=!1))}visible(){if(this.deck.on)return!0;for(let e in this.used)return!0;return!1}resize(e,t){this.H=t,this.cam.left=0,this.cam.right=e,this.cam.top=0,this.cam.bottom=-t,this.cam.updateProjectionMatrix()}},u1=`
attribute vec4 aRect; attribute vec4 aK; attribute vec3 aCol;
uniform float uKeyTop, uS, uC, uZw, uHb, uDp, uBk, uFront, uH, uW, uWob, uPs;
varying vec3 vN; varying vec3 vQ; varying vec3 vON; varying vec4 vK; varying vec3 vCol; varying float vX; varying float vMy;
void main(){
  vec3 q = position + 0.5;
  float blk = aK.x, pr = clamp(aK.y, 0.0, 1.0);
  float x = aRect.x + q.x * aRect.z;
  float yb = blk > 0.5 ? uKeyTop + uHb * uC * 0.9 : uKeyTop;      /* hinten (schwarze Tasten etwas vor, damit sie nicht \xFCber die Linie ragen) */
  float yf = aRect.y + aRect.w;                                    /* vorn, Draufsicht */
  float ytd = mix(yf, yb, q.y);
  float top = blk > 0.5 ? uHb : 0.0, bot = -uZw;
  float z = mix(bot, top, q.z) - pr * uDp * (1.0 - q.y);           /* gedr\xFCckt: vorn tiefer */
  vec3 w = vec3(x, -ytd / uS, z);
  vN = normalize(normalMatrix * normal); vON = normal; vQ = q; vK = aK; vCol = aCol; vX = x;
  vMy = -(w.y * uS + w.z * uC);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  /* Referenz-B\xFChne 14.12.: Perspektive wie im Referenzbild, vorn breiter als an der Trefferlinie (Mitte fest) */
  gl_Position.x *= 1.0 + uPs * clamp((vMy - uKeyTop) / max(1.0, uFront - uKeyTop), 0.0, 1.0);
#ifdef MIRROR
  /* gl\xE4nzender Boden: die Klaviatur spiegelt sich an ihrer Vorderkante, leicht gewellt */
  float yfc = 1.0 - 2.0 * uFront / uH;
  gl_Position.y = 2.0 * yfc * gl_Position.w - gl_Position.y;
  vMy = 2.0 * uFront - vMy;
  gl_Position.x += sin(vMy * 0.35) * 2.0 * uWob / uW;   /* Runde 36 (Pr\xFCfer r42: Spiegelungen klingender Tasten als Schlangenlinien auch ohne Wasser; Referenz gerade, weiche Streifen): Wellen nur in Teich und Mondnacht */
#endif
}`,h1=`
uniform vec3 uW0, uW1, uW2, uB0, uB1, uB2, uLine, uFr0, uFr1, uBv;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw, uFront, uMirA, uW, uLum, uT, uV2, uCl; uniform vec3 uLt, uRt;
varying vec3 vN; varying vec3 vQ; varying vec3 vON; varying vec4 vK; varying vec3 vCol; varying float vX; varying float vMy;
vec3 sc2(vec3 v){ float m = max(v.r, max(v.g, v.b)); return clamp(m - (m - v) * 1.15, 0.0, 1.0); }
void main(){
#ifdef MIRROR
  if (vMy < uFront) discard;   /* Spiegelbild nur auf dem Boden, nicht hinter den Tasten */
#endif
  float blk = vK.x, pr = clamp(max(vK.y, vK.w), 0.0, 1.0), fl = vK.z;   /* Runde 6: Farbe folgt dem Klingen, auch wenn der Finger schon weiter ist */
  vec3 c;
  float topF = step(0.5, vON.z), frontF = step(0.5, -vON.y), side = 1.0 - topF - frontF;
  float ex = min(vQ.x, 1.0 - vQ.x);                                 /* Abstand zur Seitenkante 0..0,5 */
  if (blk < 0.5) {
    vec3 top = mix(uW2, uW0, smoothstep(0.0, 0.5, vQ.y));   /* Runde 13: Spezifikation hell bis zur Mitte (#F3E1D0, #F1E2D2), erst vorn dunkler (#DFD0C3) */          /* Elfenbein #F4F1EC zu #D9D4CC */
    top *= 0.88 + 0.12 * smoothstep(0.0, 0.1, ex);                  /* weiche Kanten; Runde 33: kr\xE4ftiger, die Fugen zwischen den Tasten lesen sich wie im Referenzbild Thema 5 */
    top = mix(top, vec3(1.0), 0.35 * (1.0 - smoothstep(0.0, 0.04, vQ.y)) * topF);   /* helle Vorderkante */
    vec3 front = mix(uFr0 * 0.72, uFr1 * 0.92, pow(smoothstep(0.12, 1.0, vQ.z), 1.7)) * (0.7 + 0.3 * smoothstep(0.0, 0.2, vQ.z)), sd = uW2 * 0.6;   /* Runde 36 (Stirn jetzt etwa 10 pt hoch; Referenz Thema 3 bis 5 oben hell, nach unten dunkler, L 60 bis 90, darunter eine dunkle Fuge): Verlauf \xFCber die ganze Stirn */   /* Vorderkante: heller Saum, dann warmer Schatten (Referenz #E4D9CE, #99695A) */
    c = top * topF + front * frontF + sd * max(0.0, side);
    /* Referenz: links leicht warm (#FAD6BA), rechts leicht rosa (#F4D0DF), hinten ein Lichtsaum der Trefferlinie */
    float sxp = clamp(vX / max(1.0, uW), 0.0, 1.0); vec3 tnt = mix(uLt, uRt, smoothstep(0.38, 0.62, sxp));
    c = mix(c, mix(tnt, vec3(1.0), 0.3), 0.15 * (topF + frontF));
    c = mix(c, mix(tnt, vec3(1.0, 0.97, 0.92), 0.55), smoothstep(0.92, 1.0, vQ.y) * 0.8 * topF);
    /* gedr\xFCckt: die Taste leuchtet von innen in der Handfarbe, an der Linie am st\xE4rksten */
    /* gedr\xFCckt: die Taste gl\xFCht von innen, hinten an der Linie fast wei\xDF */
    float cs = (max(vCol.r, max(vCol.g, vCol.b)) - min(vCol.r, min(vCol.g, vCol.b))) / max(0.01, max(vCol.r, max(vCol.g, vCol.b))), ck = smoothstep(0.55, 0.75, cs);   /* Runde 25 (Pr\xFCfer r31: Teich gedr\xFCckt Violett pastell #DDA6FF, Referenz Thema 4 #A37BF6 bis #BD92FD; Gr\xFCn grell #3FFF8E, Referenz #8ADFA8 bis #A2F9B2): kr\xE4ftige Handfarben (Glut, Mondnacht) werden verst\xE4rkt, zarte (Teich) behalten ihre S\xE4ttigung und bekommen weniger Wei\xDF */
    float mxc = max(vCol.r, max(vCol.g, vCol.b)), s0 = cs;
    vec3 sc = clamp(mxc - (mxc - vCol) * min(mix(1.1, 2.2, ck), 1.0 / max(0.05, s0)), 0.0, 1.0);   /* Runde 29 (Pr\xFCfer r35: rechte Glut-Taste #FF15AD Farbton 321 gegen Note 342 und Referenz Thema 3 #F9224B 352): S\xE4ttigung farbtontreu statt \xFCber die Helligkeit (die drehte Rosa ins Magenta) */
    sc = mix(sc, sc * vec3(1.0, 1.12, 0.7), smoothstep(0.0, 0.3, vCol.r - vCol.b) * ck) * mix(0.93, 1.0, ck);   /* warme Handfarben gl\xFChen wie im Bild etwas w\xE4rmer als die Note */   /* Runde 23 (Pr\xFCfer r29: gedr\xFCckte Taste S\xE4ttigung 0,66, Referenz Thema 3 #FF9A24 und #FE2963, 0,86 bis 0,92; Runde 22 hatte nur die flache Klaviatur ge\xE4ndert, gezeichnet wird ab Werk diese schr\xE4ge) */
    vec3 glow = mix(sc, vec3(1.0, 0.96, 0.84), (0.02 + 0.12 * fl + 0.5 * smoothstep(0.93, 0.995, vQ.y) + 0.8 * pow(1.0 - vQ.y, 2.3)) * mix(0.35, 1.0, ck));   /* Runde 31 (Pr\xFCfer r37: Glut gedr\xFCckt oben #FFB552 S\xE4ttigung 0,68, Referenz Thema 3 #FD9823 bis #FD8612, 0,86 bis 0,93; vorn passte #FEF2C6): oberes Drittel satter, vorn bleibt hell */   /* Runde 29 (Pr\xFCfer r35, selbst gemessen: Glut gedr\xFCckt \xFCber 36 pt flach #FF9313, vorn nur #FFAE4B; Referenz Thema 3 #FAA332 \xFCber #FFC248 bis #FFF2CD): vorn deutlich heller, warmwei\xDF */   /* satt in der Handfarbe, hinten ein schmaler heller Saum an der Linie, vorn heller wie im Referenzbild */   /* Runde 14 (Pr\xFCfer r19: oben 255/255/228 bis 20 pt tief): wei\xDFer Saum nur noch die hinteren 6 bis 8 pt, darunter satte Handfarbe */
    if (uV2 > 0.5) {   /* Paket B 17.12. (Niveau-Tafel: keine Taste leuchtet beim Anschlag; Referenz Thema 3, 5, 7: die gedr\xFCckte Taste gl\xFCht \xFCber die ganze Breite und L\xE4nge satt in Notenfarbe, in der Mitte ein heller Kern, innen kleine Lichtpunkte) */
      if (pr > 0.001) {   /* Pr\xFCfer 17.12.: nur auf gedr\xFCckten Tasten rechnen (Handy), Hash ohne sin, Zeit begrenzt (Mobil-GPU-Genauigkeit), kein pow mit negativer Basis */
      float qx = (vQ.x - 0.5) / 0.2, qn = (vQ.x - 0.5) / 0.09, cr2 = exp(-qx * qx), ln = vQ.y, tt = mod(uT, 64.0);
      vec3 body = mix(mix(sc, vec3(1.0), 0.3), mix(sc, vec3(1.0), 0.6), cr2) * 1.08;   /* Blindmessung Runde 2: Taste leuchtet zu wenig, Referenz gl\xFCht fast wei\xDF an der Linie */
      body = mix(body, vec3(1.0, 0.97, 0.9), 0.55 * exp(-qn * qn) * (0.5 + 0.5 * ln));
      body = mix(body, vec3(1.0, 0.97, 0.9), 0.6 * smoothstep(0.75, 1.0, ln));
      vec2 sp = vec2(vQ.x * 5.0, ln * 34.0 - tt * 2.5), sid = floor(sp) + vec2(floor(vX / max(1.0, uKw)) * 7.0, 0.0), sf = fract(sp) - 0.5;
      vec3 h3 = fract(vec3(sid.xyx) * vec3(0.1031, 0.1030, 0.0973)); h3 += dot(h3, h3.yzx + 33.33); float sh = fract((h3.x + h3.y) * h3.z);
      float spk = step(0.8, sh) * smoothstep(0.24, 0.0, length(sf * vec2(1.0, 0.55))) * (0.55 + 0.45 * sin(tt * 8.0 + sh * 40.0));
      body += vec3(1.0, 0.95, 0.85) * spk * 0.65 * smoothstep(0.08, 0.2, ex);
      vec3 fr = mix(sc * 0.9, vec3(1.0, 0.95, 0.85), 0.3 * cr2);
      c = mix(c, body * topF + fr * frontF + sc * 0.55 * max(0.0, side), pr);
      }
    } else {
    float streak = exp(-pow((vQ.x - 0.5) / 0.22, 2.0));
    { float cr = exp(-pow((vQ.x - 0.5) / 0.24, 2.0)), ed = smoothstep(0.18, 0.02, ex); glow = mix(glow, mix(glow * (1.0 + 0.3 * cr), mix(glow, vec3(1.0, 0.95, 0.82), 0.6), 0.38 * cr) * mix(1.0, 0.82, ed), uLum); glow = mix(glow, mix(sc * 1.08, vec3(1.0, 0.93, 0.8), 0.3 * cr), 0.6 * uLum * frontF); }   /* Pr\xFCfer nachher: Vorderkante der gedr\xFCckten Taste ein blasser Cremeklotz, dort gl\xFCht sie jetzt in Notenfarbe weiter */   /* Effekte 13.12. (Blindpr\xFCfer: gedr\xFCckte Taste flach wie Farbe; Referenz Thema 3, 5, 7: sie leuchtet selbst, in der Mitte fast wei\xDF, an den R\xE4ndern satt): Lichtkern l\xE4ngs durch die Taste */
    c = mix(c, glow * (1.0 + 0.1 * streak), pr * 0.95 * (topF + 0.75 * frontF));
    }
  } else {
    c = mix(uB2, uB0, vQ.y) * topF + uB1 * 1.6 * frontF + uB2 * max(0.0, side);
    /* Klavierlack: schmaler Glanzstreifen vorn und eine Spiegelung der Leuchtlinie hinten */
    float gl = exp(-pow((vQ.y - 0.16) / 0.05, 2.0)) * smoothstep(0.08, 0.2, ex);
    c += vec3(0.32) * gl * topF + uLine * 0.25 * smoothstep(0.75, 1.0, vQ.y) * topF;
    c += vec3(0.12) * (1.0 - smoothstep(0.0, 0.06, ex)) * topF;
    /* Runde 33 (Pr\xFCfer r38: Klaviatur flach; Referenz Thema 5: schwarze Tasten mit abgeschr\xE4gten, hell gl\xE4nzenden Kanten und hellerer Stirnfl\xE4che):
       Fase rundum hell in der Farbe der Leuchtlinie, Stirn vorn heller mit Glanzkante oben */
    float bev = (1.0 - smoothstep(0.02, 0.2, ex)) * smoothstep(0.02, 0.1, vQ.y);
    c += mix(uBv, uLine * 0.4, 0.45) * bev * topF;   /* Runde 37 (Pr\xFCfer r43: Fase in Glut k\xFChl lila #716782, Spezifikation #2E2428): Grundton der Fase je Thema */
    c += mix(uBv * 1.35, uLine * 0.45, 0.4) * (1.0 - smoothstep(0.0, 0.05, vQ.y)) * topF;
    c = mix(c, mix(uB0 * 2.4, uLine * 0.3, 0.16) + uBv * 1.5 * smoothstep(0.75, 1.0, vQ.z), frontF);
    c = mix(c, mix(mix(vCol, vec3(1.0), 0.45 * uLum * exp(-pow((vQ.x - 0.5) / 0.26, 2.0))), vCol * 0.55, (1.0 - vQ.y) * (1.0 - 0.4 * uLum)), pr * 0.85 * (topF + frontF));   /* Effekte 13.12.: auch die schwarze Taste gl\xFCht in der Mitte */
    c += vCol * pr * 0.25 * topF;
    if (uV2 > 0.5 && pr > 0.001) { float qb = (vQ.x - 0.5) / 0.22; c += mix(vCol, vec3(1.0), 0.45) * pr * 0.4 * exp(-qb * qb) * (0.4 + 0.6 * vQ.y) * topF; }   /* Paket B: auch die gedr\xFCckte schwarze Taste mit hellem Kern */
  }
  if (uV2 > 0.5 && blk < 0.5) c *= mix(1.0, mix(0.5, 1.0, smoothstep(0.55, 1.0, vQ.z)), frontF * (1.0 - 0.7 * pr));   /* Paket B 17.12. (Referenz 3, 5, 7: Stirnfl\xE4chen dunkel mit heller Oberkante, die Taste wirkt dick statt eines hellen Streifens) */
  /* Lichthof dezent auf den Nachbartasten, Spiegelstreifen im Lack nimmt die Notenfarben auf */
  vec3 halo = vec3(0.0), tw = vec3(0.0);
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = (vX - uAct[j].x) / max(1.0, uKw);
    halo += uActCol[j] * exp(-dx * dx * 0.7) * clamp(uAct[j].z, 0.0, 1.2);
    tw += uActCol[j] * exp(-dx * dx * 0.42) * clamp(uAct[j].z, 0.0, 1.2);
  }
  halo *= (1.0 + 3.5 * uLum) * (1.0 - 0.72 * uCl); tw *= 1.0 - 0.8 * uCl;   /* Effekte 13.12. (Masterprompt 10.1: Lichthof auf benachbarten Tasten, vorher kaum zu sehen) */
  if (blk < 0.5) { float tm = max(tw.r, max(tw.g, tw.b)); vec3 tt = clamp(tw / max(0.01, tm), 0.0, 1.0); tt = clamp(1.0 - (1.0 - tt) * 1.25, 0.0, 1.0); float tk = min(tm, 1.0) * 0.62 * (topF + 0.6 * frontF) * (1.0 - pr) * (0.5 + 0.5 * smoothstep(0.0, 0.95, vQ.y)); c = mix(c, c * tt, tk); c += halo * 0.05 * (topF + 0.5 * frontF) * (1.0 - pr); }   /* Runde 47 (eigener Vergleich mit Referenz Thema 3, 5, 6, 7 an der Trefferlinie: das Licht der gedr\xFCckten Taste f\xE4rbt die Nachbartasten etwa anderthalb Tasten weit in seiner Farbe; satt-helle Pixel 0 bis 60 pt unter der Linie Referenz 20 bis 36 %, App 0 bis 11 %): Elfenbein nimmt den Farbton an, statt nur aufgehellt zu werden (Aufhellen blieb auf Wei\xDF unsichtbar) */
  else c += halo * 0.22 * exp(-pow((vQ.y - 0.16) / 0.08, 2.0)) * (topF + 0.5 * frontF) * (1.0 - pr);
  if (uV2 > 0.5) { float hm = max(halo.r, max(halo.g, halo.b)), hk = min(hm, 1.0) * (0.75 * smoothstep(0.1, 1.0, vQ.y) * topF + 0.45 * frontF) * (1.0 - 0.6 * pr); vec3 hc = clamp(halo / max(0.01, hm), 0.0, 1.0);
    c = mix(c, c * mix(vec3(1.0), hc, 0.75) * 1.1, hk) + halo * 0.22 * (smoothstep(0.3, 1.0, vQ.y) * topF + 0.4 * frontF) * (blk > 0.5 ? 0.6 : 1.0) * (1.0 - 0.6 * pr); }   /* Blindmessung Runde 2 (gr\xF6\xDFter Hebel: Taste gl\xFCht nicht, kein Einschlag): Lichthof in Notenfarbe \xFCber Taste und Nachbarn, an der Linie am st\xE4rksten; liegt auch in der Spiegelung */
  if (uCl > 0.5) {   /* 22.12. nt21 (Video Perfect Pair): matte, ruhige Tasten, damit Haende und Noten vorn stehen; gedrueckt satt und flach in Notenfarbe, kein Laserstrich */
    if (blk < 0.5) {
      float lw = dot(c, vec3(0.33, 0.5, 0.17)); vec3 mt = mix(vec3(lw), c, 0.45) * 0.80;
      vec3 fc = mix(sc2(vCol), vec3(1.0), 0.10 + 0.16 * smoothstep(0.55, 1.0, vQ.y) + 0.25 * fl) * (0.90 + 0.10 * smoothstep(0.0, 0.12, ex));
      c = mix(mt, fc * topF + fc * 0.62 * frontF + fc * 0.45 * max(0.0, side), pr);
    } else c = mix(c, mix(vCol * 0.78, vec3(1.0), 0.06 + 0.25 * fl) * (topF * (0.82 + 0.18 * vQ.y) + 0.6 * frontF + 0.4 * max(0.0, side)), pr * 0.96);
  }
#ifdef MIRROR
  float fd = clamp(1.0 - (vMy - uFront) / (uKw * (uV2 > 0.5 ? 6.5 : 4.5)), 0.0, 1.0);   /* Paket B: Spiegelung reicht tiefer in den leeren Boden (Blindmessung Runde 2) */
  float mA = uV2 > 0.5 ? max(uMirA, 0.34) : uMirA, fq = uV2 > 0.5 ? fd * sqrt(fd) : fd * fd;   /* Blindset 9 (17.12.): Spiegelzone unter der Klaviatur wirkte leer und dunkel; Referenz 3, 5, 7: gl\xE4nzender Boden mit deutlichem Spiegelbild der Tasten */
  vec3 cM = c;
  if (uV2 > 0.5) { float sxm = clamp(vX / max(1.0, uW), 0.0, 1.0); cM += mix(uLt, uRt, smoothstep(0.3, 0.7, sxm)) * 0.22 * (0.6 + 0.4 * sin(sxm * 31.0 + vMy * 0.05) * sin(sxm * 13.0)); }   /* nasser Boden nimmt das B\xFChnenlicht der Seiten auf (Referenz 3, 5, 7: warmer und k\xFChler Schimmer statt Schwarz) */
  gl_FragColor = vec4(cM * mA * fq, 1.0);
  gl_FragColor.a = mA * fq;
  gl_FragColor.rgb = c * gl_FragColor.a;
  return;
#endif
  gl_FragColor = vec4(c, 1.0);
}`,d1=`
attribute vec4 aS; attribute vec4 aC;    /* x, Tiefe (Draufsicht), H\xF6he, Gr\xF6\xDFe | Farbe, St\xE4rke */
uniform float uS, uPs, uKT, uKF;
varying vec2 vQ; varying vec4 vC;
void main(){
  vec2 q = position.xy * 2.0 - 1.0;
  vec3 w = vec3(aS.x + q.x * aS.w, -(aS.y) / uS - q.y * aS.w, aS.z);
  vQ = q; vC = aC;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  gl_Position.x *= 1.0 + uPs * clamp((aS.y - uKT) / max(1.0, uKF - uKT), 0.0, 1.0);
}`,f1=`
varying vec2 vQ; varying vec4 vC;
void main(){
  float r = length(vQ), an = atan(vQ.y, vQ.x);
  float ray = pow(abs(cos(an * 4.0)), 22.0) * (0.55 + 0.45 * pow(abs(cos(an * 2.0)), 8.0));
  float a = (ray * exp(-r * 2.4) * 1.2 + exp(-r * r * 14.0)) * vC.a;
  gl_FragColor = vec4(mix(vC.rgb, vec3(1.0), 0.5) * a, 0.0);
}`,Yu=class{constructor(e){this.scene=e,this.on=!1,this.hb=8;let t=new Ji(1,1,1),n={uKeyTop:{value:0},uS:{value:li},uC:{value:ci},uZw:{value:10},uHb:{value:8},uDp:{value:3},uKw:{value:20},uFront:{value:0},uMirA:{value:.1},uWob:{value:1},uH:{value:800},uW:{value:400},uLt:{value:[1,.6,.3]},uRt:{value:[1,.4,.7]},uLum:{value:1},uPs:{value:0},uT:{value:0},uV2:{value:1},uCl:{value:0},uAct:{value:new Float32Array(64)},uActCol:{value:new Float32Array(48)},uActN:{value:0},uW0:{value:[1,1,1]},uW1:{value:[1,1,1]},uW2:{value:[1,1,1]},uB0:{value:[0,0,0]},uB1:{value:[0,0,0]},uB2:{value:[0,0,0]},uLine:{value:[1,1,1]},uFr0:{value:[.6,.41,.35]},uFr1:{value:[.89,.85,.81]},uBv:{value:[.14,.15,.2]}};this.u=n;let r=c=>{let u=new Li;u.setIndex(t.index),u.setAttribute("position",t.attributes.position),u.setAttribute("normal",t.attributes.normal),u.instanceCount=0;let h=new ut({vertexShader:u1,fragmentShader:h1,uniforms:n,depthTest:!0,depthWrite:!c,defines:c?{MIRROR:1}:{},transparent:!!c});c&&(h.premultipliedAlpha=!0,h.side=1);let d=new xt(u,h);return d.frustumCulled=!1,d.renderOrder=c?-1:0,d.visible=!1,e.add(d),d};this.w=r(!1),this.b=r(!1),this.mw=r(!0),this.mb=r(!0);let s=new Li;s.setAttribute("position",new _t(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),s.setIndex([0,1,2,0,2,3]),this.sS=new cn(new Float32Array(64),4),this.sC=new cn(new Float32Array(64),4),s.setAttribute("aS",this.sS),s.setAttribute("aC",this.sC),s.instanceCount=0;let a=new ut({vertexShader:d1,fragmentShader:f1,uniforms:this.su={uS:{value:li},uPs:{value:0},uKT:{value:0},uKF:{value:1}},transparent:!0,depthTest:!0,depthWrite:!1,blending:2});a.premultipliedAlpha=!0,this.star=new xt(s,a),this.star.frustumCulled=!1,this.star.renderOrder=.5,this.star.visible=!1,e.add(this.star);let o=new Li;o.setAttribute("position",s.attributes.position),o.setIndex([0,1,2,0,2,3]),this.gS=new cn(new Float32Array(64),4),this.gC=new cn(new Float32Array(64),4),o.setAttribute("aS",this.gS),o.setAttribute("aC",this.gC),o.instanceCount=0,this.ku={uS:{value:li},uLen:{value:100},uPs:{value:0},uKT:{value:0},uKF:{value:1}};let l=new ut({vertexShader:`
attribute vec4 aS; attribute vec4 aC; uniform float uS, uLen, uPs, uKT, uKF; varying vec2 vQ; varying vec4 vC;
void main(){ vec2 q = position.xy * 2.0 - 1.0; float yy = aS.y + q.y * uLen * 0.62; vec3 w = vec3(aS.x + q.x * aS.w, -yy / uS, aS.z); vQ = q; vC = aC;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); gl_Position.x *= 1.0 + uPs * clamp((yy - uKT) / max(1.0, uKF - uKT), 0.0, 1.0); }`,fragmentShader:`
varying vec2 vQ; varying vec4 vC;
void main(){ float a = (exp(-vQ.x * vQ.x * 9.0) * 0.9 + exp(-vQ.x * vQ.x * 2.2) * 0.35) * (0.35 + 0.65 * smoothstep(1.0, -0.8, vQ.y)) * smoothstep(1.0, 0.8, abs(vQ.y)) * vC.a;
  float cm = max(vC.r, max(vC.g, vC.b)), cs2 = (cm - min(vC.r, min(vC.g, vC.b))) / max(0.01, cm); vec3 s2 = clamp(mix(vec3(dot(vC.rgb, vec3(0.3, 0.55, 0.15))), vC.rgb, mix(1.0, 1.9, smoothstep(0.55, 0.75, cs2))), 0.0, 1.0); gl_FragColor = vec4(s2 * a, 0.0); }`,uniforms:this.ku,transparent:!0,depthTest:!0,depthWrite:!1,blending:2});l.premultipliedAlpha=!0,this.kglow=new xt(o,l),this.kglow.frustumCulled=!1,this.kglow.renderOrder=.4,this.kglow.visible=!1,e.add(this.kglow)}link(e,t){["aRect","aK","aCol"].forEach(n=>{[this.w,this.mw].forEach(r=>r.geometry.setAttribute(n,e.A[n])),[this.b,this.mb].forEach(r=>r.geometry.setAttribute(n,t.A[n]))})}show(e){this.w.visible=this.b.visible=this.star.visible=this.kglow.visible=e,this.mw.visible=this.mb.visible=e&&this.refl,this.on=e}set(e,t,n,r){let s=this.u,a=e.kw;s.uKeyTop.value=e.keyTop,s.uZw.value=a*Er,this.hb=a*.5,s.uHb.value=this.hb,s.uDp.value=a*.16,s.uKw.value=a,s.uFront.value=e.keyBot+a*Er*ci,s.uWob.value=e.scene==="teich"||e.scene==="mondnacht"?.3:.1,s.uH.value=e.H,s.uW.value=e.W,this.ku.uS.value=li,this.ku.uLen.value=e.keyH,s.uT.value=e.time||0,s.uV2.value=e.kv2===!1?0:1;let o=e.nt21===!0;s.uCl.value=o?1:0,s.uPs.value=e.ps||0;for(let y of[this.ku,this.su])y.uPs.value=s.uPs.value,y.uKT.value=e.keyTop,y.uKF.value=s.uFront.value;let l=(y,S)=>{y[0]=S[0]/255,y[1]=S[1]/255,y[2]=S[2]/255},c=e.scene==="mondnacht"||e.scene==="kristall",u=e.scene==="teich";if(c?(l(s.uW0.value,[238,231,246]),l(s.uW1.value,[233,225,243]),l(s.uW2.value,[208,198,224]),l(s.uFr0.value,[104,92,134]),l(s.uFr1.value,[222,216,236])):u?(l(s.uW0.value,[236,236,241]),l(s.uW1.value,[231,231,237]),l(s.uW2.value,[206,205,216]),l(s.uFr0.value,[98,98,116]),l(s.uFr1.value,[220,220,228])):(l(s.uW0.value,[244,228,212]),l(s.uW1.value,[241,226,210]),l(s.uW2.value,[223,208,195]),l(s.uFr0.value,[153,105,89]),l(s.uFr1.value,[227,217,207])),e.L&&l(s.uLt.value,e.L),e.R){let y=e.R;l(s.uRt.value,[y[0]*.55+230*.45,y[1]*.55+204*.45,y[2]*.55+255*.45])}let h=e.scene==="glut";l(s.uB0.value,h?[34,24,24]:[30,28,38]),l(s.uB1.value,h?[17,11,11]:[14,13,18]),l(s.uB2.value,h?[10,6,6]:[8,7,11]),l(s.uLine.value,e.mid||e.ui),l(s.uBv.value,h?[40,24,20]:[36,38,51]),s.uAct.value=r.uAct.value,s.uActCol.value=r.uActCol.value,s.uActN.value=r.uActN.value,[this.w,this.mw].forEach(y=>{y.geometry.instanceCount=t}),[this.b,this.mb].forEach(y=>{y.geometry.instanceCount=n}),this.refl=(e.fxl||0)>=3&&e.fx&&this.reflOn!==!1;let d=0,f=this.sS.array,g=this.sC.array;for(let y=0;y<Math.min(16,e.actN||0);y++){let S=e.act[y],M=S[4]||0;if(M>.6||!e.fx)continue;let T=S[5]?1:0,R=T?e.keyTop+e.keyH*.62*.72:e.keyTop+e.keyH*.8,v=T?this.hb+.6:.6,_=d*4,F=M<.25?1-M/.25:0,L=Math.exp(-M/.06);f[_]=S[0],f[_+1]=R,f[_+2]=v,f[_+3]=a*(.9+.9*F+.6*L),g[_]=S[3][0]/255,g[_+1]=S[3][1]/255,g[_+2]=S[3][2]/255,g[_+3]=Math.max(F,L)*1.1,d++}this.star.geometry.instanceCount=d,this.sS.needsUpdate=!0,this.sC.needsUpdate=!0;let x=0,m=this.gS.array,p=this.gC.array;for(let y=0;y<Math.min(16,e.actN||0);y++){let S=e.act[y],M=S[5]?1:0,T=x*4,R=S[4]||0;m[T]=S[0],m[T+1]=e.keyTop+e.keyH*.62,m[T+2]=(M?this.hb:0)+.8,m[T+3]=a*1.6,p[T]=S[3][0]/255,p[T+1]=S[3][1]/255,p[T+2]=S[3][2]/255,p[T+3]=(.55+.75*Math.exp(-R/.15))*(e.fx?1:.5)*(o?.12:1),x++}this.kglow.geometry.instanceCount=x,this.gS.needsUpdate=!0,this.gC.needsUpdate=!0,this.show(!0)}};var Pf=`
uniform float uBloom, uFogY, uFx, uStyle;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying vec4 vInfo;
float rund(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
`,If=Pf+`
uniform float uCl;   /* neu21: schmale Noten so hell wie die breiten, klingende behalten Farbe und Glas, das Licht steigt vom Anschlag hoch */
void main(){
  vec2 hs = vS * 0.5, c = vP - hs;
  float d = rund(c, hs, min(min(vS.x * 0.26, 6.0), vS.y * 0.5)), aa = clamp(0.5 - d, 0.0, 1.0);
  if (aa <= 0.0) discard;
  float pat = floor(vInfo.x / 2.0), blk = vInfo.x - pat * 2.0, on = vInfo.y;
  float nx = c.x / max(1.0, hs.x), yb = vS.y - vP.y, fuss = exp(-yb / 14.0);
  vec3 weiss = vec3(1.0, 0.98, 0.94), ton = vCol, col, g; float al = 1.0;
  float see = (uStyle > 0.5 && uStyle < 1.5 && vCol.b > vCol.r) ? 1.0 : 0.0;   /* Mondnacht: blaue Noten heben sich vom blauen Wasser ab (t\xFCrkis, hellere Kante) */
  ton = mix(vCol, vec3(0.36, 0.9, 1.0), 0.6 * see);
  col = ton * mix(1.0, mix(0.66, 0.9, uCl), blk);
  float rand = smoothstep(-2.4, -0.9, d);
  if (uBloom > 0.5) {                          /* Leuchten-Durchgang: nur wenig, sonst flie\xDFen Nachbarn zusammen */
    gl_FragColor = vec4(vCol * (0.16 + 0.12 * fuss) * (1.0 + 1.6 * on) * uFx * aa, aa); return;
  }
  float hoch = clamp(yb / max(1.0, vS.y), 0.0, 1.0);
  /* unten kr\xE4ftig, nach oben durchscheinend, Glanzband links, heller Fu\xDF */
  float glanz = smoothstep(-0.8, -0.58, nx) * (1.0 - smoothstep(-0.4, -0.05, nx));
  g = col * mix(1.15, 0.7, smoothstep(-0.1, 1.0, nx)) * mix(1.1, mix(0.72, 0.86, uCl), hoch);
  g = mix(g, mix(ton, weiss, 0.7), glanz * 0.6 * smoothstep(1.0, 8.0, vP.y) * smoothstep(9.0, 20.0, yb));
  g = mix(g, mix(ton, weiss, 0.5 + 0.2 * see), rand * mix(0.7, 0.95, see) * mix(1.0, 0.55, hoch));
  g = mix(g, mix(ton, weiss, 0.7) * 1.15, exp(-yb / 2.2));
  al = mix(1.0, mix(0.55, 0.74, uCl), smoothstep(0.25, 1.0, hoch) * (1.0 - rand * 0.6) * (1.0 - on) * smoothstep(20.0, 60.0, vS.y));
  g = mix(g, mix(ton, weiss, 0.62) * 1.12, on * mix(0.45 + 0.4 * fuss, 0.14 + 0.3 * exp(-yb / 70.0) + 0.42 * fuss, uCl));   /* klingend: die ganze Note hellt auf */
  if (pat > 0.5 && pat < 1.5) g *= mix(1.0, 0.5, step(0.5, fract((vP.x + vP.y) / 7.0)));   /* Farbschwach-Modus: Streifen links, Punkte rechts */
  if (pat > 1.5) { vec2 q = fract(vP / 7.0) - 0.5; g = mix(g, vec3(1.0), smoothstep(0.24, 0.16, length(q)) * 0.7); }
  al *= 1.0 - 0.35 * clamp((uFogY - vScr.y) / max(1.0, uFogY), 0.0, 1.0);
  gl_FragColor = vec4(g * aa * al, aa * al);
}`,kf=Pf+`
uniform float uCl;
void main(){
  vec2 hs = vS * 0.5; float d = rund(vP - hs, hs, min(min(vS.x * 0.26, 6.0), vS.y * 0.5));
  if (d <= -0.6 * uCl || uBloom > 0.5) discard; d = max(d, 0.0);   /* neu21: Schein reicht bis unter die Kante, sonst bleibt am runden Eck eine dunkle Naht */
  float a = (exp(-d / 2.4) * 0.42 + exp(-d / 9.0) * 0.24) * (1.0 + 0.8 * vInfo.y) * uFx * smoothstep(28.0, 12.0, d);
  a += uCl * vInfo.y * (0.30 * exp(-d / 5.0) + 0.20 * exp(-d / 13.0)) * uFx * smoothstep(28.0, 10.0, d);   /* neu21: klingende Noten strahlen weich und breit wie im Video */
  gl_FragColor = vec4(vCol * a, 0.0);
}`;var He={note:1536,key:96,grid:160,label:1600,arc:64,veil:16,spark:600},Un=30,Kf=["C","Cis","D","Dis","E","F","Fis","G","Gis","A","B","H"],Pr=Kf.concat(["C0","C1","C2","C3","C4","C5","C6","C7","C8"]),Il={klassik:0,mondnacht:1,glut:2,teich:3,kristall:4},Ff={klassik:[1,.9,1,[.72,.8,1]],mondnacht:[.55,.8,0,[.8,.86,1]],glut:[.12,.9,0,[1,.8,.6]],teich:[.35,.7,0,[.8,1,.9]],kristall:[.7,.85,0,[.86,.76,1]]},$u=[1,.85,.5,.18,.06],qf=[1,.75,.2,.04,0],lt=null,Bi,ui,Cn,Di,zn,Ca,Ul=!1,rn=1,Dn=1,Ra=1,Xf=!1,Nf=0,W={},Ze={note:0,key:0,grid:0,label:0,labelS:0,arc:0,veil:0,tail:0},Yf=new Float32Array(Pr.length),jf=new Float32Array(Pr.length),Zf=!1,yt=null,hi=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 hash2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
`,On=`
attribute vec4 aRect;  /* x, y, w, h in Pixeln */
uniform float uPad;
varying vec2 vP;       /* Position relativ zum Rechteck, in Pixeln */
varying vec2 vS;       /* Gr\xF6\xDFe des Rechtecks */
varying vec2 vScr;     /* Bildschirm-Position */
void main(){
  vec2 q = position.xy;
  vec2 p = aRect.xy - uPad + q * (aRect.zw + 2.0 * uPad);
  vP = p - aRect.xy; vS = aRect.zw; vScr = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`;function p1(){let i=new Li;return i.setAttribute("position",new _t(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i}function m1(i,e,t,n){let r=new cn(new Float32Array(n*t),t);return r.setUsage(35048),i.setAttribute(e,r),r}function Et(i,e,t,n,r,s,a,o,l){let c=p1(),u={};t.forEach(([f,g])=>{u[f]=m1(c,f,g,e)}),c.instanceCount=0;let h=new ut(Object.assign({vertexShader:n,fragmentShader:r,uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,side:en},l||{}));h.premultipliedAlpha=!0;let d=new xt(c,h);d.frustumCulled=!1,d.renderOrder=a,(o||Bi).add(d),W[i]={mesh:d,g:c,A:u,u:s}}var ir=(i,e,t)=>i.replace("varying vec2 vS;","varying vec2 vS; "+e).replace("vS = aRect.zw;","vS = aRect.zw; "+t),g1=`
uniform vec2 uRes; uniform float uKeyTop, uKeyBot, uTime, uFx, uSw, uScene, uEnergy, uFloor, uRefl, uKw, uC4;
uniform vec3 uBgTop, uBgBot, uUi, uSp, uBed0, uBed1, uL, uR;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform vec2 uNb[16];
uniform sampler2D uArt; uniform float uArtMix, uArtA, uLR, uKi, uV2; uniform vec3 uBgV, uMoon; uniform float uPort;
varying vec2 vP; varying vec2 vS;
${hi}
float ridge(float x, float s, float h){ return h * (0.55 * fbm(vec2(x * s, s)) + 0.45 * abs(sin(x * s * 1.7 + s))); }
/* Kristall: langes Sechseck, gedreht, mit Facetten */
vec4 shard(vec2 p, vec2 c, float ang, float len, float wid){
  vec2 q = p - c; float s = sin(ang), co = cos(ang); q = vec2(co * q.x + s * q.y, -s * q.x + co * q.y);
  float t = q.y / len;                 /* 0 unten, 1 Spitze */
  float hw = wid * (t < 0.78 ? 1.0 : (1.0 - t) / 0.22);
  float d = max(abs(q.x) - hw, max(-q.y, q.y - len));
  float face = q.x < -hw * 0.25 ? 0.55 : (q.x > hw * 0.3 ? 0.25 : 1.0);
  if (t > 0.78) face *= 1.15;
  return vec4(d, face, t, q.x / max(1.0, wid));
}
float gMoon = 0.0; vec3 gMoonC = vec3(0.0);
/* leuchtende Kristallgruppe: Facetten, helle Kanten, Schein (f\xFCr Kristall und Mondnacht) */
vec3 crystals(vec2 p, vec3 c, vec2 base, float sc, float seed, float bright, vec3 kc){
  for (int k = 0; k < 5; k++) {
    float fk = float(k), h = hash(vec2(fk, seed));
    float ang = -0.55 + 0.28 * fk + (h - 0.5) * 0.3, len = sc * (0.55 + 0.6 * h) * (k == 2 ? 1.4 : 1.0), wid = len * 0.2;
    vec4 s = shard(p, base + vec2((fk - 2.0) * sc * 0.16, 0.0), ang, len, wid);
    if (s.x < 0.0) {
      vec3 cc = mix(kc * 0.28, kc * 0.95, s.z) * (0.45 + 0.7 * s.y);
      cc += mix(kc, vec3(1.0), 0.35) * 0.8 * smoothstep(-2.0, 0.0, s.x);   /* helle Kante */
      cc += mix(kc, vec3(1.0), 0.3) * 0.6 * smoothstep(0.08, 0.0, abs(s.w)) * s.z;   /* leuchtende Ader in der Mitte */
      c = mix(c, cc * bright, 0.95);
    } else c += kc * 0.22 * bright * exp(-s.x / (sc * 0.12));
  }
  return c;
}
float sdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
/* Kirschbl\xFCtenzweig oben links (wie auf Bild 2): dunkler Ast, leuchtende Bl\xFCten, ein paar fallende Bl\xE4tter */
vec3 blossom(vec2 p, vec3 c){
  vec2 A = vec2(-0.04, 0.02) * uRes.x, B = vec2(0.22, 0.12) * uRes.x, C = vec2(0.38, 0.1) * uRes.x, D = vec2(0.12, 0.2) * uRes.x, E = vec2(0.28, 0.02) * uRes.x;
  float br = min(min(sdSeg(p, A, B) - 3.5, sdSeg(p, B, C) - 2.0), min(sdSeg(p, mix(A, B, 0.4), D) - 2.0, sdSeg(p, mix(A, B, 0.7), E) - 1.6));
  if (br < 0.0) c = vec3(0.05, 0.03, 0.07);
  /* 6.5.0: gr\xF6\xDFere, weiche Bl\xFCten (Pr\xFCfer: pixelig) */
  vec2 g = floor(p / 16.0); float h = hash(g + 31.0);
  if (br < 22.0 && h > 0.35) {
    vec2 o = 6.0 + hash2(g) * 4.0, q = p - g * 16.0 - o;   /* Bl\xFCte bleibt ganz in ihrer Zelle, sonst eckige R\xE4nder */ float r = length(q), an = atan(q.y, q.x);
    float rr = r * (0.82 + 0.18 * cos(an * 5.0 + h * 6.0)), R0 = 3.4 + 1.2 * h;
    float pet = smoothstep(R0 + 1.2, R0 - 0.8, rr);
    vec3 pk = mix(vec3(0.93, 0.42, 0.86), vec3(1.0, 0.86, 0.96), smoothstep(R0 * 0.6, 0.0, r));
    c = mix(c, pk * 0.9, pet * 0.92);
    c += vec3(0.85, 0.3, 0.75) * 0.16 * exp(-r / (R0 * 1.6));
  }
  /* fallende Bl\xFCtenbl\xE4tter */
  vec2 fp = vec2(p.x - uTime * 9.0, p.y - uTime * 16.0); vec2 fg = floor(fp / 70.0); float fh = hash(fg + 77.0);
  if (fh > 0.82 && p.x < uRes.x * 0.55 && p.y < uKeyTop * 0.6) { vec2 o = hash2(fg) * 70.0; float d0 = length((fp - fg * 70.0 - o) * vec2(1.0, 1.8));
    c = mix(c, vec3(1.0, 0.6, 0.9) * 0.8, smoothstep(2.6, 1.4, d0)); }
  return c;
}
/* 6.5.0 Runde 5 (Video-Messlatte): gemaltes B\xFChnenbild je Thema, f\xFCllt die B\xFChne wie "cover"; im Querformat ein Streifen um den Horizont */
vec2 artUV(vec2 p){
  float sa = uRes.x / max(1.0, uKeyTop); vec2 uv;
  if (uPort > 0.5) { float bw = min(1.0, sa / 0.72), bh = min(1.0, 0.72 / sa); return vec2(0.5 + (p.x / max(1.0, uRes.x) - 0.5) * bw, ((uScene < 1.5) ? mix(1.0, 0.8, smoothstep(0.8, 1.5, sa)) : 1.0) - (1.0 - p.y / max(1.0, uKeyTop)) * bh); }   /* 21.12. art21: Hochkant-Bild 1080 x 1500, f\xFCllt die B\xFChne, unten fest an der Linie, nie \xFCber den Rand hinaus gelesen */
  if (sa > uArtA) { float bh = uArtA / sa, cy = clamp(0.62, bh * 0.5, 1.0 - bh * 0.5); uv = vec2(p.x / max(1.0, uRes.x), cy - bh * 0.5 + p.y / max(1.0, uKeyTop) * bh); }
  else { float bw = sa / uArtA; uv = vec2(0.5 - bw * 0.5 + p.x / max(1.0, uRes.x) * bw, p.y / max(1.0, uKeyTop)); }
  if (uLR > 0.5 && uScene > 0.5 && uScene < 1.5 && sa < 1.7) { float ih = uRes.x / uArtA, y0 = uKeyTop - ih * 0.84; if (uV2 > 0.5) y0 += max(0.0, uKeyTop * 0.17 + ih * 0.07 * uMoon.z - (y0 + uMoon.y * ih)); uv = vec2(p.x / max(1.0, uRes.x), (p.y - y0) / ih); }   /* Paket B 17.12. (Blindmessung: Mond angeschnitten): Bild so weit tiefer, dass der Mond ganz im Bild steht */   /* 14.12. Mondnacht mit Tiefe (Masterprompt, Referenz Thema 7: Mond unter der Handwahl, Berge in der Mitte, See bis an die Linie): Bild auf volle Breite, so tief gesetzt, dass Mond, Bergketten und See zwischen Bedienleiste und Linie liegen */
  if (uScene > 2.5 && uScene < 3.5) uv = vec2(0.5) + (uv - vec2(0.5)) * 0.8;   /* Runde 35 (Pr\xFCfer r41: Seerosen bei 13 und 83 % der Breite hinter den fallenden Noten, Referenz Thema 4 nur am Rand): Teich-Bild 1,25-fach, die Rosen r\xFCcken an die R\xE4nder und werden dort angeschnitten wie im Referenzbild */
  /* Runde 10 (Pr\xFCfer r14, Video): B\xFChnenbild leicht unscharf wie mit Tiefensch\xE4rfe, damit die Deko nicht mit den Noten konkurriert */
  return uv;
}
/* Runde 42: Lage des gemalten Mondes im B\xFChnenbild Mondnacht (bg/mondnacht.webp 1000 x 900, Mitte 740/150, Radius 100 Bildpunkte), in Mondradien */
vec2 moonQ(vec2 p){ return (artUV(p) - uMoon.xy) * vec2(10.0, 9.0) / uMoon.z; }   /* 15.12.: Lage und Gr\xF6\xDFe des gemalten Mondes je Bild (uMoon), Standard 0,74 / 0,1667 / 1 */
float moonR(vec2 p){ return length(moonQ(p)); }
vec3 artC(vec2 p){ vec2 uv = artUV(p); if (uPort > 0.5) return texture2D(uArt, uv).rgb * (uScene < 1.5 ? 0.6 : uScene < 2.5 ? 0.8 : 0.82); if (uScene > 3.5) uv.y = min(uv.y, mix(1.0, 0.935, 1.0 - smoothstep(0.07, 0.11, uv.x)));   /* Runde 49 (Pr\xFCfer r55: rosa Splitter etwa 10 x 10 pt am linken Rand auf der Linie; Ursache: im B\xFChnenbild bg/kristall.webp steht unten links die angeschnittene Spitze eines Kristalls, Bildbereich x 0 bis 5,4 %, y ab 95,7 %, und die Bildunterkante liegt auf der Trefferlinie): in Kristall wird unten links die dunkle Zeile dar\xFCber gelesen, auch f\xFCr Glanzsterne und Bodenspiegel */
  float bias = (uScene > 0.5 && uScene < 1.5) || (uScene > 2.5 && uScene < 3.5) ? 1.0 : 0.7;
  bias *= 1.0 - 0.6 * uKi;   /* 15.12. neue gemalte B\xFChnenbilder (bg/<thema>_ki.webp): sch\xE4rfer zeigen, sonst verschwimmen Berge, Ast und Splitter */
  if (uLR > 0.5 && uScene > 0.5 && uScene < 1.5 && length((uv - uMoon.xy) * vec2(10.0, 9.0) / uMoon.z) < 1.25) bias = 0.0;   /* 14.12.: der Mond scharf (Blindpr\xFCfer: fleckig), der Rest des Bildes bleibt weich */
  if (uv.y < 0.0 && uScene > 0.5 && uScene < 1.5) {   /* 22.12. Mondnacht hochkant: \xFCber dem Bildrand wiederholte sich die oberste Bildzeile als bunte senkrechte Streifen. Jetzt gespiegelt weiter und weich in den Nachthimmel */
    float up = -uv.y; return mix(texture2D(uArt, vec2(uv.x, up), bias).rgb, texture2D(uArt, vec2(0.45, 0.08), 5.0).rgb, smoothstep(0.0, mix(0.16, 0.012, smoothstep(0.42, 0.56, uv.x)), up)); }   /* rechts sofort, sonst st\xFCnde der Mond doppelt */
  return texture2D(uArt, uv, bias).rgb; }
/* Runde 20 (Pr\xFCfer r26, Referenz Thema 4: Seerosen leuchten von innen): Rosa im Bild erkennen und weich leuchten lassen */
float lotus(vec3 a){ return smoothstep(0.04, 0.16, min(a.r, a.b) - a.g * 0.85) * smoothstep(0.25, 0.5, a.r); }
/* was sich auf dem Bild bewegt: Glut steigt, Sterne funkeln, Bl\xFCtenbl\xE4tter fallen, Gl\xFChw\xFCrmchen, Ringwellen bei jedem Ton */
vec3 artLive(vec2 p, vec3 c){
  float v = p.y / max(1.0, uKeyTop), t = uTime;
  if (uScene > 1.5 && uScene < 2.5) {
    /* Runde 11 (Pr\xFCfer r16: Glut oben fast einfarbig; Referenzbild Thema 2: roter Rauch \xFCber die ganze H\xF6he): langsame Rauchschleier, an den R\xE4ndern dichter, unten frei f\xFCr die Glut */
    if (uFx > 0.5 && uKi < 0.5) {   /* 15.12.: mit dem neuen gemalten Glut-Bild tr\xE4gt das Bild den Rauch, die gerechneten Schwaden und das Abdunkeln der R\xE4nder entfallen */
      vec2 sp = vec2(p.x * 0.0105, p.y * 0.0075 + t * 0.035);
      sp.x += 0.9 * noise(sp * 0.6 + vec2(t * 0.02, 3.3)) - t * 0.012;
      float sk = fbm(sp), sk2 = fbm(sp * 1.9 + vec2(5.2, -t * 0.05));
      float wisp = smoothstep(0.31, 0.56, sk) * (0.55 + 0.45 * smoothstep(0.3, 0.6, sk2));   /* Runde 40 (Pr\xFCfer r46: Rotanteil der B\xFChne 10,5 bis 11,5 %, Referenz Thema 3 17,7 %, Rauch an R\xE4ndern und oben): Schwaden breiter */   /* Runde 34 (Pr\xFCfer r40: rote Rauchpixel oben 9 bis 12 %, Referenz Thema 3 20 %): Schwaden dichter */   /* fbm streut nur um 0,47: enge Schwellen, sonst unsichtbar */
      float sr = smoothstep(0.07, 0.4, abs(p.x / max(1.0, uRes.x) - 0.5)), side = 0.2 + 0.8 * sr;   /* Runde 13 (Pr\xFCfer r18, Referenz Thema 3): Rauch an beiden R\xE4ndern, die Mitte bleibt frei */
      float band = smoothstep(0.0, 0.12, v) * (1.0 - smoothstep(0.5, 0.7, v));   /* Runde 12 (Pr\xFCfer r17: B\xFChne zu hell, Noten verschwinden vor der Linie): Rauch endet weit \xFCber der Linie */
      c *= 1.0 - 0.3 * band - 0.3 * (1.0 - sr) * smoothstep(0.05, 0.2, v) * (1.0 - smoothstep(0.75, 0.92, v));   /* Mitte dunkler (Referenz R 18 bis 26) */
      c *= 1.0 - 0.42 * sr * (1.0 - smoothstep(0.35, 0.6, v));   /* Runde 31 (Pr\xFCfer r37: oben links am Rand roter Schleier #43100B, Referenz Rand #220507): der Grund am Rand dunkler, die Rauchfahnen dar\xFCber bleiben */
      c += mix(vec3(0.46, 0.09, 0.05), vec3(0.7, 0.2, 0.07), smoothstep(0.6, 0.85, sk2)) * wisp * side * band * 1.0;   /* Runde 35 (Pr\xFCfer r41: rote Pixel in notenfreien Spalten oben 5,1 %, Randstreifen 9,7 %; Referenz Thema 3 11,6 und 15,5 %): Schwaden kr\xE4ftiger */
      c += vec3(0.62, 0.13, 0.07) * smoothstep(0.44, 0.66, sk) * smoothstep(0.36, 0.64, sk2) * side * smoothstep(0.0, 0.1, v) * (1.0 - smoothstep(0.34, 0.55, v)) * 0.72;   /* Runde 26 (Pr\xFCfer r32: Glut oben ohne roten Rauch, oberes Drittel R p90 58 bis 64 gegen Referenz 78, p99 98 gegen 144): oben an den R\xE4ndern dichtere, hellere Rauchballen */   /* Runde 18 (Pr\xFCfer r24: Rauch am Rand als roter Fleck #5A150D, Referenz-R\xE4nder #250507 und #1D0406): Rauch leiser */
    }
    vec2 ep = vec2(p.x, p.y + t * 34.0); vec2 ec = floor(ep / 24.0); float eh = hash(ec);
    if (eh > 0.85 && uFx > 0.5) { vec2 o = 4.0 + hash2(ec) * 16.0; o.x += sin(t * 1.3 + eh * 30.0) * 3.5;   /* Runde 13: mehr Glutpunkte, ganz in ihrer Zelle (sonst Kanten wie im Teich) */
      float dd = length((ep - ec * 24.0 - o) * vec2(1.0, 0.6)); c += mix(uL, vec3(1.0, 0.85, 0.45), 0.5) * 0.7 * smoothstep(1.8, 0.0, dd) * smoothstep(0.0, 0.6, v); }
  } else if (uScene > 0.5 && uScene < 1.5) {
    vec2 sc = floor(p / 9.0); float st = hash(sc + 4.0);
    if (st > 0.988 && v < 0.55) { vec2 o = (hash2(sc) - 0.5) * 5.0; float dd = length(fract(p / 9.0) * 9.0 - 4.5 - o);
      c += vec3(0.85, 0.85, 1.0) * 0.5 * max(0.0, sin(t * (1.0 + st * 3.0) + st * 40.0)) * smoothstep(1.4, 0.0, dd); }
    vec2 fp = vec2(p.x - t * 11.0, p.y - t * 18.0); vec2 fg = floor(fp / 64.0); float fh = hash(fg + 77.0);
    if (fh > 0.8 && uFx > 0.5) { vec2 o = hash2(fg) * 64.0; float d0 = length((fp - fg * 64.0 - o) * vec2(1.0, 1.8));
      c = mix(c, vec3(1.0, 0.68, 0.9) * 0.85, smoothstep(2.8, 1.4, d0) * 0.8); }
    /* Runde 33 (Pr\xFCfer r39: Mond grauwei\xDF #E1E7F6 und flach, Streuung L 24; Referenz Thema 7 bl\xE4ulich #A5BEF8 mit klaren Kratern, Streuung 42): Mond bl\xE4ulich, Krater kr\xE4ftiger */
    /* Runde 42 (Pr\xFCfer r48, eigener Zoom gegen Referenz Thema 7: die aus dem Bild umgef\xE4rbte Scheibe wirkte fleckig wie ein Tarnmuster, blass, ohne Hof; Referenz blaues Glas mit feinen Kratern, hellem Rand und weichem Lichthof): eigene Mondscheibe genau \xFCber dem gemalten Mond */
    { float mrr = moonR(p);
      if (uPort < 0.5 && mrr < 1.8) {
        vec2 mq = moonQ(p); float sph = sqrt(max(0.0, 1.0 - min(1.0, mrr * mrr)));
        float ma = fbm(mq * 1.7 + 2.0), fc = fbm(mq * 6.5 + 9.0), fc2 = noise(mq * 15.0 + 3.0);
        vec2 cq = mq * 5.5, ci = floor(cq); float chh = hash(ci + 11.0); vec2 co = fract(cq) - 0.5 - (hash2(ci) - 0.5) * 0.45; float cd = length(co) / (0.6 + 0.5 * hash(ci + 3.0));
        float cra = chh > 0.8 ? smoothstep(0.3, 0.18, cd) : 0.0, crr = chh > 0.8 ? exp(-pow((cd - 0.3) / 0.06, 2.0)) * (0.5 + 0.5 * smoothstep(-0.2, 0.2, co.y)) : 0.0;
        float al = dot(c, vec3(0.3, 0.59, 0.11));   /* die weichen Meere kommen aus dem gemalten Mond */
        float lum = clamp((al - 0.72) / 0.26, 0.0, 1.0) * 0.8 + 0.12 - 0.14 * smoothstep(0.4, 0.62, ma) + 0.24 * (fc - 0.5) + 0.16 * (fc2 - 0.5) - 0.08 * cra + 0.06 * crr;
        vec3 mcol = mix(vec3(0.2, 0.3, 0.74), vec3(0.84, 0.9, 0.95), clamp(lum, 0.0, 1.0));   /* unter der Helligkeitsgrenze bleiben, sonst wird die Scheibe flach */
        mcol += vec3(0.22, 0.27, 0.3) * pow(1.0 - sph, 4.0) + vec3(0.05, 0.06, 0.08) * sph;   /* der Rand leuchtet wie in der Referenz */
        float disc = smoothstep(1.0, 0.975, mrr), ho = max(0.0, mrr - 1.0);
        vec3 halo = vec3(0.42, 0.58, 1.0) * (0.3 * exp(-ho / 0.07) + 0.16 * exp(-ho / 0.32));
        c = mix(c * (1.0 - 0.35 * smoothstep(1.6, 1.0, mrr)) + halo, mcol, disc);
      } }
  } else if (uScene > 2.5 && uScene < 3.5) {
    vec2 fc = floor(p / 44.0); float fh = hash(fc + 3.0);
    if (fh > 0.86 && uFx > 0.5) { vec2 o = 13.0 + hash2(fc) * 18.0 + vec2(sin(t * 0.7 + fh * 20.0), cos(t * 0.5 + fh * 9.0)) * 4.5;   /* Runde 12 (Pr\xFCfer r17: K\xE4sten im Teich): Licht bleibt in seiner Zelle und l\xE4uft dort auf null aus */
      float dd = length(p - fc * 44.0 - o); c += mix(uSp, vec3(0.9, 1.0, 0.7), 0.5) * (0.5 + 0.5 * sin(t * 2.0 + fh * 50.0)) * (0.9 * smoothstep(2.2, 0.0, dd) + 0.25 * exp(-dd / 6.0) * (1.0 - smoothstep(6.0, 12.0, dd))); }
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float age = uAct[j].w; if (age > 1.6) continue;
      vec2 q = vec2(p.x - uAct[j].x, (p.y - uKeyTop) * 2.6);
      float rr = age * uRes.x * 0.12; float ring = exp(-pow((length(q) - rr) / 3.0, 2.0)) * (1.0 - age / 1.6);
      c += uActCol[j] * 0.35 * ring * uFx;
    }
  } else {
    vec2 fc = floor(p / 22.0); float fh = hash(fc + 9.0);
    if (fh > 0.93) { vec2 o = 7.0 + hash2(fc) * 8.0; float dd = length(p - fc * 22.0 - o);   /* Runde 12: Strahlen (6 px) nicht an der Zellkante abschneiden */
      float tw = max(0.0, sin(t * (1.5 + fh * 2.0) + fh * 60.0)); vec2 q = abs(p - fc * 22.0 - o);
      c += mix(uSp, vec3(1.0), 0.6) * 0.7 * tw * (smoothstep(1.6, 0.0, dd) + 0.5 * smoothstep(0.7, 0.0, min(q.x, q.y)) * smoothstep(6.0, 0.0, max(q.x, q.y))); }
  }
  /* Runde 7 (Vorbildvideo): weiche Lichtkugeln wie unscharfe Lichter hinter der Szene, langsam treibend, in den Hand- und Themenfarben */
  if (uFx > 0.5) {
    for (int L = 0; L < 2; L++) {
      float cs = L == 0 ? 96.0 : 61.0; vec2 bp = vec2(p.x + t * (L == 0 ? 2.5 : -4.0), p.y - t * (L == 0 ? 3.0 : 5.5)); vec2 bc = floor(bp / cs); float bh = hash(bc + float(L) * 31.0);
      if (bh > (L == 0 ? 0.55 : 0.68)) {   /* Runde 8 (Pr\xFCfer r12): Lichtkugeln halb so gro\xDF und seltener */
        vec2 o = (0.25 + 0.5 * hash2(bc + 5.0)) * cs; float rad = cs * (L == 0 ? 0.08 + 0.07 * bh : 0.05 + 0.04 * bh), dd = length(bp - bc * cs - o);
        float disc = exp(-dd * dd / (rad * rad) * 2.4), rim = 0.0;   /* Runde 9 (Pr\xFCfer r13: hartkantig wie Staub auf der Linse): weich auslaufend */
        vec3 bcol = bh > 0.8 ? uSp : (hash(bc + 11.0) > 0.5 ? uL : uR);
        float tw = 0.75 + 0.25 * sin(t * 0.6 + bh * 40.0);
        c += mix(bcol, vec3(1.0, 0.82, 0.6), 0.3) * (disc + rim) * (L == 0 ? 0.2 : 0.15) * tw * smoothstep(0.05, 0.35, v);
      }
    }
    if (uScene > 1.5 && uScene < 2.5) c += vec3(0.15, 0.055, 0.035) * (1.0 - smoothstep(0.0, 0.6, v)) * 0.55;   /* Glut: warmer Nebel oben statt Schwarz (Pr\xFCfer r11: #0B0304) */
  }
  return c;
}
vec3 scene(vec2 p){
  float v = p.y / max(1.0, uKeyTop), x = p.x / max(1.0, uRes.x), asp = uRes.x / max(1.0, uKeyTop);
  vec3 c = mix(uBgTop, uBgBot, v);
  float t = uTime;
  float artK = (uScene > 1.5 && uScene < 2.5) ? 0.85 * (1.0 - 0.78 * smoothstep(0.5, 0.92, v)) * mix(0.7, 1.0, smoothstep(0.22, 0.45, v)) : 1.0;   /* Runde 42 (Pr\xFCfer r48: Glut oberes Drittel L 15,4, Referenz Thema 3 10,8): oben ein knappes Drittel dunkler */   /* Runde 20 (Pr\xFCfer r26 und eigene Messung: 10 bis 50 pt \xFCber der Linie R 85 bis 120, Referenz Thema 3 R 67 bei 8 pt, 41 bei 20 pt, 37 bei 27 pt): Bild an der Linie noch dunkler */   /* Runde 12 (Referenz Thema 3 und Collage: zwischen den Noten fast dunkel bis an die Linie, R 35 bis 43; das Bild hatte dort R 162) */   /* Runde 10: Abdunklung von Mondnacht und Teich wieder raus (Pr\xFCfer r15: Mond und Seerosen zu blass) */   /* Runde 8 (Pr\xFCfer r12): Glut-Bergkamm oben nicht heller als das Licht \xFCber der Linie */
  if (uPort > 0.5) artK = 1.0; else
  if (uKi > 0.5 && uScene > 1.5 && uScene < 2.5) artK *= 1.7;   /* 15.12. neues Glut-Bild ist sehr dunkel gemalt: der Rauch soll sichtbar bleiben */
  if (uPort < 0.5 && uV2 > 0.5 && uScene > 1.5 && uScene < 2.5) artK *= mix(1.0, 2.2, smoothstep(0.5, 0.92, v));   /* Paket B 17.12. (Blindmessung PR 62: Glut leer, nur dunkler Rauch): untere B\xFChne nicht mehr fast schwarz */
  if (uArtMix > 0.995) {
    c = artLive(p, artC(p) * artK);
    if (uV2 > 0.5 && uScene > 1.5 && uScene < 2.5) { c += vec3(0.62, 0.13, 0.04) * pow(smoothstep(0.5, 1.0, v), 1.6) * 0.32 * (0.85 + 0.15 * sin(t * 0.8 + x * 7.0));   /* Bodenlicht: rote Glut steigt von der Linie auf wie in Referenz Thema 3 */
      vec2 eq = vec2(p.x + 6.0 * sin(p.y * 0.03 + t), p.y + t * 26.0) / 11.0, eid = floor(eq), ef = fract(eq) - 0.5; float eh = hash(eid);
      c += vec3(1.0, 0.42, 0.1) * step(0.94, eh) * smoothstep(0.2, 0.0, length(ef)) * smoothstep(0.2, 0.85, v) * (0.5 + 0.5 * sin(t * 5.0 + eh * 60.0)) * 0.9; }   /* aufsteigende Glutfunken */
  } else if (uScene < 0.5) {
    float r = length(p - vec2(uRes.x * 0.5, uKeyTop)) / (max(uRes.x, uKeyTop) * 0.75);
    c += uUi * 0.12 * clamp(1.0 - r, 0.0, 1.0);
  } else if (uScene < 1.5) {
    /* Mondnacht: Sterne, Mond aus Punkten, Berge, See mit Spiegelung */
    c = mix(vec3(0.085, 0.05, 0.22), vec3(0.17, 0.1, 0.38), smoothstep(0.0, 0.75, v));   /* 6.5.0 Spezifikation: violetter Himmel #1D114C bis #2F1B6B */
    vec2 sc = floor(p / 7.0); float st = hash(sc);
    if (st > 0.985 && v < 0.62) { vec2 o = (hash2(sc) - 0.5) * 4.0; float dd = length(fract(p / 7.0) * 7.0 - 3.5 - o);
      c += vec3(0.85, 0.85, 1.0) * (0.35 + 0.35 * sin(t * (1.0 + st * 3.0) + st * 40.0)) * smoothstep(1.3, 0.0, dd); }
    vec2 mc = vec2(uRes.x * 0.84, uKeyTop * 0.11); float mr = min(uRes.x * 0.13, uKeyTop * 0.1), md = length(p - mc);   /* Mond oben am Rand, nicht hinter den Noten (Masterprompt 12, Bild 2) */
    /* Mond: leuchtende Scheibe mit weichen Kratern, Lichthof, Wolkenschleier davor */
    c += mix(uSp, vec3(0.8, 0.85, 1.0), 0.5) * (0.16 * exp(-max(0.0, md - mr) / (mr * 0.6)) + 0.06 * exp(-max(0.0, md - mr) / (mr * 2.5)));
    if (md < mr) {
      vec2 q = (p - mc) / mr; float sph = sqrt(max(0.0, 1.0 - dot(q, q)));
      float cr = fbm(q * 2.6 + 4.0), cr2 = fbm(q * 7.0 + 1.3);
      float lum = 0.62 + 0.25 * sph - 0.22 * smoothstep(0.45, 0.7, cr) - 0.08 * cr2;
      vec3 mcol = mix(vec3(0.78, 0.80, 0.95), vec3(1.0, 0.98, 1.0), sph) * lum;
      gMoon = smoothstep(mr, mr - 1.5, md); gMoonC = mcol * 1.15;
    }
    float cl = fbm(vec2(p.x / uRes.x * 3.0 - t * 0.02, p.y / uKeyTop * 6.0));
    c = mix(c, c * 0.7 + vec3(0.06, 0.05, 0.12), smoothstep(0.55, 0.75, cl) * smoothstep(0.45, 0.15, v) * 0.6);
    float hz = 0.66;
    float m1 = hz - 0.05 - ridge(x * asp, 1.3, 0.11), m2 = hz - ridge(x * asp + 4.0, 2.4, 0.06);
    if (v > m1 && v < hz) c = mix(c, vec3(0.06, 0.05, 0.13) + uSp * 0.03 * smoothstep(m1 + 0.02, m1, v), 0.92);
    if (v > m2 && v < hz) c = mix(c, vec3(0.035, 0.03, 0.08), 0.95);
    if (v > hz) {
      float w = (v - hz) / (1.0 - hz);
      c = mix(vec3(0.05, 0.045, 0.12), vec3(0.08, 0.06, 0.17), w);
      float sh = noise(vec2(p.x * 0.05, p.y * 0.4 - t * 0.6)) * noise(vec2(p.x * 0.11 + t * 0.2, p.y * 0.9));
      float col0 = exp(-pow((p.x - mc.x) / (mr * 0.9), 2.0));
      c += mix(uSp, vec3(1.0), 0.2) * 0.30 * col0 * smoothstep(0.25, 0.6, sh) * (1.0 - w * 0.6);
      c += uL * 0.10 * exp(-pow((x - 0.12) / 0.08, 2.0)) * smoothstep(0.3, 0.7, sh) + uR * 0.10 * exp(-pow((x - 0.9) / 0.07, 2.0)) * smoothstep(0.3, 0.7, sh);
    }
    c = blossom(p, c);
    /* 6.5.0 Runde 3: keine Kristalle in der Mondnacht (geh\xF6ren zum Thema Kristall, Spezifikation: Himmel, Kirschbl\xFCten, Berge, See) */
    for (int s = 0; s < 2; s++) {
      float dx = s == 0 ? x : 1.0 - x;
      float band = exp(-pow((dx - 0.05 - 0.05 * noise(vec2(v * 3.0 - t * 0.1, float(s) * 5.0))) / 0.06, 2.0)) * smoothstep(0.1, 0.8, v);
      c += uUi * band * 0.08 * uFx;
    }
  } else if (uScene < 2.5) {
    /* Glut: Rauch steigt, Glutst\xFCcke fliegen, Horizont gl\xFCht */
    /* 6.5.0 nach Referenz: warmes Rotbraun, links oranges, rechts pinkes Licht, Rauch steigt, zur Linie hin heller */
    /* 6.5.0 Runde 3: oben fast schwarz-rotbraun (Referenz #261413 links, #160915 rechts), Licht nur nahe der Linie */
    c = mix(mix(vec3(0.075, 0.038, 0.036), vec3(0.05, 0.022, 0.05), x), vec3(0.1, 0.042, 0.048), v * v);
    c += mix(uL, vec3(1.0, 0.6, 0.3), 0.3) * 0.13 * pow(1.0 - x, 2.2) * (0.1 + 0.9 * v * v);
    c += uR * 0.06 * pow(x, 2.2) * (0.1 + 0.9 * v * v);
    float sm = fbm(vec2(x * asp * 2.2, v * 2.0 + t * 0.12)) * fbm(vec2(x * asp * 1.1 - t * 0.03, v * 3.0 + t * 0.2));
    c += mix(mix(uL, uR, x), vec3(1.0, 0.7, 0.5), 0.2) * 0.06 * smoothstep(0.15, 0.55, sm) * smoothstep(0.2, 0.95, v);
    c += mix(uL, uR, smoothstep(0.3, 0.7, x)) * 0.12 * exp(-(1.0 - v) * 7.0);
    vec2 ep = vec2(p.x, p.y + t * 38.0); vec2 ec = floor(ep / 22.0); float eh = hash(ec);
    if (eh > 0.93 && uFx > 0.5) { vec2 o = hash2(ec) * 22.0; o.x += sin(t * 1.3 + eh * 30.0) * 6.0;
      float dd = length(ep - ec * 22.0 - o); c += mix(uL, vec3(1.0, 0.9, 0.5), 0.5) * 0.55 * smoothstep(2.0, 0.0, dd) * smoothstep(0.0, 0.5, v); }
  } else if (uScene < 3.5) {
    /* Teich: dunkles Wasser, Bl\xE4tter, Lichtfunken, Ringe */
    c = mix(vec3(0.02, 0.05, 0.06), vec3(0.04, 0.11, 0.11), v);
    float wv = noise(vec2(p.x * 0.012 + t * 0.05, p.y * 0.03 - t * 0.08));
    c += uSp * 0.05 * smoothstep(0.55, 0.8, wv);
    for (int k = 0; k < 6; k++) {
      float fk = float(k); vec2 lc = vec2(uRes.x * (fk < 3.0 ? 0.08 + fk * 0.06 : 0.78 + (fk - 3.0) * 0.08), uKeyTop * (0.25 + 0.2 * fk - (fk < 3.0 ? 0.0 : 0.55)));
      lc += vec2(sin(t * 0.2 + fk) * 4.0, cos(t * 0.17 + fk) * 3.0);
      float lr = uRes.x * (0.07 + 0.02 * hash(vec2(fk, 1.0)));
      vec2 q = (p - lc) / vec2(lr, lr * 0.55); float ld = length(q);
      float notch = abs(atan(q.y, q.x) - 0.6 - fk) < 0.18 ? 1.0 : 0.0;
      if (ld < 1.0 && notch < 0.5) {
        float an = atan(q.y, q.x), vein = smoothstep(0.06, 0.0, abs(fract(an * 2.2 + fk) - 0.5) * ld) * 0.25;
        vec3 leaf = mix(vec3(0.03, 0.10, 0.08), vec3(0.06, 0.20, 0.14), 1.0 - ld) + uSp * 0.05 * vein;
        leaf += uSp * 0.14 * smoothstep(0.86, 1.0, ld);                 /* heller Rand, vom Wasser beleuchtet */
        c = mix(c, leaf, 0.9 * smoothstep(1.0, 0.96, ld));
      }
      if (k == 1 || k == 4) {
        /* Seerose: Bl\xFCtenbl\xE4tter um eine helle Mitte */
        vec2 fp = p - lc - vec2(lr * 0.3, -lr * 0.25); float fr = length(fp), fa = atan(fp.y, fp.x);
        float pr0 = fr / (lr * 0.3), shape = 0.72 + 0.28 * pow(abs(cos(fa * 2.5 + fk)), 0.6);
        float pet = smoothstep(1.0, 0.85, pr0 / shape);
        vec3 pc = mix(mix(uL, vec3(1.0, 0.62, 0.82), 0.45) * 0.32, vec3(0.42, 0.36, 0.40), smoothstep(0.7, 0.0, pr0));
        c = mix(c, pc, pet * 0.9);
        c += mix(uL, vec3(1.0, 0.7, 0.85), 0.4) * 0.12 * exp(-fr / (lr * 0.35));
      }
    }
    vec2 fc = floor(p / 40.0); float fh = hash(fc + 3.0);
    if (fh > 0.9 && uFx > 0.5) { vec2 o = hash2(fc) * 40.0 + vec2(sin(t * 0.7 + fh * 20.0), cos(t * 0.5 + fh * 9.0)) * 8.0;
      c += mix(uSp, vec3(1.0), 0.4) * 0.6 * (0.5 + 0.5 * sin(t * 2.0 + fh * 50.0)) * smoothstep(3.0, 0.0, length(p - fc * 40.0 - o)); }
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float age = uAct[j].w; if (age > 1.6) continue;
      vec2 q = vec2(p.x - uAct[j].x, (p.y - uKeyTop) * 2.6);
      float rr = age * uRes.x * 0.12; float ring = exp(-pow((length(q) - rr) / 3.0, 2.0)) * (1.0 - age / 1.6);
      c += uActCol[j] * 0.35 * ring * uFx;
    }
  } else {
    /* Kristall: Kristallgruppen an den Seiten, funkelnde Splitter */
    c = mix(vec3(0.025, 0.02, 0.07), vec3(0.07, 0.04, 0.16), v);
    c += uSp * 0.07 * fbm(vec2(x * asp * 1.5, v * 2.0 + t * 0.03));
    /* 6.5.0: Kristalle an den R\xE4ndern, nicht mitten in der Notenbahn (Pr\xFCfer: flache Splitter in der B\xFChne) */
    c = crystals(p, c, vec2(-uRes.x * 0.04, uKeyTop * 0.62), uRes.x * 0.22, 11.0, 0.8, uSp);
    c = crystals(p, c, vec2(uRes.x * 1.04, uKeyTop * 0.55), uRes.x * 0.2, 5.0, 0.8, uSp);
    c = crystals(p, c, vec2(uRes.x * 0.5, -uKeyTop * 0.02), uRes.x * 0.12, 2.0, 0.7, uSp);
    for (int k = 0; k < 0; k++) {
      float fk = float(k), side = k < 4 ? 0.0 : (k < 8 ? 1.0 : 0.5);
      vec2 base = side < 0.25 ? vec2(-0.02 * uRes.x, uKeyTop * (0.38 + 0.07 * fk)) : (side > 0.75 ? vec2(uRes.x * 1.02, uKeyTop * (0.3 + 0.08 * (fk - 4.0))) : vec2(uRes.x * 0.5, -0.02 * uKeyTop));
      float ang = side < 0.25 ? -1.15 + 0.32 * fk : (side > 0.75 ? 1.15 - 0.32 * (fk - 4.0) : 3.14159);
      float len = uRes.x * (0.16 + 0.07 * hash(vec2(fk, 2.0))), wid = len * 0.16;
      vec4 s = shard(p, base, ang, len, wid);
      if (s.x < 0.0) {
        vec3 cc = mix(uSp * 0.30, mix(uSp, vec3(1.0), 0.4) * 0.45, s.z) * s.y;
        cc += mix(uSp, vec3(1.0), 0.5) * 0.25 * smoothstep(-2.5, 0.0, s.x);
        c = mix(c, cc, 0.9);
      } else c += uSp * 0.12 * exp(-s.x / 14.0);
    }
    vec2 fc = floor(p / 52.0); float fh = hash(fc + 9.0);   /* Runde 53 (Pr\xFCfer 53: Video 62 %, \u201Edie App zerfasert in Kleinteile\u201C; eigene Z\xE4hlung kleiner heller Einzelflecken \xFCber der Linie): statt vieler 1,6 pt kleiner Sternpunkte wenige gro\xDFe, weiche Lichtpunkte in der Tiefe */
    if (fh > 0.8) { vec2 o = (0.2 + 0.6 * hash2(fc)) * 52.0; float dd = length(p - fc * 52.0 - o), rb = 3.5 + 3.0 * fract(fh * 17.0);
      float tw = 0.6 + 0.4 * sin(t * (0.4 + fh * 0.5) + fh * 60.0); c += mix(uSp, vec3(1.0), 0.35) * 0.16 * tw * exp(-dd * dd / (rb * rb)); }
  }
  if (uArtMix > 0.005 && uArtMix <= 0.995) c = mix(c, artLive(p, artC(p) * artK), uArtMix);   /* Bild blendet weich ein */
  /* Runde 15 (Pr\xFCfer r20: Mond flach, Helligkeit 170 bis 196; Referenz Thema 6: hell mit Lichthof): die Mondscheibe des Bildes wird nicht mit abgedunkelt */
  float moonK = (uPort < 0.5 && uScene > 0.5 && uScene < 1.5) ? max(smoothstep(1.0, 0.97, moonR(p)), 0.6 * smoothstep(1.5, 1.0, moonR(p))) * uArtMix : 0.0;   /* Runde 42: Scheibe und Hof nach der Lage, nicht nach der Helligkeit, sonst dunkelten die blauen Meere fleckig ab */ vec3 moonC = c;
  /* Licht \xFCber der Trefferlinie: lebt mit der Musik (laut heller, Pausen ruhiger) */
  { bool gl = uScene > 1.5 && uScene < 2.5; c += uUi * (0.06 + 0.10 * uEnergy) * (gl ? 0.8 : 1.0) * exp(-(1.0 - v) * (gl ? 40.0 : 9.0)); }   /* Runde 22 (Pr\xFCfer r28: 8 pt \xFCber der Linie R 53, Referenz 67 bis 85; 20 pt im Ziel): Saum direkt an der Linie heller, oben gleich */   /* Runde 20: in Glut nur noch ein schmaler Saum (vorher etwa 50 pt hoch, brauner Dunst \xFCber die ganze Breite) */
  /* die Szene bleibt dunkel (h\xF6chstens 40 %), nur der Mond darf heller sein */
  float dkA = (uScene > 1.5 && uScene < 2.5) ? 0.8 : (uScene > 0.5 && uScene < 1.5 ? 0.7 : 0.42);   /* Mondnacht: Himmel und Berge sichtbar (Spezifikation) */   /* Glut ist auf dem Referenzbild oben kaum dunkler */
  dkA = mix(dkA, uScene > 3.5 ? 0.72 : (uScene > 2.5 ? 0.6 : 0.8), uArtMix);   /* Runde 24 (Pr\xFCfer r30; eigene Messung im gleichen Ausschnitt \xFCber der Linie: Kristall Median 29,8 gegen Referenz Thema 5 33,2): Kristall oben etwas heller */   /* Runde 16 (Pr\xFCfer r21: Teich #222636 statt #151520, Kristall #221744 statt #191732): beide B\xFChnen oben dunkler */   /* gemaltes Bild: oben nur leicht dunkler (Runde 6: etwas heller, Referenz B\xFChnenmitte etwa 27 von 255) */
  /* Runde 51 (Pr\xFCfer 50: Teich-Wasser im mittleren B\xFChnendrittel L 17 bis 21, Referenz Thema 4 29): dort etwa zwei F\xFCnftel heller, oben und an der Linie wie bisher */
  c *= (dkA + (1.0 - dkA) * exp(-(1.0 - v) * 3.5)) * ((uScene > 2.5 && uScene < 3.5) ? mix(1.0, (0.74 + 0.16 * smoothstep(0.1, 0.35, dot(c, vec3(0.3, 0.59, 0.11)))) * (1.0 + 0.42 * smoothstep(0.4, 0.54, v) * (1.0 - smoothstep(0.74, 0.88, v))), uArtMix) : 1.0) * ((uScene > 0.5 && uScene < 1.5) ? mix(1.0, 0.76, uArtMix) : 1.0);   /* Runde 20 (eigene Messung: Mondnacht-Grund Helligkeit 43, Referenz Thema 6 und 7: 29 bis 35): Mondnacht ein Viertel dunkler (Runde 24, Pr\xFCfer r30, eigene Messung: Teich obere Viertel 62 gegen Referenz Thema 4 68: helle Bl\xE4tter und Wasserfl\xE4chen im Teich etwas heller, der dunkle Grund bleibt), der Mond bleibt */   /* Runde 17 (Pr\xFCfer r23, Referenz Thema 4: Teich unten #1A1927 statt #2B333E, oben #12121C statt #1C2031): ganze Teichb\xFChne gut ein Drittel dunkler */   /* RESONANCE: oben dunkel wie auf den Bildern, Licht sammelt sich an der Linie */
  float lim = mix(0.5, 0.82, uArtMix);   /* der Mond darf auf dem Bild hell bleiben */
  c = mix(c, moonC * 1.06, moonK); lim = mix(lim, 0.96, moonK);
  float mx = max(c.r, max(c.g, c.b)); if (mx > lim) c *= lim / mx;   /* begrenzen, ohne die Farbe auszubleichen */
  /* Runde 21 (Pr\xFCfer r27, Referenz Thema 4: Seerosen #D3A1C3 mit Spitzen 234, App #A8A2B0 mit 180, grau und ohne Hof): Seerosen erst nach dem Abdunkeln und \xFCber der Grenze, satt rosa mit hellem Kern und 6 bis 10 pt Schein */
  if (uScene > 2.5 && uScene < 3.5 && uArtMix > 0.005) { vec3 a0 = artC(p), ab = texture2D(uArt, artUV(p), 4.5).rgb; float lk = lotus(a0), lb = lotus(ab), pul = 0.88 + 0.12 * sin(uTime * 0.9 + p.x * 0.01), lm = max(a0.r, max(a0.g, a0.b));
    c = mix(c, min(a0 * vec3(1.0, 0.72, 0.84) * (0.86 + 0.12 * pul), vec3(0.94)), lk * 0.85 * uArtMix);   /* Runde 22 (Pr\xFCfer r28: Seerosen jetzt flache Bonbon-Silhouetten #F19FE3 ohne Blattzeichnung, Referenz #99679A schattiert): Farbe aus dem Bild selbst, nur rosa get\xF6nt, die Bl\xE4tter bleiben gezeichnet */
    c += vec3(0.5, 0.15, 0.36) * lb * lb * 0.3 * uArtMix * pul; }
  /* Runde 23 (Pr\xFCfer r29, Referenz Thema 7: Mondnacht zu karg, im Bild glitzert der See unter dem Mond, Dunst liegt \xFCber dem Wasser; Teich ohne Glanzlichter, Wasser und Bl\xE4tter matt): Mondbahn und Dunst, im Teich Glitzern und stille Ringe abseits der Linie */
  if (uPort < 0.5 && uFx > 0.5 && uArtMix > 0.005 && uScene > 0.5 && uScene < 1.5) { vec2 uv = artUV(p); float lk = smoothstep(0.64, 0.7, uv.y) * (1.0 - smoothstep(0.92, 0.99, uv.y)), hw = 0.035 + 0.06 * clamp((uv.y - 0.66) / 0.3, 0.0, 1.0), cx = exp(-pow((uv.x - uMoon.x - 0.005) / hw, 2.0));
    vec2 gp = vec2(uv.x * 150.0, uv.y * 110.0), gi = floor(gp), gf = fract(gp) - 0.5; float gh = hash(gi + 17.0); float gl = smoothstep(0.34, 0.05, length((gf - (vec2(hash(gi + 3.0), hash(gi + 9.0)) - 0.5) * 0.4) * vec2(1.0, 1.5))) * step(0.9, gh) * pow(max(0.0, sin(t * (1.0 + gh * 2.2) + gh * 70.0)), 2.0) * 1.6;   /* Runde 53 (Pr\xFCfer 53: \u201Edie App zerfasert in Kleinteile\u201C): halb so viele Funkel in der Mondbahn, die S\xE4ule bleibt */   /* Runde 30 (Pr\xFCfer r35: Mondbahn aus waagerechten Strichreihen, wirkt gerastert; Referenz Thema 7: senkrechte schimmernde Lichts\xE4ule mit feinen Funkeln): kleine runde Funkel statt Striche, dazu eine weiche senkrechte S\xE4ule mit Schlieren */   /* Runde 26 (Pr\xFCfer r32: Mondbahn aus harten waagerechten Strichen wirkt unruhig): k\xFCrzere, weichere Glanzpunkte, ruhiger */
    c += vec3(0.78, 0.84, 1.0) * lk * uArtMix * (0.5 * gl * cx + 0.12 * cx * (0.7 + 0.3 * noise(vec2(uv.x * 34.0, uv.y * 6.0 - t * 0.2))));
    float hz = smoothstep(0.58, 0.66, uv.y) * (1.0 - smoothstep(0.7, 0.8, uv.y)) * smoothstep(0.45, 0.7, fbm(vec2(uv.x * 4.0 - t * 0.025, uv.y * 14.0)));
    c += vec3(0.1, 0.1, 0.19) * hz * uArtMix; }
  if (uFx > 0.5 && uArtMix > 0.005 && uScene > 2.5 && uScene < 3.5) {
    vec2 wc = floor(vec2(p.x / 26.0, p.y / 9.0)); float wh = hash(wc + 41.0);
    if (wh > 0.9 && v > 0.18 && v < 0.9) { vec2 o = vec2(6.0 + hash(wc + 3.0) * 14.0, 4.5); vec2 q = p - vec2(wc.x * 26.0, wc.y * 9.0) - o;
      float tw = max(0.0, sin(t * (1.1 + wh * 2.0) + wh * 80.0)); c += mix(uSp, vec3(1.0), 0.55) * 0.45 * tw * uArtMix * smoothstep(1.2, 0.0, abs(q.y)) * smoothstep(5.0, 1.0, abs(q.x)); }
    vec2 rc = floor(p / 120.0); float rh = hash(rc + 57.0), ph = fract(t / 4.5 + rh * 7.0);
    if (rh > 0.55 && v > 0.15 && v < 0.85) { vec2 o = (0.3 + 0.4 * hash2(rc + 9.0)) * 120.0; vec2 q = p - rc * 120.0 - o; q.y *= 2.6;
      float rr = 6.0 + ph * 34.0; c += mix(uSp, vec3(0.8, 1.0, 0.9), 0.4) * 0.16 * (1.0 - ph) * exp(-pow((length(q) - rr) / 1.6, 2.0)) * uArtMix; }
  }
  /* Runde 22 (Pr\xFCfer r27: Lichtpunkte im B\xFChnenbild Kristall 0,2 % gegen Referenz Thema 5 1,2 %, Teich 0,8 % gegen 1,5 %): Glanzsterne auf den hellen Kristallen des Bildes und mehr Gl\xFChw\xFCrmchen \xFCber dem Wasser, erst nach dem Abdunkeln */
  if (uFx > 0.5 && uArtMix > 0.005 && uScene > 2.5) {
    bool kr = uScene > 3.5; float cs = kr ? 18.0 : 30.0; vec2 gc = floor(p / cs); float gh = hash(gc + (kr ? 21.0 : 13.0));
    if (gh > (kr ? 0.8 : 0.9)) {   /* Runde 53 (Pr\xFCfer 53: \u201Edie App zerfasert in Kleinteile\u201C): halb so viele Glanzsterne und Gl\xFChw\xFCrmchen */
      vec2 o = (0.3 + 0.4 * hash2(gc + 2.0)) * cs + (kr ? vec2(0.0) : vec2(sin(t * 0.6 + gh * 30.0), cos(t * 0.45 + gh * 11.0)) * 3.0);
      vec2 q = p - gc * cs - o; float dd = length(q), tw = max(0.0, sin(t * (0.8 + gh * 1.7) + gh * 70.0));
      if (kr) { vec3 a1 = artC(gc * cs + o); float on2 = smoothstep(0.36, 0.6, max(a1.r, max(a1.g, a1.b))); vec2 aq = abs(q);
        c += mix(uSp, vec3(1.0), 0.7) * 0.9 * tw * on2 * uArtMix * (smoothstep(1.5, 0.0, dd) + 0.5 * smoothstep(0.7, 0.0, min(aq.x, aq.y)) * smoothstep(5.0, 0.0, max(aq.x, aq.y))); }
      else c += mix(vec3(0.75, 1.0, 0.6), uSp, 0.3) * (0.35 + 0.65 * tw) * uArtMix * (0.5 * exp(-dd * dd / 7.0) + 0.3 * exp(-dd / 4.5) * (1.0 - smoothstep(5.0, 8.0, dd))) * smoothstep(0.08, 0.2, v) * (1.0 - smoothstep(0.86, 0.95, v));
    }
  }
  if (uScene > 1.5 && uScene < 2.5) c *= 1.0 - 0.48 * (1.0 - smoothstep(128.0, 215.0, p.y));   /* Runde 32 (Pr\xFCfer r38: Glut obere 50 pt der B\xFChne L 16,9, Referenz Thema 3 9,4): oberste 80 pt etwa halb so hell */
  /* Runde 31 (eigener Vergleich mit Referenz Thema 3 bis 7 nach Pr\xFCfer r36 \u201EB\xFChnen ohne feine Details\u201C): feine Lichts\xE4ulen, d\xFCnne senkrechte Lichtstriche mit weichem Hof und unterschiedlicher L\xE4nge sinken langsam hinter den Noten (keine Regentropfen: an beiden Enden weich), einzelne in der Handfarbe, in Mondnacht und Kristall deutlich, in Glut und Teich leise */
  if (uFx > 0.5) {
    float rk = uScene < 0.5 ? 0.05 : (uScene < 1.5 ? 0.2 : (uScene < 2.5 ? 0.12 : (uScene < 3.5 ? 0.11 : 0.28)));   /* Runde 55 (Ruhe): feine Lichts\xE4ulen in Mondnacht 0,2 statt 0,3 und Teich 0,11 statt 0,16 */
    vec3 rc0 = (uScene > 1.5 && uScene < 2.5) ? vec3(1.0, 0.42, 0.18) : mix(uSp, vec3(0.62, 0.45, 1.0), 0.65), rs = vec3(0.0);
    float cw = max(7.0, (uKw > 1.0 ? uKw : uRes.x / 26.0) * 0.5);
    for (int k = 0; k < 2; k++) {
      float fk = float(k), off = fk * cw * 0.5, ci = floor((p.x + off) / cw), h = hash(vec2(ci, 31.0 + fk * 7.0));
      if (h > 0.55) {
        float xc = (ci + 0.5 + (hash(vec2(ci, 5.0 + fk)) - 0.5) * 0.5) * cw - off, dx = abs(p.x - xc);
        float L = 70.0 + 170.0 * hash(vec2(ci, 9.0 + fk)), sp = 12.0 + 22.0 * hash(vec2(ci, 13.0 + fk)), per = uKeyTop + L + 80.0 + 260.0 * hash(vec2(ci, 17.0 + fk)), hc = hash(vec2(ci, 29.0 + fk));
        float dy = mod(t * sp + h * 997.0, per) - p.y;
        float a = smoothstep(0.0, L * 0.25, dy) * (1.0 - smoothstep(L * 0.45, L, dy)) * (0.55 + 0.45 * hash(vec2(ci, 23.0 + fk)));
        vec3 bc = hc > 0.72 ? mix(xc < uRes.x * 0.5 ? uL : uR, rc0, 0.35) : rc0;
        rs += bc * a * (exp(-dx * dx / 0.5) * 0.7 + 0.42 * exp(-dx * dx / 7.0));
      }
    }
    c += rs * rk * smoothstep(0.04, 0.22, v) * (1.0 - smoothstep(0.88, 1.0, v));
  }
  /* Runde 50 (Pr\xFCfer r55 und Runde 49: Mondnacht 120 bis 40 pt \xFCber der Linie satt-hell etwa 9 bis 18 % gegen Referenz Thema 7 30 %; in Thema 6 und 7 steigen \xFCber den Notengruppen weiche, gebogene Lichtschwaden in Notenfarbe auf, au\xDFen ins Violett): je klingender Taste Schwaden, die neben der Note ansetzen, nach au\xDFen schwingen und oben verwehen; an den Au\xDFenseiten einer Notengruppe zwei Str\xE4nge, zur Nachbarnote hin nur ein leiser; im B\xFChnenbild hinter den Noten, erst ab etwa 12 pt \xFCber der Linie, damit Anschlagstern und wartende Noten unber\xFChrt bleiben */
  if (uPort < 0.5 && uSw > 0.5 && uScene > 0.5 && uScene < 1.5) { float hh = uKeyTop - p.y;   /* Runde 50: Schwaden nur auf h\xF6chster Effektstufe (sinkt von selbst, wenn das Handy unter 50 Bildern pro Sekunde bleibt) */
    if (hh > 8.0 && hh < 175.0) { float W = 0.0, Hz = 0.0; vec3 C = vec3(0.0);
      for (int j = 0; j < 16; j++) { if (j >= uActN) break;
        if (abs(p.x - uAct[j].x) > 40.0 + hh * 0.8) continue;   /* Runde 50: weit entfernte Noten \xFCberspringen, spart Rechenzeit */
        float z = clamp(uAct[j].z * 1.45, 0.0, 1.0), kwj = uAct[j].y / 1.2, sd = fract(uAct[j].x * 0.0137);
        float env = smoothstep(10.0, 38.0, hh) * (1.0 - smoothstep(85.0, 170.0, hh));
        for (int k = 0; k < 2; k++) { float sg = k == 0 ? -1.0 : 1.0, nbF = k == 0 ? uNb[j].x : uNb[j].y;   /* Paket B 12.12. (Leistung): ob auf dieser Seite ein Nachbarton liegt, rechnet jetzt einmal je Bild die App (uNb), nicht mehr jeder Bildpunkt in einer Schleife \xFCber alle T\xF6ne; gleiche Regel wie hier vorher: */   /* Runde 51: Abstand 130 statt 80 pt, sonst kreuzten sich die Schwaden zweier Noten rund 100 pt auseinander zum Netz; zur Nachbarnote hin nur ein leiser Schwaden, sonst kreuzen sie sich zum Gitter */
          for (int m = 0; m < 2; m++) { float fm = float(m); if (m == 1 && nbF > 0.5) break; float ph = sd * 6.2832 + sg * 1.9 + fm * 2.4;
            float xc = uAct[j].x + sg * (kwj * 0.42 + fm * (5.0 + hh * 0.05) + hh * (0.16 + 0.08 * sin(ph)) + hh * hh * 0.0012) + 5.0 * sin(hh * 0.045 - t * 0.7 + ph) + 2.5 * sin(hh * 0.11 + t * 1.1 + ph * 2.0);
            float wd = 2.3 + hh * 0.03 - 0.6 * fm, tw = 0.5 + 0.5 * sin(hh * 0.06 - t * 1.2 + ph * 3.0), dq = (p.x - xc) / wd;
            float r = exp(-dq * dq) * (0.35 + 0.65 * tw) * env * z * (nbF > 0.5 ? 0.3 : 1.0 - 0.35 * fm), hz = exp(-dq * dq * 0.12) * env * z * (nbF > 0.5 ? 0.3 : 1.0);
            vec3 cc = mix(mix(uActCol[j], vec3(0.7, 0.56, 0.24), 0.7 * smoothstep(0.15, 0.45, uActCol[j].r - uActCol[j].b)), vec3(0.42, 0.5, 1.0), smoothstep(12.0, 42.0, hh) * (0.85 + 0.15 * fm));   /* Runde 51 (Pr\xFCfer 50: Mondnacht links 10/20 pt Zeilenmedian 123 bis 179 / 79 bis 164, Referenz Thema 6 und 7 101 bis 125 / 67 bis 97, lachsrosa Schleier \xFCber der linken B\xFChnenh\xE4lfte): Schwaden nur am Fu\xDF in Notenfarbe, ab etwa 15 pt k\xFChles Violettblau, d\xFCnner und durchscheinender */
            W += r; Hz += hz; C += cc * (r + 0.15 * hz); } } }
      if (W + Hz > 0.001) { vec3 sc = C / max(0.001, W + 0.15 * Hz); c = mix(c, min(sc * 1.05, vec3(1.0)), clamp(W * 0.55, 0.0, 0.48)) + vec3(0.5, 0.56, 1.0) * clamp(Hz, 0.0, 1.0) * 0.04; } } }   /* Runde 55 (Ruhe, eigene Sichtpr\xFCfung: in Mondnacht machen die Schwaden die meiste Unruhe): Schwaden gut ein F\xFCnftel durchscheinender (0,55 und h\xF6chstens 0,48 statt 0,7 und 0,6), Farbe bleibt */
  /* Runde 51 (Pr\xFCfer 50: unteres B\xFChnendrittel Median L Mondnacht 34 bis 52 gegen Referenz Thema 6 und 7 59 bis 64, Kristall 24 bis 36 gegen Thema 5 41; satt-helle Pixel 120 bis 40 pt Mondnacht 12,2 gegen 22 bis 30 %, Kristall 12,8 gegen 19,2 %): ruhige, gebogene, durchscheinende Lichtb\xE4nder etwa 20 bis 100 pt \xFCber der Linie, \xFCber klingenden Tasten kr\xE4ftiger; kein Gitter, nur drei weiche B\xF6gen \xFCber die ganze Breite */
  if ((uScene > 0.5 && uScene < 1.5) || uScene > 3.5) { float hh = uKeyTop - p.y;
    if (hh > 1.5 && hh < 150.0) { bool mn = uScene < 1.5; float act = 0.0, wm = 0.0;
      for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (p.x - uAct[j].x) / 75.0, zj = clamp(uAct[j].z * 1.45, 0.0, 1.0); act += exp(-dx * dx) * zj; wm += exp(-dx * dx * 2.25) * zj * smoothstep(0.15, 0.45, uActCol[j].r - uActCol[j].b); }
      act = clamp(act, 0.0, 1.0); wm = clamp(wm, 0.0, 1.0); float B = 0.0;
      if (mn) c += vec3(0.18, 0.32, 1.0) * (uLR > 0.5 ? 0.36 : 0.68) * smoothstep(1.5, 6.0, hh) * exp(-max(0.0, hh - 6.0) / 45.0) * (1.0 - smoothstep(42.0, 64.0, hh)) * (0.72 + 0.28 * sin(p.x * 0.017 + t * 0.25 + 1.3 * sin(p.x * 0.0061 - t * 0.11))) * (0.6 + 0.4 * act) * (1.0 - wm);   /* Runde 52 (Pr\xFCfer 51: Mondnacht satt-hell 3 bis 40 pt 26,8 gegen Referenz Thema 6 und 7 42,5 bis 43,5 %; eigene Messung nach H\xF6hen: bei 10 bis 40 pt 6 bis 29 gegen 28 bis 52 %, vor allem in der Mitte und rechts): sattes, tiefes Blaulavendel dicht \xFCber der Linie bis etwa 40 pt, hell im Blaukanal, aber dunkel im Gesamtwert; \xFCber orangen Noten fast aus, dort bleibt der goldene Hof */
      for (int k = 0; k < 3; k++) { if (!mn) break; float fk = float(k);   /* Runde 57: die Wellenb\xE4nder gibt es nur noch in Mondnacht */
        float yc = 36.0 + fk * 24.0 + (8.0 + 3.0 * fk) * sin(p.x * (0.0105 + fk * 0.0035) + t * (0.16 + 0.05 * fk) + fk * 2.1) + 4.0 * sin(p.x * 0.026 - t * 0.23 + fk * 4.0);
        float dq = (hh - yc) / ((4.5 + 2.0 * fk) * (mn ? 0.9 : 0.8));
        B += exp(-dq * dq) * (0.5 + 0.5 * sin(p.x * (0.009 - fk * 0.002) + t * 0.27 + fk * 1.7)) * (1.0 - 0.22 * fk); }
      float env = smoothstep(4.0, 26.0, hh) * (1.0 - smoothstep(70.0, 140.0, hh));
      vec3 vc = mn ? vec3(0.4, 0.5, 1.0) : vec3(0.62, 0.3, 1.0);
      if (mn) c += vc * (B * (uLR > 0.5 ? 0.36 : 0.62) * (0.12 + 0.88 * act) + env * 0.02 * (0.5 + 0.5 * act));   /* Runde 55 (Koordinator, Pr\xFCfer r61 Ruhe: B\xFChne durch Wellenb\xE4nder unruhiger als das Video mit wenigen klaren Lichtern): Mondnacht-B\xE4nder fern klingender T\xF6ne auf 12 % statt 30 %, \xFCber den T\xF6nen wie bisher */
      else { float ak = 0.0; vec3 kc = vec3(0.0);   /* Runde 55 (Pr\xFCfer r61 A6: violette Wellenb\xE4nder 36 bis 100 pt \xFCber die ganze Breite, auch fern klingender T\xF6ne; Ref 5 hat Licht nur an Noten und Linie; Vorschlag Bogen nur \xFCber klingenden T\xF6nen, dazwischen weich auslaufen; satt-hell 120 bis 40 pt soll nicht unter etwa 12 % fallen): die B\xF6gen nur noch \xFCber klingenden T\xF6nen (Glocke etwa 40 pt), zwischen nahen T\xF6nen laufen sie als Bogen von Ton zu Ton weiter, fern davon aus; dazu \xFCber jedem klingenden Ton eine weiche senkrechte Lichts\xE4ule in Notenfarbe mit Violett, 8 bis etwa 130 pt hoch */
        for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dxj = p.x - uAct[j].x, zj = clamp(uAct[j].z * 1.45, 0.0, 1.0), cw = 6.0 + hh * 0.035; ak += exp(-dxj * dxj / 2500.0) * zj; kc += mix(uActCol[j], vec3(0.62, 0.3, 1.0), 0.35) * exp(-dxj * dxj / (cw * cw)) * zj * (0.8 + 0.2 * sin(hh * 0.07 - t * 1.6 + uAct[j].x)); }
        ak = clamp(ak, 0.0, 1.0); float cv = smoothstep(8.0, 30.0, hh) * (1.0 - smoothstep(40.0, 125.0, hh));   /* Runde 58 (Koordinator nach Pr\xFCfer 57 A4: Kristall satt-hell 120 bis 40 pt 20,0 gegen Referenz Thema 5 12,4 %, 0 bis 40 pt 25,3 gegen 14,4 %; die S\xE4ulen d\xFCrfen bleiben, nur schmaler oder leiser zur H\xF6he hin): S\xE4ule schmaler (Breite 6 + 0,035 je pt H\xF6he statt 7 + 0,06) und ab etwa 40 pt \xFCber der Linie nach oben auslaufend, St\xE4rke 1,0 auf 0,85 */
        c += kc * cv * 0.85 * uFx; } } }   /* Runde 57 (Koordinator nach Pr\xFCfer 56 A1: violette Querb\xE4nder laufen 35 bis 65 pt \xFCber der Linie quer durchs Bild, in kristall_5 von 40 bis 340 pt, gut 50 pt \xFCber die \xE4u\xDFeren klingenden T\xF6ne hinaus; satt-hell 120 bis 40 pt 20,2 gegen Referenz Thema 5 12,4 %; Ziel kein waagrechtes Band au\xDFerhalb etwa 20 pt um klingende T\xF6ne, Licht nur als senkrechte weiche S\xE4ulen): die Wellenb\xE4nder und ihr satter Kern sind in Kristall ganz weg, es bleibt nur die weiche Lichts\xE4ule \xFCber jedem klingenden Ton, daf\xFCr etwas kr\xE4ftiger (0,75 auf 1,0), damit 120 bis 40 pt satt-hell nahe der Referenz bleibt */   /* Runde 55: S\xE4ule etwa 14 bis 30 pt breit, damit sie neben der gehaltenen Note als Lichthof sichtbar ist, Bogenglocke 50 pt */   /* Runde 54 (Pr\xFCfer r60 A6: Kristall 120 bis 40 pt satt-hell 7,8 gegen Referenz Thema 5 12,3 %, Vorschlag violette B\xE4nder satter): der satte Bogenkern auch zwischen den T\xF6nen (ein Drittel), \xFCber klingenden T\xF6nen wie bisher; die B\xF6gen liegen 36 bis etwa 100 pt \xFCber der Linie, die obere B\xFChne bleibt unver\xE4ndert */   /* Runde 53 (Pr\xFCfer r59: Kristall-Mitte flach, 120 bis 40 pt satt-hell 7,5 gegen Referenz Thema 5 12,3 %; Ebenenpr\xFCfung: die violetten B\xF6gen erreichen nie Helligkeit 200): \xFCber klingenden T\xF6nen werden die B\xF6gen im Kern satt hell violett, zwischen den T\xF6nen bleibt es wie bisher; Kosten: eine Multiplikation je Bildpunkt, ab Effektstufe 2 */
  /* Runde 52 (Pr\xFCfer r58 Video: es fehlt warme Tiefe statt dunkler Fl\xE4che; Video B\xFChnenmittel L 68 bis 96, Referenzbilder im selben Ausschnitt nur 26 bis 74, also nur so weit, wie die Referenz tr\xE4gt): im unteren B\xFChnendrittel \xFCber der Linie unscharfe Lichtflecken wie fernes Licht hinter den Noten, links in der Farbe der linken Hand, rechts der rechten, einzelne in der Sonderfarbe; eine Ebene gro\xDFer, weicher Flecken (keine Kleinteile), treibt langsam, \xFCber klingenden Tasten etwas heller.
     Kosten: ab Effektstufe 2, nur im Streifen \xFCber der Linie (unteres gutes Drittel der B\xFChne), je Bildpunkt eine Zellen-Abfrage und eine Schleife \xFCber die klingenden T\xF6ne; der weiche Dunst (fbm, vier Rauschstufen) nur auf Stufe 3 */
  if (uFx > 0.5) { float hh = uKeyTop - p.y, zt = uKeyTop * 0.36;
    if (hh > 3.0 && hh < zt) {
      float env = smoothstep(3.0, 16.0, hh) * (1.0 - smoothstep(zt * 0.5, zt, hh)), act = 0.0, xs = smoothstep(0.32, 0.68, x);
      for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (p.x - uAct[j].x) / 60.0; act += exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.0); }
      act = clamp(act, 0.0, 1.0);
      bool glB = uScene > 1.5 && uScene < 2.5, mnB = uScene > 0.5 && uScene < 1.5, thB = uScene > 2.5 && uScene < 3.5;
      vec3 hand = mix(uL, uR, xs), bk = vec3(0.0);
      for (int k = 0; k < 1; k++) { float fk = float(k), cs = 46.0, rmax = 15.0;   /* Runde 52 (Pr\xFCfer r58: Unruhe durch viele Kleinteile): nur eine gro\xDFe, weiche Ebene, keine kleinen Punkte */
        vec2 q0 = vec2(p.x + t * (k == 0 ? 1.6 : 3.0) + fk * 13.0, hh + fk * 9.0 - t * (k == 0 ? 0.8 : 1.5)), ci = floor(q0 / cs); float h = hash(ci + 71.0 + fk * 19.0);
        if (h > (k == 0 ? 0.42 : 0.55)) { float r = rmax * (0.55 + 0.45 * hash(ci + 5.0 + fk)); vec2 o = vec2(r + 1.0) + hash2(ci + 3.0 + fk) * (cs - 2.0 * r - 2.0); float dd = length(q0 - ci * cs - o);
          float disc = thB ? smoothstep(r * 1.15, r * 0.15, dd) * 0.95 : smoothstep(r, r - (k == 0 ? 5.5 : 2.6), dd) * (0.72 + 0.28 * smoothstep(r * 0.4, r * 0.92, dd));   /* Rand etwas heller, wie unscharfes Licht */   /* Runde 55 (Ruhe): im Teich ganz weiche Lichtflecken ohne Rand, etwa gleich viel Licht, aber keine scharf umrissenen Scheiben */
          float hc = hash(ci + 13.0 + fk), tw = 0.72 + 0.28 * sin(t * (0.5 + hc) + h * 40.0);
          vec3 bc = hc < 0.72 ? hand : uSp; if (glB) bc = mix(bc, vec3(1.0, 0.55, 0.2), 0.45);   /* Glut: warmes Orange statt Rosa */
          bk += bc * disc * tw * (k == 0 ? 0.17 : 0.27);
          } }
      float gB = glB ? 0.55 : (mnB ? 0.0 : (thB ? 2.0 : 0.3));   /* St\xE4rke je Thema nach Referenz im selben Ausschnitt (unteres Drittel Median Thema 3/4/5/6-7: 22/34/41/60-64); Mondnacht ohne, dort lag der Median schon \xFCber der Referenz (71 bis 79 gegen 60 bis 64) und B\xE4nder und Schwaden tragen die Tiefe; Kristall leise, sonst nahm das Mischlicht den satten violetten B\xE4ndern 40 bis 120 pt \xFCber der Linie die S\xE4ttigung (satt-hell 9,4 auf 6 bis 7 %) */
      float lm0 = max(c.r, max(c.g, c.b)), dkB = glB ? 0.35 : 0.0;   /* Glut: der flache dunkle Grund im unteren Drittel war heller als die Referenz (Median 28 gegen Thema 3 22), dort wird er etwas tiefer, damit die Lichtflecken Tiefe geben, ohne das B\xFChnenmittel zu heben */
      c *= 1.0 - dkB * env * (1.0 - smoothstep(0.12, 0.35, lm0));   /* nach dem hellsten Kanal, damit satte violette B\xE4nder (hell im Blau, dunkel im Mittel) nicht mit abgedunkelt werden */
      c += bk * gB * env * (0.6 + 0.6 * act);
      if (uSw > 0.5) { float hz = fbm(vec2(p.x * 0.011 - t * 0.035, hh * 0.03 + t * 0.012)), e2 = smoothstep(2.0, 14.0, hh) * (1.0 - smoothstep(zt * 0.35, zt * 0.9, hh));
        vec3 hzc = glB ? vec3(0.62, 0.2, 0.08) : mix(hand, uSp, 0.3) * 0.55;
        c += hzc * smoothstep(0.38, 0.78, hz) * e2 * 0.09 * (0.5 + 0.7 * act) * (thB ? 0.8 : gB); } } }   /* Teich: der Dunst hob den Median im unteren Drittel \xFCber die Referenz (39 gegen Thema 4 34), dort tragen die Lichtflecken die Tiefe */
  if (uPort < 0.5 && uLR > 0.5 && uScene > 0.5 && uScene < 1.5 && uArtMix > 0.005) {   /* 14.12. Mondnacht mit Tiefe (Referenz Thema 7): Dunst \xFCber den fernen Bergen, mondhelle Uferlinie, das Licht klingender Noten spiegelt sich im See; daf\xFCr sind die blauen B\xE4nder \xFCber der Linie gut halb so stark (oben), damit der See sichtbar bleibt */
    vec2 uvL = artUV(p); float dh = uvL.y - 0.675;
    float mtn = smoothstep(0.36, 0.5, uvL.y) * (1.0 - smoothstep(0.62, 0.69, uvL.y));
    c = mix(c, vec3(0.17, 0.21, 0.44), mtn * 0.2 * uArtMix);
    if (mtn > 0.01) { float l0 = dot(artC(p), vec3(0.3, 0.59, 0.11)), l1 = dot(artC(p - vec2(0.0, 2.5)), vec3(0.3, 0.59, 0.11));
      c += vec3(0.55, 0.65, 1.0) * clamp((l0 - l1) * 9.0, 0.0, 1.0) * mtn * 0.5 * uArtMix; }   /* mondhelle Kante auf den Bergk\xE4mmen (Referenz Thema 7) */
    if (abs(dh) < 0.015) c += vec3(0.5, 0.6, 1.0) * exp(-dh * dh / 0.00002) * 0.22 * (0.65 + 0.35 * noise(vec2(p.x * 0.08, t * 0.5))) * uArtMix;   /* Rauschen nur im schmalen Streifen um die Uferlinie (Leistung) */
    if (dh > 0.0 && uFx > 0.5) { vec3 rl = vec3(0.0);
      for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (p.x - uAct[j].x) / (uAct[j].y * 0.5 + 3.0), z = clamp(uAct[j].z * 1.45, 0.0, 1.0);
        rl += uActCol[j] * exp(-dx * dx) * z * (0.5 + 0.5 * sin(p.y * 0.8 + t * 2.6 + uAct[j].x)); }
      c += rl * smoothstep(0.0, 0.025, dh) * 0.24 * uArtMix;
      float mx = (uvL.x - uMoon.x) / (0.035 + dh * 0.25);   /* Mondbahn auf dem See: nach vorn breiter, in waagerechten Glitzerstreifen */
      if (abs(mx) < 3.0) c += vec3(0.72, 0.8, 1.0) * exp(-mx * mx) * (0.45 + 0.55 * smoothstep(0.35, 0.8, noise(vec2(uvL.x * 60.0, uvL.y * 260.0 - t * 0.9)))) * smoothstep(0.0, 0.01, dh) * 0.3 * uArtMix; } }
  /* 14.12. Varianten zum B\xFChnenbild (Blindpr\xFCfer: roter Rauch in Glut, mehr Bergebenen in Mondnacht, leuchtende Kristalle in Kristall; Referenz Thema 3, 5, 7). Probe: Einstellungen bgvG, bgvM, bgvK (0 aus = Stand davor, 1 = Variante A, 2 = Variante B), Standard aus, bis Marvin w\xE4hlt */
  if (uBgV.x > 0.5 && uScene > 1.5 && uScene < 2.5 && uFx > 0.5) { float vS = p.y / max(1.0, uKeyTop), xs = p.x / max(1.0, uRes.x), ed = smoothstep(0.1, 0.38, abs(xs - 0.5));
    if (ed > 0.001 && vS > 0.04 && vS < 0.97) { bool gB = uBgV.x > 1.5;
      vec2 q = vec2(p.x * 0.0085, p.y * 0.006 + t * 0.045); q += 0.75 * vec2(fbm(q * 1.2 + vec2(t * 0.03, 1.7)), fbm(q * 1.2 + vec2(4.1, -t * 0.04)));   /* verwirbelter Rauch: quellende Ballen statt Schleier */
      float d = fbm(q * 1.7), lt = smoothstep(0.5, 0.72, fbm(q * 3.3 + 2.0));
      float dn = smoothstep(gB ? 0.27 : 0.33, gB ? 0.52 : 0.58, d) * ed * smoothstep(0.04, 0.22, vS) * (1.0 - smoothstep(0.8, 0.97, vS));
      vec3 sc = gB ? mix(vec3(0.24, 0.02, 0.02), vec3(0.62, 0.08, 0.04), lt * (0.5 + 0.4 * vS)) * (0.75 + 0.5 * smoothstep(0.45, 0.7, d)) : mix(vec3(0.34, 0.035, 0.03), vec3(0.95, 0.2, 0.07), lt * (0.5 + 0.4 * vS)) * (0.75 + 0.5 * smoothstep(0.45, 0.7, d));   /* B (Pr\xFCfer 15.12.: Rauch doppelt zu stark und zu orange): dunkelrot */
      c = mix(c, max(c, sc), dn * (gB ? 0.5 * exp(-pow((vS - 0.5) / 0.26, 2.0)) : 0.55));   /* B: halb so stark, nur seitlich auf halber H\xF6he */
      if (gB) { float rd = 1.0 - abs(2.0 * fbm(q * 2.3 + vec2(1.3, t * 0.02)) - 1.0), fil = pow(rd, 16.0) * smoothstep(0.22, 0.5, d) * ed * smoothstep(0.04, 0.2, vS) * (1.0 - smoothstep(0.8, 0.95, vS));   /* scharfe, leuchtende Rauchf\xE4den (Blindpr\xFCfer Runde 1: Rauch wie unscharfer Fleck) */
        c += vec3(0.7, 0.08, 0.03) * fil * (0.1 + 0.1 * lt) * exp(-pow((vS - 0.5) / 0.26, 2.0));   /* Runde 3 (Pr\xFCfer: Adern wie Marmor): F\xE4den leiser */
        c *= 1.0 - 0.45 * (1.0 - smoothstep(0.08, 0.28, abs(xs - 0.5))) * smoothstep(0.06, 0.2, vS) * (1.0 - smoothstep(0.82, 0.95, vS)); }   /* Mitte tiefschwarz wie im Vorbild */
      c += vec3(1.0, 0.3, 0.06) * dn * lt * smoothstep(0.45, 0.95, vS) * (gB ? 0.3 : 0.14); } }   /* unten von der Glut angestrahlt */
  if (uBgV.y > 0.5 && uScene > 0.5 && uScene < 1.5 && uArtMix > 0.005) { vec2 uvM = artUV(p); float sh = 0.675;
    if (uvM.y > 0.4 && uvM.y < 0.99) { bool mB = uBgV.y > 1.5; float my = uvM.y < sh ? uvM.y : sh - (uvM.y - sh) * 1.15 + (noise(vec2(p.x * 0.05, p.y * 0.4 - t * 1.2)) - 0.5) * 0.004;   /* im See gespiegelt, leicht gewellt */
      float sd = abs(uvM.x - 0.5) * 2.0;
      float yF = 0.595 - ridge(uvM.x + 3.0, 5.0, 0.1) - 0.04 * sd;   /* ferne Kette, im Dunst */
      float yN = sh - 0.012 - 0.19 * pow(sd, 2.6) - ridge(uvM.x, 13.0, 0.035) * (0.3 + sd);   /* nahe H\xFCgel, an den R\xE4ndern hoch, in der Mitte nur Ufer */
      float mF = smoothstep(yF, yF + 0.003, my) * step(my, sh), mN = smoothstep(yN, yN + 0.002, my) * step(my, sh), rf = uvM.y > sh ? 0.55 * exp(-(uvM.y - sh) / 0.07) : 1.0;
      c = mix(c, mix(vec3(0.13, 0.15, 0.36), vec3(0.24, 0.27, 0.55), smoothstep(yF, sh, my)), mF * 0.62 * rf * uArtMix);
      c += vec3(0.55, 0.65, 1.0) * exp(-max(0.0, my - yF) / 0.004) * mF * 0.4 * rf * uArtMix;   /* Mondlicht auf dem Kamm */
      c = mix(c, vec3(0.045, 0.05, 0.12) * (0.7 + 0.8 * fbm(vec2(uvM.x * 40.0, my * 70.0))) + vec3(0.1, 0.12, 0.3) * smoothstep(yN + 0.05, yN, my), mN * 0.9 * rf * uArtMix);   /* H\xFCgel mit Fels und Mondlicht oben, nicht flach schwarz */
      c += vec3(0.5, 0.6, 1.0) * exp(-max(0.0, my - yN) / 0.003) * mN * 0.5 * rf * smoothstep(0.1, 0.5, sd) * uArtMix;
      if (mB) { vec3 kg = vec3(0.0);
   /* leuchtende Kristallgruppen auf den nahen Ufern (Referenz Thema 7) */
        for (int k = 0; k < 10; k++) { float fk = float(k), g = floor(fk / 5.0), m = fk - g * 5.0, cx = (g < 0.5 ? 0.1 : 0.88) + (m - 2.0) * 0.016 + (hash(vec2(fk, 1.0)) - 0.5) * 0.01, hh = (0.05 + 0.07 * hash(vec2(fk, 3.0))) * (m == 2.0 ? 1.5 : 1.0), ww = hh * (0.2 + 0.08 * hash(vec2(fk, 7.0)));
          float by = sh - 0.012 - 0.19 * pow(abs(cx - 0.5) * 2.0, 2.6) + 0.015, tilt = (m - 2.0) * 0.22;
          float yy = (by - my) / hh, xx = (uvM.x - cx - tilt * (by - my)) / ww;
          kg += (k == 2 || k == 7 ? vec3(0.25, 0.85, 1.0) : vec3(0.62, 0.3, 1.0)) * 0.16 * exp(-xx * xx / 9.0) * exp(-abs(yy + 0.12) * 7.0) * step(my, sh);   /* Lichtfleck auf dem Fels, damit die Gruppe steht statt zu kleben */
          if (yy > -0.1 && yy < 1.6 && abs(xx) < 3.0) { float tp = yy > 0.72 ? (1.0 - yy) / 0.28 : 1.0, inn = min(tp - abs(xx), 1.0 - abs(xx)); vec3 cc = m == 1.0 || m == 3.0 ? vec3(0.25, 0.85, 1.0) : vec3(0.62, 0.3, 1.0);   /* cyan und violett (Pr\xFCfer 15.12.: blassrosa) */
            float fa = xx > 0.0 ? 0.45 : 1.0, ed = smoothstep(0.18, 0.0, inn), vn = exp(-xx * xx * 40.0) * step(0.0, inn) * (0.6 + 0.4 * sin(yy * 9.0 - t * 2.0));
            kg += cc * (smoothstep(0.0, 0.04, inn) * (0.3 + 0.45 * fa * (0.5 + 0.5 * yy) + 0.9 * ed + 0.6 * vn) + 0.22 * exp(-max(0.0, -inn) * 2.2) * step(yy, 1.1)); } }
        c += kg * rf * (0.85 + 0.15 * sin(t * 1.3)) * uArtMix; } } }
  if (uBgV.y > 1.5 && uScene > 0.5 && uScene < 1.5 && uArtMix > 0.005) { vec2 uvH = artUV(p), dm = (uvH - uMoon.xy) * vec2(10.0, 9.0) / (1.25 * uMoon.z); float md = length(dm);   /* Mond mit Strahlenhof und Wolkenschleiern (Blindpr\xFCfer Runde 2: Mond ohne Hof, keine Wolken) */
    if (md < 7.0) { float me = max(md - 0.62, 0.0); c += vec3(0.55, 0.65, 1.0) * (0.3 * exp(-me * 1.6) + 0.07 * exp(-me * 0.45)) * uArtMix;
      float cl = fbm(vec2(uvH.x * 7.0 - t * 0.012, uvH.y * 22.0)) * smoothstep(7.0, 2.0, md) * smoothstep(0.2, 0.5, abs(dm.y) + 0.1);
      c += vec3(0.42, 0.48, 0.8) * smoothstep(0.5, 0.72, cl) * 0.35 * exp(-me * 0.35) * uArtMix; } }
  if (uBgV.z > 0.5 && uScene > 3.5 && uArtMix > 0.005) { bool kB = uBgV.z > 1.5; vec2 uvK = artUV(p);
    vec3 a0 = texture2D(uArt, uvK, 0.0).rgb, ab = texture2D(uArt, uvK, 4.0).rgb;
    float k0 = smoothstep(0.08, 0.3, max(a0.r, a0.b) - a0.g) * smoothstep(0.18, 0.5, max(a0.r, a0.b)), kb = smoothstep(0.06, 0.25, max(ab.r, ab.b) - ab.g) * smoothstep(0.1, 0.35, max(ab.r, ab.b));
    float pu = 0.8 + 0.2 * sin(t * 1.1 + uvK.y * 9.0);
    c *= mix(kB ? 0.58 : 0.7, 1.0, max(k0, kb * 0.6));   /* Grund tiefer, nur die Kristalle bleiben hell (Blindpr\xFCfer Runde 1: lila Nebel) */
    c += a0 * k0 * (kB ? 0.95 : 0.7) * pu + ab * kb * 0.1 * pu;
    if (kB) { float vS = p.y / max(1.0, uKeyTop), bx = p.x / max(1.0, uRes.x), bm = 0.0;   /* senkrechte Lichtbahnen in Blau und Violett wie im Vorbild, statt mehr Lichtpunkte */
      for (int k = 0; k < 5; k++) { float fk = float(k), xc = 0.12 + fk * 0.19 + 0.03 * sin(t * 0.07 + fk * 2.0), w = 0.012 + 0.01 * hash(vec2(fk, 4.0)); bm += exp(-pow((bx - xc) / w, 2.0)) * (0.6 + 0.4 * sin(t * 0.4 + fk * 1.7)); }
      c += mix(vec3(0.3, 0.42, 1.0), vec3(0.62, 0.36, 1.0), 0.5 + 0.5 * sin(bx * 9.0)) * bm * 0.07 * smoothstep(0.0, 0.5, vS); }   /* die Kristalle im Bild gl\xFChen von innen, nur ein knapper Hof */ }
  return mix(c, gMoonC, gMoon);
}
void main(){
  vec2 p = vP; vec3 c;
  if (p.y < uKeyTop) {
    c = scene(p);
  } else if (p.y < uKeyBot) {
    c = uBed1;
  } else {
    /* gl\xE4nzender Boden unter der Klaviatur: die gespielten Farben spiegeln sich weich und zeitversetzt */
    float d = p.y - uKeyBot, v = d / max(1.0, uRes.y - uKeyBot);
    /* 6.5.0 nach Referenz: warme, gl\xE4nzende Spiegelzone (#633C32 \xFCber #352626 nach #1E1517), die Tasten spiegeln sich darin */
    float kd = d / max(1.0, uKeyBot - uKeyTop);
    /* Pr\xFCfer Runde 1: dunkler und weicher, #5B3B2F (3 pt) > #3E2B25 (15 pt) > #2A1E1A (30 pt) > #1E1517 (50 pt) > #190E13 */
    c = mix(vec3(0.357, 0.231, 0.184), vec3(0.243, 0.169, 0.145), smoothstep(0.045, 0.23, kd));
    c = mix(c, vec3(0.165, 0.118, 0.102), smoothstep(0.23, 0.45, kd));
    c = mix(c, vec3(0.118, 0.082, 0.09), smoothstep(0.45, 0.76, kd));
    c = mix(c, vec3(0.098, 0.055, 0.075), smoothstep(0.76, 1.1, kd));
    c *= (uScene > 1.5 && uScene < 2.5) ? vec3(0.3, 0.13, 0.12) : (uScene > 3.5 ? vec3(0.3) : (uScene > 0.5 && uScene < 1.5 ? vec3(0.08) : vec3(0.1)));   /* Runde 38: Grund dunkler, daf\xFCr spiegelt jede Taste als Streifen (Referenz Thema 3, 5 und 7) */   /* Runde 37 (Pr\xFCfer r43, 4 bis 26 pt unter Bodenbeginn: App L 20 bis 22; Referenz Thema 3 29,5 #3B1312, Thema 4 29,7, Thema 5 42,6, Thema 7 18,2): Boden je Thema heller, Mondnacht bleibt dunkel */   /* Runde 36 (Pr\xFCfer r42: unter der Stirnfl\xE4che Referenz L 17 bis 28, App 37 bis 39) */   /* Runde 35 (Pr\xFCfer r41, Bilder ohne H\xE4nde, 2 bis 18 pt unter der Tastenunterkante: Glut L 55 #493028 braun, \xFCbrige 45 bis 47; Referenz Thema 3 L 30 #3B110F, Thema 4 bis 7 24 bis 36): Glut dunkelrot, \xFCbrige ein Drittel dunkler */   /* Runde 34 (Pr\xFCfer r40: Spiegelzone milchig, Referenz Thema 3 die ersten 16 pt L 30 #381313): Boden etwa halb so hell */
    c = mix(c, vec3(0.6, 0.41, 0.35), exp(-d / 2.0) * 0.6);   /* warmer Schatten direkt an der Vorderkante */
    if (uScene < 1.5 || uScene > 2.5) { float lm = dot(c, vec3(0.3, 0.5, 0.2)); vec3 tn = normalize(uBgBot + vec3(0.03)) * 1.73; c = mix(c, lm * tn, 0.7); }   /* andere Themen: Farbton aus dem B\xFChnengrund */
    /* Runde 6 (Pr\xFCfer und Video): nasser Boden spiegelt den unteren Teil des B\xFChnenbilds, gestaucht und wellig */
    if (uArtMix > 0.01 && uFx > 0.5) {
      float wob = (noise(vec2(p.y * 0.09, uTime * 0.7)) - 0.5) * (2.0 + d * 0.1);
      vec3 ref = artC(vec2(p.x + wob, uKeyTop - 3.0 - d * 2.0));
      ref = 0.5 * ref + 0.25 * artC(vec2(p.x + wob - 5.0, uKeyTop - 3.0 - d * 2.0 - 6.0)) + 0.25 * artC(vec2(p.x + wob + 5.0, uKeyTop - 3.0 - d * 2.0 - 6.0));   /* weich gezeichnet */
      c = mix(c, c * 0.45 + ref * ((uScene > 1.5 && uScene < 2.5) ? 0.1 : 0.15), exp(-d / 40.0) * 0.6 * uArtMix);   /* Runde 34 (Pr\xFCfer r40: die ersten 16 pt unter den Tasten milchig, Glut L 113 #A2604C, \xFCbrige 77 bis 91; Referenz Thema 3 L 30 #381313, Thema 4/6/7 10 bis 40; eigene Ebenen-Pr\xFCfung: ohne den B\xFChnengrund L 30): das gespiegelte B\xFChnenbild leiser, hell bleiben nur die Spiegelungen klingender Tasten und Noten */
    }
    /* Runde 11 (Pr\xFCfer r16, Referenzbilder 1 bis 7: der Boden spiegelt die Klaviatur): wei\xDFe Tasten als weiche helle Streifen mit Fugen,
       die schwarzen liegen hinten und erscheinen erst tiefer im Spiegelbild; l\xE4uft nach unten aus */
    if (uKw > 1.0 && uFx > 0.5) {
      float md = d / max(1.0, uKeyBot - uKeyTop);
      if (md < 1.2) {
        float wob2 = (noise(vec2(p.y * 0.08, uTime * 0.6)) - 0.5) * md * 3.0;
        float wr = (p.x + wob2 - uC4) / uKw, f = fract(wr), m = mod(floor(wr), 7.0);
        float seam = 1.0 - smoothstep(0.02, 0.13, min(f, 1.0 - f));   /* Runde 38: Fugen im Spiegel breiter, jede Taste ein eigener Streifen */
        float rb = (m < 1.5 || (m > 2.5 && m < 5.5)) ? smoothstep(0.68, 0.74, f) : 0.0;   /* C D F G A: schwarze Taste rechts */
        float lb = ((m > 0.5 && m < 2.5) || m > 3.5) ? 1.0 - smoothstep(0.26, 0.32, f) : 0.0;   /* D E G A H: schwarze Taste links */
        float bk = max(rb, lb) * smoothstep(0.36, 0.44, md);
        float fade = exp(-md * 2.6) * smoothstep(0.0, 0.04, md);
        c += ((uScene > 1.5 && uScene < 2.5) ? vec3(1.0, 0.6, 0.5) : vec3(0.95, 0.88, 0.82)) * ((uScene > 1.5 && uScene < 2.5) ? 0.3 : (uScene > 3.5 ? 0.42 : (uScene > 0.5 && uScene < 1.5 ? 0.46 : (uScene > 2.5 ? 0.15 : 0.3)))) * (1.0 - seam * 0.92) * (0.15 + 0.7 * exp(-pow((f - 0.5) / 0.22, 2.0)))   /* Runde 46 (Pr\xFCfer r52: Boden ohne Glanz, P99 47 bis 92 gegen 100 bis 148, Spaltenstreuung Mondnacht 7 gegen 17): Tastenstreifen schmaler und heller bei gleichem Mittel, der Boden wirkt lackiert */   /* Runde 38 (Pr\xFCfer r44: Spaltenstreuung im Boden 2,6 bis 4,2, Referenz Thema 3, 5 und 7 12,5 bis 13,5, dort spiegelt jede Taste als Streifen): Tastenstreifen kr\xE4ftig, Grund daf\xFCr dunkler */ * (1.0 - bk) * fade;   /* Runde 35 (Ebenen-Pr\xFCfung: die B\xFChnengrund-Ebene macht die Spiegelzone L 47, ohne sie 18; Referenz Thema 3 L 30 #3B110F): Tastenstreifen im Spiegel leiser, in Glut am leisesten */   /* Runde 13 (Pr\xFCfer r18: Spiegelzone zeigt nur Tastenstreifen): halb so stark, die gespiegelten Noten und Lichter f\xFChren */
        c *= 1.0 - 0.45 * bk * fade;
      }
    }
    /* Runde 37 (Referenz Thema 3 und 5: der Boden hat Struktur, die Tastenfugen laufen im Spiegel als dunkle Linien weiter,
       Glut und Kristall liegen auf Fliesen mit hellen Fugen, Teich und Mondnacht auf Wasser mit feinen Lichtwellen, in Glut glimmen Funken) */
    vec3 amb = mix(uL, uR, smoothstep(0.3, 0.7, p.x / max(1.0, uRes.x)));
    if (uKw > 1.0 && uFx > 0.5) {
      bool wet = uScene > 0.5 && uScene < 1.5 || uScene > 2.5 && uScene < 3.5;
      float wob3 = wet ? (noise(vec2(p.y * 0.12, uTime * 0.5)) - 0.5) * min(d, 20.0) * 0.12 : 0.0;
      float f3 = fract((p.x + wob3 - uC4) / uKw);
      float gap = 1.0 - smoothstep(0.0, 0.06, min(f3, 1.0 - f3));
      c *= 1.0 - (wet ? 0.3 : 0.5) * gap * smoothstep(0.0, 2.5, d) * exp(-d / 60.0);
      if (!wet) {
        float tl = 0.0, td = 0.0;
        for (int t = 0; t < 3; t++) { float ty = t == 0 ? 8.0 : (t == 1 ? 18.0 : 31.0); float e = d - ty; tl += exp(-e * e * 1.8); td += exp(-(e - 1.4) * (e - 1.4) * 1.8); }
        c = c * (1.0 - 0.3 * td) + mix(vec3(0.55), amb, 0.55) * 0.055 * tl;
      } else {
        float rp = sin(d * 0.9 + (noise(vec2(p.x * 0.03, d * 0.15 + uTime * 0.2)) - 0.5) * 5.0 - uTime * 0.8);
        float br = smoothstep(0.55, 0.85, noise(vec2(p.x * 0.05, d * 0.3)));
        c += mix(vec3(0.5), amb, 0.6) * 0.06 * smoothstep(0.86, 0.99, rp) * br * smoothstep(2.0, 6.0, d);
      }
      if (uScene > 1.5 && uScene < 2.5) {
        vec2 ce = floor(vec2(p.x / 7.0, p.y / 5.0)); float hh = hash(ce);
        if (uPort < 0.5 && hh > 0.93) { vec2 q = p - (ce + vec2(0.5)) * vec2(7.0, 5.0); float fl = 0.5 + 0.5 * sin(uTime * (2.0 + hh * 6.0) + hh * 40.0); c += vec3(1.0, 0.45, 0.12) * exp(-dot(q, q) * 0.9) * (0.35 + 0.65 * fl) * 0.9 * smoothstep(3.0, 8.0, d); }
      }
      /* Runde 50 (Pr\xFCfer r56: Muster im Spiegelboden k\xFCnstlich, die Mondnacht-Querstriche wirken wie eine Bildst\xF6rung, Kristall-Sternpunkte \xFCberall; Vorschlag Glitzer nur unter klingenden Tasten): die \xFCber den ganzen Boden gestreuten Funkelsterne und Glitzerstriche sind entfernt, das Glitzern sitzt jetzt in den Lichtstreifen unter den klingenden Tasten (weiter unten) */
      /* Runde 48 (Pr\xFCfer r54: Spiegelboden wie ein Lattenzaun, Spaltenstreuung Kristall 23,0 gegen Referenz Thema 5 14,9, Mondnacht 18,1 gegen Thema 7 12,1, Glut 11,4 gegen Thema 3 6,1; die Mediane passen, die hellen Stellen der Referenz liegen verstreut): Tastenstreifen breiter und weicher bei gleichem Mittel, daf\xFCr verstreute funkelnde Glanzpunkte im Kristall- und Mondnacht-Boden */   /* Runde 49 (eigene Messung: Boden-P99 nach Runde 48 Kristall 104 gegen Referenz Thema 5 158, Mondnacht 77 gegen Thema 7 102; runde Punkte wirkten wie Tupfen): Glanzpunkte heller, in Kristall als kleine Vierstrahl-Funken, in Mondnacht als kurze waagerechte Glitzerstriche wie Mondlicht auf Wasser */
    }
    /* leuchtende Lippe direkt unter der Klaviatur in den Farben der Trefferlinie */
    vec3 lip = mix(uL, uR, smoothstep(0.35, 0.65, p.x / max(1.0, uRes.x)));
    c += lip * (0.2 * exp(-d / 3.0) + 0.03 * exp(-d / 22.0)) * uFx;
    vec3 glo = vec3(0.0);   /* Runde 50: Lichtstreifen klingender Tasten, nach den Thement\xF6nungen addiert (sonst f\xE4rbt die Glut-T\xF6nung das Wei\xDF rot und dunkel) */
    bool wetS = uScene > 0.5 && uScene < 1.5 || uScene > 2.5 && uScene < 3.5;
    float nearA = 0.0;   /* Runde 51: N\xE4he zu klingenden Tasten f\xFCr das Spiegelbild der Linie */
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float dx = (p.x - uAct[j].x) / max(1.0, uAct[j].y * 0.8);
      nearA += exp(-dx * dx * 0.12) * clamp(uAct[j].z, 0.0, 1.0);
      float sh = 0.75 + 0.25 * sin(p.y * 0.35 - uTime * 3.0 + float(j));
      c += uActCol[j] * ((0.30 * exp(-d / 40.0) + 0.16 * exp(-d / 110.0)) * exp(-dx * dx) + 0.16 * exp(-d / 28.0) * exp(-dx * dx * 12.0)) * sh * uRefl * clamp(uAct[j].z, 0.0, 1.0) * (uScene > 3.5 ? 1.4 : 1.0);   /* Runde 59 (Pr\xFCfer 58 A8, Vorschlag Kristall-Boden heller mit Spiegel klingender Tasten): in Kristall spiegeln klingende Tasten 40 % heller */   /* Runde 50: der weiche Fleck unter der Taste halb so stark, der scharfe Lichtstreifen unten tr\xE4gt */
      /* Runde 50 (Pr\xFCfer r56: Spiegelboden ohne Glanzspitzen, P99 im Band 4 bis 26 pt Glut 68 gegen Thema 3 106, Teich 54 gegen Thema 4 102, Mondnacht 97 gegen 138 bis 148, Kristall 128 gegen 151; Vorschlag farbige Lichtstreifen unter klingenden Tasten, 20 bis 30 pt lang, Glitzer nur dort):
         unter jeder klingenden Taste ein scharfer Lichtstreifen wie auf nassem Lack, oben fast wei\xDF, darunter in Notenfarbe, nach etwa 25 pt aus; darin wenige funkelnde Glanzpunkte. Nur auf h\xF6chster Stufe (uRefl). */
      if (uRefl > 0.5 && abs(p.x - uAct[j].x) < 9.0 && d < 32.0) {
        float sx = p.x - uAct[j].x + (noise(vec2(p.y * 0.22, uTime * 0.9 + float(j) * 3.1)) - 0.5) * (wetS ? 1.6 : 0.5) * smoothstep(2.0, 14.0, d);
        float st = clamp(uAct[j].z, 0.0, 1.4), fr = exp(-uAct[j].w / 0.2);
        float env = smoothstep(0.3, 2.2, d) * exp(-d / 12.0) * (1.0 - smoothstep(18.0, 30.0, d)) * (0.75 + 0.25 * noise(vec2(p.x * 0.4, p.y * 0.15 - uTime * 0.6)));
        vec3 lc = uActCol[j];
        glo += (mix(lc, vec3(1.0), 0.55 + 0.3 * exp(-d / 6.0)) * exp(-sx * sx / 0.8) * 0.95 + mix(lc, vec3(1.0), 0.15) * exp(-sx * sx / 6.0) * 0.32) * env * st * (0.75 + 0.45 * fr);
        if (abs(sx) < 4.5) { vec2 gp = vec2(p.x - uAct[j].x + 4.5, p.y), ce = floor(gp / vec2(3.0, 2.8)); float hg = hash(ce + vec2(float(j) * 7.3, floor(uAct[j].x * 0.37)));
          if (hg > 0.7) { vec2 q = gp - (ce + vec2(0.5)) * vec2(3.0, 2.8); float tw = 0.5 + 0.5 * sin(uTime * (4.0 + 7.0 * hg) + hg * 60.0); glo += mix(lc, vec3(1.0), 0.75) * exp(-dot(q, q) * 2.6) * tw * tw * env * st * 1.4; } }
      }
      { float gx = dx * 0.8 + (noise(vec2(p.y * 0.21, uTime * 0.8 + float(j))) - 0.5) * ((uScene > 2.5 && uScene < 3.5) ? 0.18 : 0.5), gb = 0.55 + 0.45 * smoothstep(0.25, 0.75, noise(vec2(p.x * 0.35, p.y * 0.09 - uTime * 0.5)));
        c += mix(uActCol[j], vec3(1.0), 0.35) * (uScene > 3.5 ? 0.66 : (uScene > 0.5 && uScene < 1.5 ? 0.58 : 0.42)) * 0.6 * exp(-d / 30.0) * smoothstep(1.5, 4.0, d) * exp(-gx * gx * 30.0) * gb * uRefl * clamp(uAct[j].z, 0.0, 1.0) * uFx; }   /* Runde 46 (Pr\xFCfer r52: Spiegelboden ohne Glanz, P99 im Band 4 bis 26 pt 47 bis 92, Referenz 100 bis 148; Vorschlag schmale helle Streifen bis L 130): unter jeder klingenden Taste ein schmaler, leicht gebrochener Glanzstreifen wie auf nassem Lack */   /* Runde 50: dieser breitere Glanz auf 60 %, der neue scharfe Streifen f\xFChrt */   /* Runde 37 (Referenz Thema 5: unter der klingenden Taste ein schmaler heller Lichtstreifen im Boden) */   /* Runde 6: die Spiegelung reicht weiter in den Boden */   /* Runde 47 (Pr\xFCfer r53, Band 4 bis 26 pt: Kristall Median 32,5 / P99 118 gegen Referenz Thema 5 38,3 / 158, Mondnacht P99 80 gegen Thema 7 102): Glanzstreifen in Kristall und Mondnacht kr\xE4ftiger, Kristall-Tastenstreifen etwas heller */
    }
    /* Runde 51 (Pr\xFCfer r57: Spiegelboden ohne Glanz au\xDFerhalb klingender Tasten, ohne H\xE4nde 4 bis 26 pt unter Bodenbeginn P99 Glut 69 gegen Thema 3 106, Teich 54 gegen Thema 4 102, Mondnacht 59 gegen Thema 6/7 138/148, Kristall 97 gegen Thema 5 151; Vorschlag ruhige, farbige Spiegelung der Szene \xFCber die ganze Breite statt verstreuter Punkte, Bodenmediane halten):
       die Trefferlinie spiegelt sich als schmales Lichtband in ihren Farben etwa 8 bis 9 pt unter der Tastenkante, auf Wasser (Teich, Mondnacht) leicht gewellt und in St\xFCcke gebrochen, auf Fliesen (Glut, Kristall) gerade und an den Tastenfugen unterbrochen; neben klingenden Tasten heller. Billig (zwei Rauschabfragen), darum ab Stufe 2. */
    vec3 rfl = vec3(0.0);
    if (uFx > 0.5 && uKw > 1.0) {
      vec3 lc0 = mix(uL, uR, smoothstep(0.3, 0.7, p.x / max(1.0, uRes.x)));
      float wb = wetS ? (noise(vec2(p.x * 0.045, uTime * 0.3)) - 0.5) * 1.0 + (noise(vec2(p.x * 0.17, uTime * 0.7 + 4.0)) - 0.5) * 0.5 : 0.0;   /* Runde 51 (eigene Sichtpr\xFCfung: gewellt wirkte die Linie wie ein Draht): ruhigere Wellen */
      float dy = d - ((uScene > 2.5 && uScene < 3.5) ? 8.0 : (wetS ? 8.5 : 9.0)) - wb;
      float fr4 = fract((p.x - uC4) / uKw), brk = wetS ? 0.45 + 0.55 * smoothstep(0.3, 0.62, noise(vec2(p.x * 0.06 + uTime * 0.04, 3.7))) : 1.0 - 0.85 * (1.0 - smoothstep(0.0, 0.07, min(fr4, 1.0 - fr4)));
      float ri = uScene > 3.5 ? 0.3 : (uScene > 0.5 && uScene < 1.5 ? 0.36 : (uScene > 2.5 ? 0.26 : 0.13));   /* Runde 52 (Pr\xFCfer r58: Boden ohne H\xE4nde, Spalten 300 bis 470, 4 bis 26 pt, Mittel Glut L 36,7 gegen Thema 3 24,6, Kristall 49,4 gegen Thema 5 40,0, Mondnacht 39,9 gegen Thema 6/7 35,9/30,8; Ursache vor allem das Linienspiegelband mit Spitze L 79 bis 134 bei 8 bis 10 pt): Band in Glut auf 40 %, Kristall auf 60 %, Mondnacht 60 %, Teich 84 %; in Glut und Kristall ist daf\xFCr der Grund dunkler (unten), damit etwas Glanz bleibt */   /* St\xE4rke je Thema so, dass P99 im Band 4 bis 26 pt etwa die Referenz trifft (Thema 3 106, 4 102, 5 151, 6/7 138/148) */
      rfl = mix(lc0, vec3(1.0), 0.3) * (0.85 * exp(-dy * dy / 1.8) + (wetS ? 0.26 : 0.14) * exp(-dy * dy / 14.0)) * brk * ri * (1.0 + 0.4 * min(nearA, 1.5));   /* Runde 51 (eigene Sichtpr\xFCfung: die scharfe Linie von etwa 1,4 pt sah aus wie ein gespannter Draht): weicherer Kern, breiterer Schein, ein spiegelndes Lichtband statt einer Linie */
      /* Runde 53 (Koordinator: Bodenmittel passen, aber P99 zu niedrig, Glut 56 gegen Thema 3 106, Kristall 97 gegen 151, Mondnacht 92 gegen 138 bis 148; Vorschlag eigene kleine Glanzpunkte statt eines helleren Bandes),
         Nachbesserung Runde 53 (Koordinator nach Vergleich mit Referenz Thema 3 und 5: der polierte Fliesenboden spiegelt das Licht als senkrechte weiche Lichtstreifen unter den Lichtquellen, teils an den Fliesenfugen gebrochen; die waagerechten Glanzstriche wirkten wie verstreute Balken und unruhig):
         senkrechte weiche Glanzstreifen, etwa 2,5 bis 3,5 pt breit und 6 bis 16 pt hoch, oben am hellsten und nach unten auslaufend; in Glut und Kristall an den Fliesenfugen (8 und 18 pt) leicht unterbrochen, auf Wasser (Teich, Mondnacht) leicht gewellt.
         Ort: unter klingenden Tasten (je zwei Streifen an den Tastenr\xE4ndern) und unter einer kleinen Auswahl der feinen Lichts\xE4ulen der B\xFChne (dieselben Orte wie die S\xE4ulen oben), dort ruhig. Keine waagerechte Reihe. Das Linienspiegelband ist daf\xFCr leiser, damit Mittel und Median bleiben */
      float gk = uScene > 3.5 ? 1.12 : (uScene > 0.5 && uScene < 1.5 ? 1.15 : (uScene > 2.5 ? 0.45 : 0.78));   /* St\xE4rke je Thema auf P99 der Referenz abgestimmt (Thema 3 106, 4 102, 5 151, 6/7 138/148) */
      rfl *= (uScene > 2.5 && uScene < 3.5) ? 0.75 : (uScene > 1.5 && uScene < 2.5 ? 0.4 : (uScene > 0.5 && uScene < 1.5 ? 0.35 : 0.55));   /* Runde 53c: Mondnacht 0,35 (siehe Mondnacht-Grund unten) */
      float tj = wetS ? 1.0 : 1.0 - 0.3 * exp(-(d - 8.5) * (d - 8.5) * 1.2) - 0.4 * exp(-(d - 18.0) * (d - 18.0) * 1.2);   /* Fliesenfugen brechen den Streifen */
      float wq = wetS ? 1.5 * smoothstep(4.0, 12.0, d) : 0.0, vsum = 0.0, cw2 = max(7.0, uKw * 0.5);
      for (int k = 0; k < 2; k++) {   /* S\xE4ulenorte wie im B\xFChnenbild (gleiche Zellen und Zufallswerte), nur knapp jede zweite S\xE4ule spiegelt */
        float fk = float(k), off = fk * cw2 * 0.5, cc = floor((p.x + off) / cw2);
        for (int m2 = -1; m2 <= 1; m2++) {
          float ci = cc + float(m2), h = hash(vec2(ci, 31.0 + fk * 7.0)), hs = hash(vec2(ci, 41.0 + fk * 5.0));
          if (h > 0.55 && hs > 0.5) {
            float xc = (ci + 0.5 + (hash(vec2(ci, 5.0 + fk)) - 0.5) * 0.5) * cw2 - off;
            float sx = p.x - xc + (noise(vec2(p.y * 0.3, uTime * 0.7 + ci * 1.7)) - 0.5) * wq, ln = 5.0 + 6.0 * hash(vec2(ci, 47.0 + fk));
            float vy = smoothstep(1.5, 5.5, d) * exp(-max(d - 5.5, 0.0) / ln) * (1.0 - smoothstep(ln + 6.0, ln + 12.0, d));
            vsum += (exp(-sx * sx / 2.5) + 0.15 * exp(-sx * sx / 10.0)) * vy * (0.4 + 0.6 * smoothstep(0.5, 0.95, hs)) * (wetS ? 0.8 + 0.2 * sin(uTime * 0.9 + ci * 2.3) : 0.9 + 0.1 * sin(uTime * 0.6 + ci * 2.3));
          }
        }
      }
      for (int j = 0; j < 16; j++) {   /* unter klingenden Tasten: zwei Streifen an den Tastenr\xE4ndern, l\xE4nger */
        if (j >= uActN) break;
        float ax = p.x - uAct[j].x, hw = uAct[j].y * 0.3;
        if (abs(ax) > hw + 6.0) continue;
        float wj = (noise(vec2(p.y * 0.3, uTime * 0.7 + float(j) * 2.9)) - 0.5) * wq, s1 = ax - hw + wj, s2 = ax + hw + wj;
        float vy = smoothstep(1.5, 5.5, d) * exp(-max(d - 5.5, 0.0) / 9.0) * (1.0 - smoothstep(16.0, 24.0, d));
        vsum += (exp(-s1 * s1 / 2.5) + exp(-s2 * s2 / 2.5)) * vy * 0.8 * clamp(uAct[j].z, 0.0, 1.0);
      }
      rfl += mix(lc0, vec3(1.0), 0.5) * gk * vsum * tj;
      c *= 1.0 - 0.3 * exp(-dy * dy / 12.0) * brk;   /* das Lichtband liegt in einer dunkleren Spiegelfuge; h\xE4lt den Bodenmedian (Pr\xFCfer: Mediane halten) */
    }
    if (uScene > 0.5 && uScene < 1.5) c = c * vec3(0.49, 0.55, 0.92) * 0.6 + vec3(0.0, 0.004, 0.03);
    if (uScene > 0.5 && uScene < 1.5) { c *= 0.75; rfl *= 0.55; }   /* Runde 59 (Pr\xFCfer 58 A8: Mondnacht-Boden 29,7 gegen Referenz Thema 7 18,3, Vorschlag Mitte 10 L dunkler; der helle Buckel 8 bis 12 pt unter der Tastenkante ist das Linienspiegelband): Grund ein Viertel und Linienspiegelband fast halb dunkler, Lichtstreifen klingender Tasten bleiben */   /* Runde 53c (Koordinator nach Pr\xFCfer r59 A5: Mondnacht-Boden ohne H\xE4nde L 34 bis 36 gegen Referenz Thema 7 27,9 und Thema 6 18,5; Ziel Mittel 26 bis 28): Grund um zwei F\xFCnftel dunkler, das Linienspiegelband in Mondnacht auf 35 % statt 55 %; Glanzstreifen, Linienspiegel und Lichtstreifen klingender Tasten kommen erst danach dazu und bleiben gleich hell (P99 bleibt) */   /* Runde 42 (Pr\xFCfer r48: Referenz Thema 7 in handfreien Spalten L 18,5 #0E0F29, App 29,2 #1A192E): Mondnacht-Boden ein Drittel dunkler */ if (uScene > 2.5 && uScene < 3.5) c = c * vec3(0.95, 0.93, 1.02) + vec3(0.012, 0.012, 0.037);   /* Runde 47 (eigene Messung nach dem ruhigeren Teich-Boden: Median 23,6 gegen Referenz Thema 4 26,9): Grund etwas heller */   /* Runde 41 (Pr\xFCfer r47 und eigene Messung mit denselben Spalten: Mondnacht-Boden grau #1F1B24 L 31,7, Referenz Thema 7 tiefblau #181834 L 27,7; Teich #1F1D23 L 33, Referenz Thema 4 #1E1B2D L 30): B\xF6den dunkler und blauer. Der Teich-Aufheller aus Runde 40 ist wieder raus, die Referenz Thema 4 liegt bei L 30, nicht 44 (die Pr\xFCferwerte widersprachen sich) */
    if (uScene > 3.5) c = c * 0.86 + vec3(0.17, 0.125, 0.28) * smoothstep(0.3, 0.75, v);   /* Runde 59 (Pr\xFCfer 58 A8: Kristall-Boden ohne H\xE4nde 4 bis 26 pt, Spalten 350 bis 420, L 20,8 gegen Referenz Thema 5 34,8, Vorschlag 12 L heller): der untere Teil der Spiegelzone bekommt einen satten violetten Grundschimmer wie die Fliesen in Thema 5, die Zone selbst bleibt gleich gro\xDF */
    if (uScene > 2.5 && uScene < 3.5) c += vec3(0.06, 0.078, 0.1) * smoothstep(0.3, 0.75, v);   /* Runde 59 (Pr\xFCfer 58 A8: Teich-Boden 19,8 gegen Referenz Thema 4 26,5): unten etwas heller, k\xFChles Wassergrau */   /* Runde 52 (Pr\xFCfer r58: Kristall 49,4 gegen Thema 5 40,0): Kristall-Grund ein Siebtel dunkler */
    if (uScene > 1.5 && uScene < 2.5) c *= vec3(1.5, 0.58, 0.34) * 0.68;   /* Runde 52 (Pr\xFCfer r58, gleiche Messung): auch ohne Band lag der Glut-Boden etwa 8 L \xFCber Thema 3, Grund knapp ein Drittel dunkler */   /* Runde 47 (Pr\xFCfer r53, gleiche Regel f\xFCr App und Referenz: Band 4 bis 26 pt unter Bodenbeginn, Spalten 300 bis 470; App #2D1014 Median 25,2, Referenz Thema 3 #3F1313 32,3; der Vorpr\xFCfer hatte die Referenz ohne die Fuge unter der Tastenstirn gemessen): Boden etwa ein Viertel heller und ohne Blau */    /* Runde 46 (Pr\xFCfer r52: Glut-Boden L 30 #301418, Referenz Thema 3 L 24 #2F0E0D): tiefer ins Rot */   /* Runde 35 (Pr\xFCfer r41: Glut-Spiegelzone braun #493028, Referenz Thema 3 dunkelrot #3B110F): Boden ins Rot ziehen */
    c += glo * uFx + rfl;   /* Runde 50: Lichtstreifen klingender Tasten nach den T\xF6nungen */   /* Runde 51: Spiegelbild der Trefferlinie ebenso */
    if (d < 1.5 && uFloor < 0.5) c = mix(c, mix(uUi, vec3(1.0), 0.35), 0.9);
  }
  c += (hash(p) - 0.5) * 0.03 * 0.4;
  gl_FragColor = vec4(c, 1.0);
}`,v1=ir(On,"attribute float aA; varying float vA;","vA = aA;"),x1="varying float vA; void main(){ gl_FragColor = vec4(vec3(0.965, 0.937, 0.89) * vA, vA); }",Qu=ir(On,"attribute vec3 aCol; attribute vec4 aInfo; varying vec3 vCol; varying vec4 vInfo;","vCol = aCol; vInfo = aInfo;"),Bf=`
uniform float uTime, uFx, uBloom, uStyle, uFogY, uSoft, uNG, uLR, uNT, uNS, uLS, uSB, uFS, uV2, uKG, uCl; uniform sampler2D uNSt;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying vec4 vInfo;   /* vInfo: schwarz, klingt, nah, L\xE4nge in s */
${hi}
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
/* Facetten: Abstand zur n\xE4chsten Zellkante und Helligkeit der Zelle */
vec2 facet(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), o = hash2(i + g); float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; id = hash(i + g + 5.0); } else if (d < d2) d2 = d;
  }
  return vec2(d2 - d1, id);
}
/* Runde 16: wie facet, dazu z = Lage im Feld entlang einer zuf\xE4lligen Lichtrichtung (jede Facette ist schr\xE4g angeschliffen) */
vec3 facet3(vec2 p){
  vec2 i = floor(p), f = fract(p), rel = vec2(0.0); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), o = hash2(i + g), r = g + o - f; float d = length(r);
    if (d < d1) { d2 = d1; d1 = d; id = hash(i + g + 5.0); rel = r; } else if (d < d2) d2 = d;
  }
  float an = id * 6.2832 + 0.7;
  return vec3(d2 - d1, id, dot(rel, vec2(cos(an), sin(an))));
}
void main(){
  vec2 hs = vS * 0.5, c = vP - hs;
  float tq = vS.y > 10.0 ? 1.0 : 0.0; hs.y -= tq; c.y -= tq;   /* Runde 17 (Pr\xFCfer r23: Legato-Treppen, das Gl\xFChen benachbarter Noten floss an den Enden ineinander): oben 2 pt Luft, die Unterkante bleibt auf dem Takt */
  float r = vS.x * 0.2;                         /* Eckenradius 20 % der Breite */
  float d = sdRound(c, hs, r);
  if (uStyle > 3.5) { vec2 qa = abs(c) - hs; float bx = length(max(qa, 0.0)) + min(max(qa.x, qa.y), 0.0); d = max(bx, (abs(c.x) + abs(c.y) - (hs.x + hs.y - min(3.2, hs.x * 0.45))) * 0.7071); }   /* Runde 18 (Pr\xFCfer r24, Referenz Thema 5): Kristall mit abgeschr\xE4gten Ecken statt runder */
  /* Runde 18 (Pr\xFCfer r24, Referenzbilder 4 bis 7: Noten oben fast durchsichtig, unten hell; Teich-Note L 47 oben, 252 an der Unterkante): Lichtverlauf zur Unterkante */
  float ybv = vS.y - vP.y, ftL = max(34.0, min(vS.y * 0.5, 95.0));
  float ft = (uStyle > 3.5 ? mix(0.5, 1.0, 1.0 - smoothstep(80.0, 135.0, ybv)) * (0.84 + 0.16 * exp(-ybv / 30.0)) : mix(0.2, 1.0, exp(-max(0.0, ybv - 8.0) / ftL)));   /* Runde 19 (eigene Messung Referenz Thema 5: Kristall-Noten gleichm\xE4\xDFig Bernstein #9D5340 \xFCber rund 95 pt ab der Unterkante, erst dar\xFCber dunkel): Kristall mit hellem Plateau statt stetigem Abfall */ /* Pr\xFCfer r25: oben #3E2622 zu dunkel, Boden 50 % */   /* Runde 27 (eigene Messung Referenz Thema 3 in festen Abst\xE4nden \xFCber der Unterkante: L 124 bei 8 pt, 98 bei 15, 80 bei 25, 62 bei 35, 40 bei 50; App bisher \xFCberall etwa 185): Glut bekommt den Verlauf wie die anderen Themen, die Annahme \u201EGlut leuchtet gleichm\xE4\xDFig\u201C war falsch */
  ft = max(ft, (uStyle > 3.5 ? 0.62 : ((uStyle > 2.5 && uStyle < 3.5) ? 0.66 : ((uStyle > 1.5 && uStyle < 2.5) ? 0.5 : 0.62))) * ((uStyle > 2.5 && uStyle < 3.5) ? smoothstep(22.0, 48.0, ybv) : smoothstep(30.0, 65.0, ybv)));   /* Runde 52 (Pr\xFCfer r58 A1/A2 und Video: Noten tragen ihr Licht nicht bis oben; Teich-Noten 50 pt \xFCber der Unterkante hohl L 45 bis 60 gegen Thema 4 94 bis 104, lange Glut-Noten oben fast Hintergrund, obere B\xFChne in Mondnacht und Kristall zu leer): lange Noten halten ab etwa 30 pt (Teich ab 25 pt) einen Mindestwert im Lichtverlauf, Glut erst \xFCber 50 pt; die Werte bis 25 pt (Glut bis 50 pt) bleiben */
  float pat = floor(vInfo.x / 2.0), blk = vInfo.x - pat * 2.0, on = vInfo.y, near = vInfo.z;
  vec3 col = vCol;
#ifdef GLOW
  if (uCl > 0.5) {   /* 21.12. nt21: ruhiger, schmaler Schein */
    if (d <= 0.0 || uBloom > 0.5) discard;
    float ac = ((0.16 + 0.1 * near) * exp(-d / 3.2) + on * (0.42 * exp(-d / 3.0) + 0.3 * exp(-d / 9.0))) * uFx * smoothstep(${Un}.0, ${Un}.0 * 0.5, d);
    gl_FragColor = vec4(col * ac, 0.0); return; }
  if (d <= 0.0) discard;
  /* kr\xE4ftiger Schein um jede Note, nah an der Linie und beim Klingen st\xE4rker */
  /* Runde 6: der Schein ist erst jetzt wirklich sichtbar (vorher unsichtbar gemischt), darum knapp und scharf wie eine Neonkante im Video */
  float a = ((uStyle > 2.5 && uStyle < 3.5) ? (0.18 + 0.05 * near) * (1.0 - 0.45 * on) : 0.22 + 0.1 * near + 0.25 * on) * (exp(-d / 2.5) * 0.9 + exp(-d / 7.0) * 0.28) * uFx * smoothstep(${Un}.0, ${Un}.0 * 0.55, d);   /* Runde 44 (Pr\xFCfer r49: Teich-Hof rechts zu breit; Ebenen abgeschaltet: ohne Noten am meisten weniger): im Teich gl\xFCht die klingende Note kaum \xFCber ihren Rand */
  float endS = mix(smoothstep(0.0, 3.0, abs(c.y) - hs.y), smoothstep(-7.0, 9.0, abs(c.y) - hs.y), uSoft);   /* Effekte 13.12. (Pr\xFCfer vorher: hinter langen Noten ein Gl\xFChkasten mit harter waagerechter Oberkante): der seitliche Schein l\xE4uft an den Notenenden weich und rund aus, die dunkle Fuge zwischen Legato-Noten bleibt */
  a *= 1.0 - 0.65 * endS;
  if (uStyle < 2.5 || uStyle > 3.5) a += on * (uStyle > 1.5 ? 0.34 : (uStyle > 0.5 ? 0.17 : 0.44)) * exp(-d / (uStyle > 0.5 && uStyle < 1.5 ? 6.0 : 8.0)) * uFx * smoothstep(${Un}.0, ${Un}.0 * 0.55, d) * (1.0 - 0.65 * endS);   /* Runde 47 (Pr\xFCfer r53: weicher Hof um klingende Noten fehlt, Vorschlag 10 bis 15 pt; satt-helle Pixel 0 bis 40 pt \xFCber der Linie Referenz Thema 5 bis 7 21 bis 42 %, App 8 bis 14 %): klingende Noten strahlen einen satten Hof von etwa 8 pt Abfall aus, Teich bleibt knapp */
  a *= mix(0.3, 1.0, ft);   /* Runde 18: oben kaum Schein, unten voll */
  if (uNG > 0.0) a = a * (1.0 + 0.3 * uNG) + uNG * (0.06 + 0.04 * near + 0.1 * on) * exp(-d / 11.0) * uFx * smoothstep(${Un}.0, ${Un}.0 * 0.4, d) * (1.0 - 0.6 * endS) * mix(0.45, 1.0, ft);   /* 13.12. Folgepaket (Blindpr\xFCfer: Noten sollen Lichts\xE4ulen mit breitem Schein sein): Schein heller und ein breiter weicher Hof von etwa 11 pt Abfall, Farbe bleibt die Notenfarbe */   /* Runde 17: \xFCber und unter den Enden kaum Schein, dort bleibt eine dunkle Fuge */
  if (uLR > 0.5 && ((uStyle > 0.5 && uStyle < 1.5) || uStyle > 3.5)) a *= mix(1.0, 0.45, on);   /* 14.12. (Blindpr\xFCfer: breiter oranger U-Schein klingender Noten \xFCber der Linie \xFCberdeckt den Stern; mit der gro\xDFen Klaviatur ist er doppelt so breit): in Kristall und Mondnacht klingend gut halb so stark */
  if (uNT > 0.5) a += (0.3 + 0.12 * near + 0.15 * on) * (exp(-d / 5.0) * 0.6 + exp(-d / 14.0) * 0.7) * uFx * smoothstep(${Un}.0, ${Un}.0 * 0.3, d) * (1.0 - 0.55 * endS) * mix(0.55, 1.0, ft) * (uStyle > 1.5 && uStyle < 2.5 ? 1.15 : 1.0) * (1.0 - 0.75 * on);   /* klingend kaum Hof, sonst flie\xDFt er an der Linie u-f\xF6rmig ineinander (Blindpr\xFCfer 15.12.) */   /* 15.12. Noten wie im Vorbild (nt15, Blindpr\xFCfer: Leuchten sitzt nur am Rand, Vorbild hat breiten weichen Lichthof): breiter Hof bis etwa 25 pt, berechnet aus dem Abstand zur Note im ohnehin gezeichneten Rand, kein Weichzeichner */
  if (uBloom > 0.5) discard;   /* der Bloom legt sein eigenes Leuchten drauf */
  vec3 gcol = mix(col, vec3(1.0), 0.08);
  if (uStyle > 0.5 && uStyle < 1.5) gcol = mix(gcol, vec3(0.9, 0.3, 0.13), 0.75 * smoothstep(0.15, 0.45, col.r - col.b) * smoothstep(4.0, 14.0, vS.y - vP.y));   /* Runde 53 (Pr\xFCfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, S\xE4ttigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): Schein klingender oranger Noten tief rotorange statt goldgelb, der weiche Hof klingender Noten in Mondnacht 0,28 auf 0,17 */   /* dicht an der Linie bleibt der Schein in Notenfarbe, sonst wird der Anschlagstern breiter wei\xDF */   /* Runde 52 (Pr\xFCfer 51: Mondnacht-Hof zwischen orangen Noten 5 pt \xFCber der Linie lachsrot #FF8467 Farbton 11, Referenz Thema 7 #FCC172 Farbton 35, Thema 6 #FBAC6D 27; links 10/20 pt 104 bis 164 / 87 bis 154 gegen 100 bis 124 / 68 bis 99, bei Dreikl\xE4ngen zu hoch): Schein klingender oranger Noten goldorange und ein Viertel leiser */
  if (uLS > 0.5) a *= smoothstep(0.0, min(vS.x * 1.8, vS.y * 0.45), vP.y);
  if (uFS > 0.5 && uStyle > 0.5 && uStyle < 1.5) a *= 1.0 - 0.6 * on;   /* fs15 Mondnacht: kein U-f\xF6rmiger Hof um die klingende H\xFClle (Glut und Kristall: Blindpr\xFCfer wollten die Note beim Anschlag sichtbar) */
  if (uSB > 0.5) a *= 1.0 - 0.5 * on * (1.0 - smoothstep(vS.x * 0.3, vS.x * 1.4, vS.y - vP.y));   /* 15.12. ls15: kein Lichthof um die Oberkante, die S\xE4ule l\xE4uft offen weiter */
  gl_FragColor = vec4(gcol * a, 0.0);
  return;
#else
  if (d > 0.0) discard;
#endif
  if (uCl > 0.5) {   /* 21.12. nt21 (Video Perfect Pair): flacher, satter Balken mit klarer Kante; schwarze Tasten dunkler, klingende Noten heller */
    float dc = sdRound(c, hs, min(4.0, vS.x * 0.24)), aa = smoothstep(0.0, -1.0, dc); if (aa <= 0.0) discard;
    float lu = dot(col, vec3(0.3, 0.59, 0.11)); vec3 b = clamp(mix(vec3(lu), col, 1.12), 0.0, 1.0) * (blk > 0.5 ? 0.66 : 0.9);
    b *= 1.06 - 0.12 * smoothstep(-hs.x, hs.x, c.x);                    /* ganz leichte W\xF6lbung */
    b = mix(b, min(mix(col, vec3(1.0), 0.2) * 1.08, vec3(1.0)), 0.8 * on);
    b = mix(b, mix(col, vec3(1.0), 0.42), 0.75 * smoothstep(-2.4, -1.2, dc));   /* helle Innenkante */
    if (uBloom > 0.5) b *= 0.35 * on;
    gl_FragColor = vec4(b * aa, uBloom > 0.5 ? 1.0 : aa); return; }
  float u = vP.x / max(1.0, vS.x), nx = (u - 0.5) * 2.0;
  float yb = vS.y - vP.y;                         /* Abstand zur Unterkante */
  float cyl = sqrt(max(0.0, 1.0 - nx * nx));
  float yw = vP.y / max(1.0, vS.x);               /* H\xF6he in Notenbreiten */
  float dk = blk > 0.5 ? 0.85 : 1.0;
  vec3 hot = mix(col, vec3(1.0), 0.38);           /* hei\xDFes Licht in der Notenfarbe (6.5.0 Runde 3: weniger wei\xDF, Kern satt wie Referenz #F39B3E) */
  /* farbiges Glas: kr\xE4ftig ges\xE4ttigt, zur Mitte heller, durchscheinend */
  vec3 g = mix(col * 0.74, col * 0.9, pow(cyl, 1.3)) * dk;   /* Runde 5: satt wie im Video; unter 1 bleiben, der Bloom legt das Leuchten drauf, sonst bleicht er die Farbe aus */   /* Runde 5: leuchtet wie eine Neonr\xF6hre, Mitte hell, Rand satt */
  /* Innenstruktur je Thema: helle Lichtf\xE4den, die sich umeinander drehen */
  float s = 0.0, vein = 0.0, kseam = 0.0, mthr = 0.0, ksh = 0.5;
  if (uStyle > 3.5) {
    vec3 fc = facet3((uLR > 0.5 ? vec2(vP.x / 18.0 + vP.y * 0.012, vP.y / 27.0) : vec2(u * 0.68 + yw * 0.05, yw * 0.42)) + vec2(vInfo.w * 3.1, 0.0));   /* 14.12. (Masterprompt \u201Eerkennbare Facetten\u201C, Referenz Thema 5: 2 bis 3 Fl\xE4chen je Notenbreite): mit der gro\xDFen Klaviatur sind die Noten gut doppelt so breit, die Fl\xE4chen bekommen darum feste Gr\xF6\xDFe in Punkten (etwa 15 x 22 pt) statt Notenbreiten */   /* Runde 22 (Pr\xFCfer r28: Fl\xE4chen etwa 8 pt auf 14 pt Notenbreite, wirken wie rissige Lava; Referenz Thema 5: 20 bis 30 pt): Fl\xE4chen etwa notenbreit und anderthalbmal so hoch */   /* Runde 19 (eigener Vergleich mit Referenz Thema 5: Fl\xE4chen dort fast quadratisch, etwa 0,6 bis 0,8 Notenbreiten; Runde 18 hatte lange Streifen): Fl\xE4chen etwa 0,6 Notenbreiten, kaum h\xF6her als breit (die Zellgr\xF6\xDFe im Bild ist etwa halb so gro\xDF wie der Rasterwert, daher 0,85) */   /* Runde 16 (Pr\xFCfer r21, Referenz Thema 5: kristallin gebrochene Noten): geschliffene Facetten, jede schr\xE4g angeleuchtet, helle Kanten */
    s = 0.3 * fc.y;
    float sh = clamp(0.35 + 0.75 * (fc.y - 0.5) + 0.6 * fc.z, 0.0, 1.0), lo = smoothstep(0.0, vS.x * 2.5, yb);   /* lo: zur Unterkante hin heller wie im Bild */
    ksh = sh; float eg = exp(-fc.x * 7.0);   /* Licht f\xE4ngt sich an den Schnittkanten jeder Fl\xE4che */
    vec3 face = col * mix(0.34, 0.88, pow(sh, 1.5)) * mix(1.12, 0.86, lo);   /* Runde 48 (Pr\xFCfer r54: Kristall-Noten fleckig, Sprung zwischen 5-pt-Abschnitten im Mittel 14 bis 16, h\xF6chstens 65 bis 96, Referenz Thema 5 6 bis 12 / 20 bis 32; dunkle Fl\xE4chen L 44 bis 48 wie L\xF6cher): dunkelste Fl\xE4chen heller, im Orange zus\xE4tzlich flachere Staffel bei gleichem Mittel */   /* Runde 28 (Pr\xFCfer r34, eigene Messung best\xE4tigt: Orange-Median L 138 bis 158 gegen Referenz Thema 5 L 116, Quartile 87 bis 146): Fl\xE4chen dunkler und kontrastreicher, helle Einzelfl\xE4chen und N\xE4hte bleiben */
    face = mix(face, col * 1.08, smoothstep(0.72, 0.95, sh) * 0.7);   /* Runde 20 (Pr\xFCfer r26: Referenz-Fl\xE4chen bis #F68A4A, App h\xF6chstens #AF6744): einzelne Fl\xE4chen leuchten fast in voller Notenfarbe */   /* Runde 19: Fl\xE4chen von dunklem bis hellem Bernstein, Median Referenz #9D5340 */
    face = mix(face, mix(col, vec3(1.0), 0.22), eg * 0.5);   /* Runde 21 (Pr\xFCfer r27: N\xE4hte wirken wie dunkle Risse; Referenz Thema 5: jede Fl\xE4che hellt zu ihren Kanten hin auf) */
    face += col * 0.38 * pow(abs(nx), 5.0);   /* die Glaskanten links und rechts leuchten wie im Bild */
    g = mix(g, face * dk, 0.95);
    float sm = smoothstep(0.05, 0.0, fc.x), sg = smoothstep(0.25, 0.0, fc.x);
    kseam = (0.75 * sm + 0.3 * sg * sg) * smoothstep(0.0, 0.2, cyl);
    g = mix(g, mix(col, vec3(1.0), 0.3) * dk, kseam * 0.72);   /* Runde 33 (Pr\xFCfer r39: Kristall-Rand 2 pt hell von 8 bis 90 pt, wirkt wie Buntglasrahmen; Referenz Thema 5 Rand etwa 4 % der Breite): Rand etwa 1 pt, N\xE4hte leiser */   /* Runde 19: N\xE4hte golden statt wei\xDFlich */   /* N\xE4hte als gl\xFChende Kanten mit weichem Hof statt harter Haarlinie */
  } else if (uStyle > 2.5) {
    float w1 = noise(vec2(u * 4.0, yw * 1.4 - uTime * 0.9)), w2 = noise(vec2(u * 6.0 + 3.0, yw * 2.1 - uTime * 1.3));
    s = 0.9 * smoothstep(0.07, 0.0, abs(w1 - w2)) + 0.45 * pow(cyl, 2.0) + 0.3 * smoothstep(0.55, 0.85, w1) * cyl;   /* Runde 8 (Pr\xFCfer r12: Teich-Noten flach): runder Wasserk\xF6rper mit hellen Flecken */
  } else if (uStyle > 1.5) {
    /* Runde 16 (Pr\xFCfer r21, Referenz Thema 3: helle Adern #FA8BC9 auf #FA4897): Glut bekommt ihr eigenes Marmormuster, der Zweig war vorher hinter Mondnacht unerreichbar */
    float fl = fbm(vec2(u * 2.2 + vInfo.w * 1.7, yw * 0.9 + uTime * 0.35));
    vein = 0.55 * smoothstep(0.045, 0.0, abs(fl - 0.5)) * (0.4 + 0.6 * cyl);
    s = 0.25 * pow(cyl, 2.0) + vein;
  } else if (uStyle > 0.5) {
    /* Runde 8 (Pr\xFCfer r12: Zopfmuster in Mondnacht): ruhiges Mondlicht, ein weiches Lichtband zieht langsam nach oben, feiner Glitzer */
    float band = exp(-pow((fract(yw * 0.3 + uTime * 0.22 + vInfo.w * 0.37) - 0.5) / 0.14, 2.0));
    s = 0.35 * pow(cyl, 2.5) + 0.3 * band * cyl;
    /* Runde 26 (Pr\xFCfer r32: blaue Mondnacht-Noten ohne Innenleben, L 95 gegen Referenz Thema 7 L 133 mit Lichtf\xE4den): zwei feine helle F\xE4den winden sich langsam umeinander, der K\xF6rper bleibt tiefblau */
    float mp = yw * 0.62 - uTime * 0.55 + vInfo.w * 2.3, mq = yw * 0.41 - uTime * 0.38 + vInfo.w * 5.1 + 1.7;
    float m1 = 0.5 + 0.33 * sin(mp) + 0.07 * sin(mp * 2.3 + 1.1), m2 = 0.5 + 0.27 * sin(mq + 3.14159);
    float b1 = 0.25 + 0.75 * smoothstep(0.3, 0.75, noise(vec2(yw * 0.3 + vInfo.w * 7.0, uTime * 0.25))), b2 = 0.2 + 0.8 * smoothstep(0.35, 0.8, noise(vec2(yw * 0.24 + vInfo.w * 3.0 + 9.0, uTime * 0.2)));
    mthr = (1.6 * exp(-pow((u - m1) / 0.075, 2.0)) + 0.45 * exp(-pow((u - m1) / 0.22, 2.0))) * b1 + (1.2 * exp(-pow((u - m2) / 0.09, 2.0)) + 0.4 * exp(-pow((u - m2) / 0.24, 2.0))) * b2 * 0.85;
    mthr *= smoothstep(0.0, 0.3, cyl);   /* Runde 27 (Pr\xFCfer r33: F\xE4den wie eine Zuckerstange, Kreuzung alle 20 bis 25 pt; Referenz Thema 6: unregelm\xE4\xDFige gl\xFChende B\xF6gen \xFCber 60 bis 90 pt): zwei ungleiche lange B\xF6gen, die heller und dunkler werden, mit weichem Schein */
    s += 0.7 * step(0.985, hash(floor(vP / 2.5) + floor(uTime * 4.0))) * cyl;
  } else {
    float ph = yw * 2.2 - uTime * 1.4 + vInfo.w * 1.7;
    float x1 = 0.5 + 0.32 * sin(ph), x2 = 0.5 + 0.32 * sin(ph + 3.14159), x3 = 0.5 + 0.18 * sin(ph * 1.7 + 1.3);
    float k1 = exp(-pow((u - x1) / 0.06, 2.0)) * (0.6 + 0.4 * cos(ph)), k2 = exp(-pow((u - x2) / 0.06, 2.0)) * (0.6 - 0.4 * cos(ph));
    s = 1.0 * (k1 + k2) + 0.35 * exp(-pow((u - x3) / 0.04, 2.0));
    s += 0.8 * step(0.982, hash(floor(vP / 2.5) + floor(uTime * 5.0))) * cyl;   /* funkelnde Lichtpunkte im Glas */
  }
  if (uStyle > 1.5 && uStyle < 2.5) s *= 0.55;   /* Glut: Marmor dezenter (Referenz) */
  if (uStyle > 2.5 && uStyle < 3.5) s *= 0.3;   /* Runde 26 (eigener Zoom-Vergleich Referenz Thema 4: glatte Glasr\xF6hren mit Verlauf, kein Fleckenmuster): Teich-Wassermuster nur noch als Hauch */
  g = mix(g, mix(col, vec3(1.0), 0.42) * dk, vein * (uFx > 0.5 ? 1.0 : 0.5));   /* Glut: Adern heller und rosiger, nicht nur st\xE4rker gef\xE4rbt */
  s *= uFx > 0.5 ? 1.0 : 0.5;
  g += mix(col, vec3(1.0), 0.12) * s * 0.3 * dk;   /* Runde 5: Innenmuster nur noch als feines Schimmern in der Notenfarbe */
  g = mix(g, mix(col, vec3(0.86, 0.97, 1.0), 0.75), min(1.0, mthr * (uFx > 0.5 ? 1.0 : 0.6)));
  /* Lichtkern: heller Faden in der Mitte */
  g += col * (uStyle > 2.5 ? 0.03 : 0.1) * exp(-nx * nx * 9.0);   /* Runde 42 (Pr\xFCfer r48: Teich-Gr\xFCn mit hellem Mittelstreifen, Referenz Thema 4 flach): im Teich kaum Lichtfaden */
  g = mix(g, mix(col, vec3(1.0), 0.42), (uStyle > 3.5 ? 0.12 : (uStyle > 2.5 ? 0.06 : (uStyle > 0.5 && uStyle < 1.5 ? 0.3 : 0.48))) * exp(-nx * nx * 16.0) * (0.85 + 0.15 * noise(vec2(u * 3.0, yw * 1.1 - uTime * 0.6))));   /* Runde 16 (Pr\xFCfer r21: Noten zu blass, #FEAA63 statt #F39B3E): Kern schmaler und weniger wei\xDF */   /* Runde 9 (Pr\xFCfer r13, Referenzbilder): heller Kern 3 bis 4 pt, die Note leuchtet aus der Mitte; Runde 10 (Pr\xFCfer r15, Video): Kern heller und etwas breiter */
  /* Runde 14 (Pr\xFCfer r19, Spezifikation 7.4): lange Noten mit langsam ziehenden Schlieren, Abstand etwa 15 bis 20 pt, Helligkeit 15 bis 20 % */
  { float lg = smoothstep(vS.x * 1.3, vS.x * 2.6, vS.y), sw = sin(6.2832 * (vP.y / 17.0 + 0.2 * u) + 2.6 * noise(vec2(u * 1.6, vP.y / 26.0 + vInfo.w * 3.0)) - uTime * 1.1);
    g = mix(g, mix(col, vec3(1.0), 0.38), lg * 0.3 * smoothstep(0.7, 0.98, sw) * (0.5 + 0.5 * cyl) * (uStyle > 3.5 || (uStyle > 2.5 && uStyle < 3.5) ? 0.0 : 1.0)); }   /* Runde 16 (Pr\xFCfer r21: dunkle Schlieren wirken wie Kratzer): Schlieren hellen auf wie im Referenzbild */
  /* unten leuchtet die Note am st\xE4rksten (dort steht der Name) */
  float bot = exp(-yb / ((uStyle > 2.5 && uStyle < 3.5) ? 4.0 : max(6.0, vS.x * 1.2)));   /* Runde 34 (Pr\xFCfer r40: Teich-Unterkante bei 8 pt L 170 bis 220, bei 15 pt 132 bis 196; Referenz Thema 4 66 bis 107 und 80 bis 117): helle Zone im Teich nur 3 bis 4 pt */
  g = mix(g, mix(col, vec3(1.0), 0.32), bot * ((uStyle > 2.5 && uStyle < 3.5) ? 0.75 : 0.55));   /* Runde 49 (Pr\xFCfer r55: Teich-Gr\xFCn 3 pt \xFCber der Unterkante L 132 bis 135 matt, Referenz Thema 4 eigene Messung 146 bis 191, Pr\xFCfer 182 bis 236; Ziel 170 bis 190, 25 pt bleibt): Fu\xDF wieder etwas heller, in der Mitte zwischen den Pr\xFCfern */   /* Runde 39 (Pr\xFCfer r45: Teich-Gr\xFCn frei fallend 3 pt \xFCber der Unterkante L 208 bis 222, Referenz Thema 4 118 bis 167, ab 8 pt passt es): Teich-Unterkante kaum heller als der K\xF6rper */
  /* Kante: helles Glas bricht das Licht */
  float edge = uStyle > 3.5 ? smoothstep(0.4, 0.8, -d) * (1.0 - smoothstep(1.0, 1.7, -d)) : smoothstep(0.6, 1.3, -d) * (1.0 - smoothstep(1.6, 2.8, -d)), rim = 1.0 - smoothstep(0.0, vS.x * 0.22, -d);
  g += col * rim * (uStyle > 3.5 ? 0.3 : (uStyle > 2.5 ? 0.38 : 0.6));   /* Runde 17: Kristall mit schmalerem hellem Rand, die Fl\xE4chen sollen wirken */
  bool mnS = uStyle > 0.5 && uStyle < 1.5; vec3 seam = col.g >= col.b ? mix(col, vec3(1.0, 0.93, 0.62), 0.8) : mix(col, mnS ? vec3(0.45, 0.97, 1.0) : vec3(1.0), mnS ? 0.85 : 0.42);   /* Runde 29 (Pr\xFCfer r35: Mondnacht blauer Rand L 129 bis 152, Referenz Thema 7 L 219 bis 246): fast wei\xDFer, leicht k\xFChler Glasrand */   /* Saum: gold bei Orange (#FDE09A), hellpink bei Pink (#FB89AF) */
  g = mix(g, seam, edge * (uStyle > 2.5 && uStyle < 3.5 ? 0.6 : 1.0));   /* Runde 26: Teich-Saum weicher, in der Referenz leuchtet die R\xF6hre, sie ist nicht umrandet */
  /* Glanzstreifen */
  float sx = smoothstep(0.16, 0.2, u) * (1.0 - smoothstep(0.27, 0.31, u)) * smoothstep(0.0, 8.0, vP.y) * (1.0 - smoothstep(vS.y * 0.55, vS.y * 0.7, vP.y));
  g = mix(g, vec3(1.0), 0.14 * sx * step(14.0, vS.y));
  /* klingend: der gespielte Teil gl\xFCht fast wei\xDF */
  float playZone = 1.0 - smoothstep(0.0, max(12.0, min(vS.y * 0.45, 70.0)), yb);
  if (uStyle > 3.5) { float kl = smoothstep(0.25, 0.75, dot(g, vec3(0.3, 0.59, 0.11)) / max(0.2, dot(col, vec3(0.3, 0.59, 0.11)))); g = min(g * (1.0 + on * (0.12 + 0.7 * kl) * (0.35 + 0.65 * playZone)), vec3(1.0)) + mix(col, vec3(1.0), 0.35) * kseam * on * 0.55; }   /* Runde 24 (Pr\xFCfer r30: klingende Fl\xE4chen #AE653B bis #FF9B5F, Referenz Thema 5 #753B2C bis #E98049): nur helle Fl\xE4chen und N\xE4hte strahlen auf, dunkle Fl\xE4chen bleiben dunkel */   /* Runde 23 (Pr\xFCfer r29: Kristall wird beim Klingen einheitlich #FFA370, Referenz Thema 5 beh\xE4lt die Facetten): Kristall hellt beim Klingen auf, statt wei\xDF zu \xFCberblenden; Fl\xE4chen und N\xE4hte bleiben lesbar */
  else { g = mix(g, mix(col, vec3(1.0), (uStyle > 2.5 && uStyle < 3.5) ? 0.5 : 0.8), on * playZone * 0.9);   /* Runde 37 (Pr\xFCfer r43: Teich fast wei\xDF 3 pt \xFCber der Linie bis 32,5 pt, Referenz Thema 4 5 bis 16): die klingende Teich-Note bleibt farbig statt wei\xDF */
  g = mix(g, mix(col, vec3(1.0), 0.4), on * (1.0 - playZone) * 0.3); }   /* Runde 7 (Video): die ganze gespielte Note leuchtet auf */
  g += hot * on * (uStyle > 3.5 ? 0.04 : 0.25);   /* Runde 24: Kristall ohne flaches Aufhellen, sonst verschwinden die dunklen Fl\xE4chen */
  /* Nebel weit oben */
  float fog = clamp((uFogY - vScr.y) / max(1.0, uFogY), 0.0, 1.0) * 0.4;
  g *= 1.0 - fog;
  if (pat > 0.5 && pat < 1.5) g = mix(g, g * 0.55, step(0.5, fract((vP.x + vP.y) / 7.0)) * 0.8);
  if (pat > 1.5) { vec2 dp = fract(vP / 7.0) - 0.5; g = mix(g, vec3(1.0), smoothstep(0.22, 0.16, length(dp)) * 0.55); }
  /* au\xDFen 1 px dunkle Trennkante wie auf dem Referenzbild (#2B0B0C), der helle Saum liegt direkt innen daneben */
  g = mix(g, vec3(0.17, 0.045, 0.05), (1.0 - smoothstep(0.6, 1.3, -d)) * 0.55 * (1.0 - uNT));   /* 15.12. nt15: keine dunkle Kontur (Blindpr\xFCfer: Vorbild hat leuchtenden Rand) */
  float aa = clamp(-d + 0.5, 0.0, 1.0);
  /* Glas: Mitte durchscheinend, Rand und unten fest */
  float alpha = mix(0.93, 1.0, max(max(edge, rim * 0.6), max(bot, max(on * playZone, s * 0.6))));
  if (uStyle > 0.5 && uStyle < 3.5) { bool th = uStyle > 2.5, gt = uStyle > 1.5 && uStyle < 2.5; float vg = th ? max(0.18 * (1.0 - smoothstep(40.0, 110.0, yb)), 0.6 * smoothstep(22.0, 48.0, yb)) : (gt ? 0.22 * exp(-max(0.0, yb - 4.0) / 22.0) : exp(-max(0.0, yb - 6.0) / 22.0)), eF = gt ? max(uLR * 0.8, 0.1 + 0.9 * exp(-max(0.0, yb - 18.0) / 28.0)) : 1.0, hold = max(max(max(edge * eF, rim * 0.8 * eF), mthr * 0.9), max(max(min(1.0, bot * (gt ? 0.3 : (th ? 2.0 : 1.0))), vg), on * playZone)); float gm = th ? 0.6 : (gt ? (0.34 + 0.3 * exp(-max(0.0, yb - 6.0) / 22.0)) : 0.72), gl1 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl1 + (g - gl1) * (th || gt ? 1.3 : 1.65)) * gm * (gt ? vec3(1.0, 0.66, 0.6) : vec3(1.0)), g, hold); alpha = mix(alpha * (th ? 1.0 : (gt ? 0.8 : 0.95)), alpha, hold); if (th) alpha = max(alpha, 0.97);   /* Runde 44 (Pr\xFCfer r50: Seerose schien im Standbild durch die gr\xFCne Note, Quartilabstand 57 statt 18): Teich-Noten fast deckend */   /* Runde 42 (Pr\xFCfer r48: Seerose schien durch die gr\xFCne Teich-Note, Note grau rosa): Teich-Noten deckender */ /* Runde 28 (Pr\xFCfer r34, eigene Messung best\xE4tigt: Glut-Mitte bei 8/25/50 pt L 169/124/106 gegen Referenz Thema 3 116 bis 131/72 bis 87/33 bis 46; Mondnacht-K\xF6rper S\xE4ttigung 0,62 bis 0,66 gegen 0,82 bis 0,97): Glut nach oben auf etwa die H\xE4lfte abgedunkelt, Mondnacht satter und weniger durchscheinend */ if (th) { float mc = max(max(g.r, g.g), g.b); g *= mix(0.74 / max(1.0, mc * 0.85), 1.0, on * playZone); } if (gt) { bool og = col.g >= col.b * 1.2; float ek = exp(-max(0.0, yb - 6.0) / 20.0); vec3 body = (og ? (uLR > 0.5 ? vec3(1.0, 0.27, 0.02) * (0.44 + 0.4 * exp(-max(0.0, yb - 4.0) / 34.0)) * (1.0 + 0.18 * exp(-nx * nx * 6.0)) : vec3(1.0, 0.3, 0.025) * (0.2 + 0.35 * ek)) : vec3(1.0, 0.05, 0.11) * (0.24 + 0.1 * ek)) * (0.86 + 0.28 * cyl); float keep = max(on * max(playZone, 0.6), max(edge, rim * 0.55) * eF); g = mix(body, g, keep); if (!og) g *= mix(0.97, 1.0, on * playZone);   /* Runde 47 (Pr\xFCfer r53: Glut-Orange bei 25 pt Mitte/Seiten L 63 bis 81/85 bis 103, Referenz Thema 3 47 bis 69/59 bis 80, Vorschlag 15 L dunkler): Orange-K\xF6rper f\xE4llt nach oben steiler ab (0,2 + 0,35 statt 0,31 + 0,24), unten bleibt er gleich */   /* Runde 46 (Pr\xFCfer r52: Pink 20 bis 30 pt L 31 bis 33 #4F0A14, Referenz Thema 3 L 29/41/69 #59020F bis #A5192A, Vorschlag L 40 bis 45 bei 25 pt): Pink-K\xF6rper f\xE4llt nach oben flacher ab (0,24 + 0,1 statt 0,13 + 0,2) */   /* Runde 45 (Pr\xFCfer r51: Pink-K\xF6rper 10 bis 30 pt V 75 bis 82 #4B0C17, Referenz Thema 3 V 95 bis 134 #5F0211 bis #860E1D bei L 32 bis 52): K\xF6rper ein Drittel heller, die Helligkeit L bleibt im Referenzband */   /* Runde 42 (Pr\xFCfer r48: Pink 8/15 pt L 72 bis 76/53 bis 56, Referenz Thema 3 41 bis 45/38 bis 40): Pink-K\xF6rper deutlich dunkler */ alpha = mix(max(alpha, 0.96), alpha, keep); } float mhe = max(edge * 0.9, 1.0 - smoothstep(2.5, 6.0, yb)); if (uStyle < 1.5 && col.g >= col.b * 1.2) { float gl3 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl3 + (g - gl3) * 1.3) * vec3(1.0, 1.04, 1.0) * mix(0.64, 1.0, on * playZone), g, mhe); }   /* Runde 43 (Pr\xFCfer r49: Mondnacht-Orange bei 25/35 pt L 141/116 pastell #FF7B4E, Referenz Thema 7 102 bis 107/85 bis 106 #D0632C bis #DB6537): K\xF6rper dunkler und satter */ if (uStyle < 1.5 && col.b > col.r * 2.0) { float gl5 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl5 + (g - gl5) * 1.45) * vec3(0.55, 0.92, 1.0) * mix(0.85, 1.0, on * playZone), g, mhe); }   /* Runde 41 (Pr\xFCfer r47: Mondnacht-Unterkante 3 pt blau L 116 bis 126, Referenz Thema 7 205 bis 245 #98FAFB; Rand #377DC5 gegen #3FF4FD): Rand und die untersten 4 pt werden nicht mehr abgedunkelt */ if (th && col.b > col.g * 1.2) g *= 1.38 * mix(mix(1.0, 0.4, smoothstep(8.0, 46.0, yb)), 1.0, on * playZone);   /* Runde 52 (Pr\xFCfer 51: nicht klingende violette Teich-Noten 25/50 pt \xFCber der Unterkante 123 bis 131 / 102 bis 107, Referenz Thema 4 76 bis 110 / 43 bis 67): ab etwa 15 pt steiler abdunkeln, die untersten 10 pt bleiben */ if (th && col.g > col.b * 1.2) g *= mix(0.7 * mix(1.3, 0.4, smoothstep(8.0, 50.0, yb)) * (1.0 + 0.1 * smoothstep(0.2, 0.75, abs(nx))), 1.0, on * playZone);   /* Runde 46 (Pr\xFCfer r52, selbst am Referenzbild Thema 4 gepr\xFCft: gr\xFCne Noten leuchten unten und laufen nach oben dunkel aus wie Leuchtr\xF6hren; Mitte 8/25/50 pt Referenz 142/86/29, App 108 bis 116/90 bis 102/88 bis 111): Fu\xDF heller, oben dunkel, Seiten kaum heller als die Mitte (Referenz Seiten 154/95/32); ersetzt den helleren K\xF6rper aus Runde 44 */   /* Runde 45 (Pr\xFCfer r51: der helle Fu\xDF ist weg, Mitte 8/15/25 pt L 100/96/92, Referenz Thema 4 137/107/84, Vorrunde 210/140/107): die zus\xE4tzliche Absenkung unten in der Mitte wieder heraus, die weiche Grenze bleibt */ if (th && col.g > col.b * 1.2) { float lgT = dot(g, vec3(0.3, 0.59, 0.11)); g *= mix(min(1.0, mix(0.86, 0.58, smoothstep(2.0, 7.0, yb)) / max(0.01, lgT)), 1.0, max(on * playZone, edge * 0.4)); }   /* Runde 48 (Pr\xFCfer r54: Teich-Gr\xFCn 3 pt \xFCber der Unterkante L 132, Referenz Thema 4 173 bis 230): die untersten 2 bis 7 pt d\xFCrfen heller werden */   /* Runde 44 (eigene Messung Standbilder: Unterkante 8 pt L 181 bis 215, Gr\xFCn l\xE4uft bei #ACFF90 in die S\xE4ttigung; Referenz Thema 4 141): weiche Helligkeitsgrenze f\xFCr wartende gr\xFCne Teich-Noten */   /* Runde 44 (Pr\xFCfer r50: Mitte 8/15/25 pt 140 bis 182/100 bis 125/82 bis 98, Seiten 105 bis 142/79 bis 98/63 bis 79, K\xF6rper 30 bis 70 pt L 62 #304A2B; Referenz Thema 4 Mitte 141/110/86, Seiten 146/113/89, Akkordnoten 89 bis 104 #476743 bis #54784C): unterste Punkte etwas leiser, K\xF6rper ab 25 pt anderthalbmal so hell, Seiten so hell wie die Mitte, die Note wirkt gef\xFCllt statt gerahmt */   /* Runde 43 (Pr\xFCfer r49, mittlere Notenh\xE4lfte 8/15/25 pt 176 bis 186/127 bis 132/100 bis 104, Referenz Thema 4 154/117/91): wieder etwas leiser, das Querprofil bleibt flach */   /* Runde 42 (Pr\xFCfer r48: Gr\xFCn neben der Mitte 8/15/25 pt 95 bis 116/69 bis 95/56 bis 80, Referenz Thema 4 136/105 bis 112/84 bis 86): Seiten heller, Mitte flacher */   /* Runde 38 (Pr\xFCfer r44 und eigene Messung Referenz Thema 4, Gr\xFCn bei 8/15/25 pt L 130 bis 135/106 bis 117/82 bis 89, App 174 bis 211/143 bis 147/117 bis 121): Teich-Gr\xFCn im K\xF6rper dunkler */ }   /* Runde 36 (Pr\xFCfer r42: Mondnacht-Blau #4981FF L 107 bis 125, Referenz Thema 6 #0E60DE/#076CE7 L 69 bis 90): Rot fast weg, satter, etwas dunkler */   /* Runde 36 (Pr\xFCfer r42: Violett #634D95 L 80 bis 91, Referenz Thema 4 #7E5EB3 L 112): noch heller */   /* Runde 35 (Pr\xFCfer r41: Teich-Violett bei 8/15/25 pt L 128/95/73 #685099, Referenz Thema 4 185/137/125 #9674DC; Gr\xFCn passt): Violett ein Drittel heller */   /* Runde 34 (Pr\xFCfer r40: Mondnacht-Orange bei 15 bis 25 pt L 157 bis 191 #FFA98B/#FF7E55, Referenz Thema 6 L 117 bis 143 #C95533/#E67144): K\xF6rper ein Viertel dunkler und satter, au\xDFer beim Klingen */   /* Runde 33 (Pr\xFCfer r39: Pink bei 8/15/25 pt L 75 bis 82/60 bis 65/42 bis 53, Rand 157, Referenz Thema 3 37 bis 55/35 bis 47/30 bis 35, Rand 84 bis 135; lange Noten Rand bei 92 pt 1,4 x Mitte): Pink insgesamt 30 % dunkler au\xDFer beim Klingen, Orange-K\xF6rper oben voller, Rand l\xE4uft weiter aus */   /* Runde 32 (Pr\xFCfer r38: lange Glut-Noten wie leere Rahmen, innen L 36 bei 100 pt, Rand bei 25 pt 200 gegen innen 78; Pink bei 15 pt L 60 bis 69 gegen Referenz Thema 3 30 bis 50): K\xF6rper h\xE4lt nach oben etwa L 40 bis 45, Rand l\xE4uft st\xE4rker aus, Pink ein Viertel dunkler */   /* Runde 31 (Pr\xFCfer r37 und eigene Messung Referenz Thema 3 bei 15 pt: Orange #A03604/#691D05, Pink #8F0910/#700413/#53060C, S\xE4ttigung 0,94 bis 0,98; App Orange braun #C86A2E, oben hohl, Pink #F6477A zu hell): Glut-K\xF6rper als tiefes, sattes Glas mit eigenem Verlauf und fast deckend, Rand, Unterkante und klingender Teil bleiben hell */   /* Runde 30 (Pr\xFCfer r36: Glut-Orange bei 8/25/50 pt L 165 bis 173/89 bis 162/71 bis 85 gegen Referenz Thema 3 108 bis 119/57 bis 75/25 bis 47, Pink passte): nur der orange K\xF6rper leiser, Rand und klingender Teil bleiben hell; Mondnacht-Verlauf steiler (Pr\xFCfer: 166/163 ohne Verlauf gegen 149 bis 161/100 bis 125) */   /* Runde 27b (eigene Messung mit festen Abst\xE4nden nach dem Umbau: Teich-Gr\xFCn bei 8/15/25 pt L 210/200/165 gegen Referenz Thema 4 L 130/110/85 bis Pr\xFCferwert 114 bis 140 bei 25 pt): ganzer Teich-K\xF6rper ein Viertel leiser, \xFCberhelle Stellen an der Unterkante weich begrenzt (sonst blieb Gr\xFCn bei 255 h\xE4ngen), beim Klingen voll */   /* Runde 27 (Pr\xFCfer r33, eigene Messung in festen Abst\xE4nden: Teich bei 25 pt L 153 bis 169 gegen Referenz 114 bis 140, Mondnacht-Orange \xFCber dem blauen Grund braun #925A42 gegen #E86437, Glut siehe oben): Teich unten ged\xE4mpft und Verlauf erst ab 40 pt, Glut als dunkles Orangeglas mit hellem Rand und heller Unterkante wie Thema 3, Mondnacht deckender */   /* Runde 25 (Pr\xFCfer r31: Glasnoten zu hell und deckend, Teich Violett #9577D3 gegen Referenz Thema 4 #694F98 bis #7558A8, Gr\xFCn #6CBE86 gegen #40593F, Mondnacht Blau #4F8EEF gegen Thema 6 #134EBC): K\xF6rper dunkler und durchscheinend, Rand, Unterkante und klingender Teil bleiben hell */   /* Runde 26 (Pr\xFCfer r32: K\xF6rper 60 pt \xFCber der Unterkante zu dunkel, Teich L 101 gegen Referenz L 130; eigene Messung Referenz Thema 4: unten L 120 bis 140, nach 50 bis 70 pt L 40): Abdunklung mit Verlauf, unten hell wie vorher, nach oben auslaufend */
  float ftk = max(ft, on * 0.85);   /* klingend leuchtet die ganze Note */
  if (uStyle > 3.5) { float kq = smoothstep(0.42, 1.0, ftk); g *= mix(0.8, 1.0, kq); float kmc = max(max(g.r, g.g), g.b); g *= mix(0.8 / max(1.0, kmc * 0.85), 1.0, max(kseam * 0.6, on * playZone));   /* Runde 28: Kristall-K\xF6rper weich begrenzt und leiser, N\xE4hte und Klingen bleiben hell (die dunkleren Fl\xE4chen allein senkten den Median kaum, weil die Farbe \xFCber 1 lag) */ alpha *= mix(0.9, 1.0, kq); }   /* Runde 21 (Pr\xFCfer r27: oben #643928 bis #72412E, Referenz #8A4935 bis #A8573F): Kristall oben heller */ else { g *= mix(0.82, 1.0, ftk); alpha *= mix((uStyle > 2.5 && uStyle < 3.5) ? 0.62 : 0.3, 1.0, ftk);   /* Runde 44 (Pr\xFCfer r50: Seerose scheint durch die gr\xFCne Teich-Note): im Teich oben deckender */ float gl0 = dot(g, vec3(0.3, 0.59, 0.11)); g = max(vec3(0.0), gl0 + (g - gl0) * mix(1.3, 1.0, ftk)); }   /* Runde 20 (Pr\xFCfer r26: Kristall oben #351F1F, Regel nie unter 50 % verletzt, weil Farbe und Deckkraft doppelt abgesenkt wurden; Teich und Mondnacht oben grau, S\xE4ttigung 0,22): Kristall oben jetzt etwa halb so hell wie unten; die anderen Themen blenden oben \xFCber die Deckkraft aus und behalten ihre Farbe */   /* Runde 19: Kristall oben durchscheinend wie Referenz Thema 5; Pr\xFCfer r25: lange Mondnacht-Noten oben br\xE4unlich #794D3C, wirken nicht wie Glas: oben mehr Durchsicht statt dunkler Farbe */
  if (uStyle > 3.5 && col.b > col.r) { float gl4 = dot(g, vec3(0.3, 0.59, 0.11)); g = max(vec3(0.0), gl4 + (g - gl4) * 1.3) * mix(0.84, 1.0, on * playZone); }   /* Runde 43 (Pr\xFCfer r49: Kristall-Blau stumpf L 61 bis 80 #283D7C bis #384FA0, Referenz Thema 5 83 bis 86 #384EBD): wieder heller */   /* Runde 39 (Pr\xFCfer r45: K\xF6rper L 73 bis 82, Referenz Thema 5 60 bis 67): noch ein Achtel dunkler */   /* Runde 38 (eigene Messung, satte Blaupixel der B\xFChne: Referenz Thema 5 Median L 73 #2B46A9, App 82 bis 86 #3B51A9; Pr\xFCfer r44 ebenso zu hell): ein Zehntel dunkler und satter */   /* Runde 36 (Pr\xFCfer r42: jetzt #2C438C L 66 bis 68 zu dunkel, Referenz Thema 5 #3A53C7 L 88 bis 95; Pr\xFCfer r41 hatte die Referenz bei 75 bis 83 gemessen): Mitte zwischen beiden Runden */   /* Runde 35 (Pr\xFCfer r41: Kristall-Blau bei 15/25 pt L 107 bis 115/86 bis 101 #4F6ABD, S\xE4ttigung 0,59; Referenz Thema 5 L 75 bis 83 #3048AB, 0,75; Orange passt): Blau satter und etwas dunkler, au\xDFer beim Klingen */
  if (uStyle > 3.5 && col.r > col.b * 1.5) g *= mix(0.98 * (0.66 + 0.78 * ksh), 1.0, max(on * playZone, 1.0 - smoothstep(1.5, 4.0, yb)));   /* Runde 44 (Pr\xFCfer r50: Facetten flach, Quartilabstand im K\xF6rper 18 bis 39 gegen 44 bis 72; Orange 22 bis 70 pt L 95 bis 123 #8F5130 bis #BA6739, Referenz Thema 5 117 bis 126 #B85D3D bis #C06841): Fl\xE4chen st\xE4rker gestaffelt und im Mittel ein Zehntel heller */   /* Runde 43 (Pr\xFCfer r49: \xFCberkorrigiert, K\xF6rper L 80 bis 96 gegen Referenz Thema 5 93 bis 121, Facetten flach, Quartilabstand 32 gegen 56 bis 80): heller und die Fl\xE4chen st\xE4rker gestaffelt */   /* Runde 42 (Pr\xFCfer r48: Kristall-Orange K\xF6rper L 126 #BB6B3D, bei 8 pt 134 bis 159, Referenz Thema 5 78 bis 103 #783E31 bis #9F523D und 89 bis 115): Orange-K\xF6rper ein F\xFCnftel dunkler, Unterkante und Klingen bleiben */
  if (uStyle > 3.5 && col.b > col.r) g = mix(g, vec3(0.52, 0.78, 0.99), (1.0 - smoothstep(2.0, 5.0, yb)) * 0.72 * (1.0 - on));   /* Runde 42 (Pr\xFCfer r48: Kristall-Blau 3 pt \xFCber der Unterkante 114 bis 124 #5175DE, Referenz 169 bis 190 #6FB6FA bis #8ECBFC): helle blaue Unterkante etwa 4 pt */
  if (ft < 0.999) g = mix(g, mix(col, vec3(1.0), 0.55), exp(-yb / 3.5) * ((uStyle > 2.5 && uStyle < 3.5) ? 0.3 : 0.45) * (1.0 - on));   /* Runde 49 (eigene Messung Notenmitte 3/8/25 pt: 134/125/75, nach dem ersten Schritt 154/131/76): Teich-Fu\xDF 0,12 auf 0,3, und die Abdunklung der Teich-Note l\xE4sst die untersten 3 pt fast ganz aus (Halt 0,45 auf 2,0 mal bot, h\xF6chstens 1; vorher fra\xDF die Abdunklung den hellen Fu\xDF wieder auf) */   /* heller Kern 6 bis 8 pt an der Unterkante, dort steht der Name im Bild */
  if (mnS && col.g >= col.b) g *= mix(0.68, 1.0, max(on, 1.0 - smoothstep(3.0, 8.0, yb)));   /* Runde 45 (Pr\xFCfer r51: Mondnacht-Orange mittlere H\xE4lfte 15/25 pt L 157/130, Referenz Thema 7 108 bis 129 / 87 bis 125): K\xF6rper wartender Noten ein Drittel dunkler (sichtbar wird davon etwa ein F\xFCnftel, der Rest kommt aus dem Bloom), die helle Unterkante und klingende Noten bleiben (sonst wurde der obere Teil klingender Noten braun #773E30) */
  if (mnS) { bool mb = col.b > col.r * 2.0; g = mix(g, mb ? vec3(0.22, 0.86, 1.0) : vec3(1.0, 0.86, 0.62), (0.8 * (1.0 - smoothstep(2.0, 5.5, yb)) + 0.12 * exp(-yb / 9.0)) * (1.0 - (mb ? 0.6 : 0.95) * on));   /* Runde 54 (Pr\xFCfer r60 A2, eigene Ebenenpr\xFCfung: ohne Notenebene Mondnacht-Kern 3 pt \xFCber der Linie 13 auf 6,5 pt): der helle Cremefu\xDF oranger Noten verschwindet beim Klingen fast ganz, sonst wird er mit Linie und Funken zum wei\xDFen Fleck */
    g = mix(g, mb ? vec3(0.96, 1.0, 1.0) : vec3(1.0, 0.97, 0.9), (1.0 - smoothstep(0.8, 2.4, yb)) * 0.92 * (1.0 - 0.6 * on)); }   /* Runde 42 (Pr\xFCfer r48: hellste Zeile 179 #83BEFF, Referenz Thema 7 253; 3 pt dar\xFCber #62A6FF gegen #29DFFD): Unterkante 1 bis 2 pt wei\xDF, dar\xFCber sattes T\xFCrkis */   /* Runde 41 (Referenz Thema 6 und 7: Mondnacht-Noten mit fast wei\xDFer, leicht t\xFCrkiser bzw. hellorange Unterkante, 3 pt L 205 bis 247): helle Unterkante etwa 4 pt hoch */
  if (mnS && col.b > col.r * 2.0) { float sdk = smoothstep(0.42, 0.8, abs(nx)), fy = vP.y * 0.085 - uTime * 0.6 + vInfo.w * 4.0;
    float fd = exp(-pow((abs(nx) - 0.7 - 0.1 * sin(fy + sign(nx) * 1.7) - 0.04 * sin(fy * 2.7 + 1.3)) / 0.07, 2.0)) * (0.55 + 0.45 * noise(vec2(vP.y * 0.05 + vInfo.w * 9.0 + sign(nx) * 3.0, uTime * 0.3)));
    float sk = (sdk * 1.3 + fd * 0.55) * (1.0 - on * playZone) * smoothstep(3.0, 7.0, yb) * mix(0.5, 1.0, ft);
    g = mix(g, mix(vec3(0.42, 0.9, 1.0), vec3(0.85, 1.0, 1.0), fd * 0.6), clamp(sk, 0.0, 0.95)); alpha = mix(alpha, max(alpha, 0.95), clamp(sk, 0.0, 1.0) * 0.85); }   /* Runde 49 (Pr\xFCfer r55: Mondnacht-Blau ohne hellen Glasrand, Notenseiten 25 pt \xFCber der Unterkante L 98 bis 104, Referenz Thema 7 152 bis 158, die Mitte passt): t\xFCrkiser Glasrand \xFCber die \xE4u\xDFeren Viertel, darin je Seite ein feiner Lichtfaden, der langsam pendelt; die Mitte bleibt tiefblau */   /* Runde 50 (eigene Messung nach Runde 49: Seiten 137 gegen Referenz 152 bis 158): Rand etwas heller und kr\xE4ftiger (T\xFCrkis 0,34/0,86 auf 0,42/0,9, St\xE4rke 1,0 auf 1,3, Randzone ab 42 statt 45 % der halben Breite) */
  /* Runde 43 (Pr\xFCfer r49: Mondnacht-Orange-K\xF6rper zu hell und pastell): die Mitte der orangen Mondnacht-Note strahlt weniger in den Bloom; Runde 44 (eigene Messung: Teich-Gr\xFCn 8 pt \xFCber der Unterkante L 160 bis 210 trotz Grenze in der Note, der Rest kommt aus dem Bloom): gr\xFCne Teich-Note mit leiserer Mitte und Unterkante im Bloom */
  if (mnS && col.g >= col.b) { float lS = dot(g, vec3(0.3, 0.59, 0.11)); float kS = (1.0 - edge) * smoothstep(4.0, 9.0, yb) * (1.0 - on * playZone); g = mix(g, max(vec3(0.0), lS + (g - lS) * 1.5) * vec3(1.0, 1.1, 0.8), kS); alpha = mix(alpha, max(alpha, 0.86), kS); }   /* Runde 47 (Pr\xFCfer r53: satt-helle Pixel Mondnacht 8,5 % gegen Thema 6/7 23 bis 28 %; eigene Messung Orange-K\xF6rper 30 bis 100 pt #8F5744 S\xE4ttigung 0,56, Referenz Thema 7 #D0632C bis #DB6537 S\xE4ttigung 0,8): K\xF6rper bei gleicher Helligkeit satter und oben weniger durchscheinend, sonst mischt sich der blaue Grund zu Grau */
  /* Runde 51 (Pr\xFCfer 50: B\xFChnenpixel \xFCber L 220 nur 0,17 bis 0,48 %, Referenz 0,5 bis 2 %): Spitzlicht, die Unterkante und der Glasrand unten kurz voll wei\xDF, ein Glanzpunkt wandert langsam den Rand hinauf; nur d\xFCnne Linien, keine wei\xDFen Fl\xE4chen (Glut und Klassik unver\xE4ndert) */
  /* Runde 52 (Pr\xFCfer r58 A1: im Teich h\xE4lt die Note ab 25 pt mehr eigenes Licht, Abfall flacher, Ziel bei 50 pt etwa L 95; steht oben in vg) */
  /* Runde 52 (Pr\xFCfer r58 A2 und Video: satt-hell 220 bis 120 pt \xFCber der Linie Mondnacht 2,8 bis 3,3 % gegen Thema 6/7 8,5 bis 11,4, Kristall 2,8 bis 4,0 gegen 5,2; im Video leuchten die Noten auf ganzer L\xE4nge): lange Noten bekommen ab etwa 30 pt \xFCber der Unterkante einen satten Lichtkern in Notenfarbe \xFCber die mittlere Breite, wie eine Leuchtr\xF6hre; bis 25 pt bleibt alles wie bisher */
  if (uStyle > 2.5 && uStyle < 3.5) { float mWT = min(g.r, min(g.g, g.b)), capT = mix(0.58, 1.0, exp(-nx * nx * 9.0)); g -= vec3(max(0.0, mWT - capT) * on * (1.0 - smoothstep(6.0, 16.0, yb))); }   /* Runde 55 (Pr\xFCfer r61 A1: Teich-Anschlag wei\xDF, fast wei\xDF 3 pt \xFCber der Linie bei Einzeltreffern 22 bis 31 pt, Akkord C, E, A in teich_6 ein Block von 55 pt, Referenz Thema 4 h\xF6chstens 15, meist unter 5; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: ohne Notenebene, Stern, Linie und Funken 0 pt, ohne Stern, Linie und Funken noch 12,5 bis 13 pt, also ist der klingende Teich-Notenfu\xDF selbst \xFCber die ganze Breite fast wei\xDF): im Fu\xDF der klingenden Teich-Note bleibt nur die Mitte (etwa ein Drittel der Breite) fast wei\xDF, daneben wird nur der Wei\xDFanteil abgezogen, die Notenfarbe bleibt */
  if (uBloom < 0.5 && uStyle > 2.5 && uStyle < 3.5) { float lkT = smoothstep(22.0, 48.0, yb) * (0.15 + 0.2 * pow(cyl, 1.5)) * (1.0 - on * playZone); g = mix(g, col * 0.7, lkT); }   /* erste Fassung (0,3 bis 0,65) gab bei 50 pt Gr\xFCn L 118, Ziel etwa 95 */   /* Runde 52 (Pr\xFCfer r58 A1: lange Teich-Noten wirken als leere Rahmen, Mitte 50 pt \xFCber der Unterkante L 45 bis 60 gegen Thema 4 94 bis 104): ab 25 pt f\xFCllt sich die R\xF6hre mit eigenem Licht in Notenfarbe, zur Mitte etwas mehr; bis 25 pt bleibt alles */
  if (uBloom < 0.5 && (mnS || uStyle > 3.5)) { float lk = smoothstep(30.0, 65.0, yb) * pow(cyl, 2.0) * (1.0 - on * playZone) * (mnS ? 0.45 : 0.3); g = mix(g, mix(col, vec3(1.0), 0.18) * 1.05, lk); alpha = mix(alpha, max(alpha, 0.92), lk); }
  if (uBloom < 0.5 && uStyle > 0.5) { bool gS = uStyle > 1.5 && uStyle < 2.5; float rimS = smoothstep(0.9, 1.3, -d) * (1.0 - smoothstep(2.3, 2.9, -d)), gy = fract(uTime * 0.23 + vInfo.w * 0.37 + vCol.r * 0.5) * min(vS.y, 90.0);
    float sl = max(smoothstep(0.9, 1.3, yb) * (1.0 - smoothstep(2.2, 2.8, yb)), gS ? 0.0 : rimS * max(1.0 - smoothstep(28.0, 40.0, yb), exp(-pow((yb - gy) / 16.0, 2.0)) * smoothstep(0.5, 0.85, abs(nx)))) * (1.0 - on) * (gS ? 0.8 : 1.0);   /* innen direkt neben der dunklen Trennkante, sonst frisst die Kantengl\xE4ttung das Wei\xDF */
    g = mix(g, vec3(2.6), clamp(sl, 0.0, 1.0)); alpha = mix(alpha, 1.0, clamp(sl, 0.0, 1.0)); }   /* Runde 52 (Pr\xFCfer 51: L \xFCber 220 auf der B\xFChne Glut 0,25, Mondnacht 0,41, Teich 0,57, Kristall 0,38 % gegen Thema 3 0,48, Thema 6 und 7 1,55 / 2,24, Thema 4 1,77, Thema 5 1,42 %; eigene Pr\xFCfung: der Mischdurchgang teilt Wei\xDF plus farbigen Bloom durch den hellsten Kanal, aus Wei\xDF wurde Notenfarbe): das Spitzlicht ist \xFCberhell (2,6, die Puffer sind Halbfloat), dann bleibt es nach dem Mischen wei\xDF; Glasrand der untersten 10 pt, Unterkante und wandernder Glanzpunkt; Glut nur die Unterkante, etwas leiser */
  if (uBloom > 0.5) g = col * (0.05 + 0.3 * s + 0.3 * edge + (uStyle > 1.5 && uStyle < 2.5 ? 0.06 : (uStyle > 2.5 && uStyle < 3.5 && col.g > col.b * 1.2 ? 0.05 : 0.15)) * bot + 0.4 * on * playZone + (uStyle > 3.5 ? 0.1 : (uStyle > 1.5 && uStyle < 2.5 ? 0.12 : (uStyle > 0.5 && uStyle < 1.5 && col.g >= col.b * 1.2 ? 0.16 : (uStyle > 2.5 && col.g > col.b * 1.2 ? 0.12 : 0.34)))) * exp(-nx * nx * 12.0)) * (1.0 - fog) * (0.35 + 0.65 * smoothstep(2.0, 7.0, vP.y)) * max(ft, on) * ((uStyle > 2.5 && uStyle < 3.5) ? mix(1.0, 0.4, on) : 1.0);   /* Runde 39: die klingende Teich-Note strahlt weniger in den Bloom (gr\xFCner Hof zu breit) */   /* Runde 18: Bloom folgt dem Lichtverlauf */   /* Runde 17: das obere Ende strahlt kaum in den Bloom, sonst f\xFCllt der Schein die Fuge zur Note dar\xFCber */   /* Runde 6: Noten strahlen nur noch wenig in den Bloom, sonst breite Lichtglocken statt knackiger Neonr\xF6hren wie im Video */
  if (uBloom > 0.5 && mnS) g = mix(g, vec3(0.92, 0.3, 0.12) * dot(g, vec3(0.3, 0.59, 0.11)) / 0.617 * 0.62, 0.8 * on * playZone * smoothstep(0.15, 0.45, col.r - col.b) * smoothstep(4.0, 14.0, yb));   /* Runde 53 (Pr\xFCfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, S\xE4ttigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): der Bloom klingender oranger Noten tiefes Rotorange und gut ein Drittel dunkler, so f\xE4rbt er die Fugen nicht mehr lachsfarben */   /* Runde 52 (Pr\xFCfer 51: Hof lachsrot statt goldorange): der Bloom klingender oranger Mondnacht-Noten ist goldorange, die Note selbst bleibt */   /* Runde 52 (Pr\xFCfer r58: Hof pastell #D7956A, S\xE4ttigung 0,51; Referenz Thema 6 #E26A40, 0,72): sattes Orange statt Gold */
  if (uBloom > 0.5 && uStyle > 2.5 && uStyle < 3.5 && col.b > col.g * 1.2) g *= mix(mix(1.0, 0.4, smoothstep(8.0, 46.0, yb)), 1.0, on * playZone);   /* Runde 52: der Bloom der violetten Teich-Note folgt dem steileren Verlauf */
  if (uLR > 0.5 && uBloom > 0.5 && ((uStyle > 0.5 && uStyle < 1.5) || uStyle > 3.5)) g *= mix(1.0, 0.55, on);   /* 14.12.: dasselbe im Leuchten-Durchgang */
  if (uNG > 0.0) { if (uBloom > 0.5) g *= 1.0 + uNG * (0.25 + 0.2 * on); else g += col * uNG * 0.22 * exp(-nx * nx * 16.0) * max(ft, on) * (1.0 - fog); }   /* 13.12. Folgepaket: heller Kern in der Notenfarbe und mehr Leuchten, die Farbe selbst bleibt */
  if (uLR > 0.5 && uBloom < 0.5 && uStyle > 3.5) {   /* 14.12. Kristall-Facetten sichtbar (Referenz Thema 5: Fl\xE4chen von dunklem bis hellem Bernstein bzw. Tiefblau, helle Schnittkanten); vorher lief vor allem das Blau \xFCber 1 und wurde flach */
    float fz = (1.0 - on * playZone) * smoothstep(3.0, 8.0, yb), fm = col.b > col.r ? mix(0.42, 1.3, smoothstep(0.1, 0.9, ksh)) : mix(0.68, 1.1, smoothstep(0.1, 0.95, ksh));   /* Runde 2 (Blindpr\xFCfer: wirkt wie Risse, Blau fast ohne Facetten): Orange weicher gestaffelt, Blau kr\xE4ftiger */
    g = min(g, vec3(1.1)); g *= mix(1.0, fm * (col.b > col.r ? 0.78 : 0.95), fz);
    g = mix(g, mix(col, vec3(1.0), 0.55), clamp(kseam, 0.0, 1.0) * 0.62 * fz);   /* Schnittkanten hell statt dunkel */
  }
  if (uLR > 0.5 && uBloom < 0.5 && uStyle > 0.5 && uStyle < 1.5) {   /* 14.12. Mondnacht-Glasr\xF6hren (Referenz Thema 7, Blindpr\xFCfer: undurchsichtige Balken): K\xF6rper durchscheinend, zwei gewundene helle Lichtf\xE4den, heller Glasrand; Fu\xDF mit Buchstabe bleibt fest */
    float inr = (1.0 - edge) * (1.0 - smoothstep(0.55, 0.9, abs(nx))) * smoothstep(7.0, 16.0, yb) * (1.0 - on * playZone);
    float ph = vP.y * 0.055 - uTime * 1.1 + vInfo.w * 3.7, t1 = 0.5 + 0.3 * sin(ph), t2 = 0.5 + 0.3 * sin(ph + 3.14159);
    float th = (exp(-pow((u - t1) / 0.045, 2.0)) * (0.6 + 0.4 * cos(ph)) + exp(-pow((u - t2) / 0.045, 2.0)) * (0.6 - 0.4 * cos(ph))) * smoothstep(4.0, 9.0, yb);
    g = mix(g, g * 0.72, inr * 0.5);
    g = mix(g, mix(col, vec3(1.0), col.b > col.r ? 0.72 : 0.55), clamp(th * 0.8, 0.0, 1.0));
    g = mix(g, mix(col, vec3(1.0), 0.6), smoothstep(0.62, 0.95, abs(nx)) * 0.45 * smoothstep(3.0, 8.0, yb) * (1.0 - on * playZone));
    alpha = mix(alpha, 0.52, inr * (1.0 - clamp(th, 0.0, 1.0))); }
  if (uLR > 0.5 && uBloom < 0.5 && uStyle > 1.5 && uStyle < 2.5) {   /* 14.12. Glut-Glasnoten (Masterprompt \u201Eklare Glasnoten\u201C, Referenz Thema 3): schmaler Glanzstreif links \xFCber die ganze L\xE4nge, oben eine helle Glaskappe */
    float gx = smoothstep(0.13, 0.18, u) * (1.0 - smoothstep(0.24, 0.3, u)) * smoothstep(3.0, 9.0, vP.y) * smoothstep(3.0, 10.0, yb) * mix(0.55, 1.0, exp(-max(0.0, yb - 10.0) / 60.0));
    float cap = exp(-max(0.0, vP.y - 1.5) / 2.2) * smoothstep(0.0, 0.25, cyl) * step(10.0, vS.y);
    g = mix(g, mix(col, vec3(1.0), 0.75), clamp(gx * 0.3 + cap * 0.45, 0.0, 1.0) * (1.0 - on * playZone)); }
  if (uNT > 0.5 && uBloom < 0.5) {   /* 15.12. Noten wie im Vorbild (nt15, Blindpr\xFCfer: innen dunkel, Vorbild innen hell mit hellem Kern): heller Lichtkern \xFCber die mittlere Breite auf ganzer L\xE4nge, Rand bleibt satt */
    float wz = (1.0 - on * playZone) * smoothstep(2.5, 7.0, yb), kx = exp(-nx * nx * (uStyle > 3.5 ? 2.2 : 3.2)), ky = mix(0.62, 1.0, exp(-max(0.0, yb - 10.0) / max(60.0, vS.y * 0.7)));
    bool kr = uStyle > 3.5, mo = uStyle > 0.5 && uStyle < 1.5, glS = uStyle > 1.5 && uStyle < 2.5;
    vec3 hc = mix(col, vec3(1.0, 0.96, 0.88), glS ? 0.32 : (mo ? 0.26 : 0.18)) * (glS ? 1.18 : 1.08);
    if (kr) { float fl = mix(0.42, 1.4, smoothstep(0.05, 0.95, ksh)); hc = col * fl + vec3(0.9, 0.95, 1.0) * smoothstep(0.84, 0.97, ksh) * 0.45; }   /* Kristall: geschliffene Fl\xE4chen, jede gleichm\xE4\xDFig in ihrer eigenen Helligkeit, einzelne blitzen auf */
    float kk = clamp(kx * ky * (kr ? 0.85 : (glS ? 0.78 : 0.7)), 0.0, 1.0) * wz;
    g = mix(g, hc, kk); alpha = mix(alpha, max(alpha, kr ? 0.96 : 0.9), kk); if (kr) g = mix(g, mix(col, vec3(1.0), 0.6), clamp(kseam, 0.0, 1.0) * 0.5 * wz); }   /* Blind 15.12.: gro\xDFe Fl\xE4chen wirkten wie Plastik, die feinen Facetten bleiben, nur heller */
  if (uNT > 0.5 && uNS > 0.5 && uBloom < 0.5 && uStyle > 3.5 && col.r > col.b) { float fz = (1.0 - on * playZone) * smoothstep(3.0, 8.0, yb), ks2 = clamp(kseam, 0.0, 1.0), lg = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(g, lg * vec3(1.45, 0.86, 0.42), 0.7 * fz); g *= mix(1.0, mix(0.5, 1.0, ks2) * mix(0.75, 1.25, smoothstep(0.1, 0.95, ksh)), fz); g = mix(g, vec3(1.0, 0.82, 0.5) * 1.2, ks2 * 0.7 * fz); }   /* 15.12. Kristall mit nsArt (Blindpr\xFCfer Runde 2: Vorbild Thema 5 dunkler, durchsichtiger Bernstein mit hellen Zelllinien, der gemalte Flammenstreifen las sich als Lava oder Milchglas): links statt Streifen die Facetten, Fl\xE4chen etwas dunkler, Zelllinien hell */
  float covK = 1.0, emK = 1.0;
  if (uNT > 0.5) {   /* 15.12. ein Lichtk\xF6rper (Blindpr\xFCfer, Vorbild Thema 3, 5, 7): hei\xDFe helle Unterkante, leuchtender Rand statt dunkler Kontur, nach oben durchsichtig, die Lichtspur setzt nahtlos an */
    float wv = 1.0 - on * playZone, tl = clamp(min(vS.y * 0.5, vS.x * 2.6), 8.0, 160.0), fT = 1.0 - smoothstep(0.0, tl, vP.y);
    if (uBloom < 0.5) {
      float rB = (1.0 - smoothstep(0.4, 2.0, -d)) * (1.0 - 0.8 * fT), hB = exp(-max(0.0, yb - 1.0) / max(5.0, vS.x * 0.22));
      g = mix(g, mix(col, vec3(1.0), 0.5) * 1.3, clamp(rB * 0.85, 0.0, 1.0) * wv);
      g = mix(g, mix(col, vec3(1.0, 0.97, 0.9), 0.62) * 1.35, clamp(hB * 0.75, 0.0, 1.0) * wv);
    }
    covK = mix(1.0, 0.12, fT * wv) * mix(1.0, 0.8, smoothstep(10.0, 32.0, yb) * wv); emK = mix(1.0, 0.6, fT * wv);
  }
  if (uNT > 0.5 && uBloom > 0.5) g *= 1.0 + 0.45 * (1.0 - on * playZone) * exp(-nx * nx * 3.0);   /* breiteres eigenes Leuchten im vorhandenen Leuchten-Durchgang */
  if (uNS > 0.5 && !(uNT > 0.5 && uStyle > 3.5 && col.g >= col.b * 1.2)) {   /* Kristall links: Facetten statt Streifen (siehe oben) */   /* 15.12. gemalte Notenstreifen aus Marvins Bild-KI (Einstellung nsArt, aus): links die Farbe der linken Hand, rechts die der rechten; unten eine Notenbreite fest (hei\xDFe Kante), der Rest gestreckt, oben l\xE4uft das Bild aus; Schwarz wirkt als durchsichtig */
    float lh = col.g >= col.b * 1.2 ? 0.0 : 0.5, ybS = max(0.0, vS.y - vP.y), capS = min(vS.x, vS.y * 0.3), Ln = smoothstep(4.0, 8.0, vS.y / max(1.0, vS.x));
    float vb = mix(0.7, 0.833, Ln), vt = mix(0.2, 0.0, Ln), tv = ybS < capS ? 1.0 - (1.0 - vb) * ybS / capS : vb - (vb - vt) * (ybS - capS) / max(1.0, vS.y - capS);   /* Blind 15.12. (kurze Noten zeigten nur den feurigen unteren Teil): unten die hei\xDFe Kante, dar\xFCber der Mittelteil des Bildes mit Facetten oder F\xE4den, lange Noten zeigen das ganze Bild */
    vec3 tx = texture2D(uNSt, vec2(lh + clamp(vP.x / max(1.0, vS.x), 0.02, 0.98) * 0.5, clamp(tv, 0.003, 0.997))).rgb;
    tx *= mix(1.0, smoothstep(0.0, min(vS.x * 1.6, vS.y * 0.4), vP.y), 1.0 - smoothstep(4.5, 6.0, vS.y / max(1.0, vS.x)));
    if (uNT > 0.5 && lh < 0.25 && (uStyle > 3.5 || (uStyle > 0.5 && uStyle < 1.5))) {   /* 15.12. (Blindpr\xFCfer: linke Streifen in Kristall und Mondnacht wirken wie Lava oder Feuer): Kristall heller Bernstein wie klares Glas, Mondnacht helle Seidenb\xE4nder in Bernstein; Kanten und Lichter bleiben, das satte Rot geht weg */
      float lt = dot(tx, vec3(0.3, 0.59, 0.11)), kr2 = uStyle > 3.5 ? 1.0 : 0.0;
      vec3 amb = kr2 > 0.5 ? (pow(vec3(lt), vec3(1.6)) * vec3(1.0, 0.56, 0.36) * 1.05 + vec3(1.0, 0.86, 0.66) * smoothstep(0.62, 0.92, lt) * 0.9) : pow(vec3(lt), vec3(0.8)) * vec3(1.0, 0.74, 0.44) * 1.25;   /* Kristall (Blindpr\xFCfer 15.12. Runde 2: Vorbild dunkler, durchsichtiger Bernstein, Mittel etwa 139/78/56, mit hellen Zellkanten; milchig hell war flach): dunkler Grund, nur die hellen Linien des Streifens bleiben hell */
      float bk = 1.0 - 0.75 * kr2 * on * (1.0 - smoothstep(4.0, 34.0, yb));   /* Kristall: am klingenden Fu\xDF bleibt das satte Glas, sonst wird er mit Stern und Schein zum wei\xDFen Fleck (Blindpr\xFCfer 15.12.) */
      tx = mix(tx, amb, mix(0.5, 0.85, kr2) * bk) + vec3(1.0, 0.92, 0.8) * smoothstep(0.55, 0.95, lt) * mix(0.25, 0.1, kr2) * bk;
    }   /* kurze Noten laufen oben weich aus statt hart abgeschnitten */
    float pz = on * playZone;
    if (uBloom > 0.5) g = tx * (0.3 + 0.5 * pz) * (1.0 - fog);
    else g = mix(tx * 1.04, min(vec3(1.6), mix(tx, vec3(1.0), 0.35) * 1.3), pz) * (1.0 - fog * 0.6);
    covK = clamp(max(max(tx.r, tx.g), tx.b) * 1.1, 0.0, 1.0) * (uStyle > 0.5 && uStyle < 1.5 ? 0.55 : (uStyle > 3.5 && uNT > 0.5 ? 0.75 : 1.0)); covK = max(covK, pz); emK = 1.0; alpha = 1.0;   /* Mondnacht: durchsichtige R\xF6hre, das Licht bleibt */
  }
  if (uV2 > 0.5 && uStyle > 3.5 && uBloom < 0.5) {   /* Blindset 9 (17.12.): Kristall-Risse wirkten kaputt (dunkle Zellen mit hellen Rissen, Blau als Flammenfleck); Referenz Thema 5: durchscheinendes Glas, gro\xDFe Fl\xE4chen (etwa 2 je Breite), feine helle Linien, leuchtender Rand, helle Unterkante */
    float pzK = on * playZone, wK = (1.0 - pzK) * smoothstep(2.0, 6.0, yb);
    vec3 fq = facet3(vec2(vP.x / max(12.0, vS.x * 0.72), vP.y / max(18.0, vS.x * 1.15)) + vec2(vInfo.w * 3.1, 1.7));
    float cL = mix(0.7, 1.1, fq.y) + 0.14 * clamp(fq.z, -1.0, 1.0) + 0.2 * smoothstep(0.35, 0.0, fq.x);
    vec3 bK = col * (0.52 + 0.36 * smoothstep(0.3, 1.0, abs(nx))) * cL;
    bK = mix(bK, mix(col, vec3(1.0), 0.4) * 1.1, 0.45 * exp(-max(0.0, yb - 2.0) / max(6.0, vS.x * 0.7)));
    bK = mix(bK, mix(col, vec3(1.0), 0.5) * 1.2, (1.0 - smoothstep(0.0, 0.06, fq.x)) * 0.6);
    bK = mix(bK, mix(col, vec3(1.0), 0.5) * 1.3, (1.0 - smoothstep(0.4, 2.2, -d)) * 0.85);
    g = mix(g, bK, wK); covK = mix(covK, 0.85, wK); emK = mix(emK, 1.0, wK); alpha = mix(alpha, 1.0, wK); }
  if (uKG > 0.5 && uStyle > 3.5 && uBloom < 0.5) {   /* Paket B Runde 6 (17.12., Schalter kgl): Pr\xFCfer nannten das Zellmuster der Kristall-Noten kaputt oder rissig; Referenz Thema 5: klares Glas, wenige gro\xDFe Facetten, heller Kern, weiche Kante, kein Wabenmuster */
    float wG = (1.0 - on * playZone) * smoothstep(2.0, 6.0, yb);
    vec3 fg = facet3((uLR > 0.5 ? vec2(vP.x / 18.0 + vP.y * 0.012, vP.y / 27.0) : vec2(u * 0.68 + yw * 0.05, yw * 0.42)) + vec2(vInfo.w * 3.1, 0.0));   /* Runde 6e (Blindrunde 4, 2 von 2 Pr\xFCfern: ohne die alten Facetten fehlt der Kristall; Fehler waren die dunklen S\xE4ume neben den N\xE4hten): dieselben Zellen wie 6.6.17, nur anders schattiert */
    float fs = mix(0.7, 1.24, fg.y);   /* jede Fl\xE4che flach in ihrer eigenen Helligkeit, ohne Verlauf in der Zelle, daher kein dunkler Saum an der Naht */   /* Runde 6d (Blindrunde 3, beide Pr\xFCfer: jede Fl\xE4che eine eigene flache Helligkeit etwa \xB118 %, Zellen 2 bis 3 mal gr\xF6\xDFer, keine Verl\xE4ufe in der Zelle) */   /* Runde 6c (Blindpr\xFCfer: dunkle Zellen wirken wie Flecken): Fl\xE4chen nur heller, nie dunkler */   /* Runde 6b (2 Blindpr\xFCfer: helle Nahtlinien lesen sich als Waben oder Risse): Fl\xE4chen nur \xFCber Helligkeitsstufen, keine Linien */
    float cx = exp(-nx * nx * 3.2), fb = exp(-max(0.0, yb - 2.0) / max(8.0, vS.x * 1.1)), fu = mix(1.0, 0.72, smoothstep(vS.x * 2.0, vS.x * 7.0, yb));
    vec3 cA = col.r > col.b ? mix(col, vec3(1.0, 0.58, 0.2) * max(col.r, 0.6), 0.45) : col;   /* warme Hand: Bernstein statt Lachs wie Referenz 5 */
    vec3 gG = pow(clamp(cA, 0.0, 1.0), vec3(1.6)) * 0.72 * fs * mix(1.0, 0.62, smoothstep(vS.x * 1.5, vS.x * 6.0, yb));   /* satter, durchsichtiger Bernstein innen (Referenz Mittel etwa 139/78/56), hell nur Kern, N\xE4hte, Rand und Fu\xDF */
    gG = mix(gG, mix(cA, vec3(1.0, 0.97, 0.92), 0.4) * 1.05, clamp(cx * 0.42 * fu * mix(1.0, 0.55, smoothstep(vS.x * 1.0, vS.x * 5.0, yb)), 0.0, 1.0));
    gG = mix(gG, mix(cA, vec3(1.0, 0.97, 0.9), 0.55) * 1.3, fb * 0.55);
    gG = mix(gG, mix(cA, vec3(1.0), 0.35) * 1.25, (1.0 - smoothstep(0.5, 4.5, -d)) * 0.7);
    float fk = (1.0 - fb) * mix(1.0, 0.35, smoothstep(vS.x * 3.0, vS.x * 9.0, yb));   /* Facetten im Schweif nach oben ausblenden */
    gG *= mix(1.0, fs, fk);
    gG = mix(gG, mix(cA, vec3(1.0), 0.45) * 1.1, (1.0 - smoothstep(0.0, 0.05, fg.x)) * 0.5 * fk + (1.0 - smoothstep(0.0, 0.22, fg.x)) * 0.1 * fk);   /* Naht hell und leuchtend mit weichem hellem Hof statt dunklem Saum */   /* Kante zwischen Fl\xE4chen nur als Hauch (Pr\xFCfer: h\xF6chstens 10 bis 15 %) */
    gG *= mix(1.0, 0.55, smoothstep(vS.x * 1.2, vS.x * 5.0, yb));   /* unten hell, nach oben dunkel auslaufend wie Referenz 5 */   /* Fl\xE4chen \xFCber allem au\xDFer dem hellen Fu\xDF, damit Kern und Rand sie nicht zudecken */
    g = mix(g, gG, wG); covK = mix(covK, 0.82, wG); emK = mix(emK, 1.0, wG); alpha = mix(alpha, 1.0, wG); }
  if (uV2 > 0.5 && uStyle < 3.5) g = mix(g, mix(col, vec3(1.0), 0.5), exp(-nx * nx * 9.0) * 0.32 * smoothstep(3.0, 9.0, yb) * (1.0 - on * playZone));   /* Paket B 17.12. (Blindmessung PR 62: Ziel heller Kern; Kristall-Facetten: gr\xF6\xDFere Splitter in Runde 3 wieder zur\xFCck auf die klareren Fl\xE4chen von 6.6.16, Blindmessung Runde 3) */
  g += (hash(gl_FragCoord.xy) - 0.5) * 0.02;
  if (uFS > 0.5 && uStyle > 0.5 && uStyle < 1.5 && on > 0.5) { float shf = exp(-nx * nx * 10.0) * mix(0.35, 1.0, exp(-max(0.0, yb) / max(8.0, vS.x * 1.5))); covK *= 0.2; g = mix(g * 0.22, mix(col, vec3(1.0), 0.2) * 0.75, shf * 0.6); }   /* 15.12. Feinschliff (3 Pr\xFCfer: beim Anschlag bleibt die Notenh\xFClle als dunkler Kasten stehen, im Vorbild l\xF6st sie sich in Stern und Lichtschaft auf): klingende Note fast durchsichtig, innen ein Lichtschaft */
  if (uSB > 0.5) { float sbz = on * playZone * (1.0 - smoothstep(vS.x * 0.3, vS.x * 1.4, yb)); emK *= 1.0 - 0.6 * sbz; }   /* 15.12. ls15 (Ebenenpr\xFCfung: ohne Notenebene ist der Strahlenstern klar, der helle klingende Notenfu\xDF \xFCberstrahlt ihn): Fu\xDF der klingenden Note dunkler */
  if (uLS > 0.5) { float tfL = smoothstep(0.0, min(vS.x * 1.8, vS.y * 0.45), vP.y); emK *= tfL; covK *= tfL * tfL; if (uStyle > 3.5) covK *= mix(0.6, 1.0, 1.0 - smoothstep(vS.x * 0.8, vS.x * 1.8, yb));
    float rimL = uFS * exp(-pow((-d - 0.9) / 0.5, 2.0)) * (1.0 - on) * smoothstep(2.0, 6.0, yb), hol = smoothstep(0.25, 0.85, abs(nx));   /* Feinschliff 15.12. (3 Pr\xFCfer: R\xF6hre gef\xFCllt statt hohles Glas mit heller Randlinie) */
    g = mix(g, mix(col, vec3(1.0), 0.4) * 1.15, clamp(rimL * 0.45, 0.0, 1.0)); covK *= mix(uFS > 0.5 ? (uStyle < 1.5 ? 0.5 : 0.72) : 1.0, 1.0, max(hol, 1.0 - smoothstep(vS.x * 0.6, vS.x * 1.4, yb))); }   /* 15.12. ls15: oben keine Kappe, die Note geht in ihre Lichts\xE4ule \xFCber (Vorbild: lange S\xE4ulen ohne Oberkante) */
  if (uV2 > 0.5) { float ey = min(vP.y, vS.y - vP.y), dl = 1.0 - smoothstep(0.6, 1.6, ey); g *= 1.0 - 0.8 * dl; emK *= 1.0 - 0.7 * dl; covK = max(covK, 0.85 * dl); }   /* Pr\xFCfer 17.12.: dunkle Linie an Anfang und Ende jeder Note, damit aufeinanderfolgende T\xF6ne auf derselben Taste getrennt bleiben (die 2-px-L\xFCcke schlie\xDFt der Bloom) */
  gl_FragColor = vec4(g * aa * alpha * emK, aa * alpha * covK);
}`,b1=`
attribute vec4 aRect; attribute vec3 aCol; attribute vec4 aInfo;
uniform float uKT, uKB, uSq, uPadR;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying float vOn;
void main(){
  float dn = max(0.0, uKT - (aRect.y + aRect.w)), df = uKT - aRect.y;
  vec2 o = vec2(aRect.x, uKB + dn * uSq), s = vec2(aRect.z, max(0.0, df - dn) * uSq);
  vec2 p = o - uPadR + position.xy * (s + 2.0 * uPadR);
  vP = p - o; vS = s; vScr = p; vCol = aCol; vOn = aInfo.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`,y1=`
uniform float uKB, uTime, uOn, uFade, uWob, uCl;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying float vOn;
${hi}
void main(){
  float d = vScr.y - uKB;
  if (vS.y < 0.5 || uOn < 0.5 || d < 0.5) discard;
  float t = clamp(d / uFade, 0.0, 3.0);
  float wob = ((noise(vec2(vScr.y * 0.11, uTime * 0.9)) - 0.5) * (1.5 + 5.0 * t) + (noise(vec2(vScr.y * 0.4, uTime * 2.0)) - 0.5) * 1.2) * uWob;   /* Runde 36: gewellt nur auf Wasser (Teich, Mondnacht), sonst gerade Lichtstreifen */   /* Wasserkr\xE4useln */
  vec2 c = vP - vS * 0.5 + vec2(wob, 0.0), b = vS * 0.5;
  vec2 q = abs(c) - b; float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float blur = 1.0 + 4.0 * t;
  float m = 1.0 - smoothstep(-blur, blur, sd);
  float cx = c.x / max(1.0, b.x);
  float core = exp(-cx * cx * 3.3);
  float thin = exp(-cx * cx * 16.0) * smoothstep(-1.0, 1.0, -q.y);   /* Runde 37 (Referenz Thema 5: im Boden ein schmaler heller Lichtstreifen statt eines runden Flecks) */
  float streak = 0.6 + 0.4 * noise(vec2(vScr.x * 0.3, vScr.y * 0.12 - uTime * 0.4));   /* l\xE4ngs leicht gebrochen wie auf nassem Lack */
  float fade = exp(-t * 0.7) * smoothstep(0.0, 4.0, d);
  float a = (m * (0.25 + 0.25 * core) + 0.9 * thin) * fade * streak * (0.6 + 0.6 * vOn) * 1.4;
  a *= mix(0.5, 1.0, vOn) * smoothstep(-2.0, min(vS.y, 14.0), vP.y);   /* Runde 37 (Pr\xFCfer r43: Video spiegelt die Noten, App nur Tastenflecken): auch fallende Noten spiegeln deutlicher */
    /* Runde 35 (Pr\xFCfer r41: Spiegelreflexe wie eckige Kl\xF6tzchen mit harter Oberkante, auch unter nicht klingenden Tasten; Referenz Thema 3 schmale, auslaufende Streifen): nur klingende T\xF6ne spiegeln kr\xE4ftig, oben weich eingeblendet */   /* Runde 17 (Pr\xFCfer r23: Spiegelzone ohne erkennbare Noten, Video etwa 25 bis 35 % Deckkraft): kr\xE4ftiger und sch\xE4rfer */
  if (uCl > 0.5) a = (1.0 - smoothstep(-1.0 - 1.5 * t, 1.0 + 1.5 * t, sd)) * (1.9 + 0.7 * vOn) * exp(-t * 0.62) * smoothstep(0.0, 5.0, d) * smoothstep(0.0, min(vS.y * 0.6, 26.0), vS.y - vP.y);   /* nt21: matte, weiche Spiegelung der Balken wie im Video, kein Laserstrich */
  gl_FragColor = vec4(mix(vCol, vec3(1.0), 0.08 + 0.35 * vOn * thin * (1.0 - uCl)) * a, 0.0);
}`,Df=`
attribute vec4 aRect; attribute vec4 aUv; attribute vec4 aCol; attribute vec3 aOut;
varying vec2 vUv; varying vec4 vCol; varying vec3 vOut;
void main(){
  vec2 q = position.xy;
  vec2 p = aRect.xy + q * aRect.zw;
  vUv = aUv.xy + q * aUv.zw; vCol = aCol; vOut = aOut;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`,Uf=`
uniform sampler2D uAtlas; varying vec2 vUv; varying vec4 vCol; varying vec3 vOut;
void main(){ vec4 t = texture2D(uAtlas, vUv); float a = t.a * vCol.a, f = clamp(t.g, 0.0, 1.0);
  gl_FragColor = vec4(mix(vOut, vCol.rgb, f) * a, a); }`,_1=`
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  vec2 c = vP - vS * 0.5, b = vS * 0.5 - 3.0; float r = min(b.x, b.y);
  vec2 q = abs(c) - b + r; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float inside = 1.0 - smoothstep(-0.6, 0.6, d);
  float ring = (1.0 - inside) * (1.0 - smoothstep(0.55, 1.35, d));   /* Runde 15: Ring knapp 1 pt, damit zwischen Nachbarn 2 pt Luft bleiben */   /* Runde 10 (Pr\xFCfer r15): dunkler Ring, das helle Pl\xE4ttchen verschwand sonst im wei\xDFen Anschlagblitz */
  float glow = exp(-max(d - 1.0, 0.0) / 1.3) * (1.0 - inside) * (1.0 - ring) * (1.0 - smoothstep(1.8, 2.9, d));   /* Runde 6 (Pr\xFCfer): Schein l\xE4uft vor dem Rand aus, kein rechteckiger Hof */
  vec3 fill = mix(vec3(1.0, 0.99, 0.965), vCol.rgb, 0.04 + 0.08 * smoothstep(-b.y, b.y, c.y));   /* Runde 30 (Pr\xFCfer r36: Pl\xE4ttchen gr\xE4ulich #EAE0E0, Referenz #FDFBF6): fast wei\xDF, nur ein Hauch Tonfarbe */
  float aI = inside, aR = ring * 0.78, aG = glow * 0.5;
  vec3 rgb = fill * aI + mix(vCol.rgb, vec3(0.02, 0.01, 0.04), 0.84) * aR + vCol.rgb * aG;
  gl_FragColor = vec4(rgb * vCol.a, (aI + aR + aG) * vCol.a);
}`,zf=ir(On,"attribute vec4 aCol; varying vec4 vCol;","vCol = aCol;"),S1=`
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  float u = vP.x / max(1.0, vS.x), y = vS.y * (1.0 - 4.0 * (u - 0.5) * (u - 0.5) * 0.0) ;
  float yy = vS.y - vS.y * (1.0 - pow(2.0 * u - 1.0, 2.0));   /* Bogen nach oben */
  float d = abs(vP.y - yy);
  float a = (exp(-d * d / 2.0) + 0.35 * exp(-d / 4.0)) * vCol.a * smoothstep(0.0, 0.08, u) * smoothstep(1.0, 0.92, u);
  gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), 0.35) * a, 0.0);
}`,Of=ir(On,"attribute vec4 aK; attribute vec3 aCol; varying vec4 vK; varying vec3 vCol;","vK = aK; vCol = aCol;"),Gf=`
uniform vec3 uW0, uW1, uW2, uW3, uB0, uB1, uB2; uniform float uTime, uBloom, uLum;
varying vec2 vP; varying vec2 vS; varying vec4 vK; varying vec3 vCol;   /* vK: schwarz, gedr\xFCckt, Blitz */
${hi}
float sdBot(vec2 p, vec2 s, float r){
  vec2 hs = s * 0.5, c = p - hs, q = abs(c) - hs + r;
  float rounded = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float box = max(abs(c.x) - hs.x, abs(c.y) - hs.y);
  return c.y < 0.0 ? box : rounded;
}
void main(){
  float blk = vK.x, pr = clamp(vK.w, 0.0, 1.0), fl = vK.z;   /* Runde 6: Farbe folgt dem Klingen (vK.w), die Tiefe dem Finger */
  float r = blk > 0.5 ? min(4.0, vS.x * 0.3) : min(6.0, vS.x * 0.2);
  float d = sdBot(vP, vS, r);
  float aa = clamp(-d + 0.5, 0.0, 1.0);
  if (aa <= 0.0) discard;
  /* Leuchten-Durchgang bei schr\xE4ger Klaviatur: nur gedr\xFCckte Tasten strahlen */
  if (uBloom > 0.5) { float k = pr * (blk > 0.5 ? 0.45 : 0.36) * (0.8 + 0.7 * fl) * mix(1.0, 0.25, vP.y / max(1.0, vS.y)); vec3 bc = clamp(mix(vec3(dot(vCol, vec3(0.3, 0.55, 0.15))), vCol, 2.0), 0.0, 1.0); gl_FragColor = vec4(bc * k * aa, aa * k); return; }   /* Runde 23: das Leuchten der Taste in satter Farbe, sonst bleicht es sie aus */   /* Runde 6: die gedr\xFCckte Taste strahlt in Notenfarbe, oben am st\xE4rksten; st\xE4rker gab einen milchigen Schleier \xFCber der ganzen Linie */
  float v = vP.y / max(1.0, vS.y), u = vP.x / max(1.0, vS.x);
  vec3 c;
  if (blk < 0.5) {
    c = v < 0.6 ? mix(uW0, uW1, v / 0.6) : (v < 0.9 ? mix(uW1, uW2, (v - 0.6) / 0.3) : mix(uW2, uW3, (v - 0.9) / 0.1));
    /* Elfenbein: feine Maserung und weiche Seitenschatten */
    c *= 0.975 + 0.025 * noise(vec2(u * 3.0, v * 40.0));
    c *= 1.0 - 0.06 * pow(abs(u - 0.5) * 2.0, 4.0);
    /* Vorderkante: abgerundete Lippe */
    c = mix(c, c * 0.82, smoothstep(vS.y - 6.0, vS.y, vP.y));
    /* Runde 6 (Video-Messlatte): gedr\xFCckt leuchtet die ganze Taste satt in der Notenfarbe, oben fast wei\xDF gl\xFChend */
    vec3 sc = clamp(mix(vec3(dot(vCol, vec3(0.3, 0.55, 0.15))), vCol, 2.3), 0.0, 1.0);   /* Runde 23 (Pr\xFCfer r29: oben S\xE4ttigung 0,66, Referenz 0,86 bis 0,92; unten dunkler statt heller) */   /* Runde 22 (Pr\xFCfer r28: gedr\xFCckte Taste #FFC082, S\xE4ttigung 50 %, Referenz Thema 3 #FE9B20 und #F92A5A, 87 %): satter, oben in voller Notenfarbe, nach unten heller wie im Bild */   /* Runde 12 (Pr\xFCfer r17, Video: gedr\xFCckte Taste satt in Notenfarbe, S\xE4ttigung 0,57 statt 0,4) */
    vec3 pc = mix(mix(sc * 0.96, vec3(1.0), 0.4 * fl), mix(sc, vec3(1.0, 0.95, 0.88), 0.34), smoothstep(0.3, 1.0, v));
    /* Effekte 13.12. (Referenz Thema 3, 5, 7: die gedr\xFCckte Taste leuchtet selbst, in der Mitte fast wei\xDF, zu den R\xE4ndern satt in Notenfarbe, oben am hellsten, dazu feines Glitzern; vorher eine flache Farbfl\xE4che): Lichtkern quer \xFCber die Taste */
    float hx = exp(-pow((u - 0.5) / 0.3, 2.0)), hv = mix(1.0, 0.55, smoothstep(0.0, 1.0, v));
    vec3 lc = mix(sc * mix(1.05, 0.82, v), mix(sc, vec3(1.0, 0.97, 0.92), 0.82), hx * hv * 0.85);
    float gl = pow(noise(vec2(u * 7.0 + vS.x, v * 16.0 - uTime * 1.3)), 7.0) * 2.2 * (1.0 - v * 0.6);
    lc += mix(sc, vec3(1.0), 0.6) * gl * 0.5;
    pc = mix(pc, lc, uLum);
    c = mix(c, pc, pr * 0.98);
    /* Licht str\xF6mt von der Linie in die Taste */
    c += sc * pr * 0.14 * exp(-vP.y / max(8.0, vS.y * 0.3)) + vec3(1.0) * fl * 0.3 * exp(-vP.y / 10.0);
  } else {
    /* Klavierlack: tiefes Schwarz, scharfer Glanzstreifen, Spiegelung der Linie oben */
    c = v < 0.7 ? mix(uB0, uB1, v / 0.7) : mix(uB1, uB2, (v - 0.7) / 0.3);
    float st = smoothstep(0.12, 0.15, u) * (1.0 - smoothstep(0.24, 0.27, u)) * smoothstep(1.0, 3.0, vP.y) * (1.0 - smoothstep(0.7, 0.75, v));
    c += vec3(0.13) * st;
    c += vec3(0.06) * (1.0 - smoothstep(0.0, 5.0, vP.y));
    c = mix(c, c * 1.8 + vec3(0.04), smoothstep(vS.y - 5.0, vS.y - 1.0, vP.y) * 0.6);
    vec3 bp = mix(mix(vCol, vec3(1.0), 0.15), vCol * 0.62, v);
    bp = mix(bp, mix(mix(vCol, vec3(1.0), 0.15 + 0.5 * exp(-pow((u - 0.5) / 0.28, 2.0)) * (1.0 - 0.6 * v)), vCol * 0.75, v * 0.8), uLum);   /* Effekte 13.12.: auch die schwarze Taste gl\xFCht in der Mitte */
    c = mix(c, bp, pr * mix(0.97, 0.88, v));
    c += vCol * pr * 0.35 * exp(-vP.y / 12.0) + vec3(1.0) * fl * 0.25 * exp(-vP.y / 8.0);
  }
  gl_FragColor = vec4(c * aa, aa);
}`,M1="varying vec2 vP; varying vec2 vS; void main(){ float a = 0.24 * (1.0 - vP.y / max(1.0, vS.y)); gl_FragColor = vec4(0.0, 0.0, 0.0, a); }",w1=`
uniform float uNoFl; uniform float uTime, uFz, uGlowH, uFx, uSweep, uScene; uniform vec3 uUi, uMid, uLc, uRc;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN;
varying vec2 vP; varying vec2 vS;
${hi}
float hash1(float x){ return fract(sin(x * 91.3) * 43758.5); }
void main(){
  float yb = vS.y - uFz;
  vec3 c = vec3(0.0); float a = 0.0;
  float u = vP.x / max(1.0, vS.x);
  float fl = 0.0;
  if (uFx > 0.5) {
    float k = vP.x * 0.11 + uTime * 3.0, i = floor(k), f = fract(k);
    fl = mix(hash1(i), hash1(i + 1.0), f * f * (3.0 - 2.0 * f));
    float k2 = vP.x * 0.27 - uTime * 4.7, i2 = floor(k2), f2 = fract(k2);
    fl = 0.6 * fl + 0.4 * mix(hash1(i2 + 17.0), hash1(i2 + 18.0), f2);
  }
  /* Runde 6 (Referenzbilder 2, 4, 5, 7): Flammen nur bei Glut und Klassik; Teich mit Wellenringen, Kristall und Mondnacht mit Funkeln */
  bool flames = (uScene < 0.5 && uNoFl < 0.5) || (uScene > 1.5 && uScene < 2.5);   /* 13.12.: Standard-Thema mit Sternenhimmel ohne Flammenband (beide Blindpr\xFCfer: Band \xFCber die ganze Breite wirkt verschmiert, Piano-Tutorial zeigt eine klare Linie mit Funkenstaub) */
  bool glut = uScene > 1.5 && uScene < 2.5;
  float boost = 0.0, bn = 0.0, bn2 = 0.0, wave = 0.0, rings = 0.0, blk = 0.0, bw = 0.0, bh = 0.0, rw = 0.0; vec3 bc = vec3(0.0), wc = vec3(0.0), rc = vec3(0.0), bwc = vec3(0.0), bhc = vec3(0.0), rwc = vec3(0.0);
  float ylc = vS.y - uFz * 0.5;
  float flA = 0.0, flK = 0.0, flWs = 0.0; vec3 flCs = vec3(0.0);   /* Runde 52 (Pr\xFCfer r58 Video: es fehlen Treffer, die kurz die Linie fluten): Sammelwerte f\xFCr den Linienblitz */
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = abs(vP.x - uAct[j].x), ayj = uAct[j].y, azj = uAct[j].z;
    if (glut || uScene > 3.5) { float afj = clamp(1.0 - uAct[j].w / 0.45, 0.0, 1.0); ayj = ayj * 1.2 / (1.2 + afj) * (1.0 + 0.15 * afj); azj = 0.7 + 0.15 * afj; } if (glut) ayj *= 0.75;   /* Runde 58 (Koordinator nach Pr\xFCfer 57 A3: Glut im Lauf an der Linie diesig, Band 0 bis 40 pt satt-hell 17,5 gegen Referenz Thema 3 11,5 %, L 83 gegen 53, Linie 1,5/3/5/10 pt 128/103/81/59 gegen 102/77/61/41; Ziel Schein eng an T\xF6nen und Linie, dazwischen dunkel): Glut-Glocke je klingendem Ton ein Viertel schmaler, damit Flamme, Hof und Saum enger am Ton sitzen */   /* Runde 57 (Koordinator nach Pr\xFCfer 56 A7: Glut im laufenden Spiel Band 0 bis 40 pt satt-hell 20,6 gegen Referenz Thema 3 11,5 %, mittleres L 80 gegen 53, im Standbild 59; A1: Kristall-Linienzone 3/5/10 pt 168/167/125 gegen Referenz Thema 5 117/99/78; Ursache: nach jedem Anschlag wird die Glocke je Ton 0,45 s lang fast doppelt so breit (1,2 auf 2,2 Tastenbreiten) und fast doppelt so stark (0,7 auf 1,3), im laufenden Spiel ist fast immer ein Ton frisch, so lagen Flammen, Saum und Hof breit und hell auf der Linie): in Glut und Kristall w\xE4chst die Glocke je klingendem Ton beim Anschlag nur noch um etwa ein Sechstel in Breite und ein F\xFCnftel in St\xE4rke; der Anschlag selbst (Blitz, Kern, Stern, Funken) bleibt unver\xE4ndert */
    float w = exp(-pow(dx / max(1.0, ayj), 2.0)) * azj;
    boost += w; bc += uActCol[j] * w;
    float ww2 = exp(-pow(dx / max(1.0, ayj * 2.2), 2.0)) * azj; bw += ww2; bwc += uActCol[j] * ww2;   /* Runde 48: breite Glocke f\xFCr das Mondnacht-Leuchtband */
    float wh2 = (uScene > 3.5 ? exp(-pow(dx / max(1.0, ayj * 1.4), 2.0)) * azj : ww2) * smoothstep(ayj * 0.4, ayj * 0.85, dx);   /* Runde 57 (Pr\xFCfer 56 A1, eigene Sichtpr\xFCfung: in Kristall lag neben jedem klingenden Ton ein heller Hof 40 bis 60 pt weit waagrecht \xFCber der Linie): in Kristall folgt der Hof einer schmaleren Glocke (1,4 statt 2,2 Glockenbreiten), er endet etwa 20 pt neben dem Ton */ bh += wh2; bhc += uActCol[j] * wh2;   /* Runde 49: dieselbe Glocke ohne die Notenspalte, f\xFCr den satten Hof neben klingenden Noten */
    bn += exp(-pow(dx / max(1.0, ayj * 0.5), 2.0)) * azj;
    bn2 += exp(-pow(dx / max(1.0, ayj * 0.25), 2.0)) * azj;   /* Runde 44: halb so breit, f\xFCr die Helligkeitsgrenze im Teich */   /* Runde 15: schmale Glut nur \xFCber der eigenen Taste (die breite Glocke verschmolz benachbarte T\xF6ne zum Band) */
    if (uScene > 2.5 && uScene < 3.5) {   /* Teich: flache Ringe laufen auf der Linie nach au\xDFen */
      float kwj = uAct[j].y / 1.6; vec2 q = vec2(vP.x - uAct[j].x, (vP.y - ylc) * 4.0); float lq = length(q);   /* Runde 30 (Pr\xFCfer r36: Ringe 65 bis 70 x 27 pt, \xFCberlagern sich zum Gitter; Referenz Thema 4 flache Ellipsen etwa 55 x 13 pt): flacher und kleiner */
      for (int k = 0; k < 4; k++) { float ph = fract(uTime * 0.5 + float(k) / 4.0 + float(j) * 0.13), rr = kwj * (0.6 + 2.6 * ph);
        float rg = exp(-pow((lq - rr) / 2.1, 2.0)) * (1.0 - ph) * 1.8; rings += rg; rc += uActCol[j] * rg;
        float r2 = 7.0 + 20.0 * ph, ry2 = 1.2 + r2 * 0.22; vec2 q2 = vec2((vP.x - uAct[j].x) / r2, (vP.y - ylc) / ry2); float e2 = length(q2), an = atan(q2.y, q2.x), l2 = (e2 - 1.0) / max(0.001, length(vec2(q2.x / r2, q2.y / ry2)) / max(e2, 0.001));   /* l2: Abstand zur Ellipse in pt */   /* Runde 51 (Pr\xFCfer 50: neben dem Anschlag 10 bis 30 pt, 1,5 bis 8 pt \xFCber der Linie P95 137 bis 161, Referenz Thema 4 229 bis 239 und 14 bis 21 % \xFCber L 180): helle, flache Ellipsen bis etwa 54 x 6 pt mit kleinen Spritzern, nach der Helligkeitsgrenze */
        float rk = exp(-pow(l2 / 0.95, 2.0)) * (1.0 - ph) * smoothstep(0.0, 0.12, ph) * (0.7 + 0.3 * sin(an * 9.0 + float(j) * 2.3 + float(k) * 1.7));
        float sp = exp(-pow((l2 - 1.8 - 2.5 * ph) / 0.7, 2.0)) * smoothstep(0.8, 0.97, sin(an * 13.0 + float(j) * 5.1 + float(k) * 3.3)) * (1.0 - ph) * smoothstep(0.1, 0.3, ph);
        float rx2 = smoothstep(5.0, 10.0, abs(vP.x - uAct[j].x)); rk *= rx2; sp *= rx2;   /* dicht am Anschlag bleibt eine dunkle Fuge, sonst wird der helle Kern 3 pt \xFCber der Linie breiter */
        rw += rk + sp * 0.9; rwc += uActCol[j] * (rk + sp * 0.9); }   /* Runde 33 (Pr\xFCfer r39: Ringe kaum sichtbar, Referenz Thema 4 drei bis vier Ringe etwa 52 x 10 pt): vier Ringe, kr\xE4ftiger und etwas breiter */
    }
    /* Lichtwelle: l\xE4uft in 0,5 s nach beiden Seiten und verblasst */
    float age = uAct[j].w;
    /* Runde 52 (Pr\xFCfer r58 Video: es fehlen Treffer, die kurz die Linie fluten; im Video l\xE4uft beim Anschlag ein heller Streif 35 bis 90 pt weit seitlich \xFCber die Linie): Linienblitz etwa 0,2 s, je Seite rund 30 pt in Handfarbe, in der Mitte wei\xDF; \xFCber mehrere T\xF6ne z\xE4hlt je Ort nur der st\xE4rkste (Maximum statt Summe), so verschmelzen Akkorde nicht zu einer wei\xDFen Wand */
    if (age < 0.3) { float fe = 1.0 - smoothstep(0.05, 0.3, age), hwf = clamp(uAct[j].y * 1.9, 22.0, 44.0) * ((glut || uScene > 3.5) ? 0.6 : 1.0); fe *= fe;   /* Runde 58 (Pr\xFCfer 57 A3 und A4, eigene Serie nach dem ersten Schritt: Kristall-Linie 3/5/10 pt blieb bei 137/129/98, obwohl S\xE4ule, Hof und Saum leiser wurden; was im Lauf dazukommt, ist vor allem der Linienblitz je Anschlag, 22 bis 44 pt je Seite breit): in Glut und Kristall ist der Linienblitz 40 % schmaler (etwa 13 bis 26 pt je Seite) */ float fw = exp(-pow(dx / hwf, 2.0)) * fe; flA = max(flA, fw); flWs += fw; flCs += uActCol[j] * fw; flK = max(flK, exp(-pow(dx / (hwf * 0.3), 2.0)) * fe); }
    /* Runde 8 (Pr\xFCfer r12, Video): beim Anschlag ein wei\xDFer Block in Notenbreite auf der Linie, etwa 0,25 s */
    if (age < 0.3) { float kwb = uAct[j].y / (1.2 + clamp(1.0 - age / 0.45, 0.0, 1.0)) * (glut ? 0.45 : (uScene > 3.5 ? 0.72 : (uScene > 2.5 ? 0.5 : 1.0)));   /* Runde 45 (Pr\xFCfer r51: Teich-Kern fast wei\xDF 12,5 bis 17 pt, Referenz Thema 4 etwa 5): Teich-Block halb so breit */   /* Runde 42 (Pr\xFCfer r47: Kristall-Kern fast wei\xDF 10,5 bis 18 pt, Referenz Thema 5 8,7 bis 13,7): Kristall-Block schmaler */   /* Runde 39 (Pr\xFCfer r45: frischer Glut-Kern fast wei\xDF 13 bis 14,5 pt, Referenz Thema 3 bis 8,7): Block schmaler (vorher 0,62) */   /* Runde 33: Glut-Block schmaler (vorher 0,78) */   /* Runde 30 (Pr\xFCfer r36: der in Runde 29 verbreiterte Kern war 3 pt \xFCber der Linie 22,5 bis 34 pt breit, Referenz 6 bis 14 pt; vorher 12,5 bis 17,5): zur\xFCck auf die Breite von Runde 26; Pr\xFCfer r35 hatte 6 pt \xFCber der Linie gemessen, wo der Kern schon schmaler ist */   /* Runde 26 (Pr\xFCfer r32: Glut-Trefferkern zu breit und reinwei\xDF, Referenz Thema 3 etwa 22 pt warmwei\xDF 255/255/220) */ blk += (1.0 - smoothstep(kwb * 0.42, kwb * 0.56, dx)) * (1.0 - smoothstep(0.12, 0.3, age)); }
    if (age < 0.5) { float wp = age * vS.x * 0.35, ww = exp(-pow((dx - wp) / (6.0 + age * 30.0), 2.0)) * (1.0 - age / 0.5); wave += ww; wc += uActCol[j] * ww; }
  }
  /* Lichtwelle \xFCber die ganze Linie, wenn ein Teil geschafft ist */
  if (uSweep < 1.2) { float sx = uSweep * vS.x * 1.4 - vS.x * 0.2; float sw = exp(-pow((vP.x - sx) / (vS.x * 0.08), 2.0)) * (1.0 - uSweep / 1.2); wave += sw * 2.0; wc += mix(uUi, vec3(1.0), 0.5) * sw * 2.0; }
  if (vP.y < yb) {
    /* Feuersaum \xFCber die ganze Linie: links in der Farbe der linken Hand, rechts der rechten, mit flackernden Zungen */
    vec3 side = mix(uLc, (uScene > 2.5 && uScene < 3.5) ? uLc : uRc, smoothstep(0.32, 0.68, u));
    if (uScene > 0.5 && uScene < 1.5) side = mix(side, vec3(0.5, 0.58, 1.0), 0.75 * (1.0 - smoothstep(0.06, 0.2, abs(u - 0.5))));
    if (uScene > 0.5 && uScene < 1.5) side = mix(side, vec3(0.95, 0.5, 0.29), 0.85 * smoothstep(0.15, 0.45, side.r - side.b));   /* Runde 52: linker Saum goldorange statt lachsrot */   /* Runde 51 (Pr\xFCfer 50: Mondnacht-Band in der Mitte 40 bis 60 % Farbton 252 bis 353, oft rosa aus Orange und Blau gemischt; Referenz Thema 6 und 7 etwa 230 bis 233 blaulavendel): zwischen den H\xE4nden blaulavendel */   /* Runde 46 (Pr\xFCfer r52: Teich-Linie rechts graugr\xFCn #5A745F, Referenz Thema 4 \xFCber die ganze Breite lavendel #8D65BF): im Teich Grundfarbe Violett, Gr\xFCn nur \xFCber gr\xFCnen Anschl\xE4gen */
    float bnT = (uScene > 2.5 && uScene < 3.5) ? bn2 : bn;   /* Runde 44 (Pr\xFCfer r50: gr\xFCner Teich-Hof zu breit, Vorschlag halber Radius): im Teich folgen Saum und Hof der halb so breiten Glocke */
    float gh = flames ? uGlowH * (glut ? 0.8 : 1.0) * (1.0 + (glut ? 0.45 : 0.7) * boost) * (0.5 + 1.25 * fl * fl) : uGlowH * (0.2 + 0.2 * bnT) * (0.85 + 0.3 * fl);   /* ohne Flammen: schmaler Lichtsaum */
    float bk = glut ? 0.22 + 0.78 * clamp(bn, 0.0, 1.0) : 1.0; gh *= bk;   /* Runde 15 (Pr\xFCfer r20, Referenz Thema 3: zwischen den Noten 4 pt \xFCber der Linie R 90 bis 158, 8 pt R 60 bis 100; App R 255 \xFCber 20 pt): Glut brennt hoch nur an klingenden Tasten, dazwischen ein schmaler Saum */
    float h = (yb - vP.y) / max(1.0, gh);
    float g = clamp(1.0 - h, 0.0, 1.0); g = g * g;
    vec3 gc = mix(mix(uUi, side, 0.75), bc / max(0.001, boost), clamp(boost, 0.0, 1.0));
    a = 0.6 * g * (0.55 + 0.45 * g) * (1.0 + (glut ? 0.5 : 1.5) * clamp(boost, 0.0, 1.5)); c = gc * a;   /* Runde 57 (Koordinator nach Pr\xFCfer 56 A7: Glut im laufenden Spiel Band 0 bis 40 pt satt-hell 20,6 gegen Referenz Thema 3 11,5 %, mittleres L 80 gegen 53; eigene Ebenenpr\xFCfung im laufenden Spiel: ohne die Linienebene 40 bis 0 pt L 65 statt 75, Linienzone 38 statt 97 bis 152 bei 3 pt; Lichtstern, Lichts\xE4ule, Staub und Akkordbogen \xE4ndern kaum etwas): Glut-Flamme \xFCber klingenden Tasten niedriger (0,7 auf 0,45 je Glocke) und leiser (0,85 auf 0,5), der Saum zwischen den T\xF6nen bleibt */   /* Runde 33 (Pr\xFCfer r39: Glut-Anschlag 3 pt \xFCber der Linie 36 bis 37 pt wei\xDF, Referenz Thema 3 16 bis 22 pt; ohne die Linienebene 17 bis 23 pt): Glut-Lichtsaum \xFCber dem Anschlag weniger \xFCberstrahlt */
    if (!flames) { float bq = clamp(bnT, 0.0, 1.0); a = 0.6 * g * (0.55 + 0.45 * g) * (0.5 + ((uScene > 2.5 && uScene < 3.5) ? 0.7 : (uScene > 3.5 ? 1.0 : 1.5)) * bq);   /* Runde 58 (Pr\xFCfer 57 A4): Kristall-Lichtsaum \xFCber klingenden Tasten 1,5 auf 1,0 */ c = mix(side, bc / max(0.001, boost), clamp(boost, 0.0, 1.0)) * a * 0.8; a *= 0.25; }   /* Runde 35 (Ebenen einzeln abgeschaltet: im Teich macht der Saum \xFCber der Taste etwa 15 pt der Kernbreite, das helle Gr\xFCn z\xE4hlt schnell als wei\xDF): Teich-Saum \xFCber der Taste halb so stark */   /* Runde 17 (Pr\xFCfer r23: Glocken 23 bis 26 pt bei 13,5 pt Note): Saum nur \xFCber der eigenen Taste, dazwischen dunkel */   /* Runde 6: Licht dazugeben statt den Grund grau zu \xFCberdecken */
    /* 6.5.0 nach Referenz: Flammenzungen \xFCber die ganze Breite (etwa 15 bis 23 pt), mit hellem Fu\xDF und Lichthof */
    if (uFx > 0.5 && !flames) {
      float d = yb - vP.y;
      float halo = (exp(-d / (uGlowH * 0.16)) * ((uScene > 2.5 && uScene < 3.5) ? 0.34 : (uScene > 3.5 ? 0.48 : 0.6)) + exp(-d / (uGlowH * 0.5)) * 0.14) * (0.35 + ((uScene > 2.5 && uScene < 3.5) ? 0.25 : (uScene > 3.5 ? 0.3 : 0.65)) * clamp(bnT, 0.0, 1.0));   /* Runde 57: in Kristall \xFCber klingenden T\xF6nen nur wenig st\xE4rker als dazwischen (0,3 statt 0,65), Linienzone 3/5/10 pt war 168/167/125 gegen Referenz Thema 5 117/99/78 */   /* Runde 35: im Teich \xFCber der Taste kaum st\xE4rker als dazwischen */   /* Runde 17: zwischen den Noten nur ein Drittel */
      c += side * halo * ((uScene > 0.5 && uScene < 1.5) ? 0.6 + 0.4 * exp(-d / 4.0) : 1.0);   /* nur Licht, deckt nichts ab */   /* Runde 51: in Mondnacht \xFCber 5 pt etwas leiser (Hof links zu hoch und flach) */
      if (uScene > 3.5) c += mix(side, vec3(1.0, 0.9, 0.95), 0.3) * (1.0 - exp(-d / 2.0)) * 0.12 * exp(-d / 20.0);   /* Runde 58 (Pr\xFCfer 57 A4, eigene Ebenenpr\xFCfung im Lauf: ohne Linienebene Linie 3/5/10 pt 42/43/50 statt 134/124/94, satt-hell 0 bis 40 pt 8 statt 20 %; Funken, S\xE4ule, Staub und Schilder \xE4ndern die Linie wenig): der blasse, breite Schein \xFCber der ganzen Linie (reicht bis etwa 20 pt) fast halb so hell, er macht den Dunst zwischen den T\xF6nen; der satte Violettsaum dicht an der Linie bleibt */
      if (uScene > 3.5) { float hq = clamp(bh * 1.2, 0.0, 1.0),   /* Runde 58 (Pr\xFCfer 57 A4, Vorschlag S\xE4ulen und orangen Hof um ein Drittel leiser): Hof neben klingenden Noten ein Drittel leiser (0,3/0,2 auf 0,2/0,14); dazu nach der zweiten eigenen Serie (Linie 3/5 pt noch 130/112, satt-hell 0 bis 40 pt 20 %) der satte Violettsaum zwischen den T\xF6nen 0,34 auf 0,26 und der Lichtsaum dicht an der Linie 0,6 auf 0,48 */   /* Runde 57: Hof neben klingenden Noten leiser und niedriger (0,5 bei 11 pt Abfall auf 0,3 bei 8 pt, Fu\xDF 0,24 auf 0,2), siehe Glocke oben */ hv = (0.2 * exp(-d / 8.0) + 0.14 * exp(-d / 4.0)) * smoothstep(0.5, 3.0, d), vb = 0.26 * exp(-d / 3.5) * smoothstep(0.6, 2.0, d);   /* Runde 50 (fairer Vergleich nach Runde 49: 0 bis 40 pt im Mittel 18,2 gegen Referenz Thema 5 21,1 %): Hof und Saum ein F\xFCnftel kr\xE4ftiger, der Hof reicht etwas h\xF6her */
        c += mix(vec3(0.4, 0.25, 1.0), bhc / max(0.001, bh), smoothstep(0.1, 0.45, hq)) * vb * (1.0 - 0.8 * clamp(bn, 0.0, 1.0)) + bhc / max(0.001, bh) * hv * hq * 0.9; a = max(a, max(vb * 0.8, hq * hv * 0.55)); }   /* Runde 49 (Pr\xFCfer r55: satt-helle Pixel 0 bis 40 pt Kristall 14,8 gegen Referenz Thema 5 21,1 %; eigene Zonenmessung: zwischen den Noten 2 bis 3 pt 10 gegen 53 bis 57 % sattes Violett, neben blauen Noten 5 bis 12 pt Referenz 90 %): schmaler satter Violettsaum \xFCber der Linie und ein knapper Hof in Notenfarbe neben klingenden Noten */
      if (uScene > 2.5 && uScene < 3.5) c += mix(side, vec3(0.86, 0.9, 1.0), 0.3) * 0.05 * exp(-d / 9.0) * smoothstep(0.2, 1.2, d) * (1.0 - clamp(boost, 0.0, 1.0));   /* Runde 51 (Pr\xFCfer 50: Teich-Linie Zeilenmedian 1,5/3/5/10 pt ab Linienmitte 151 bis 157 / 129 bis 135 / 95 bis 107 / 65 bis 70, Referenz Thema 4 139/112/87/54): Saum ab 3 pt leiser */
      if (uScene > 2.5 && uScene < 3.5) { float nb = 1.0 - clamp(boost, 0.0, 1.0), sv = 0.15 * exp(-d / 1.2) + 0.05 * exp(-d / 6.0); c += uLc * sv * (0.4 + 0.6 * nb);   /* Runde 50 (eigene Messung nach Runde 49: in manchen Bildern 2 bis 4 pt 10 bis 25 \xFCber Referenz Thema 4): Saum ein Viertel leiser */ a = max(a, 0.25 * exp(-d / 6.0) * nb); }   /* Runde 49 (Pr\xFCfer r55: Teich-Linie dicht \xFCber dem Kern zu hell und blass #C3AFEC, dar\xFCber zu dunkel, Referenz Thema 4 #A082C3; eigene Zeilenmessung ab Kernoberkante 1,5/2/2,5/3/4 pt App 107/109/106/98/87 bl\xE4ulich #656794, Referenz 139/131/119/112/91 lila #9477B6): Saum direkt \xFCber dem Linienrand voller und lila, der k\xFChle Grund dort leicht zur\xFCckgenommen; \xFCber klingenden Tasten bleibt es wie bisher */   /* Runde 44 (Pr\xFCfer r50: Teich-Saum zwischen den Noten 3/5/7 pt 93/66/50, Referenz Thema 4 113/87/73): Grundsaum \xFCber die ganze Breite etwas voller, nicht am Anschlag */   /* Runde 42 (Pr\xFCfer r47 und eigene Messung Serienbilder: Kristall-Saum zwischen den Noten 3/5/10 pt 80 bis 130/59 bis 99/44 bis 88, Referenz Thema 5 117/99/78): Saum ab 2 pt \xFCber der Linie etwas voller */
      if (uScene > 0.5 && uScene < 1.5) { float hq = clamp(bh * 1.3, 0.0, 1.0), hv = (0.035 * exp(-d / 8.0) + 0.6 * exp(-d / 4.0)) * smoothstep(0.5, 3.0, d);   /* Runde 52 (Pr\xFCfer 51: links 10/20 pt zu hoch, satt-hell 3 bis 40 pt 26,8 gegen 42,5 bis 43,5 %): Hof bei 10 bis 20 pt ein Viertel bis zwei F\xFCnftel leiser, bis 8 pt voller */   /* Runde 51 (Pr\xFCfer 50: Hof links zu hoch und flach, 3/10/20 pt 170 bis 191 / 123 bis 179 / 79 bis 164, Referenz 182 bis 206 / 101 bis 125 / 67 bis 97): Hof ab 5 pt etwa halb, dicht an der Linie etwas voller */
        vec3 nwc = bwc / max(0.001, bw), nhc = bhc / max(0.001, bh); float pw = smoothstep(0.3, 0.6, max(nwc.r, max(nwc.g, nwc.b)) - min(nwc.r, min(nwc.g, nwc.b))), ph2 = smoothstep(0.3, 0.6, max(nhc.r, max(nhc.g, nhc.b)) - min(nhc.r, min(nhc.g, nhc.b)));   /* Runde 51: wo orange und blaue Noten zusammen leuchten, wird die Mischfarbe rosa; dort bleibt das Band blaulavendel */
        nhc = mix(vec3(0.5, 0.58, 1.0), nhc, ph2);
        float wz = smoothstep(0.05, 0.35, bw) * smoothstep(0.15, 0.45, nwc.r - nwc.b);
        nhc = mix(nhc, vec3(0.95, 0.5, 0.29), 0.92 * smoothstep(0.15, 0.45, nhc.r - nhc.b)); nwc = mix(nwc, vec3(0.95, 0.5, 0.29), 0.9 * smoothstep(0.15, 0.45, nwc.r - nwc.b));   /* Runde 53 (Pr\xFCfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, S\xE4ttigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): Hof und Band \xFCber orangen Noten rotoranger, der breite Teil des Hofs (ab 8 pt) gut halb so stark */   /* Runde 52 (Pr\xFCfer 51: Hof lachsrot Farbton 11, Referenz Thema 6 und 7 goldorange 27 bis 35): Hof und Band \xFCber orangen Noten goldorange */   /* Runde 52 (Pr\xFCfer r58: Hof pastell, S\xE4ttigung 0,51 gegen 0,72): sattes Orange */
        c += mix(mix(vec3(0.42, 0.53, 1.0), vec3(0.88, 0.9, 1.0), 0.6 * exp(-d / 1.2)), nwc, max(smoothstep(0.08, 0.5, bw) * 0.85 * pw, wz * 0.97)) * (0.34 * exp(-d / 4.0) + 0.26 * exp(-d / 10.0) * (1.0 - 0.9 * wz)) * (0.88 + 0.24 * fl) * 1.65 * mix(1.0, 0.45, clamp(bn, 0.0, 1.0));
        c += vec3(0.62, 0.74, 1.0) * exp(-d / 2.2) * (0.2 + 0.26 * smoothstep(0.45, 0.7, u)) * (1.0 - 0.6 * clamp(bn, 0.0, 1.0));   /* Runde 55 (Pr\xFCfer r61 A8: Mondnacht 3 pt \xFCber der Linie Zeilenmedian 155, Referenz Thema 6 und 7 173 und 193, Vorschlag Band 2 bis 5 pt anheben): hellblauwei\xDFer Saum direkt an der Linie links kr\xE4ftiger (0,08 auf 0,2), rechts fast wie bisher (0,42 auf 0,46); \xFCber klingenden Tasten bleibt er ged\xE4mpft, die Wei\xDFbegrenzung am Anschlag gilt weiter */   /* Runde 51: direkt an der Linie heller, \xFCber den blauen Noten rechts mehr (Referenz 3 pt 170 bis 178) */   /* Runde 51 (Pr\xFCfer 50: Bandfarbe 0,46/0,3/1,0 Farbton 254, Referenz 230 bis 233; rechts an der Linie 3 pt 123 bis 130, Referenz 170 bis 178): Band blaulavendel, direkt an der Linie heller, der breite Teil reicht weniger hoch */   /* \xFCber der eigenen Taste so stark wie bisher, sonst wird der Anschlagstern unten breiter (Profil 5/7 pt Mondnacht 7,5/4,5 auf 9,5/7 pt) */
        c += vec3(0.09, 0.15, 0.035) * (1.0 - smoothstep(1.5, 3.5, d)) * (1.0 - clamp(bn, 0.0, 1.0));   /* Runde 57 (Pr\xFCfer r62 A6: Mondnacht 1,5/3 pt Zeilenmedian 177/168 gegen Referenz Thema 6 205/181 und Thema 7 198/203; Farbe dort Lavendelwei\xDF #E1CCF9 und #D8C1F9, bei uns Magenta #FEAFFF mit zu wenig Gr\xFCn): Band 0 bis 3 pt vor allem im Gr\xFCnkanal anheben, das macht Magenta zu Lavendel; ab 5 pt aus, die kalte Farbe bleibt Rand */
        c += nhc * hv * hq * 0.65; a = max(a, hq * hv * 0.7); }   /* Runde 54 (Pr\xFCfer r60 A4: Mondnacht-Hof 8 bis 22 pt neben orangen Noten weiter pastell #F99775 bis #D5775F, L 149 bis 184, hellstes Viertel fast wei\xDF; Referenz Thema 7 #833F41 L 84, hellstes Viertel #F2814B S\xE4ttigung 0,69; satt-hell 0 bis 40 pt 37,2 gegen 29 bis 30 %): linker Saum, Hof und Band \xFCber orangen Noten in #F2814B statt Goldgelb, der Hof neben klingenden Noten etwa halb so stark (1,25 auf 0,65), der weite Lichthof des Mondnacht-Sterns schmaler (13,5 auf 30) */   /* Runde 49 (Pr\xFCfer r55: satt-helle Pixel 0 bis 40 pt \xFCber der Linie Mondnacht 17,3 gegen Referenz Thema 7 41 bis 42 %; eigene Zonenmessung: zwischen den Notengruppen 0 % gegen 70 bis 100 % sattes Violett bei 2 bis 12 pt, neben orangen Noten 16 bis 20 pt 30 gegen 66 bis 74 %, neben blauen 12 bis 20 pt 8 bis 34 gegen 90 %): Band zwischen den Noten sattes Violett statt Lavendelwei\xDF bis etwa 12 pt, nur direkt an der Linie hell, der \xDCbergang zur Notenfarbe kurz, damit kein breiter rosa Streifen entsteht; neben klingenden Noten ein satter Hof in Notenfarbe bis etwa 30 pt, der den blauen Grund dort zur\xFCcknimmt, damit Orange nicht rosa wird */   /* Runde 41 (Pr\xFCfer r47, Referenz Thema 6 und 7: \xFCber die ganze Breite ein violett-wei\xDFes Leuchtband, Zeilenmedian 1,5/3/5/10/15 pt etwa 205/180/145/110/90; App 140/81/65/54): Mondnacht-Linie breit und hell */   /* Runde 48 (eigene Messung r54: Mondnacht 0 bis 40 pt \xFCber der Linie satt-hell 17 gegen Referenz Thema 7 43 %, der Hof um orange Noten war rosa #EE9BA0, weil das violette Leuchtband darunter lag; in Thema 7 f\xE4rbt sich das Band \xFCber klingenden Noten in deren Farbe): das Band nimmt \xFCber klingenden Tasten deren Farbe an */
      /* Funkeln \xFCber der Linie: Kristall scharfe kleine Sterne, Mondnacht feiner Glitzerstaub, der langsam steigt */
      vec2 gp = vec2(vP.x, d + (uScene < 1.5 ? uTime * 9.0 : 0.0)); vec2 gc = floor(gp / 11.0); float gh2 = hash(gc + 3.7);
      float tw = 0.5 + 0.5 * sin(uTime * (3.0 + 5.0 * gh2) + gh2 * 40.0);
      if (gh2 > (uScene > 3.5 ? 0.95 : 0.96)) {   /* Runde 53: Glitzer \xFCber der Linie auf etwa ein Viertel */
        vec2 o = hash2(gc) * 11.0, dq = gp - gc * 11.0 - o; float rr = length(dq);
        float st = uScene > 3.5 ? exp(-rr * rr * 0.9) + 0.6 * exp(-abs(dq.x) * 1.6) * exp(-abs(dq.y) * 0.35) * exp(-rr * 0.25) + 0.6 * exp(-abs(dq.y) * 1.6) * exp(-abs(dq.x) * 0.35) * exp(-rr * 0.25) : exp(-rr * rr * 0.7);
        float fa = st * tw * exp(-d / (uGlowH * 0.9)) * (0.55 + 0.45 * clamp(boost, 0.0, 1.0));
        c += mix(side, vec3(1.0), 0.6) * fa;
      }
      c += mix(rc, vec3(rings), 0.12) * 0.85 * ((uScene > 2.5 && uScene < 3.5) ? 0.45 + 0.55 * smoothstep(3.0, 9.0, d) : 1.0);   /* Runde 39 (Pr\xFCfer r45: gr\xFCner Teich-Hof L \xFCber 200 3 pt \xFCber der Linie 28 bis 42 pt, Referenz Thema 4 16 bis 19; Ebenen einzeln abgeschaltet: der Hof kommt aus der Linienebene): Ringe dicht an der Linie leiser */   /* Runde 35 (Pr\xFCfer r41: Teich-Anschlag 3 pt \xFCber der Linie 40 bis 44 pt wei\xDF, Nachbart\xF6ne verschmelzen zu 110 pt, Referenz Thema 4 15 pt; eigene Zeilenmessung: die wei\xDFlichen Ringe machen die Breite): Ringe in satter Notenfarbe und dunkler als der Kern */   /* Ringe in Notenfarbe, aufgehellt */
    }
    if (uFx > 0.5 && flames) {
      float d = yb - vP.y, Hf = glut ? uGlowH * (0.2 + 0.6 * clamp(bn, 0.0, 1.2)) : uGlowH * 0.85 * (1.0 + 0.35 * clamp(boost, 0.0, 1.5));
      float n = fbm(vec2(vP.x * 0.075, d * 0.05 - uTime * 2.1)) * 0.75 + 0.25 * noise(vec2(vP.x * 0.21 + 7.0, d * 0.11 - uTime * 3.3));
      float tongue = n - d / Hf * 0.85;
      float fl2 = smoothstep(0.02, 0.2, tongue);
      vec3 fcol = mix(side * vec3(0.9, 0.55, 0.6), mix(side, vec3(1.0, 0.9, 0.75), 0.35), exp(-d / 5.0));
      /* Runde 58 (Pr\xFCfer 57 A3, Vorschlag Flammen klingender T\xF6ne um ein Viertel senken): Glut-Flammenzungen \xFCber klingenden Tasten ein F\xFCnftel niedriger (0,75 auf 0,6 je Glocke) */
      float halo = exp(-d / (uGlowH * (glut ? 0.1 + 0.22 * clamp(bn, 0.0, 1.0) : 0.55))) * 0.52;   /* Runde 58 (Pr\xFCfer 57 A3, Glut diesig): Glut-Lichtsaum (Flammenebene) ein F\xFCnftel niedriger, der Lichthof \xFCber klingenden Tasten reicht 10 statt 13,5 pt hoch */   /* Pr\xFCfer Runde 1: Lichthof 12 bis 20 pt \xFCber der Linie deutlich heller */
      if (glut) {   /* Runde 39 (Pr\xFCfer r45: zwischen den Noten Zeilenmedian 1,5/3/5/7 pt \xFCber der Linie L 167/170/112/43 lachsrosa #FF8677, harte Kante bei 5 bis 7 pt; Referenz Thema 3 106/82/65/54/43 tiefrot #CB423A): zwischen den Noten ein tiefroter Saum, der weich ausl\xE4uft; \xFCber klingenden Tasten bleiben die Zungen */
        float bq = clamp(bn, 0.0, 1.0);
        fl2 = mix((0.45 * exp(-d / 2.5) + 0.6 * exp(-d / 9.0)) * (0.7 + 0.6 * n) * 0.95, fl2, bq);
        fcol = mix(vec3(0.66, 0.3, 0.26), fcol, bq);
      }
      c = max(c, side * halo) + fcol * fl2 * (0.58 + 0.24 * fl);
      a = clamp(max(a, max(halo, fl2 * 0.95)), 0.0, 1.0);
      if (glut) c *= mix(vec3(0.68, 0.45, 0.41), vec3(1.0), clamp(bn, 0.0, 1.0));   /* Runde 40 (Pr\xFCfer r46: Helligkeit passt, Farbe #F2281F S\xE4ttigung 0,87 gegen Referenz Thema 3 #AA423A 0,66, wirkt neonrot): weniger satt */
    }
    c += wc * 0.5 * exp(-(yb - vP.y) / 5.0) * uFx * ((glut || uScene > 3.5) ? 0.3 : (uScene > 2.5 ? 0.5 : 1.0));   /* Runde 58 (Pr\xFCfer 57 A5: Teich-Linie im Lauf 1,5/3/5/10 pt 166/144/107/72 gegen Referenz Thema 4 151/112/87/55): auch im Teich l\xE4uft die Lichtwelle nach dem Anschlag halb so hell */   /* Runde 58: Lichtwelle in Glut und Kristall 0,5 auf 0,3, Linienblitz farbig 0,6 auf 0,45 */   /* Runde 57 (Pr\xFCfer 56 A1 und A7, Linienzone im laufenden Spiel zu hell; eigene Ebenenpr\xFCfung Kristall: ohne Linienebene 3 pt etwa 55 statt 130 bis 175): die seitlich laufende Lichtwelle nach jedem Anschlag in Glut und Kristall halb so hell */
    c += (glut ? vec3(1.0, 0.96, 0.82) : vec3(1.0)) * clamp(blk, 0.0, 1.0) * exp(-(yb - vP.y) / 2.5) * 0.75;   /* der wei\xDFe Block strahlt knapp \xFCber die Linie */
    /* 6.5.0: oben weich auslaufen, sonst sieht man die Kante des Lichtbands als Stufe */
    if (uScene > 2.5 && uScene < 3.5) { float dd = yb - vP.y, lm = dot(c, vec3(0.3, 0.59, 0.11)), cap = mix(mix(mix(0.55, 0.18, clamp(boost * 1.3, 0.0, 1.0)), 1.0, clamp(bn2, 0.0, 1.0)), 0.4, smoothstep(3.0, 7.0, dd)); c *= min(1.0, cap / max(0.001, lm)) * mix(0.7, 0.55, smoothstep(1.0, 7.0, dd));   /* Runde 59 (Pr\xFCfer 58 A7: Teich-Linie 3/5/10 pt 130/99/74 gegen Referenz Thema 4 112/87/55, Ziel 118/92/60, Vorschlag Grundschein bei 5 bis 10 pt um ein F\xFCnftel senken): Grundschein dicht an der Linie 0,7 statt 0,85, nach oben bis 0,55 */   /* Runde 58 (Pr\xFCfer 57 A5: Teich-Linie 3/5/10 pt 144/107/72 gegen Referenz Thema 4 112/87/55, Ziel etwa 118/92/60; eingefrorene Anschl\xE4ge: die Helligkeitsgrenze greift bei 3 pt nicht, dort tr\xE4gt der Grundschein vor Ringen und Blitz den Gro\xDFteil): Teich-Grundschein \xFCber der Linie 15 % leiser */
      float ndT = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndT = min(ndT, abs(vP.x - uAct[j].x)); }
      float capW = mix(0.3, 1.0, exp(-pow(ndT / 2.0, 2.0))), mWT = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mWT - capW) * smoothstep(0.4, 1.4, dd) * exp(-pow(ndT / 26.0, 2.0))); }   /* Runde 55 (Pr\xFCfer r61 A1; eigene Ebenenpr\xFCfung nach dem ersten Schritt: der Stern tr\xE4gt nichts mehr bei, fast wei\xDF 3 pt \xFCber der Linie entsteht aus Linienschein und Ring-Funken zusammen, ohne Linie 4 bis 7,5 pt, mit 17,5 bis 27): das Teich-Linienlicht \xFCber der Linie darf nur dicht an der Anschlagmitte (etwa 2 pt) wei\xDF sein, im Umkreis von etwa 26 pt wird nur sein Wei\xDFanteil abgezogen, die Farbe bleibt; vor den Ringen, die bleiben unver\xE4ndert */   /* Runde 44 (Ebenen einzeln \xFCber die Farbe abgeschaltet: nur ohne Linienebene schrumpft der gr\xFCne Hof, Median etwa 18 statt 22 bis 25 pt; Pr\xFCfer r50: hell 25,5 bis 35 pt, Referenz Thema 4 17 bis 20): neben der klingenden Taste h\xE4lt die Linienebene ihr Licht dicht an der Linie stark zur\xFCck, \xFCber der Taste und zwischen den Noten bleibt es */   /* Runde 39 (Pr\xFCfer r45: gr\xFCner Hof 28 bis 42 pt, Referenz Thema 4 16 bis 19; Ebenenpr\xFCfung: der Hof kommt aus der Linienebene): auch dicht an der Linie neben der eigenen Taste h\xF6chstens halb hell */   /* Runde 35 (Pr\xFCfer r41: Teich-Anschlag 3 pt \xFCber der Linie 40 bis 44 pt hell, eigene Ebenenpr\xFCfung: ohne die Linienebene 24 pt; das helle Gr\xFCn des Saums z\xE4hlt als wei\xDF): im Teich ist der Saum ab 2 pt \xFCber der Linie h\xF6chstens halb hell */   /* Runde 44 (Pr\xFCfer r49: hell 3 pt \xFCber der Linie rechts 24,5 bis 55 pt, Referenz Thema 4 17 bis 19; die Grenze folgte der beim Anschlag verbreiterten Glocke): Grenze nur noch \xFCber der eigenen Taste offen */
    if (uScene > 2.5 && uScene < 3.5 && uFx > 0.5) { float dd = yb - vP.y, rq = clamp(rw, 0.0, 1.2) * smoothstep(0.3, 1.3, dd) * (1.0 - smoothstep(7.0, 10.0, dd)), mR0 = min(c.r, min(c.g, c.b)); c += mix(rwc / max(0.001, rw), vec3(0.94, 0.95, 1.0), 0.7) * rq * 1.3; a = max(a, clamp(rq, 0.0, 1.0) * 0.85);
      float ndR = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndR = min(ndR, abs(vP.x - uAct[j].x)); }   /* Runde 58 (Pr\xFCfer 57 A5: teich_1 bei 24,50 s gr\xFCner Ton 3 pt \xFCber der Linie 29,5 pt mintwei\xDF #CDFFC3, Referenz Thema 4 h\xF6chstens 15,1; eigene Pr\xFCfung angehalten bei 24,30 bis 25,05 s: ohne Linienebene 3,5 pt, ohne den Ringanteil der Linie 5 bis 13,5 statt 14,5 bis 23 pt, ohne Linienblitz kaum anders): der Ringanteil der Linie darf nahe klingender T\xF6ne (etwa 26 pt) den kleinsten Kanal nicht \xFCber den Stand davor und 0,3 heben, Wei\xDF nur in 2 pt um die Tonmitte; Ringform und Farbe bleiben */
      float capR = max(mR0, mix(0.3, 1.0, exp(-pow(ndR / 2.0, 2.0)))), mR = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mR - capR) * smoothstep(0.4, 1.4, dd) * exp(-pow(ndR / 26.0, 2.0))); }   /* Runde 51: helle Ringe und Spritzer liegen \xFCber der Grenze */
    if (uFx > 0.5 && flA > 0.004) { float d = yb - vP.y; vec3 fcl = flCs / max(0.001, flWs); float mF0 = min(c.r, min(c.g, c.b));   /* Runde 52 (Pr\xFCfer r58 Video): Linienblitz strahlt nur knapp \xFCber die Linie, farbig statt wei\xDF (der Anschlagstern bleibt schmal), nur Licht, deckt nichts ab */
      float kfl = min(1.0, 0.55 / max(0.05, dot(fcl, vec3(0.3, 0.59, 0.11)))) * (glut ? 0.9 : ((uScene > 2.5 && uScene < 3.5) ? 0.28 : 1.0)), hol =   /* Runde 58 (Pr\xFCfer 57 A5): Teich-Linienblitz \xFCber der Linie 0,28 statt 0,4 */ 1.0 - 0.85 * smoothstep(1.2, 3.5, d) * clamp(flK / max(flA, 0.001), 0.0, 1.0);   /* helle Handfarben (Teich-Gr\xFCn) ged\xE4mpft; \xFCber der Anschlagmitte ab etwa 2 pt ausgespart, dort sitzt der schmale Stern, so wird der fast wei\xDFe Kern nicht breiter */
      /* Runde 57 (Pr\xFCfer 56 A7 und A1, Glut und Kristall im laufenden Spiel zu hell an der Linie): Linienblitz in Glut und Kristall farbig 40 % leiser, der kurze wei\xDFe Kern bleibt */
      c += mix(fcl, vec3(1.0), 0.12) * flA * (1.4 * exp(-d / 2.4) + 0.35 * exp(-d / 7.0)) * kfl * hol * ((glut || uScene > 3.5) ? 0.45 : 1.0) + vec3(1.0) * flK * ((uScene > 2.5 && uScene < 3.5) ? 0.0 : 0.3) * exp(-d / 1.0);
      if (uScene > 2.5 && uScene < 3.5) { float ndF = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndF = min(ndF, abs(vP.x - uAct[j].x)); }   /* Runde 57 (Pr\xFCfer r62 A4: Teich-Akkord A, H, C 3 pt \xFCber der Linie auf 37,5 pt fast wei\xDF, Referenz Thema 4 h\xF6chstens 15; eigene Ebenenpr\xFCfung: ohne Linienebene zerf\xE4llt der Block in Einzelkerne, Noten, Funken, Strahl und Stern \xE4ndern wenig): der Linienblitz darf zwischen den T\xF6nen den kleinsten Kanal nicht \xFCber den Stand davor und nicht \xFCber 0,3 heben, nur in 2 pt um jede Tonmitte bleibt Wei\xDF; Ringe unver\xE4ndert */
        float capF = max(mF0, mix(0.3, 1.0, exp(-pow(ndF / 2.0, 2.0)))), mF = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mF - capF) * smoothstep(0.4, 1.4, d)); } }   /* Teich: kein wei\xDFer Anteil \xFCber der Linie (fast wei\xDF 3 pt \xFCber der Linie sonst \xFCber Thema 4) */
    if (glut || (uScene > 0.5 && uScene < 1.5) || uScene > 3.5) { float nd = 999.0, nw = 16.0; vec3 ncol = vec3(1.0); for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dj = abs(vP.x - uAct[j].x); if (dj < nd) { nd = dj; nw = uAct[j].y; ncol = uActCol[j]; } }
      if (uScene < 3.5) { float wN = exp(-pow(nd / max(4.0, nw * 0.6), 2.0)) * 0.85, mx = max(c.r, max(c.g, c.b)); c = mix(c, ncol / max(0.001, max(ncol.r, max(ncol.g, ncol.b))) * mx, wN); }   /* Runde 54 (eigene Ebenenpr\xFCfung Mondnacht: der Kern entsteht aus Linie, Note und Funken zusammen, blaues Band plus orange Note gibt Wei\xDF): in Glut und Mondnacht nimmt das Linienlicht \xFCber dem Anschlag die Farbe des n\xE4chsten Tons an, bei gleicher Helligkeit */
      if (uScene > 3.5) c *= mix(mix(0.9, 0.62, smoothstep(1.0, 8.0, yb - vP.y)), 1.0, exp(-pow(nd / 3.0, 2.0)));   /* Runde 59 (Pr\xFCfer 58 A4: Kristall-Linie 3/5/10 pt 133/127/90 gegen Referenz Thema 5 117/99/78, Ziel 3/5 pt um 120/105; eigene Ebenenpr\xFCfung eingefroren: ohne Linienebene 44/40/43 statt 120/99/75, ohne Noten 113/94/69, ohne Funken 116/95/68): das ganze Linienlicht \xFCber der Linie dicht an der Linie 0,9, nach oben bis 0,62, an der Tonmitte (etwa 3 pt) unver\xE4ndert, der Kern bleibt */
      float cap = mix(uScene > 3.5 ? 0.5 : 0.36, 1.0, exp(-pow(nd / (uScene > 3.5 ? 8.0 : 2.0), 2.0))), mW = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mW - cap) * smoothstep(0.4, 1.4, yb - vP.y) * exp(-pow(nd / 26.0, 2.0))); }   /* Runde 55 (Pr\xFCfer r61 A8: Mondnacht 3 pt \xFCber der Linie Zeilenmedian Serienbilder 155 statt 175, Standbild 141 statt 169, Referenz Thema 6 und 7 173 und 193): die Wei\xDFbegrenzung aus Runde 54 wirkte \xFCber die ganze Breite und nahm dem hellblauwei\xDFen Linienschein zwischen den Noten das Licht; sie gilt jetzt nur noch im Umkreis von etwa 26 pt um klingende T\xF6ne, der Kern wird dadurch nicht breiter */   /* Runde 54 (Pr\xFCfer r60 A2: Anschlagkern zu breit, fast wei\xDF 3 pt \xFCber der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 h\xF6chstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt wei\xDFer Kleckse mit Zacken; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen wei\xDF werden) (Pr\xFCfer r60 A3: Kristall-Akkord, drei Treffer verschmelzen zu 50 pt Wei\xDF, Schilder kaum lesbar): \xFCber der Linie darf das Linienlicht nur dicht an der Anschlagmitte wei\xDF werden (Glut und Mondnacht etwa 2 pt, Kristall wie bisher etwa 8 pt je Ton), daneben wird nur der Wei\xDFanteil abgezogen, die Farbe bleibt; bei Akkorden z\xE4hlt je Ort der n\xE4chste Ton, so addieren sich die Kerne nicht; Kosten: eine kurze Schleife \xFCber die klingenden T\xF6ne, nur im schmalen Linienstreifen */
    float topf = smoothstep(0.0, yb * 0.42, vP.y); c *= topf; a *= topf;
  } else {
    float y = (vP.y - yb) / max(1.0, uFz);
    vec3 band = mix(mix(uLc, (uScene > 2.5 && uScene < 3.5) ? uLc : uRc, smoothstep(0.3, 0.7, u)), uMid, 0.35 * (1.0 - abs(u - 0.5) * 2.0));
    if (glut) band *= mix(vec3(0.68, 0.43, 0.39), vec3(1.0), clamp(bn, 0.0, 1.0));   /* Runde 39: der Linienrand zwischen den Noten tiefrot wie der Saum dar\xFCber, der d\xFCnne helle Kern bleibt (Referenz Thema 3) */
    if (uScene > 2.5 && uScene < 3.5) band = mix(band * 0.8, vec3(0.6, 0.42, 0.8), 0.55);   /* Runde 51 (Pr\xFCfer 50: 1,5 pt ab Linienmitte 151 bis 157, Referenz Thema 4 139): Linienrand etwas leiser */   /* Runde 49 (Pr\xFCfer r55, Kern satter): Linienrand im Teich weniger t\xFCrkis, satter lila */   /* Runde 47 (Pr\xFCfer r53: Teich-Linie 1,5 pt \xFCber der Mitte L 116 bis 128 #6C6F9B bis #816FB9, Referenz Thema 4 150 #A082C3): Linienrand heller und satter lavendel */ if (uScene > 0.5 && uScene < 1.5) band = mix(band, vec3(0.9, 0.86, 1.0), 0.35);   /* Runde 41 (Pr\xFCfer r47: Teich-Linie 1,5 pt \xFCber der Mitte Zeilenmedian 189, Referenz Thema 4 141): Linienrand leiser, der wei\xDFe Kern bleibt */
    band = mix(band, glut ? vec3(1.0, 0.88, 0.86) : vec3(1.0, 0.97, 1.0), 0.94 * (1.0 - smoothstep(0.16, 0.4, abs(y - 0.5))));   /* Runde 8 (Pr\xFCfer r12): Kern 2 bis 3 pt fast wei\xDF statt 1 px */
    bool tch = uScene > 2.5 && uScene < 3.5;
    band += bc * 0.6 * (tch ? clamp(bn / max(boost, 0.001), 0.0, 1.0) : 1.0) + wc * 0.9 * uFx * (tch ? 0.5 : 1.0);   /* Runde 58 (Pr\xFCfer 57 A5, eingefrorener Anschlag ohne Lichtwelle 1,5 pt 154 statt 161): im Teich l\xE4uft die Lichtwelle auch in der Linie halb so hell */   /* Runde 39: im Teich f\xE4rbt der Anschlag die Linie nur \xFCber der eigenen Taste */
    band += (glut ? vec3(1.0, 0.9, 0.77) : vec3(1.0)) * clamp((glut || tch) ? bn : boost, 0.0, 1.0) * 0.7 * (1.0 - smoothstep(0.0, 0.5, abs(y - 0.5)));   /* Runde 27 (Pr\xFCfer r33: Glut-Kern 24 bis 26 pt reinwei\xDF, Ziel etwa 12 pt #FFE6C4): in Glut nur \xFCber der eigenen Taste und warm */   /* Runde 7 (Video): an der angeschlagenen Taste gl\xFCht die Linie wei\xDF */
    if (uScene > 0.5 && uScene < 1.5) band += vec3(0.09, 0.15, 0.035) * smoothstep(0.5, 0.2, y) * (1.0 - clamp(bn, 0.0, 1.0));   /* Runde 57 (Pr\xFCfer r62 A6): die 1,5-pt-Zeile liegt noch im oberen Linienrand, dort derselbe gr\xFCnlastige Lavendel-Hub */
    band = mix(band, glut ? vec3(1.0, 0.97, 0.86) : vec3(1.0), clamp(blk, 0.0, 1.0));
    if (flA > 0.004) { vec3 fcl = flCs / max(0.001, flWs); float flB = flA * (tch ? 0.6 : 1.0); band = max(band, mix(fcl * 1.15, vec3(1.0), clamp(0.3 + 0.7 * flK / max(flA, 0.001), 0.0, 1.0) * (0.55 + 0.45 * (1.0 - smoothstep(0.1, 0.5, abs(y - 0.5))))) * flB + band * (1.0 - flB)); }   /* Runde 58 (Pr\xFCfer 57 A5: Teich-Linie 1,5 pt im Lauf 166 gegen Referenz Thema 4 151; eingefrorener Anschlag: 1,5 pt 172 bis 176 statt 132 ohne Treffer): im Teich leuchtet die Linie beim Anschlag seitlich nur 60 % */   /* Runde 52 (Pr\xFCfer r58 Video): die Linie selbst leuchtet beim Anschlag seitlich auf, au\xDFen in Handfarbe, zur Mitte wei\xDF (auch ohne Effektstufe, kostet nur ein paar Rechenschritte) */
    c = band; a = 1.0;
  }
  gl_FragColor = vec4(c, a);
}`,T1=ir(On,"attribute vec3 aCol; attribute vec4 aInfo; varying vec3 vCol; varying vec4 vInfo;","vCol = aCol; vInfo = aInfo;"),A1=`
uniform float uTime, uGain;
varying vec2 vP; varying vec2 vS; varying vec3 vCol; varying vec4 vInfo;   /* Alter, Zufall, St\xE4rke, h\xE4lt */
${hi}
void main(){
  float h = 1.0 - vP.y / max(1.0, vS.y);           /* 0 an der Linie, 1 oben */
  float age = vInfo.x, sd = vInfo.y, st = vInfo.z;
  float grow = clamp(age / 0.45, 0.0, 1.0);
  if (h > grow) discard;
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5);
  float acc = 0.0;
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float sway = (noise(vec2(h * 2.2 - uTime * 0.7 + sd * 9.0 + fk * 3.1, fk)) - 0.5) * 1.3 * h;
    float wdt = 0.10 + 0.22 * h * (0.6 + 0.4 * noise(vec2(h * 3.0 + fk, uTime * 0.5 + sd)));
    float tw = 0.55 + 0.45 * sin(h * 9.0 - uTime * 3.0 + fk * 2.1 + sd * 5.0);   /* das Band dreht sich: mal breit, mal Kante */
    acc += exp(-pow((x - sway) / (wdt * (0.35 + 0.65 * tw)), 2.0)) * (0.5 + 0.5 * tw) * (1.0 - fk * 0.22);
  }
  float fade = (1.0 - smoothstep(0.35, 1.0, h / max(0.01, grow))) * smoothstep(0.0, 0.06, h + 0.02);
  float a = acc * fade * st * 0.34 * uGain * (1.0 - smoothstep(0.72, 1.0, abs(x)));   /* Runde 8: seitlich weich auslaufen, sonst harte Kante am Rand der Fl\xE4che */
  vec3 vc = mix(vCol, vec3(1.0), 0.18);
  if (uGain > 1.5) { vc = mix(vc, vec3(1.0, 0.8, 0.34), 0.8 * smoothstep(0.15, 0.45, vCol.r - vCol.b)); vc = mix(vc, vec3(0.45, 0.52, 1.0), smoothstep(0.05, 0.22, h) * 0.9); a *= mix(0.6, 1.0, smoothstep(0.2, 0.45, h)); }   /* Runde 52 (Pr\xFCfer 51: Hof lachsrot, links 10/20 pt bei Dreikl\xE4ngen zu hoch): Fu\xDF goldorange, Zungen ein Viertel leiser */   /* Runde 51 (Pr\xFCfer 50: Mondnacht links 20 pt Zeilenmedian bis 164, Referenz Thema 6 und 7 67 bis 97; eigene Probe ohne Schleier: 150 auf 113): in Mondnacht (nur dort ist die Verst\xE4rkung 1,8) die Zungen nur am Fu\xDF in Notenfarbe, dar\xFCber k\xFChles Violettblau und etwas durchscheinender */
  gl_FragColor = vec4(vc * a, 0.0);
}`,R1=hi+`
uniform float uTime, uK, uMote, uNeb, uKT, uW; uniform vec3 uTint, uL, uR;
varying vec2 vP; varying vec2 vS; varying vec2 vScr;
void main(){
  vec2 p = vScr; float yN = p.y / max(1.0, uKT);
  vec3 c = vec3(0.0);
  if (uK > 0.0) {
    { vec2 g = p / 11.0, ci = floor(g), cf = fract(g); float h = hash(ci + 3.7);
      if (h < 0.42) { vec2 o = 0.2 + 0.6 * vec2(hash(ci + 1.3), hash(ci + 7.9)); float r = length((cf - o) * 11.0), b = pow(hash(ci + 5.1), 2.2);
        float tw = 0.62 + 0.38 * sin(uTime * (1.1 + 2.3 * hash(ci + 2.2)) + 30.0 * h);
        c += mix(uTint, vec3(1.0), 0.55) * exp(-r * r / 0.42) * (0.10 + 0.6 * b) * tw; } }
    { vec2 g = p / 58.0, ci = floor(g), cf = fract(g); float h = hash(ci + 11.3);
      if (h < 0.3) { vec2 o = 0.15 + 0.7 * vec2(hash(ci + 4.4), hash(ci + 9.1)); vec2 d = (cf - o) * 58.0; float r = length(d);
        float tw = pow(0.5 + 0.5 * sin(uTime * (0.7 + 1.6 * hash(ci + 6.6)) + 50.0 * h), 3.0), ln = 3.0 + 6.0 * tw;
        float core = exp(-r * r / 1.1), crs = 0.5 * (exp(-abs(d.y) * 1.7 - abs(d.x) / ln) + exp(-abs(d.x) * 1.7 - abs(d.y) / ln)), halo = 0.16 * exp(-r / 4.0);
        c += mix(uTint, vec3(1.0), 0.72) * (core * 0.95 + (crs * 0.6 + halo) * (0.3 + 0.7 * tw)) * (0.45 + 0.55 * hash(ci + 2.9)); } }
    if (uNeb > 0.0) { float n = fbm(vec2(p.x * 0.006 + p.y * 0.0025, p.y * 0.009) + uTime * 0.004), band = exp(-pow((p.y / max(1.0, uKT) - 0.18 - 0.35 * p.x / max(1.0, uW)) / 0.22, 2.0));
      c += mix(uTint, uR, 0.35) * smoothstep(0.42, 0.78, n) * band * 0.07 * uNeb; }
    c *= uK * smoothstep(0.98, 0.78, yN) * smoothstep(0.0, 0.05, yN);
  }
  if (uMote > 0.0) {
    float env = smoothstep(0.38, 0.8, yN) * smoothstep(1.0, 0.9, yN);
    vec3 hc = mix(uL, uR, smoothstep(0.36, 0.64, p.x / max(1.0, uW)));
    for (int L = 0; L < 2; L++) {
      float fL = float(L), cs = 24.0 + 10.0 * fL;
      vec2 g = vec2(p.x + 4.0 * sin(p.y * 0.035 + uTime * 0.7 + fL * 2.0), p.y + uTime * (13.0 + 7.0 * fL) + fL * 31.0), ci = floor(g / cs), cf = g - ci * cs;
      float h = hash(ci + vec2(fL * 5.3, 1.9));
      if (h < 0.2) { vec2 o = (0.25 + 0.5 * vec2(hash(ci + 3.3), hash(ci + 8.1))) * cs; float r = length(cf - o), r0 = mix(0.7, 1.5, hash(ci + 6.2));
        float tw = 0.55 + 0.45 * sin(uTime * (2.0 + 4.0 * hash(ci + 4.7)) + 20.0 * h);
        c += mix(hc, vec3(1.0), 0.35) * (exp(-r * r / (r0 * r0)) * 0.85 + exp(-r / (r0 * 2.6)) * 0.12) * tw * env * uMote; }
    }
  }
  gl_FragColor = vec4(c, 0.0);
}`,Hf=ir(On,"attribute vec4 aCol; attribute vec4 aInfo; varying vec4 vCol; varying vec4 vInfo;","vCol = aCol; vInfo = aInfo;"),E1=`
uniform float uTime, uStyle;
varying vec2 vP; varying vec2 vS; varying vec4 vCol; varying vec4 vInfo;
float dh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  float d = vS.y - vP.y, age = vInfo.x, seed = vInfo.z;
  bool mn = uStyle > 0.5 && uStyle < 1.5, th = uStyle > 2.5 && uStyle < 3.5, gl = uStyle > 1.5 && uStyle < 2.5;
  float cs = mn ? 3.6 : (th || gl ? 4.3 : 4.8), vy = mn ? 15.0 : (th ? 19.0 : 27.0), den = mn ? 0.88 : (th ? 0.75 : (gl ? 0.8 : 0.42));
  float x = vP.x - vS.x * 0.5 + 1.6 * sin(d * 0.13 + seed * 6.0 + uTime * 0.9);
  float wx = 9.0 + 0.62 * d, env = exp(-pow(x / wx, 2.0)) * exp(-d / ((mn || gl) ? 24.0 : 16.0)) * smoothstep(2.5, 7.0, d) * (0.5 + 0.5 * exp(-age / 0.6));
  float sum = 0.0, sw = 0.0;
  for (int L = 0; L < 2; L++) {
    float fL = float(L);
    vec2 g = vec2(x + fL * cs * 0.5, d - uTime * vy * (1.0 + 0.45 * fL) + seed * 41.0 + fL * 17.0), ci = floor(g / cs), cf = g - ci * cs;
    float h = dh(ci + vec2(seed * 13.0, fL * 7.1));
    if (h < den * env * (mn ? 1.0 : gl ? 0.3 : 0.2)) {   /* Runde 55: Glut-Staub (runde Punkte) 0,8 auf 0,3, die Funkenstriche \xFCbernehmen */   /* Runde 54 (Pr\xFCfer 54 A5: Glut 19 und Mondnacht 18 Lichtpunkte je Treffer gegen Referenz Thema 3 40 bis 55 und Thema 7 42): in Glut und Mondnacht wieder etwa so viele K\xF6rner wie vor Runde 53, aber kleiner, sch\xE4rfer, \xF6fter wei\xDF blitzend und enger im Kegel \xFCber dem Treffer (Abklingen 24 statt 34 pt) */   /* Runde 53 (Pr\xFCfer 53: Video 62 %, \u201Edie App zerfasert in Kleinteile\u201C; eigene Z\xE4hlung kleiner heller Einzelflecken \xFCber der Linie): Funkenstaub auf etwa ein Viertel, die K\xF6rner gr\xF6\xDFer und weicher, nur wenige blitzen */   /* Runde 50 (Pr\xFCfer r56: weniger matte Glimmpunkte): Staub um ein Drittel lichter, au\xDFer in Mondnacht (dort Glitzerstaub wie Thema 6 und 7) */
      vec2 o = (0.3 + 0.4 * vec2(dh(ci + 3.1), dh(ci + 8.7))) * cs; float r0 = (mn || gl) ? mix(0.45, 0.8, dh(ci + 5.5)) : mix(0.75, 1.2, dh(ci + 5.5)), rr = length(cf - o);
      float tw = 0.5 + 0.5 * sin(uTime * (5.0 + 9.0 * dh(ci + 1.7)) + 40.0 * h), gs = exp(-rr * rr / (r0 * r0));
      sum += gs * (0.55 + 0.45 * tw) * (0.6 + 0.4 * env);
      sw += gs * step(mn ? 0.45 : gl ? 0.6 : 0.85, dh(ci + 9.9)) * pow(tw, mn ? 4.0 : 6.0) * (0.55 + 0.45 * env);   /* Runde 50 (Pr\xFCfer r56: helle Funken fehlen, Mondnacht 13 gegen Thema 6/7 91/123): knapp die H\xE4lfte der Staubk\xF6rner (Mondnacht sieben Zehntel) blitzt beim Funkeln kurz wei\xDF auf */
    }
  }
  vec3 c = gl ? mix(vCol.rgb, vec3(1.0, 0.82, 0.5), 0.6) : mix(vCol.rgb, vec3(1.0), mn ? 0.6 : 0.5);
  float a = sum * vCol.a * 1.25;
  gl_FragColor = vec4(c * a + (gl ? vec3(1.0, 0.93, 0.78) : vec3(0.95, 0.97, 1.0)) * min(sw, 1.0) * vCol.a * 1.6, a);
}`,C1=`
attribute vec4 aP; attribute vec4 aV; attribute vec4 aCol;   /* Mitte, Gr\xF6\xDFe, Art | Richtung, Streckung | Farbe, Deckkraft */
varying vec2 vQ; varying vec4 vCol; varying float vKind; varying float vStr; varying float vHeat; varying float vSz;
void main(){
  vec2 q = position.xy * 2.0 - 1.0; vHeat = aV.w;   /* Runde 50: Hitze des Funkenkopfs */
  float kind = aP.w, sz = aP.z, sk = step(9.5, aV.z), str = sk > 0.5 ? aV.z - 10.0 : max(1.0, aV.z);   /* Runde 55: Funkenstrich schmaler (0,7) */
  vec2 dir = length(aV.xy) > 0.001 ? normalize(aV.xy) : vec2(0.0, -1.0), nrm = vec2(-dir.y, dir.x);
  vec2 off = kind < 0.5 ? dir * q.y * sz * str + nrm * q.x * sz * (sk > 0.5 ? 0.7 : 1.0) : (kind > 2.5 && kind < 3.5 ? vec2(q.x, q.y * 0.42) * sz : (kind > 3.5 ? vec2(q.x, q.y * 0.4) * sz : q * sz));   /* Runde 51: Art 4 = flacher Wellenring im Teich */   /* Runde 52: Fl\xE4che h\xF6her (0,4 statt 0,3), passt zur h\xF6heren Ellipse */
  vSz = sz; vQ = q; vCol = aCol; vKind = kind + 0.3 * sk; vStr = str;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aP.xy + off, 0.0, 1.0);
}`,L1=`
uniform float uBl, uKS;
varying vec2 vQ; varying vec4 vCol; varying float vKind; varying float vStr; varying float vHeat; varying float vSz;
void main(){
  float r = length(vQ), a, wh = 0.0;
  if (vKind > 0.2 && vKind < 0.5) { float uh = 1.0 - 1.0 / vStr, hd = exp(-(vQ.x * vQ.x * 4.0 + pow((vQ.y - uh) * vStr, 2.0) * 4.0)), tl = exp(-vQ.x * vQ.x * 5.0) * pow(clamp((vQ.y + 1.0) / (uh + 1.0), 0.0, 1.0), 1.5) * step(vQ.y, uh);
    a = min(1.0, hd * (1.0 + 1.7 * vHeat) + 1.0 * tl); wh = vHeat * smoothstep(0.2, 0.7, hd) * 0.8; }   /* Runde 55 (Pr\xFCfer 55 A5, Referenz Thema 3): feiner leuchtender Strich, hinten dunkel, vorn heller Kopf */
  else if (vKind < 0.5 && uKS > 0.5) { vec2 qd = vec2(vQ.x * 1.6, vQ.y * 0.9); float dm = abs(qd.x) + abs(qd.y); a = smoothstep(0.75, 0.45, dm) * 1.2 + (exp(-vQ.x * vQ.x * 60.0) + exp(-vQ.y * vQ.y * 60.0)) * exp(-length(vQ) * 2.2) * 0.8; wh = 0.35 + 0.4 * vHeat; }   /* 15.12. Feinschliff Kristall (3 Pr\xFCfer: runde Kometen statt Kristallsplitter, Vorbild Thema 5): kantiger Splitter mit Kreuzglanz */
  else if (vKind < 0.5) { float dh = vQ.y * vStr - (vStr - 1.0), hd = exp(-(vQ.x * vQ.x + dh * dh) * 6.0); a = min(1.0, hd * (1.0 + 1.7 * vHeat)) + 0.4 * exp(-vQ.x * vQ.x * 10.0) * smoothstep(-2.0 * vStr + 1.0, 0.0, dh) * step(dh, 0.0) * (1.0 - 0.35 * vHeat);
    wh = vHeat * smoothstep(0.2, 0.7, hd) * 0.8; }   /* Runde 50 (Pr\xFCfer r56: Funken zu matt, Spitze L \xFCber 200 Glut 11 gegen Thema 3 44): hei\xDFe Funken mit wei\xDFgl\xFChendem, randlos hellem Kopf (deckt auch bei 1 pt Gr\xF6\xDFe ein ganzes Pixel) und farbigem Schweif */   /* Runde 8 (Pr\xFCfer r12: Funken wie Kommas): runder heller Kopf, kurze feine Spur dahinter */
  else if (vKind < 1.5) { float an = atan(vQ.y, vQ.x), ray = pow(abs(cos(an * 4.0)), 40.0) * (0.6 + 0.4 * pow(abs(cos(an * 2.0)), 6.0));
    a = ray * exp(-r * 1.6) * 1.2 + exp(-r * r * 40.0) * 0.9; }   /* Stern mit 8 Strahlen */   /* Runde 51 (Pr\xFCfer r57: Anschlagkern als Fleck statt Stern; eigene Ebenenpr\xFCfung an frischen Anschl\xE4gen mit angehaltener Bildschleife: ohne Funken fast wei\xDF 3 pt \xFCber der Linie Mondnacht 6,5 statt 13,5 pt, Teich 6,5 statt 19,5 pt): der Blitzstern beim Anschlag mit kleinem Kern (vorher etwa 10 pt fast wei\xDF) und d\xFCnneren, l\xE4ngeren Strahlen */
  else if (vKind < 2.5) a = exp(-r * r * 7.0);                                                     /* Lichtpunkt */
  else if (vKind < 3.5) a = exp(-pow((r - 0.85) / 0.06, 2.0));                                      /* Ring auf der Linie */
  else { vec2 P = vec2(vQ.x, vQ.y * 0.4) * vSz; float A = 0.86 * vSz, B = A * 0.22, e = length(vec2(P.x / A, P.y / B)), g = length(vec2(P.x / (A * A), P.y / (B * B))) / max(e, 0.001), dd = (e - 1.0) / max(g, 0.001);
    float k1 = exp(-dd * dd / 0.22), k2 = exp(-dd * dd / 0.9);   /* Runde 55 (Pr\xFCfer r61 A7: Ringlinien 2 bis 2,5 pt dick gegen Ref 4 etwa 1 pt, Zeilenanteil L \xFCber 140 bei 6 pt 63 gegen 29 %): Linie etwa 0,9 pt, klar und hell, kaum Saum; die drei Ringe liegen weiter auseinander (siehe hit), damit sie auch oben und unten getrennt lesen */
    a = (min(1.1, k1 * 2.0) + 0.12 * k2) * (P.y < 0.0 ? 1.0 : 0.8) * mix(0.4, 1.0, smoothstep(2.0, 7.0, abs(P.x))) * (1.0 - 0.85 * uBl); wh = 0.38 * k1; }   /* Runde 55: heller Kern */   /* Runde 54 (eigene Sichtpr\xFCfung: mit der alten Abblendung blieben von den inneren Ringen nur seitliche Haken wie < >): \xFCber dem Notenfu\xDF nur noch auf 40 % und nur in der Mitte (2 bis 7 pt), damit die Ellipsen ringsum geschlossen lesen */   /* Runde 54: Linienkern etwas leiser und weniger wei\xDF (Ziel Band 0 bis 40 pt L \xFCber 220 unter 4 %; gr\xFCne Ringe lagen im Kern \xFCber 220) */   /* Runde 54: Ellipse flach (H\xF6he 0,205 der Breite statt 0,36, au\xDFen knapp 10 pt hoch), Farbsaum schmaler und leiser, damit die eng liegenden Scheitel nicht zu einem Band verschmelzen; der untere Bogen liegt jetzt \xFCber der Linie und ist fast so hell wie der obere; die Abblendung \xFCber dem Notenfu\xDF an die kleineren Ringe angepasst (siehe unten) */   /* Runde 53c (Koordinator nach Pr\xFCfer r59 A1 und A8: Teich-Anschlag flau, satt-hell 40 bis 0 pt \xFCber der Linie 1,2 gegen Referenz Thema 4 4,0 %; Vorschlag Teich-Anschlag satt violett): Ringe in satter Notenfarbe statt fast wei\xDF; nur der d\xFCnne Linienkern (etwa 1,3 pt) ist leicht aufgehellt und tr\xE4gt L um 200, beidseits je etwa 1 pt satter Farbsaum (S\xE4ttigung \xFCber 0,4, hellster Kanal \xFCber 200), damit die Linien als farbige Wasserringe lesen und nicht als wei\xDFer Brei */   /* Runde 52 (Pr\xFCfer r58: Linien \xFCber L 200): Ellipse h\xF6her (0,36 statt 0,3 der Breite, Scheitel etwa 12 pt \xFCber der Linie), Strich etwas kr\xE4ftiger und heller */   /* \xFCber dem Kern (Lichts\xE4ule, Notenfu\xDF) treten die Ringe zur\xFCck, sonst lagen ihre flachen Scheitel als wei\xDFer Balken 3 bis 6 pt \xFCber der Linie */   /* Runde 51 (Pr\xFCfer r57: Teich-Ringe nicht als Ringe lesbar, 4 pt \xFCber der Linie springt Thema 4 zwischen 185 bis 217 und 80 bis 110, die App f\xE4llt glatt ab; Vorschlag Ellipsenlinien 1 bis 1,5 pt stark, 40 bis 60 pt breit, Kern \xFCber L 200): scharfe Ellipsenlinie mit fester Strichst\xE4rke von etwa 1,5 pt in Punkten, unabh\xE4ngig von der Gr\xF6\xDFe, Linienkern auf etwa L 200 begrenzt (eigene Messung im Ringtest 197 bis 207), die untere H\xE4lfte vor den Tasten etwas leiser; im Leuchten-Durchgang fast aus (uBl) */
  a *= vCol.a;
  vec3 cc = vKind > 3.5 ? clamp(mix(vec3(dot(vCol.rgb, vec3(0.3, 0.59, 0.11))), vCol.rgb, 1.6), 0.0, 1.0) : vCol.rgb;   /* Runde 53c: Wellenringe (Art 4) mit kr\xE4ftiger ges\xE4ttigter Notenfarbe und ohne den Grundanteil Wei\xDF */
  gl_FragColor = vec4(mix(cc, vec3(1.0), max(wh, vKind > 0.5 && vKind < 1.5 ? 0.55 : (vKind > 3.5 ? 0.0 : (vKind > 0.2 && vKind < 0.5 ? 0.06 : 0.25)))) * a, 0.0);
}`,Ts=ir(On,"attribute vec4 aCol; varying vec4 vCol;","vCol = aCol;"),P1=`
uniform float uNT, uLS;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), b = vP.y / max(1.0, vS.y);   /* b: 1 an der Note, 0 oben */
  float dp = (1.0 - b) * vS.y, tw = mix(0.62, 1.0, smoothstep(0.0, 12.0, dp)); if (uNT > 0.5) tw = mix(1.0, 0.8, 1.0 - b); x /= tw;   /* Runde 28 (Pr\xFCfer r34: Spur begann 1,6 Noten breit mit harter Kante \xFCber der Note, wirkte wie ein Balken): unten auf Notenbreite verj\xFCngt und weich angesetzt */
  float a = (exp(-pow(abs(x) / 0.68, 4.0)) * 0.8 + exp(-x * x * 10.0) * 0.25) * pow(b, 1.4) * mix(0.45, 1.0, smoothstep(0.0, 5.0, dp)) * vCol.a;   /* Runde 14 (Pr\xFCfer r19: Spur nur 3,5 bis 4 pt breit): so breit wie die Note, seitlich weich */
  if (uNT > 0.5) a = (exp(-pow(abs(x) / 0.62, 4.0)) * 0.7 + exp(-x * x * 7.0) * 0.45) * pow(b, 1.25) * smoothstep(0.0, vS.x * 0.75, dp) * vCol.a;   /* 15.12. nt15: Spur so breit wie die Note, mit hellem Kern, setzt in der Note an (keine L\xFCcke) */
  if (uLS > 0.5) { float ax = abs((vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5)), fd = pow(b, 0.75) * smoothstep(0.0, vS.x * 0.4, dp);
    float rim = exp(-pow((ax - 0.6) / 0.035, 2.0)), fill = 1.0 - smoothstep(0.55, 0.62, ax), core = exp(-ax * ax * 14.0);
    a = (rim * 0.95 + fill * (0.16 + 0.1 * b) + core * 0.32 + exp(-pow(max(0.0, ax - 0.6) / 0.12, 2.0)) * 0.12) * fd * vCol.a;
    gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), 0.3 * rim + 0.2 * core) * a, 0.0); return; }   /* 15.12. ls15 (Blindpr\xFCfer: kurze K\xE4sten mit getrennter Farbs\xE4ule; Vorbild Thema 3, 5, 7: lange Glass\xE4ule, die nach oben ausl\xE4uft): die Spur wird die obere S\xE4ule der Note, so breit wie die Note, mit hellen Glaskanten, leiser F\xFCllung und hellem Kern */
  gl_FragColor = vec4(vCol.rgb * a, 0.0);
}`,I1=`
uniform float uTime;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, St\xE4rke */
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), h = 1.0 - vP.y / max(1.0, vS.y);
  float core = exp(-x * x * 40.0), soft = exp(-x * x * 5.0);
  float fl = 0.85 + 0.15 * sin(uTime * 23.0 + vS.x) * sin(uTime * 7.0 + h * 9.0);
  float cw = smoothstep(0.3, 0.85, vCol.a);   /* Runde 11 (Pr\xFCfer r16: F\xE4den zwischen den Noten): der helle Kern geh\xF6rt nur zum frischen Anschlag, danach bleibt eine weiche S\xE4ule */
  core = exp(-x * x * 9.0);   /* Runde 22 (Pr\xFCfer r28: 3 pt breite Lichtnadel bis 100 pt hoch, wirkt wie ein Laserstrich; Referenz Thema 3: notenbreite weiche S\xE4ule): Kern breiter, k\xFCrzer und leiser */
  float a = (core * 0.42 * cw * pow(1.0 - h, 2.2) + soft * 0.22) * pow(1.0 - h, 1.8) * vCol.a * fl;
  gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), core * 0.25) * a, 0.0);
}`,k1=`
uniform float uKH, uGain, uTime, uTilt;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, St\xE4rke */
${hi}
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), y = vP.y;   /* x: -1..1 \xFCber 3,4 Tastenbreiten, y: Punkte ab Tastenoberkante */
  float kw = vS.x / 3.4, ax = abs(x) * 1.7;   /* ax in Tastenbreiten */
  float a = 0.0; vec3 col = vCol.rgb;
  if (y < uKH) {
    if (uTilt > 0.5) discard;   /* schr\xE4ge Klaviatur: den Hof auf den Tasten zeichnet die Klaviatur selbst */
    float side = exp(-pow(max(0.0, ax - 0.42) / 0.75, 2.0)) * smoothstep(0.38, 0.62, ax);   /* nur neben der eigenen Taste */
    a = side * mix(0.42, 0.12, y / uKH) * uGain;
  } else {
    float d = y - uKH, cx = ax / 0.55;
    float st = 0.65 + 0.35 * noise(vec2(vP.x * 0.35 + vS.x, d * 0.09 - uTime * 0.25));
    a = (exp(-cx * cx * 2.2) * 0.55 + exp(-cx * cx * 12.0) * 0.5) * exp(-d / (kw * 3.2)) * smoothstep(0.0, 3.0, d) * st * uGain;
    col = mix(col, vec3(1.0), 0.25 * exp(-cx * cx * 12.0));
  }
  a *= vCol.a;
  gl_FragColor = vec4(col * a, 0.0);
}`,F1=`
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, St\xE4rke */
void main(){
  vec2 q = (vP - vS * 0.5) / (vS * 0.5); float r = length(q);
  if (r > 1.0) discard;
  float R = vS.x * 0.5, rp = r * R;   /* Radius in Punkten */
  float vx = (exp(-q.x * q.x * R * R / 0.5) + 0.35 * exp(-q.x * q.x * R * R / 4.0)) * pow(1.0 - min(1.0, abs(q.y)), 1.2) * 1.7;   /* senkrechter Strahl, etwa 1 pt breit */
  float hz = (exp(-q.y * q.y * R * R / 0.45) + 0.3 * exp(-q.y * q.y * R * R / 3.5)) * pow(1.0 - min(1.0, abs(q.x)), 1.3) * 1.5;   /* waagerechter Strahl */
  vec2 d = vec2(q.x + q.y, q.x - q.y) * 0.7071;
  float dg = (exp(-d.x * d.x * R * R / 0.35) * pow(1.0 - min(1.0, abs(d.y) * 1.5), 2.2) + exp(-d.y * d.y * R * R / 0.35) * pow(1.0 - min(1.0, abs(d.x) * 1.5), 2.2)) * 0.8;   /* kurze Schr\xE4gstrahlen */
  float core = exp(-rp * rp / 5.0) * 0.9 + exp(-rp / 7.0) * 0.18;
  float a = (vx + hz + dg) * smoothstep(1.0, 3.0, rp) + core;
  vec3 c = mix(vCol.rgb, vec3(1.0), 0.55 + 0.35 * exp(-rp / 6.0));
  gl_FragColor = vec4(c * a * vCol.a, 0.0);
}`,N1=`
uniform float uTime, uRay, uHF, uSB, uFS, uV2;
varying vec2 vP; varying vec2 vS; varying vec4 vCol; varying vec4 vInfo;   /* vInfo: x Frische 0..1, y Zufallswert */
void main(){
  vec2 d = vP - vS * 0.5; d.y = -d.y;   /* in Punkten, y nach oben */
  float R = vS.x * 0.5, fr = vInfo.x, rp = length(d);
  float cs = mix(1.7, 2.5, fr) * (1.0 + 0.6 * uHF) * (1.0 - 0.4 * uSB), core = exp(-rp * rp / (2.0 * cs * cs));
  float inner = exp(-rp / (mix(3.2, 4.6, fr) * (1.0 - 0.35 * uSB)));
  float hs = mix(7.5, 13.0, fr) * (1.0 + 0.45 * uHF), halo = exp(-rp * rp / (2.0 * hs * hs));
  float lh = mix(mix(9.0, 26.0, fr), mix(24.0, 42.0, fr), uHF) * uRay, lv = mix(mix(6.0, 17.0, fr), mix(14.0, 26.0, fr), uHF) * uRay;   /* 15.12. hf15 (aus; Blindpr\xFCfer: im Vorbild ist der Anschlag am hellsten, mit Lichtblitz in die Taste): gr\xF6\xDFerer Stern, langer Strahl entlang der Linie, Strahl nach unten so stark wie nach oben */
  lh *= 1.0 + 0.55 * uSB; lv *= 1.0 + 0.8 * uSB;   /* 15.12. ls15 (Blindpr\xFCfer: Stern kleiner und weicher als im Vorbild, dort langer Strahl nach oben und entlang der Linie) */
  float rh = (exp(-d.y * d.y / 0.3) + 0.25 * exp(-d.y * d.y / 2.0)) * exp(-abs(d.x) / (lh * 0.36));
  float rv = (exp(-d.x * d.x / 0.28) + 0.25 * exp(-d.x * d.x / 1.8)) * exp(-abs(d.y) / (lv * 0.36)) * (d.y > 0.0 ? 1.0 : mix(0.4, 1.15, uHF));
  vec2 e = vec2(d.x + d.y, d.x - d.y) * 0.7071;
  float rd = (exp(-e.x * e.x / 0.3) * exp(-abs(e.y) / 2.6) + exp(-e.y * e.y / 0.3) * exp(-abs(e.x) / 2.6)) * (d.y > 0.0 ? 1.0 : 0.3) * 0.45 * fr;
  float tw = 0.86 + 0.14 * sin(uTime * 9.0 + vInfo.y * 40.0);
  float win = 1.0 - smoothstep(R * 0.75, R, max(abs(d.x), abs(d.y)));
  vec3 col = vCol.rgb;
  float kS = uHF * step(1.3, uRay), mS = uHF * step(1.18, uRay) * (1.0 - step(1.3, uRay));   /* Fehler bis 6.6.10: step(1.15) traf auch Glut und die anderen Themen (uRay 1,15), dort lag der blauwei\xDFe Mondnacht-Kranz */   /* 15.12. hf15 je Thema: Kristall wei\xDFer Stern, Mondnacht blauwei\xDF mit Funkenkranz (Vorbild Thema 5 und 7) */
  col = mix(col, vec3(1.0), 0.35 * kS); col = mix(col, vec3(0.72, 0.87, 1.0), 0.65 * mS);
  vec3 c = vec3(1.0, 0.98, 0.94) * core * (0.9 + 0.8 * fr) + mix(col, vec3(1.0), 0.5) * inner * (0.4 + 0.45 * fr) + col * halo * (0.24 + 0.36 * fr) + mix(col, vec3(1.0), 0.6) * (rh + rv + rd) * (0.6 + 1.1 * fr) * tw;
  c *= 1.0 + uHF * (0.6 + 0.5 * fr);
  if (mS > 0.0) { float ang = atan(d.y, d.x), sg = fract(ang / 6.2832 * 13.0 + vInfo.y), rr = mix(20.0, 11.0, fr);
    c += vec3(0.78, 0.9, 1.0) * exp(-pow((sg - 0.5) * 6.0, 2.0)) * exp(-pow(rp - rr, 2.0) / 2.5) * (0.9 + 0.6 * fr) * mS * (d.y > -6.0 ? 1.0 : 0.3); }
  if (uFS > 0.5 && mS > 0.0) { float ex = exp(-abs(d.x) / 34.0) * smoothstep(1.0, 6.0, abs(d.x)) * (1.0 - smoothstep(R * 0.8, R, abs(d.x)));
    for (int bi = 0; bi < 2; bi++) { float fb = float(bi), yb2 = (3.0 + 4.0 * fb) * sin(d.x / (9.0 + 4.0 * fb) + uTime * (1.5 + fb) + vInfo.y * 6.0 + fb * 2.0) * smoothstep(0.0, 18.0, abs(d.x)) + 2.0 + 3.0 * fb;
      c += mix(vec3(0.75, 0.55, 1.0), mix(col, vec3(1.0), 0.3), fb) * (exp(-pow(d.y - yb2, 2.0) / 0.6) + 0.35 * exp(-pow(d.y - yb2, 2.0) / 6.0)) * ex * (1.1 + 0.9 * fr); } }   /* 15.12. Feinschliff Mondnacht (3 Pr\xFCfer: Vorbild Thema 7 hat geschwungene Seidenb\xE4nder entlang der Linie): zwei schwingende Lichtb\xE4nder violett und in Notenfarbe */
  if (kS > 0.0) { c += vec3(1.0) * (exp(-d.x * d.x / 0.18) * exp(-abs(d.y) / 16.0) + exp(-d.y * d.y / 0.18) * exp(-abs(d.x) / 20.0)) * 0.9 * kS * (0.6 + 0.4 * fr); }
  if (uSB > 0.5) { float an2 = atan(d.y, d.x) / 6.2832 * 16.0 + vInfo.y * 3.0, si = floor(an2), sf = fract(an2) - 0.5, hl = fract(sin(si * 12.9898 + vInfo.y * 78.233) * 43758.5453);
    float ad = abs(sf) / 16.0 * 6.2832 * max(rp, 0.5), nl = mix(5.0, 17.0, hl) * (0.6 + 0.6 * fr) * uRay;
    c += mix(col, vec3(1.0), 0.75) * exp(-ad * ad / 0.16) * exp(-rp / nl) * smoothstep(1.0, 3.0, rp) * (d.y > 0.0 ? 1.0 : 0.35) * step(0.12, hl) * (1.0 + 1.1 * fr) * tw; }   /* Runde 2 (3 Pr\xFCfer: Strahlen k\xFCrzer, zahlreicher, am Ansatz heller, Kern kleiner) */   /* 15.12. ls15 (3 Blindpr\xFCfer: im Vorbild ein harter Kern mit einem Kranz aus vielen feinen Nadelstrahlen, die App zeigte ein weiches Kreuz): 16 Nadelstrahlen ungleicher L\xE4nge, vor allem nach oben */
  c += mix(col, vec3(1.0), 0.7) * uSB * (exp(-d.x * d.x / 0.5) * exp(-max(0.0, d.y) / (lv * 0.6)) * step(0.0, d.y) * 0.6 + exp(-d.y * d.y / 0.5) * exp(-abs(d.x) / (lh * 0.55)) * 0.35) * (0.5 + 0.7 * fr) * tw;   /* sch\xE4rfere, l\xE4ngere Hauptstrahlen */
  if (uV2 > 0.5) { float lm = dot(c, vec3(0.3, 0.5, 0.2)), kc = exp(-rp * rp / 12.0);   /* Paket B 17.12. (Niveau-Tafel: je Note ein eigener Stern statt eines wei\xDFen Lichtklumpens; Referenz 3, 5, 7: kleiner wei\xDFer Kern, Strahlen und Schein in Notenfarbe) */
    float hw2 = hs * 1.5; vec3 cv2 = mix(col * min(lm, 1.0) * 1.25, c, kc) * mix(0.85, 1.0, kc) + col * exp(-rp * rp / (2.0 * hw2 * hw2)) * 0.3 * (0.5 + 0.5 * fr);   /* Pr\xFCfer 17.12.: lm gedeckelt (Akkorde nicht wei\xDF), au\xDFen nicht mehr 38 % dunkler; Blindmessung Runde 2: breiterer Schein beim Einschlag */
    c = mix(cv2, c, max(kS, mS)); }   /* Kristall und Mondnacht behalten ihren wei\xDFen bzw. blauwei\xDFen Stern (Entscheidung 15.12.) */
  gl_FragColor = vec4(c * vCol.a * win, 0.0);
}`,B1=`
uniform float uTime, uN, uV2, uCl; uniform vec3 uCL, uCR;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
${hi}
void main(){
  float y = vP.y / max(1.0, vS.y);
  float a = (0.25 + 0.45 * smoothstep(0.0, 1.0, y)) * vCol.a;
  float sh = uN > 0.5 ? noise(vec2(vP.x * 0.05, vP.y * 0.5 - uTime * 0.6)) : 0.5;
  vec3 glint = vec3(1.0) * exp(-vP.y / 1.2) * 0.1 * (0.6 + 0.8 * sh);   /* feine Glanzkante, wo der Boden an die Tasten st\xF6\xDFt */
  if (uCl > 0.5) { a = vCol.a * (0.58 + 0.2 * smoothstep(0.0, 0.5, y)); gl_FragColor = vec4(mix(uCL, uCR, smoothstep(0.3, 0.7, vP.x / max(1.0, vS.x))) * 0.03 * (1.0 - y) + glint * vCol.a * 0.6, a); return; }   /* nt21: Boden fast schwarz wie im Video, nur die Balken spiegeln matt */
  if (uV2 > 0.5) {   /* Blindset 9 (17.12.): Spiegelzone unter der Klaviatur leer und dunkel; Referenz 3, 5, 7: nasser Boden mit warmem und k\xFChlem Schimmer der B\xFChne */
    float xs = vP.x / max(1.0, vS.x), sw = 0.65 + 0.35 * noise(vec2(xs * 9.0, y * 2.0 + uTime * 0.1));
    vec3 shn = mix(uCL, uCR, smoothstep(0.3, 0.7, xs)) * (0.32 * (1.0 - 0.5 * y) * sw);
    a *= 0.4; gl_FragColor = vec4(vCol.rgb * a + glint * vCol.a + shn, a); return; }
  gl_FragColor = vec4(vCol.rgb * a + glint * vCol.a, a);
}`,D1=`
uniform float uTime, uN;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, St\xE4rke */
${hi}
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), d = vP.y, h = d / max(1.0, vS.y);
  float st = uN > 0.5 ? 0.55 + 0.45 * noise(vec2(vP.x * 0.4 + vS.x, d * 0.06 - uTime * 0.35)) : 0.8;   /* l\xE4ngs gebrochen wie Licht auf nassem Asphalt */
  float rip = uN > 0.5 ? 0.8 + 0.2 * sin(d * 0.9 - uTime * 5.0 + vP.x * 0.2) : 1.0;
  float wide = exp(-x * x * 2.4), thin = exp(-x * x * 26.0);
  float a = ((wide * 0.85 + thin * 1.3) * pow(1.0 - h, 0.8) * st * rip + thin * 0.7 * exp(-d / 3.0)) * smoothstep(0.0, 1.5, d) * vCol.a;   /* oben ein heller Glanzpunkt, wo die leuchtende Tastenstirn auf den Boden trifft */
  vec3 c = mix(vCol.rgb, vec3(1.0), 0.4 * thin * (1.0 - h));
  gl_FragColor = vec4(c * a, 0.0);
}`,U1=ir(On,"attribute vec4 aCol; varying vec4 vCol;","vCol = aCol;"),z1=`
uniform float uRay, uTime, uHalo;
float fh1(float x){ return fract(sin(x * 127.1) * 43758.5453); }
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  vec2 q = (vP - vS * 0.5) / (vS * 0.5) * 1.3; float r = length(q), an = atan(q.y, q.x);   /* Runde 8 (Pr\xFCfer r12, Naht in der Linie): Fl\xE4che 30 % gr\xF6\xDFer, Rand l\xE4uft auf null aus statt hart abzuschneiden */
  float win = (1.0 - smoothstep(0.9, 1.3, abs(q.x))) * (1.0 - smoothstep(0.85, 1.3, abs(q.y)));
  float ray = pow(abs(cos(an * 4.0)), 60.0) * (0.12 + 0.88 * pow(abs(cos(an * 2.0)), 6.0));   /* Runde 38 (Pr\xFCfer r44: Strahlen 15 bis 20 pt \xFCber der Linie 2,5 bis 8,5 pt breit, Referenz 0,5 bis 1,8): Strahlen d\xFCnner */   /* Runde 17 (Pr\xFCfer r23: schr\xE4ge Strahlen benachbarter Noten kreuzten sich zu einem X und machten an der Linie eine Lichtwand): Schr\xE4gstrahlen schwach, senkrecht und waagerecht bleiben */
  if (uHalo > 0.3 && uHalo < 0.45) ray *= mix(0.35, 1.0, smoothstep(0.3, 0.6, abs(sin(an))));   /* Runde 40: in Glut die waagerechten Arme an der Linie leiser (frischer Kern zu breit) */
  float rpt = length(vec2(q.x * vS.x, (q.y + 0.12) * vS.y) * 0.5 / 1.3), cut = 1.0 - smoothstep(9.0, uRay > 1.25 ? 19.0 : 16.0, rpt);   /* Runde 39 (Pr\xFCfer r45: Strahlen bei 25 bis 30 pt noch L 153 bis 185, Referenz Thema 5 bei 12 pt hell, ab 20 pt weg, Spezifikation 1.5: 8 bis 16 pt): alle Strahlen enden bei etwa 16 pt */
  float hit0 = clamp((vCol.a - 0.95) / 1.1, 0.0, 1.0), kc = (0.95 + 0.35 * hit0) / max(vCol.a, 0.5);   /* Runde 51 (Pr\xFCfer r57: Anschlagkern als Fleck statt Stern, fast wei\xDF 3 pt \xFCber der Linie Teich 6 bis 11 pt gegen Thema 4 0,9, Mondnacht 6 bis 13 gegen Thema 6/7 4,2/9,2; eigene Ebenenpr\xFCfung: ohne Anschlagstern fast wei\xDF 0 bis 8 pt\xB2 statt 95 bis 155): Kern, runder Fleck und Hof wachsen beim frischen Anschlag nur noch um ein Drittel statt auf das Doppelte, der Blitz geht in die Strahlen */
  float rbw = uHalo < 0.3 ? 120.0 : (uHalo > 0.7 ? 85.0 : 30.0);   /* Runde 51: runder Lichtfleck in Teich und Mondnacht etwa halb so breit (er trug den breiten fast wei\xDFen Fleck) */
  float aR = ray * exp(-r * 2.6 / uRay) * 1.4 * uRay * cut, aB = exp(-r * r * rbw) * 1.3 * kc, a = aR + aB + exp(-q.y * q.y * 900.0) * exp(-abs(q.x) * 2.2) * 0.8;   /* Runde 50: aR = nur die Strahlen (f\xFCr den Blitz) */   /* Runde 6: Kristall und Mondnacht mit l\xE4ngeren Sternstrahlen (Referenzbilder 5 und 7) */
  /* Runde 6 (Video-Messlatte): wei\xDFgl\xFChender Kern, wo die Note die Taste trifft, sitzt knapp \xFCber der Linie */
  float hit = clamp((vCol.a - 0.95) / 1.1, 0.0, 1.0), fan = 0.0, fel = 1.0, fwr = 0.0;
  float qy = q.y + 0.12, hc = exp(-(q.x * q.x * mix(80.0, 70.0, hit) / ((uRay > 1.1 && uRay < 1.25) ? 2.3 : 1.0) * (uHalo < 0.45 ? (uHalo > 0.3 ? mix(0.8, 2.0, hit) : mix(1.9, 2.6, hit)) : 1.0) + qy * qy * mix(20.0, 15.0, hit)) * (uRay > 1.25 ? 2.1 : 1.0))   /* Runde 47 (Pr\xFCfer r53: Glut-Anschlag hell (L \xFCber 200) 3 pt \xFCber der Linie 13 bis 15 pt, Referenz Thema 3 18 bis 22, Vorschlag 4 pt breiter): Glut-Kern etwa ein Viertel breiter */   /* Runde 39 (Pr\xFCfer r45: fast wei\xDF 3 pt \xFCber der Linie, Glut frisch 13 bis 14,5 pt, Referenz Thema 3 bis 8,7; Teich 13 bis 20, Referenz Thema 4 bis 16,4): der frische Kern wird beim Anschlag schmaler statt breiter */   /* Runde 37 (Pr\xFCfer r43, fast wei\xDF 3 pt \xFCber der Linie: Glut Median 12,5 pt, Teich bis 32,5; Referenz Thema 3 3 bis 9, Thema 4 5 bis 16): Kern in Glut und Teich schmaler */   /* Runde 36 (Pr\xFCfer r42: Mondnacht-Kern 12 bis 16 pt, Referenz Thema 7 23 bis 29, Thema 6 12 bis 22): in Mondnacht breiter */   /* Runde 35 (Pr\xFCfer r41, eigene dichte Messung: Glut im Median 19 pt, beim frischen Anschlag bis 36 pt): der Kern w\xE4chst beim Anschlag kaum noch */   /* Runde 33 (Pr\xFCfer r39: 3 pt \xFCber der Linie 30 bis 37 pt wei\xDF, Referenz Thema 3 bis 5 16 bis 22 pt; eigene Ebenen-Pr\xFCfung: allein dieser Kern macht die Breite): Kern schmaler, Strahlen und F\xE4cher bleiben */   /* Runde 19 (Pr\xFCfer r25, Video: wei\xDFgl\xFChender Fleck etwa eine Tastenbreite und mehr): beim frischen Anschlag Kern rund 20 pt breit, danach wieder knapp */, hh = exp(-(q.x * q.x * (uHalo < 0.3 ? 55.0 : ((uRay > 1.1 && uRay < 1.25) ? 30.0 : 24.0)) + qy * qy * 10.0));   /* Runde 39 (Pr\xFCfer r45: gr\xFCner Teich-Hof L \xFCber 200 3 pt \xFCber der Linie 28 bis 42 pt, Referenz Thema 4 16 bis 19): Teich-Hof schmaler */   /* Runde 18 (Pr\xFCfer r24: heller Fleck 400 bis 570 pt\xB2 statt 90 bis 180 pt\xB2): Hof 40 % kleiner */
  float hcS = 0.0;   /* Runde 55 (Pr\xFCfer r61 A1: Teich-Anschlag wei\xDF, fast wei\xDF 3 pt \xFCber der Linie bei Einzeltreffern 22 bis 31 pt, Akkord C, E, A in teich_6 ein Block von 55 pt, Referenz Thema 4 h\xF6chstens 15, meist unter 5; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: ohne Notenebene, Stern, Linie und Funken 0 pt, ohne Stern, Linie und Funken noch 12,5 bis 13 pt, also ist der klingende Teich-Notenfu\xDF selbst \xFCber die ganze Breite fast wei\xDF): auch im Teich ist der wei\xDFe Kern ein runder Lichtpunkt wie in Glut und Mondnacht (Runde 54), die Sternform bleibt als Schein in Notenfarbe, die Haarstrahlen beginnen erst ab 5 bis 9 pt */
  { float fxp = q.x * vS.x * 0.5 / 1.3, fyp = -q.y * vS.y * 0.5 / 1.3;   /* in Punkten, y nach oben ab Linienmitte */
    float glc = (uHalo > 0.3 && uHalo < 0.45) ? 1.0 : 0.0; float wxc = uHalo > 0.7 ? 4.2 : (uRay > 1.25 ? 13.0 : (glc > 0.5 ? 8.0 : (uHalo < 0.3 ? 2.8 : 5.5))), wyc = uHalo > 0.7 ? 5.5 : (uRay > 1.25 ? 6.0 : (glc > 0.5 ? 6.0 : (uHalo < 0.3 ? 4.0 : 5.0)));   /* Runde 51 (Pr\xFCfer r57, Vorschlag Kern 3 bis 4 pt): Sternkern in Teich (5,0 auf 2,8) und Mondnacht (7,5 auf 4,2) schmaler */
    float stc = pow(abs(fxp) / wxc, 0.7) + pow(abs(fyp - 1.0) / wyc, 0.7); hc = exp(-stc * stc * 1.1);
    if (glc > 0.5 || uHalo > 0.7 || uHalo < 0.3) { hcS = hc; hc = exp(-(fxp * fxp + (fyp - 2.0) * (fyp - 2.0)) / 3.2); } }   /* Runde 54 (Pr\xFCfer r60 A2: Anschlagkern zu breit, fast wei\xDF 3 pt \xFCber der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 h\xF6chstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt wei\xDFer Kleckse mit Zacken; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen wei\xDF werden): in Glut und Mondnacht ist der wei\xDFe Kern ein runder Lichtpunkt (etwa 2 pt Halbmesser, Mitte 2 pt \xFCber der Linie), die bisherige Sternform bleibt als Schein in Notenfarbe */   /* Runde 49 (Pr\xFCfer r55: Anschlag als wei\xDFer Block mit flacher Oberkante, fast wei\xDF bei 1/3/5/7/9 pt \xFCber der Linie Glut 17/12,5/12,5/12/9,5 pt, Mondnacht 31,5/23,5/22,5/22/20; Referenz Thema 3 15/5/1,4/1,4/0, Thema 5 27/10/6/2/2, Thema 7 23/20/13/4/2): der Kern ist jetzt ein spitzer Stern (Sternkurve statt Ellipse), breit an der Linie und nach oben spitz auslaufend; Glut am spitzesten, Mondnacht am breitesten */
  /* Runde 18 (Pr\xFCfer r24, Referenzbilder 3 und 5, Video): beim frischen Anschlag ein F\xE4cher aus feinen Funkenlinien, 15 bis 25 pt nach oben */
  float hitF = max(hit, uRay > 1.25 ? 0.6 : (uRay > 1.1 ? 0.6 : 0.0));   /* Runde 51 (Pr\xFCfer r57: Thema 5 und 7 zeigen feine Strahlen um 15 pt): Mondnacht klingend 0,6 statt 0,45 */   /* Runde 48 (Referenz Thema 5 und 7: auch eine klingende Note tr\xE4gt an der Linie einen kleinen wei\xDFen Kern mit feinen Haarstrahlen, nicht nur der frische Anschlag): in Kristall und Mondnacht bleibt der Stern leiser stehen und funkelt langsam */
  if (hitF > 0.02) {
    vec2 fp = vec2(q.x * vS.x, -qy * vS.y) * 0.5 / 1.3;   /* in Punkten, y nach oben */
    float sd = floor(uTime * (hit > 0.02 ? 7.0 : 3.0));
    /* Runde 38 (Spezifikation 1.5: Anschlag als Stern mit 12 bis 16 feinen Strahlen und hellem Kern; Pr\xFCfer r44: Strahlenkrone statt Haarstrahlen): 14 Haarstrahlen rundum, etwa 1 pt breit, 8 bis 16 pt lang, nach unten leiser */
    bool lg = uHalo < 0.3 || uHalo > 0.7; float nr = lg ? 12.0 : 14.0, ofs = lg ? 0.5 : 0.0;   /* Runde 51 (Pr\xFCfer r57: Licht in 6 bis 8 lange Haarstrahlen verlagern): Teich und Mondnacht 12 Strahlen um eine halbe Teilung gedreht, also 6 obere bei 15, 45 und 75 Grad, 11 bis 20 pt lang */
    float rp = length(fp), an2 = atan(fp.x, fp.y), stp = 6.2831853 / nr, kr = floor(an2 / stp + 0.5 - ofs) + ofs, dang = an2 - kr * stp;
    float dd = abs(sin(dang)) * rp, rl = lg ? 11.0 + 9.0 * fh1(kr + 3.0 + sd * 0.37) : (8.0 + 8.0 * fh1(kr + 3.0 + sd * 0.37)) * (uRay > 1.25 ? 1.5 : 1.0);
    fel = smoothstep(0.35, 0.62, abs(fp.y) / max(rp, 0.001));   /* Runde 40 (Pr\xFCfer r46: frischer Glut-Kern fast wei\xDF 6,5 bis 12,5 pt, weil die flachen Strahlen direkt an der Linie wei\xDF sind): Strahlen unter etwa 30 Grad leiser und in Notenfarbe */
    fan = exp(-dd * dd * 3.5) * exp(-rp / rl) * ((uHalo > 0.3 && uHalo < 0.45) || uHalo > 0.7 || uHalo < 0.3 ? smoothstep(5.0, 9.0, rp) : smoothstep(3.0, 7.0, rp)) * (fp.y > 0.0 ? 1.0 : 0.35) * (0.6 + 0.4 * fh1(kr + 11.0 + sd)) * (uRay > 1.25 ? 2.3 : (lg ? 1.9 : 1.5)) * mix(0.3, 1.0, fel);
    fan *= hitF * cut;
    fwr = smoothstep(9.0, 13.0, rp) * smoothstep(0.55, 0.8, abs(fp.y) / max(rp, 0.001));   /* Runde 54 (Pr\xFCfer r60 A2): in Glut und Mondnacht beginnen die Haarstrahlen erst ab etwa 5 bis 9 pt, so bleiben um den Lichtpunkt keine wei\xDFen Zacken, das Licht sitzt in den langen Strahlen */   /* Runde 50 (Pr\xFCfer r56: zu wenig Spitzlicht, aber kein wei\xDFer Block): wei\xDF aufgl\xFChen d\xFCrfen nur die steilen Haarstrahlen ab etwa 11 pt Abstand (mit 7 pt und allen Winkeln wurde der frische Kristall-Kern 16 pt breit fast wei\xDF) */
  }   /* Runde 14 (Pr\xFCfer r19: heller Hof 43 bis 60 pt statt 22 bis 30 pt): wei\xDFer Kern nur noch eine Tastenbreite, Hof etwa zwei Tastenbreiten in voller Notenfarbe */   /* Runde 9 (Pr\xFCfer r13, Video): wei\xDFer Kontakt etwa 1,5 Tasten breit, Hof in Notenfarbe */   /* etwa eine Tastenbreite wei\xDF, schmaler Lichthof in Notenfarbe (breiter gab milchigen Schleier) */
  /* Runde 35 (Pr\xFCfer r41, Referenz Thema 5: Lichtstern mit feinen Strahlen statt Flammenzunge): in Kristall und etwas leiser in Mondnacht ein scharfes Sternkreuz aus vier d\xFCnnen Strahlen und kurzen Schr\xE4gstrahlen, beim frischen Anschlag l\xE4nger */
  float kst = uRay > 1.25 ? 1.0 : (uRay > 1.1 ? 0.8 : 0.0);
  if (kst > 0.0) { float sl = mix(3.2, 2.2, hit), d1 = (q.x + qy) * 0.7071, d2 = (q.x - qy) * 0.7071;
    a += kst * (exp(-q.x * q.x * 700.0) * exp(-abs(qy) * sl) * 1.1 + exp(-qy * qy * 900.0) * exp(-abs(q.x) * sl * 1.3) * 0.55 + (exp(-d2 * d2 * 1100.0) * exp(-abs(d1) * 6.5) + exp(-d1 * d1 * 1100.0) * exp(-abs(d2) * 6.5)) * 0.4) * (0.55 + 0.45 * hit) * cut * (uRay > 1.25 ? 1.6 : 1.0); }   /* Runde 48 (Pr\xFCfer r54: Kristall-Anschlag als wei\xDFer Klumpen, fast wei\xDF 152 bis 164 pt\xB2 auf 15 bis 18 pt, Referenz Thema 5 33 bis 65 pt\xB2 auf 29 bis 32 pt, keine Haarstrahlen erkennbar): Kern halb so gro\xDF und farbiger, Sternstrahlen kr\xE4ftiger */
  /* Runde 50 (Pr\xFCfer r56: zu wenig Spitzlicht, L \xFCber 220 auf der B\xFChne 0,17 bis 0,48 % gegen Referenzen 0,48 bis 2,24 %; der spitze Sternkern aus Runde 49 bleibt): beim frischen Anschlag etwa 0,1 s ein wei\xDFer Blitz, eine feine Lichtnadel ab 5 bis 8 pt nach oben (unter 1 pt breit) und wei\xDF aufgl\xFChende Strahlen; der Kern selbst wird dabei nicht breiter */
  float fla = smoothstep(0.3, 0.85, hit), ndl = 0.0;
  if (fla > 0.01) { float nx = q.x * vS.x * 0.5 / 1.3, ny = -qy * vS.y * 0.5 / 1.3;
    ndl = fla * exp(-nx * nx / 0.25) * smoothstep(5.0, 8.0, ny) * exp(-max(ny - 6.5, 0.0) / (uRay > 1.1 ? 12.0 : 9.0)) * cut; }
  vec3 col = mix(vCol.rgb, vec3(1.0), 0.1) * a + (vec3(1.0) - vCol.rgb) * 0.5 * fla * aR * smoothstep(0.25, 0.6, r) + mix(vCol.rgb, vec3(1.0), uRay > 1.25 ? 0.8 : 0.92) * hc * (uHalo < 0.3 ? 2.2 : (uRay > 1.25 ? mix(3.4, 2.6, hit) : 3.0)) * kc + vCol.rgb * hcS * 0.8 * kc + vCol.rgb * hh * uHalo * kc + mix(vCol.rgb, vec3(1.0), mix(mix(0.12, 0.5, fel), 0.75, fla * fwr)) * fan * ((uHalo > 0.3 && uHalo < 0.45) || uHalo > 0.7 ? 4.2 : 3.0) + vec3(1.0) * ndl * 1.2;   /* Runde 50: Blitz f\xE4rbt nur die Strahlen au\xDFerhalb des Kerns wei\xDF (erste Fassung machte bei 3 bis 7 pt einen 17 pt breiten wei\xDFen Fleck) */   /* Runde 12 (Pr\xFCfer r17: Schein pastellig): Strahlen und Hof in Notenfarbe, wei\xDF nur der Kern */   /* Runde 7: ohne Bloom etwas hei\xDFer im Kern */
  gl_FragColor = vec4(col * vCol.a * win, 0.0);   /* Runde 54 (Pr\xFCfer r60 A2: Anschlagkern zu breit, fast wei\xDF 3 pt \xFCber der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 h\xF6chstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt wei\xDFer Kleckse mit Zacken; eigene Ebenenpr\xFCfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen wei\xDF werden): Sternform als Schein in Notenfarbe (0,8), das Licht geht in die Haarstrahlen (Glut und Mondnacht 3,0 auf 4,2) */
}`;function Vf(){let n=Math.ceil(Pr.length/4),r=document.createElement("canvas");r.width=512,r.height=64*n;let s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.textAlign="center",s.textBaseline="alphabetic",s.font="600 44px Outfit, Schibsted, system-ui",s.lineJoin="round",Pr.forEach((o,l)=>{let c=l%4*128+64,u=Math.floor(l/4)*64+48;s.globalCompositeOperation="source-over",s.strokeStyle="#ff0000",s.lineWidth=3.5,s.strokeText(o,c,u),s.globalCompositeOperation="lighter",s.fillStyle="#00ff00",s.fillText(o,c,u),Yf[l]=(s.measureText(o).width+3.5)/44}),s.globalCompositeOperation="source-over";let a=new os(r);a.minFilter=tn,a.magFilter=vt,a.generateMipmaps=!0,a.anisotropy=4,a.flipY=!1,W.label&&(W.label.u.uAtlas.value&&W.label.u.uAtlas.value.dispose(),W.label.u.uAtlas.value=a,W.label.rows=n),Xf=!0}function Wf(){if(!W.labelS)return;let i=128,e=64,t=4,n=Math.ceil(Pr.length/t),r=document.createElement("canvas");r.width=i*t,r.height=e*n;let s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.textAlign="center",s.textBaseline="alphabetic",s.font="600 46px Playfair, Cormorant, Georgia, serif",s.lineJoin="round",Pr.forEach((o,l)=>{let c=l%t*i+i/2,u=Math.floor(l/t)*e+48;s.globalCompositeOperation="source-over",s.filter="blur(4px)",s.strokeStyle="#ff0000",s.lineWidth=8,s.strokeText(o,c,u),s.filter="none",s.globalCompositeOperation="lighter",s.fillStyle="#00ff00",s.fillText(o,c,u),jf[l]=(s.measureText(o).width+2)/46*(46/44)}),s.globalCompositeOperation="source-over";let a=new os(r);a.minFilter=tn,a.magFilter=vt,a.generateMipmaps=!0,a.anisotropy=4,a.flipY=!1,W.labelS.u.uAtlas.value&&W.labelS.u.uAtlas.value.dispose(),W.labelS.u.uAtlas.value=a,W.labelS.rows=n,Zf=!0}function O1(i,e,t,n,r,s,a){if(!W.labelS||(Zf||(Wf(),document.fonts&&document.fonts.load&&document.fonts.load("600 46px Playfair").then(Wf,()=>{})),Ze.labelS>=He.label))return;let o=W.labelS.rows||6,l=Ze.labelS++,c=W.labelS.A,u=n/44,h=128*u,d=64*u,f=c.aRect.array,g=c.aUv.array,x=c.aCol.array,m=c.aOut.array,p=l*4;f[p]=e-h/2,f[p+1]=t-48*u,f[p+2]=h,f[p+3]=d,g[p]=i%4/4,g[p+1]=Math.floor(i/4)/o,g[p+2]=.25,g[p+3]=1/o,x[p]=r[0]/255,x[p+1]=r[1]/255,x[p+2]=r[2]/255,x[p+3]=s,a=a||r,m[l*3]=a[0]/255,m[l*3+1]=a[1]/255,m[l*3+2]=a[2]/255}function G1(i,e){return jf[i]*e}function H1(){try{let i=[];Bi.traverse(e=>{e.visible||(i.push(e),e.visible=!0)}),lt.compile(Bi,Cn),lt.compile(ui,Cn),i.forEach(e=>{e.visible=!1}),yt&&yt.warm(lt),lt.setSize(4,4,!1),Di.setSize(4,4),zn.setSize(4,4),zn.render(),Di.render(),rn=-1}catch{}}function V1(i){try{lt=new _l({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",premultipliedAlpha:!0,stencil:!1})}catch{return!1}lt.outputColorSpace=Qt,lt.toneMapping=Nn,lt.autoClear=!0,Bi=new Yi,ui=new Yi,Cn=new Rn(0,1,0,1,-10,10);let e={uAct:{value:new Float32Array(64)},uActCol:{value:new Float32Array(48)},uActN:{value:0}},t=()=>({value:[0,0,0]}),n=Object.assign({uPort:{value:0},uV2:{value:0},uNb:{value:new Float32Array(32)},uSw:{value:0},uKw:{value:0},uC4:{value:0},uArt:{value:null},uArtMix:{value:0},uArtA:{value:1e3/900},uLR:{value:0},uKi:{value:0},uBgV:{value:new O},uMoon:{value:new O(.74,.1667,1)},uPad:{value:0},uRes:{value:new Ce},uKeyTop:{value:0},uKeyBot:{value:0},uTime:{value:0},uFx:{value:1},uScene:{value:0},uEnergy:{value:.5},uFloor:{value:0},uRefl:{value:1},uBgTop:t(),uBgBot:t(),uUi:t(),uSp:t(),uBed0:t(),uBed1:t(),uL:t(),uR:t()},e);Et("bg",1,[["aRect",4]],On,g1,n,0),W.bg.mesh.material.transparent=!1,Et("stars",1,[["aRect",4]],On,R1,{uPad:{value:0},uTime:{value:0},uK:{value:0},uMote:{value:0},uNeb:{value:0},uKT:{value:1},uW:{value:1},uTint:t(),uL:t(),uR:t()},.2,null,{blending:At}),Et("grid",He.grid,[["aRect",4],["aA",1]],v1,x1,{uPad:{value:0}},1),Et("veil",He.veil,[["aRect",4],["aCol",3],["aInfo",4]],T1,A1,{uPad:{value:0},uTime:{value:0},uGain:{value:1}},1.2,null,{blending:At}),Et("note",He.note,[["aRect",4],["aCol",3],["aInfo",4]],Qu,Bf,{uPad:{value:Un},uV2:{value:0},uKG:{value:0},uCl:{value:0},uTime:{value:0},uFx:{value:1},uBloom:{value:0},uStyle:{value:0},uFogY:{value:0},uSoft:{value:1},uNG:{value:0},uLR:{value:0},uNT:{value:0},uLS:{value:0},uSB:{value:0},uFS:{value:0},uNS:{value:0},uNSt:{value:null}},2),W.note.mesh.material.uniforms=Object.assign({},W.note.u,{uPad:{value:1}});let r=new ut({vertexShader:Qu,fragmentShader:Bf,uniforms:W.note.u,defines:{GLOW:1},transparent:!0,depthTest:!1,depthWrite:!1,side:en,blending:At});r.premultipliedAlpha=!0;let s=new xt(W.note.g,r);s.frustumCulled=!1,s.renderOrder=1.5,Bi.add(s),W.noteGlow={mesh:s};let a={uKT:{value:0},uKB:{value:0},uSq:{value:.6},uPadR:{value:10},uTime:{value:0},uOn:{value:0},uFade:{value:50},uCl:{value:0},uWob:{value:1}},o=new ut({vertexShader:b1,fragmentShader:y1,uniforms:a,transparent:!0,depthTest:!1,depthWrite:!1,side:en,blending:At});o.premultipliedAlpha=!0;let l=new xt(W.note.g,o);l.frustumCulled=!1,l.renderOrder=.5,Bi.add(l),W.nrefl={mesh:l,u:a},Et("arc",He.arc,[["aRect",4],["aCol",4]],zf,S1,{uPad:{value:0}},2.5,null,{blending:At}),Et("badge",He.label,[["aRect",4],["aCol",4]],zf,_1,{uPad:{value:0}},2.9,ui),Et("label",He.label,[["aRect",4],["aUv",4],["aCol",4],["aOut",3]],Df,Uf,{uAtlas:{value:null}},3,ui),Et("labelS",He.label,[["aRect",4],["aUv",4],["aCol",4],["aOut",3]],Df,Uf,{uAtlas:{value:null}},3.01,ui);let c={uPad:{value:0},uTime:{value:0},uBloom:{value:0},uLum:{value:1},uW0:t(),uW1:t(),uW2:t(),uW3:t(),uB0:t(),uB1:t(),uB2:t()};Et("keyW",He.key,[["aRect",4],["aK",4],["aCol",3]],Of,Gf,c,4),Et("shade",1,[["aRect",4]],On,M1,{uPad:{value:0}},5),Et("keyB",He.key,[["aRect",4],["aK",4],["aCol",3]],Of,Gf,c,6);let u=Object.assign({uNoFl:{value:0},uPad:{value:0},uTime:{value:0},uSweep:{value:9},uScene:{value:0},uFz:{value:4},uGlowH:{value:30},uFx:{value:1},uUi:t(),uMid:t(),uLc:t(),uRc:t()},e);Et("line",1,[["aRect",4]],On,w1,u,7),Et("beam",16,[["aRect",4],["aCol",4]],Ts,I1,{uPad:{value:0},uTime:{value:0}},1.3,null,{blending:At}),Et("tail",He.note,[["aRect",4],["aCol",4]],Ts,P1,{uPad:{value:0},uNT:{value:0},uLS:{value:0}},1.9,null,{blending:At}),Et("kglow",16,[["aRect",4],["aCol",4]],Ts,k1,{uPad:{value:0},uKH:{value:60},uGain:{value:1},uTime:{value:0},uTilt:{value:0}},6.5,null,{blending:At}),Et("flare",16,[["aRect",4],["aCol",4]],U1,z1,{uPad:{value:0},uRay:{value:1},uTime:{value:0},uHalo:{value:.6}},8.5,null,{blending:At}),Et("hstar",16,[["aRect",4],["aCol",4]],Ts,F1,{uPad:{value:0}},8.6,null,{blending:At}),Et("cstar",16,[["aRect",4],["aCol",4],["aInfo",4]],Hf,N1,{uPad:{value:0},uTime:{value:0},uRay:{value:1},uHF:{value:0},uSB:{value:0},uFS:{value:0},uV2:{value:0}},2.95,ui,{blending:At}),Et("wetv",1,[["aRect",4],["aCol",4]],Ts,B1,{uPad:{value:0},uTime:{value:0},uN:{value:0},uCl:{value:0},uV2:{value:0},uCL:{value:new Float32Array([1,.5,.2])},uCR:{value:new Float32Array([.3,.5,1])}},2.4,ui),Et("wet",16,[["aRect",4],["aCol",4]],Ts,D1,{uPad:{value:0},uTime:{value:0},uN:{value:0}},2.45,ui,{blending:At}),Et("dust",16,[["aRect",4],["aCol",4],["aInfo",4]],Hf,E1,{uPad:{value:0},uTime:{value:0},uStyle:{value:0}},8.6,null,{blending:At}),Et("spark",He.spark,[["aP",4],["aV",4],["aCol",4]],C1,L1,{uBl:{value:0},uKS:{value:0}},9,null,{blending:At}),W.act=e,zn=new Ma(lt),zn.renderToScreen=!1,zn.addPass(new wa(Bi,Cn)),Ca=new Ss(new Ce(256,256),1.25,0,.32),Ca.compositeMaterial.uniforms.bloomFactors.value=$u.slice(),zn.addPass(Ca),Di=new Ma(lt),Di.addPass(new wa(Bi,Cn));let h=new _s({uniforms:{tDiffuse:{value:null},tBloom:{value:null},uK:{value:1.15}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse, tBloom; uniform float uK; varying vec2 vUv; void main(){ vec4 b = texture2D(tDiffuse, vUv); vec3 g = texture2D(tBloom, vUv).rgb; vec3 c = b.rgb + g * uK; float m = max(c.r, max(c.g, c.b)); if (m > 1.0) { float mn = min(c.r, min(c.g, c.b)); c = mix(c / m, vec3(1.0), max(clamp((m - 1.5) * 0.3, 0.0, 0.35), smoothstep(1.6, 2.8, mn))); } gl_FragColor = vec4(c, 1.0); }"},"tDiffuse");return h.uniforms.tBloom.value=zn.renderTarget2.texture,W.mix=h,W.bf={std:$u,glut:qf,skG:!1},Di.addPass(h),yt=new Pl(lt),yt.deck.link(W.keyW,W.keyB),h.renderToScreen=!0,W.handPass={enabled:!1},Vf(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(Vf),H1(),Ul=!0,!0}var nr={w:0,b:0};function W1(i,e,t,n,r,s){if(Ze.badge>=He.label)return;let a=Ze.badge++,o=W.badge.A,l=o.aRect.array,c=o.aCol.array,u=a*4;l[u]=i-3,l[u+1]=e-3,l[u+2]=t+6,l[u+3]=n+6,c[u]=r[0]/255,c[u+1]=r[1]/255,c[u+2]=r[2]/255,c[u+3]=s}function K1(){Ze.labelS=0,Ze.badge=0,Ze.note=0,Ze.tail=0,Ze.key=0,Ze.grid=0,Ze.label=0,Ze.arc=0,Ze.veil=0,nr.w=0,nr.b=0,yt&&yt.begin()}function q1(i,e,t,n,r){if(Ze.grid>=He.grid)return;let s=Ze.grid++,a=W.grid.A,o=a.aRect.array;o[s*4]=i,o[s*4+1]=e,o[s*4+2]=t,o[s*4+3]=n,a.aA.array[s]=r}var Lr=!1,Jf=!1,La=!1,Bl=!1,kl=!1,Dl=!1,Fl=null;function X1(i){if(i===Dl)return;if(Dl=i,!Fl){let t=(n,r,s)=>{let a=new ut(Object.assign({vertexShader:Qu,fragmentShader:n,uniforms:Object.assign({},W.note.u,{uPad:{value:r}}),transparent:!0,depthTest:!1,depthWrite:!1,side:en},s));return a.premultipliedAlpha=!0,a};Fl={alt:[W.note.mesh.material,W.noteGlow.mesh.material],neu:[t(If,1),t(kf,Un,{blending:At})]}}let e=i?Fl.neu:Fl.alt;W.note.mesh.material=e[0],W.noteGlow.mesh.material=e[1]}function Y1(i,e,t,n,r,s){if(Ze.tail>=He.note||n<4)return;let a=Ze.tail++*4,o=W.tail.A,l=o.aRect.array,c=o.aCol.array;l[a]=i,l[a+1]=e-n,l[a+2]=t,l[a+3]=n,c[a]=r[0]/255,c[a+1]=r[1]/255,c[a+2]=r[2]/255,c[a+3]=s}function j1(i,e,t,n,r,s,a,o,l,c){if(Ze.note>=He.note)return;let u=Ze.note++,h=W.note.A,d=h.aRect.array,f=h.aCol.array,g=h.aInfo.array;if(d[u*4]=i,d[u*4+1]=e,d[u*4+2]=t,d[u*4+3]=n,f[u*3]=r[0]/255,f[u*3+1]=r[1]/255,f[u*3+2]=r[2]/255,g[u*4]=(s?1:0)+2*(c||0),g[u*4+1]=a?1:0,g[u*4+2]=o?1:0,g[u*4+3]=l+i*.0137%1,!a&&!Dl&&Ze.tail<He.note){let x=t*(Lr?La?14:10.5:jn.col?6.5:3.6),m=W.note.u.uFogY.value||0,p=Ze.tail*4,y=W.tail.A,S=(Lr?La?1:tr.on?1.1:.85:jn.col?.72:.5)*Math.min(1,Math.max(0,(e-m)/x)),M=Lr?Math.min(n*.45,t*1.2):0;S>.01&&(y.aRect.array[p]=i-t*.3,y.aRect.array[p+1]=e-x,y.aRect.array[p+2]=t*1.6,y.aRect.array[p+3]=x+2+M,y.aCol.array[p]=r[0]/255,y.aCol.array[p+1]=r[1]/255,y.aCol.array[p+2]=r[2]/255,y.aCol.array[p+3]=S*(s?.85:1),Ze.tail++)}}function Z1(i,e,t,n,r,s,a){if(Ze.label>=He.label||!Xf)return;let o=W.label.rows||6,l=Ze.label++,c=W.label.A,u=n/44,h=128*u,d=64*u,f=c.aRect.array,g=c.aUv.array,x=c.aCol.array,m=c.aOut.array,p=l*4;f[p]=e-h/2,f[p+1]=t-48*u,f[p+2]=h,f[p+3]=d,g[p]=i%4/4,g[p+1]=Math.floor(i/4)/o,g[p+2]=.25,g[p+3]=1/o,x[p]=r[0]/255,x[p+1]=r[1]/255,x[p+2]=r[2]/255,x[p+3]=s,a=a||r,m[l*3]=a[0]/255,m[l*3+1]=a[1]/255,m[l*3+2]=a[2]/255}function J1(i,e){return Yf[i]*e}function $1(i,e,t,n,r,s){if(Ze.arc>=He.arc)return;let a=Ze.arc++,o=W.arc.A,l=o.aRect.array,c=o.aCol.array,u=a*4;l[u]=i,l[u+1]=t-n,l[u+2]=e-i,l[u+3]=n+3,c[u]=r[0]/255,c[u+1]=r[1]/255,c[u+2]=r[2]/255,c[u+3]=s}function Q1(i,e,t,n,r,s,a,o){if(Ze.veil>=He.veil)return;let l=Ze.veil++,c=W.veil.A,u=c.aRect.array,h=c.aCol.array,d=c.aInfo.array,f=l*4;u[f]=i-t/2,u[f+1]=e-n,u[f+2]=t,u[f+3]=n,h[l*3]=r[0]/255,h[l*3+1]=r[1]/255,h[l*3+2]=r[2]/255,d[f]=s,d[f+1]=a,d[f+2]=o,d[f+3]=0}function eb(i,e,t,n,r,s,a,o,l){let c=r?W.keyB:W.keyW,u=r?"b":"w";if(nr[u]>=He.key)return;let h=nr[u]++,d=c.A.aRect.array,f=c.A.aK.array,g=c.A.aCol.array,x=h*4;d[x]=i,d[x+1]=e,d[x+2]=t,d[x+3]=n,f[x]=r?1:0,f[x+1]=s,f[x+2]=o||0,f[x+3]=l==null?s:Math.max(s,l),g[h*3]=a[0]/255,g[h*3+1]=a[1]/255,g[h*3+2]=a[2]/255}var ne={n:He.spark,x:new Float32Array(He.spark),y:new Float32Array(He.spark),vx:new Float32Array(He.spark),vy:new Float32Array(He.spark),life:new Float32Array(He.spark),max:new Float32Array(He.spark),sz:new Float32Array(He.spark),kind:new Float32Array(He.spark),g:new Float32Array(He.spark),r:new Float32Array(He.spark),gg:new Float32Array(He.spark),b:new Float32Array(He.spark),next:0,live:0,dr:new Float32Array(He.spark),ht:new Float32Array(He.spark),oy:new Float32Array(He.spark),dl:new Float32Array(He.spark),ri:new Float32Array(He.spark)},Mt={part:!0,veil:!0,refl:!0,bgm:!0,bloom:!0,rm:!1},Cr={key:1,halo:1,soft:1},jn={col:!1,star:!1,wet:!1},Ni={on:!1};ne.hz=new Float32Array(He.spark);ne.sk=new Float32Array(He.spark);function Ln(i,e,t,n,r,s,a,o,l,c,u){if((!Mt.part||Mt.rm)&&(a===0||a===2)&&!(Mt.rm&&Mt.part&&Math.random()<.3))return-1;let h=-1;for(let d=0;d<ne.n;d++){let f=(ne.next+d)%ne.n;if(ne.life[f]<=0){h=f;break}}if(h<0){h=ne.next;for(let d=0;d<ne.n;d++){let f=(ne.next+d)%ne.n;if(ne.kind[f]!==4){h=f;break}}}return ne.next=(h+1)%ne.n,ne.x[h]=i,ne.y[h]=e,ne.vx[h]=t,ne.vy[h]=n,ne.life[h]=r,ne.max[h]=r,ne.sz[h]=s,ne.kind[h]=a,ne.g[h]=l,ne.r[h]=o[0]/255,ne.gg[h]=o[1]/255,ne.b[h]=o[2]/255,ne.dr[h]=c||0,ne.ht[h]=u||0,ne.oy[h]=e,ne.dl[h]=0,ne.sk[h]=0,ne.hz[h]=0,h}var eh=!1,Je=0;function tb(i,e,t,n,r,s,a,o,l){if(!Ul||!r)return;th=e;let c=Math.max(.6,Math.min(1.7,n/22)),u=a??.6,h=l?2.2:1,d=Je>2.5&&Je<3.5,f=(Ni.on?Math.min(n,16):n)*(Bl?.45:1);if(Ln(i,e,0,0,s?.4:.26,f*(s?1.7:1.15)*h*(d?.33:1),1,t,0),d||Ln(i,e,0,0,s?.75:.45,f*(s?1.4:.8)*h,3,t,0),Jf&&Je>.5&&Je<1.5){let _=Je<1.5,F=_?[190,222,255]:[255,255,255],L=_?.7:.75;t=[t[0]+(F[0]-t[0])*L,t[1]+(F[1]-t[1])*L,t[2]+(F[2]-t[2])*L]}let g=0;if(d){for(let _=0;_<ne.n;_++)if(ne.life[_]>0&&ne.kind[_]===4&&ne.ri[_]===0){let F=ne.max[_]-ne.life[_],L=Math.abs(ne.x[_]-i);(F<.4&&L<30||F<.15&&L<48)&&(g=1)}}if(d&&!g)for(let _=0,F=Mt.rm?1:r>=2?3:2;_<F;_++){let L=_,P=Ln(i,e-6.5,0,0,L*.04+1.6,27.9*(1-.29*L)*(o?.92:1),4,t,0);P>=0&&(ne.dl[P]=L*.04,ne.ri[P]=L)}let x=Je>1.5&&Je<2.5,m=[[255,179,71],[255,214,140],[255,230,160]],p=Je>.5&&Je<1.5||Je>2.5&&Je<3.5?1.35:1,y=Je>.5&&Je<1.5,S=Je>2.5&&Je<3.5,M=y?.55:x||S?.8:1,T=(r>=3?1:r===2?.5:.25)*(.55+.7*u)*(s?.6:o?1.3:1)*(l?3:1)*(eh?.5:1),R=Math.round(T*(x?100:y?34:S?12:10)),v=Math.round(T*(x?8:y?6:S?4:2));for(let _=0;_<R;_++){let F=-Math.PI/2+(Math.random()-.5)*(S?s?2.2:1.9:x?2.7:s?2.6:2.3),L=(70+Math.random()*90)*(s?.75:o?1.15:1)*(l?1.4:1)*(y?.62:Je>3.5?.6:1),P=x?_%3!==0:y&&_%4===0,k=P?x?1.25:1.15:1,C=Ln(i+(Math.random()-.5)*n*.4,e,Math.cos(F)*L*k,Math.sin(F)*L*k,S?.25+Math.random()*.35:P?x?.45+Math.random()*.35:.3+Math.random()*.3:x?.5+Math.random()*.4:.4+Math.random()*.5,(S?1.2+Math.random()*.5:1+Math.random()*.45)*Math.max(c,.75)*(y?1.1:p)*(x?.75:1),0,x?m[_%3]:t,x?-26:-12,P?x?1:1.3:x?1.6+Math.random()*.8:2+Math.random()*1,x?.75:.9);C>=0&&x&&(ne.hz[C]=10),C>=0&&P&&(ne.sk[C]=1)}for(let _=0;_<v;_++){let F=-Math.PI/2+(Math.random()-.5)*(s?2.2:1.9),L=(90+Math.random()*140)*(s?.7:o?1.3:1)*(l?1.6:1)*M;Ln(i+(Math.random()-.5)*n*.5,e,Math.cos(F)*L,Math.sin(F)*L,.4+Math.random()*.8,(o?.72:.8+Math.random()*.6)*c*p,0,x&&Math.random()<.8?m[_%3]:t,-20,1.2,0)}if(r>=2)for(let _=0,F=2;_<F;_++){let L=-Math.PI/2+(_/(F-1)-.5)*2+(Math.random()-.5)*.5,P=40+Math.random()*50;Ln(i,e-1,Math.cos(L)*P,Math.sin(L)*P,.25+Math.random()*.3,(1.2+Math.random()*.8)*c,0,t,160)}if(r>=3)for(let _=0;_<1;_++)Ln(i+(Math.random()-.5)*n*2.2,e-Math.random()*n*1.5,(Math.random()-.5)*36,-30-Math.random()*60,1+Math.random()*1.2,(1.2+Math.random()*1.6)*c,2,x&&Math.random()<.7?m[_%3]:t,-12);if(jn.star&&r>=2){let _=Math.round((r>=3?30:14)*(.7+.5*u)*(l?1.5:1)*(x?.5:1)*(eh?.35:1));for(let F=0;F<_;F++){let L=-Math.PI/2+(Math.random()-.5)*1.4,P=200+Math.random()*180,k=Ln(i+(Math.random()-.5)*n*.5,e-1,Math.cos(L)*P,Math.sin(L)*P,.35+Math.random()*.3,(1+Math.random()*.6)*Math.max(c,.8),0,x?m[F%3]:t,160,2.6,.9);k>=0&&F%2===0&&(ne.sk[k]=1)}}}function nb(i,e,t,n,r,s){if(!Ul||!s)return;let a=s>=3?3:s===2?2:1,o=Math.max(.6,Math.min(1.7,n/22));for(let l=0;l<a;l++)Ln(i+(Math.random()-.5)*n*.8,e-Math.random()*r,(Math.random()-.5)*30,-15-Math.random()*50,.6+Math.random()*.7,(1.6+Math.random()*2)*o,2,t,-20)}function ib(i){let e=W.spark.A,t=e.aP.array,n=e.aV.array,r=e.aCol.array,s=[];for(let o=0;o<ne.n;o++)ne.life[o]>0&&ne.kind[o]===4&&ne.ri[o]===0&&s.push(ne.x[o],Math.max(0,1-(ne.max[o]-ne.life[o])/1.6));let a=0;for(let o=0;o<ne.n;o++){if(ne.life[o]<=0||(ne.life[o]-=i,ne.life[o]<=0))continue;if(ne.vy[o]+=ne.g[o]*i,ne.vx[o]*=1-i*.8,ne.dr[o]>0){let m=Math.exp(-ne.dr[o]*i);ne.vx[o]*=m,ne.vy[o]*=m}ne.x[o]+=ne.vx[o]*i,ne.y[o]+=ne.vy[o]*i;let l=ne.life[o]/ne.max[o],c=ne.kind[o],u=a*4,h=ne.sz[o],d=Math.min(1,l*(ne.ht[o]>0?3.2:1.8));if(c===1)h*=.6+.6*(1-l),d=l*l;else if(c===3)h*=.6+1.6*(1-l),d=l*.9;else if(c===2)d=Math.sin(l*Math.PI)*.9;else if(c===4){let m=ne.max[o]-ne.life[o],p=ne.dl[o],y=Math.max(0,Math.min(1,(m-p)/Math.max(.05,ne.max[o]-p)));{let S=Math.max(0,m-p);h*=.55+.45*Math.pow(Math.min(1,S/.6),.5),d=m<p?0:Math.min(1,S/.1)*(1-.3*Math.min(1,S/1.2))*(1-Math.max(0,Math.min(1,(S-1.25)/.3)))*(1-.12*(3-ne.ri[o]));let M=Math.max(0,1-m/1.6),T=0;for(let R=0;R<s.length;R+=2){let v=Math.abs(s[R]-ne.x[o]);v<.5||s[R+1]<=M+.02||(T=Math.max(T,Math.min(1,(1-s[R+1])*1.6/.15)*Math.min(1,Math.max(0,(56-v)/20))))}d*=1-T}}let f=c===0&&ne.g[o]<=0?Math.min(1,Math.max(0,(ne.oy[o]-ne.y[o])/(ne.hz[o]||7))):1;c===0&&(d*=ne.hz[o]>0?f*f:.12+.88*f),t[u]=ne.x[o],t[u+1]=ne.y[o],t[u+2]=h,t[u+3]=c;let g=Math.hypot(ne.vx[o],ne.vy[o]);n[u]=ne.vx[o],n[u+1]=ne.vy[o],n[u+2]=c===0?ne.sk[o]>0?10+Math.min(4.5,1.6+g*.025):1+Math.min(2,g*.011):1;let x=c===0?ne.ht[o]*Math.min(1,Math.max(0,(ne.oy[o]-ne.y[o]-8)/6))*Math.min(1,l*2.8):0;if(n[u+3]=x,c===0&&ne.ht[o]>0){let m=Math.max(0,(.25-l)/.25);r[u]=ne.r[o]+(.55-ne.r[o])*m,r[u+1]=ne.gg[o]+(.08-ne.gg[o])*m,r[u+2]=ne.b[o]+(.06-ne.b[o])*m}else if(c===0){let m=Math.max(0,(l-.82)/.18)*f,p=Math.max(0,(.35-l)/.35);r[u]=ne.r[o]+(1-ne.r[o])*m,r[u+1]=ne.gg[o]+(1-ne.gg[o])*m,r[u+2]=ne.b[o]+(1-ne.b[o])*m,r[u]+=(.55-r[u])*p,r[u+1]+=(.08-r[u+1])*p,r[u+2]+=(.06-r[u+2])*p}else r[u]=ne.r[o],r[u+1]=ne.gg[o],r[u+2]=ne.b[o];r[u+3]=d,a++}ne.live=a,zt(W.spark,a,["aP","aV","aCol"])}var Ct=(i,e)=>(i[0]=e[0]/255,i[1]=e[1]/255,i[2]=e[2]/255,i);function zt(i,e,t){i.g.instanceCount=e,t.forEach(n=>{let r=i.A[n];r.needsUpdate=!0,r.clearUpdateRanges(),r.addUpdateRange(0,Math.max(1,e)*r.itemSize)})}var Ft={key:"",tex:{},load:{},mix:0},tr={tex:{},load:{},on:!1};function rb(i,e,t){let n=e&&(i==="glut"||i==="kristall"||i==="mondnacht")?i:"";if(n&&!tr.tex[n]&&!tr.load[n]){tr.load[n]=1;let s=new Image;s.onload=()=>{let a=new Lt(s);a.flipY=!1,a.minFilter=tn,a.magFilter=vt,a.generateMipmaps=!0,a.needsUpdate=!0,tr.tex[n]=a},s.onerror=()=>{tr.load[n]=2},s.src="bg/ns_"+n+".webp"}let r=n&&tr.tex[n];tr.on=!!r,t.uNS.value=r?1:0,r&&(t.uNSt.value=r)}var ju=[.804,.159,.766];function sb(i,e,t,n){let r=n&&i&&i!=="klassik"?i:"";if(r&&!Ft.tex[r]&&!Ft.load[r]){Ft.load[r]=1;let a=new Image;a.onload=()=>{let o=new Lt(a);o.flipY=!1,o.minFilter=tn,o.magFilter=vt,o.generateMipmaps=!0,o.needsUpdate=!0,Ft.tex[r]=o},a.onerror=()=>{Ft.load[r]=2},a.src="bg/"+r+".webp"}if(r!==Ft.key){if(Ft.mix>.02){Ft.mix=Math.max(0,Ft.mix-(e||.016)*4),t.uArtMix.value=Ft.mix;return}Ft.key=r,Ft.mix=0}let s=r&&Ft.tex[r];s?(t.uArt.value=s,Ft.mix=r.slice(-2)==="_h"?1:Math.min(1,Ft.mix+Math.max(e||0,.016)*3)):Ft.mix=0,t.uArtMix.value=s?Ft.mix:0}var Ea={pr:1,bg:!0,skip:!1},rt={on:!1,ext:null,gl:null,pend:[],free:[],b:[],m:[]};function Zu(){if(!rt.on||!rt.ext)return null;let i=rt.gl,e=rt.free.pop()||i.createQuery();return i.beginQuery(rt.ext.TIME_ELAPSED_EXT,e),e}function Ju(i,e){i&&(rt.gl.endQuery(rt.ext.TIME_ELAPSED_EXT),rt.pend.push([i,e]))}function ab(){if(!rt.ext||!rt.pend.length)return;let i=rt.gl,e=i.getParameter(rt.ext.GPU_DISJOINT_EXT);for(;rt.pend.length;){let[t,n]=rt.pend[0];if(!i.getQueryParameter(t,i.QUERY_RESULT_AVAILABLE))break;rt.pend.shift(),!e&&rt[n].length<4e3&&rt[n].push(i.getQueryParameter(t,i.QUERY_RESULT)/1e6),rt.free.push(t)}}function ob(i){if(i&&!rt.gl&&lt){rt.gl=lt.getContext();try{rt.ext=rt.gl.getExtension("EXT_disjoint_timer_query_webgl2")}catch{rt.ext=null}}return rt.on=!!i&&!!rt.ext,!!rt.ext}function lb(){let i={b:rt.b,m:rt.m};return rt.b=[],rt.m=[],i}function cb(i){Object.assign(Ea,i||{})}function ub(i){if(!Ul||(ab(),Ea.skip))return;let e=Math.min(i.pr,2)*Ea.pr;(i.W!==rn||i.H!==Dn||e!==Ra)&&(rn=i.W,Dn=i.H,Ra=e,lt.setPixelRatio(Ra),lt.setSize(rn,Dn,!1),Di.setPixelRatio(Ra),Di.setSize(rn,Dn),zn.setPixelRatio(Ra*.5),zn.setSize(rn,Dn),W.mix.uniforms.tBloom.value=zn.renderTarget2.texture,Cn.left=0,Cn.right=rn,Cn.top=0,Cn.bottom=Dn,Cn.updateProjectionMatrix(),yt.resize(rn,Dn));let t=i.time-Nf;Nf=i.time,(!(t>0)||t>.1)&&(t=t>.1?.1:0);let n=W.bg.u;Nl(W.bg,0,0,rn,Dn),W.bg.mesh.material.visible=Ea.bg;let r=i.fx?i.fxl||3:0;jn.col=!!i.vcol&&r>=2,jn.star=!!i.vstar&&r>=2&&Mt.part&&!Mt.rm,jn.wet=!!i.vwet&&r>=2&&Mt.refl,Ni.on=i.lr14!==!1&&r>=1,Mt.part=i.part!==!1,Mt.veil=i.veil!==!1,Mt.refl=i.refl!==!1,Mt.bgm=i.bgm!==!1&&!i.rm,Mt.bloom=i.bloom!==!1,Mt.rm=!!i.rm,n.uKw.value=i.c4!=null?i.kw:0,n.uC4.value=i.c4||0,n.uRes.value.set(rn,Dn),n.uKeyTop.value=i.keyTop,n.uKeyBot.value=i.tilt?i.keyBot+i.kw*Er*ci:i.keyBot,n.uTime.value=r>=2&&Mt.bgm?i.time:0,n.uFx.value=r>=2?1:0,n.uSw.value=r>=3?1:0,n.uRefl.value=r>=3&&Mt.refl?1:0,n.uFloor.value=i.tilt?1:0,n.uV2.value=i.kv2===!1?0:1,n.uScene.value=Il[i.scene]||0,n.uLR.value=Ni.on?1:0,n.uEnergy.value=i.energy==null?.5:i.energy;let s=i.bgArt===!0&&(i.scene==="glut"||i.scene==="mondnacht"),a=i.art21===!0&&Dn>rn*.9&&(i.scene==="glut"||i.scene==="mondnacht"||i.scene==="kristall");a!==Ft.port&&(Ft.port=a,Ft.key="",Ft.mix=0),n.uPort.value=a?1:0,a?n.uBgV.value.set(0,0,0):n.uBgV.value.set(+i.bgvG||0,+i.bgvM||0,+i.bgvK||0),sb(a?i.scene+"_h":s?i.scene+"_ki":i.scene,t,n,i.art!==!1),n.uKi.value=s||a?1:0,s&&i.scene==="mondnacht"?n.uMoon.value.set(ju[0],ju[1],ju[2]):n.uMoon.value.set(.74,.1667,1),Ct(n.uBgTop.value,i.bgTop),Ct(n.uBgBot.value,i.bgBot),Ct(n.uUi.value,i.ui),Ct(n.uSp.value,i.sp||i.ui),Ct(n.uBed0.value,i.bed0),Ct(n.uBed1.value,i.bed1),Ct(n.uL.value,i.L||i.ui),Ct(n.uR.value,i.R||i.ui),zt(W.grid,Ze.grid,["aRect","aA"]);{let m=W.stars.u,p=i.scene,y=i.stars!==!1&&r>=2&&!Ea.noStars,S=Ff[p]||Ff.klassik;m.uK.value=y?S[0]:0,m.uMote.value=y&&Mt.part?S[1]:0,m.uNeb.value=y&&r>=3?S[2]:0,m.uTime.value=n.uTime.value,m.uKT.value=i.keyTop,m.uW.value=rn,m.uTint.value[0]=S[3][0],m.uTint.value[1]=S[3][1],m.uTint.value[2]=S[3][2],Ct(m.uL.value,i.L||i.ui),Ct(m.uR.value,i.R||i.ui),W.line.u.uNoFl.value=y&&p==="klassik"?1:0,Nl(W.stars,0,0,rn,i.keyTop),W.stars.g.instanceCount=y&&(S[0]>0||S[1]>0)?1:0}{let m=W.nrefl.u;m.uKT.value=i.keyTop,m.uKB.value=i.tilt?i.keyBot+i.kw*Er*ci:i.keyBot,m.uWob.value=i.scene==="teich"?.45:i.scene==="mondnacht"?.3:.15,m.uTime.value=n.uTime.value,m.uOn.value=r>=2&&Mt.refl?1:0,m.uCl.value=i.nt21===!0?1:0,W.nrefl.mesh.material.visible=m.uOn.value>.5,m.uSq.value=i.nt21===!0?.62:.42,m.uFade.value=Math.max(30,(i.keyBot-i.keyTop)*(i.nt21===!0?.8:.55))}let o=i.nt21===!0;eh=o,W.keyW.u.uLum.value=Cr.key*(o?.7:1);let l=W.note.u;l.uCl.value=o?1:0,l.uSoft.value=Cr.soft,l.uV2.value=i.kv2===!1?0:1,l.uKG.value=i.kgl===!0?1:0,X1(i.nb22===!0),l.uNG.value=jn.col?1:0,l.uTime.value=i.time,l.uFx.value=i.fx?1:0,l.uStyle.value=Il[i.scene]||0,Je=l.uStyle.value,l.uFogY.value=i.fogY||0,l.uLR.value=Ni.on?1:0,Lr=i.nt15===!0,Jf=i.hf15===!0,Bl=i.ls15===!0,La=Lr&&i.ls15===!0&&i.scene!=="glut",W.tail.u.uLS.value=La?1:0,l.uLS.value=La?1:0,l.uSB.value=Bl?1:0,kl=i.fs15===!0,W.spark.u.uKS.value=kl&&Bl&&i.scene==="kristall"?1:0,l.uFS.value=kl?1:0,W.cstar.u.uFS.value=kl?1:0,l.uNT.value=Lr?1:0,W.tail.u.uNT.value=Lr?1:0,rb(i.scene,i.nsArt===!0,l),zt(W.note,Ze.note,["aRect","aCol","aInfo"]),zt(W.tail,r>=2&&(!o||Dl)?Ze.tail:0,["aRect","aCol"]),zt(W.label,Ze.label,["aRect","aUv","aCol","aOut"]),zt(W.labelS,Ze.labelS,["aRect","aUv","aCol","aOut"]),zt(W.arc,Ze.arc,["aRect","aCol"]),zt(W.badge,Ze.badge,["aRect","aCol"]),W.veil.u.uTime.value=i.time,W.veil.u.uGain.value=Je>.5&&Je<1.5?1.05:Je>3.5?.22:Je>2.5?.4:1,zt(W.veil,r>=2&&Mt.veil?Ze.veil:0,["aRect","aCol","aInfo"]);let c=W.keyW.u;Ct(c.uW0.value,i.white[0]),Ct(c.uW1.value,i.white[1]),Ct(c.uW2.value,i.white[2]),Ct(c.uW3.value,i.white[3]),o&&[c.uW0,c.uW1,c.uW2,c.uW3].forEach(m=>{let p=m.value,y=p[0]*.3+p[1]*.59+p[2]*.11;for(let S=0;S<3;S++)p[S]=Math.min(1,(y+(p[S]-y)*.45)*1.17)}),Ct(c.uB0.value,i.black[0]),Ct(c.uB1.value,i.black[1]),Ct(c.uB2.value,i.black[2]),zt(W.keyW,nr.w,["aRect","aK","aCol"]),zt(W.keyB,nr.b,["aRect","aK","aCol"]),Nl(W.shade,0,i.keyTop,rn,i.keyH*.16);let u=i.kw*(2.1+.7*(i.energy==null?.5:i.energy)),h=W.line.u;Nl(W.line,0,i.keyTop-i.fz-u,rn,u+i.fz),h.uTime.value=i.time,h.uScene.value=Il[i.scene]||0,W.flare.u.uRay.value=i.scene==="kristall"?1.3:i.scene==="mondnacht"?1.15:1,W.flare.u.uHalo.value=i.scene==="teich"?.2:i.scene==="glut"?.38:i.scene==="mondnacht"?.75:.6,h.uSweep.value=i.time-nh,h.uFz.value=i.fz,h.uGlowH.value=u,h.uFx.value=i.fx?1:0,Ct(h.uUi.value,i.ui),Ct(h.uMid.value,i.mid),Ct(h.uLc.value,i.L||i.ui),Ct(h.uRc.value,i.R||i.ui);{let m=W.flare.mesh.material,p=i.scene==="kristall"||i.scene==="teich"||i.scene==="glut";m.userData.mxB!==p&&(m.userData.mxB=p,m.blending=p?5:At,m.blendEquation=p?104:100,m.needsUpdate=!0)}{let m=W.spark.mesh.material,p=i.scene==="teich";m.userData.mxS!==p&&(m.userData.mxS=p,m.blending=p?5:At,m.blendEquation=p?104:100,m.needsUpdate=!0)}let d=Math.min(16,i.actN||0),f=W.act.uAct.value,g=W.act.uActCol.value;for(let m=0;m<d;m++){let p=i.act[m];f[m*4]=p[0],f[m*4+1]=p[1],f[m*4+2]=p[2],f[m*4+3]=p[4]||0,g[m*3]=p[3][0]/255,g[m*3+1]=p[3][1]/255,g[m*3+2]=p[3][2]/255}W.act.uActN.value=d;{let m=W.bg.u.uNb.value,p=Math.fround;for(let y=0;y<d;y++)for(let S=0;S<2;S++){let M=S===0?-1:1,T=0;for(let R=0;R<d;R++){let v=p(p(f[R*4]-f[y*4])*M);if(R!==y&&v>1&&v<130){T=1;break}}m[y*2+S]=T}}ib(t);{let m=W.beam.A,p=W.flare.A,y=i.energy==null?.6:i.energy,S=0;for(let M=0;M<d&&r>=1;M++){let T=i.act[M],R=T[4]||0,v=T[3],_=S*4,F=Math.exp(-R/.13),L=i.keyTop*(.28+.22*y)*(.55+.45*Math.max(0,1-R/.32))*(1+.4*F),P=i.kw*(i.scene==="kristall"?1.5:i.scene==="mondnacht"?1.7:1.6);m.aRect.array[_]=T[0]-P/2,m.aRect.array[_+1]=i.keyTop-L,m.aRect.array[_+2]=P,m.aRect.array[_+3]=L,m.aCol.array[_]=v[0]/255,m.aCol.array[_+1]=v[1]/255,m.aCol.array[_+2]=v[2]/255,m.aCol.array[_+3]=(.22+.78*Math.pow(Math.max(0,1-R/.32),1.4))*(r>=2?1:.6)*(i.scene==="teich"?.65:i.scene==="mondnacht"?1.2:i.scene==="kristall"?.8:1),jn.col&&(m.aRect.array[_+1]-=L*.25,m.aRect.array[_+3]=L*1.25,m.aCol.array[_+3]*=1.3);let k=i.kw*(3+.5*F);p.aRect.array[_]=T[0]-k*1.3,p.aRect.array[_+1]=i.keyTop-i.fz*.5-k*.78,p.aRect.array[_+2]=k*2.6,p.aRect.array[_+3]=k*1.56,p.aCol.array[_]=v[0]/255,p.aCol.array[_+1]=v[1]/255,p.aCol.array[_+2]=v[2]/255,p.aCol.array[_+3]=(.95+1.1*F)*(Ni.on?i.scene==="kristall"||i.scene==="mondnacht"?.5:.6:1);{let C=W.dust.A,E=84,N=66;C.aRect.array[_]=T[0]-E/2,C.aRect.array[_+1]=i.keyTop-i.fz*.5-N,C.aRect.array[_+2]=E,C.aRect.array[_+3]=N,C.aCol.array[_]=v[0]/255,C.aCol.array[_+1]=v[1]/255,C.aCol.array[_+2]=v[2]/255,C.aCol.array[_+3]=(r>=3?1:.7)*(.75+.25*y),C.aInfo.array[_]=R,C.aInfo.array[_+1]=F,C.aInfo.array[_+2]=(T[0]*.137%1+1)%1,C.aInfo.array[_+3]=0}S++}if(W.beam.u.uTime.value=i.time,W.flare.u.uTime.value=i.time,o)for(let M=0;M<S;M++)m.aCol.array[M*4+3]*=.45,p.aCol.array[M*4+3]*=.6;zt(W.beam,S,["aRect","aCol"]),zt(W.flare,S,["aRect","aCol"]);{let M=0,T=W.hstar.A,R=W.wet.A,v=i.tilt?i.keyBot+i.kw*Er*ci:i.keyBot,_=Math.max(0,Dn-v),F=jn.wet&&i.tilt&&_>4?S:0;for(let P=0;P<S&&jn.star&&!Ni.on;P++){let k=i.act[P],C=k[4]||0,E=k[3];if(C>.32)continue;let N=M*4,G=Math.exp(-C/.1),U=Math.max(30,Math.min(44,i.kw*1.8))*(.7+.3*G);T.aRect.array[N]=k[0]-U,T.aRect.array[N+1]=i.keyTop-i.fz*.5-7-U,T.aRect.array[N+2]=U*2,T.aRect.array[N+3]=U*2,T.aCol.array[N]=E[0]/255,T.aCol.array[N+1]=E[1]/255,T.aCol.array[N+2]=E[2]/255,T.aCol.array[N+3]=G*(r>=3?1:.75)*(i.scene==="teich"?.6:1),M++}zt(W.hstar,M,["aRect","aCol"]);{let P=W.cstar.A,k=0;for(let C=0;C<S&&Ni.on;C++){let E=i.act[C],N=E[4]||0,G=E[3],U=k*4,te=Math.exp(-N/.14),H=o?34:i.ls15===!0?96:i.hf15===!0?60:34,j=i.keyTop-i.fz*.5;P.aRect.array[U]=E[0]-H,P.aRect.array[U+1]=j-H,P.aRect.array[U+2]=H*2,P.aRect.array[U+3]=H*2,P.aCol.array[U]=G[0]/255,P.aCol.array[U+1]=G[1]/255,P.aCol.array[U+2]=G[2]/255,P.aCol.array[U+3]=(.5+.5*te)*(r>=2?1:.8)*(o?.8:1),P.aInfo.array[U]=te,P.aInfo.array[U+1]=(E[0]*.173%1+1)%1,P.aInfo.array[U+2]=0,P.aInfo.array[U+3]=0,k++}W.cstar.u.uTime.value=i.time,W.cstar.u.uV2.value=i.kv2===!1?0:1,W.cstar.u.uHF.value=i.hf15===!0&&!o?1:0,W.cstar.u.uSB.value=i.ls15===!0&&!o?1:0,W.cstar.u.uRay.value=i.scene==="kristall"?1.4:i.scene==="mondnacht"?1.2:1.15,zt(W.cstar,k,["aRect","aCol","aInfo"])}for(let P=0;P<F;P++){let k=i.act[P],C=k[4]||0,E=k[3],N=P*4,G=i.kw*1.5;R.aRect.array[N]=k[0]-G/2,R.aRect.array[N+1]=v,R.aRect.array[N+2]=G,R.aRect.array[N+3]=_,R.aCol.array[N]=E[0]/255,R.aCol.array[N+1]=E[1]/255,R.aCol.array[N+2]=E[2]/255,R.aCol.array[N+3]=(.75+.5*Math.exp(-C/.25))*(i.scene==="teich"?.8:1)*(o?.12:1)}W.wet.u.uTime.value=i.time,W.wet.u.uN.value=r>=3&&i.art21!==!0?1:0,zt(W.wet,F,["aRect","aCol"]);let L=W.wetv.A;L.aRect.array[0]=0,L.aRect.array[1]=v,L.aRect.array[2]=rn,L.aRect.array[3]=_,L.aCol.array[0]=.02,L.aCol.array[1]=.015,L.aCol.array[2]=.045,L.aCol.array[3]=1,W.wetv.u.uTime.value=i.time,W.wetv.u.uCl.value=o?1:0,W.wetv.u.uV2.value=i.kv2===!1?0:1,Ct(W.wetv.u.uCL.value,i.L||i.ui),Ct(W.wetv.u.uCR.value,i.R||i.ui),W.wetv.u.uN.value=r>=3?1:0,zt(W.wetv,F>0||jn.wet&&i.tilt&&_>4?1:0,["aRect","aCol"])}{let M=W.kglow.A,T=i.tilt?i.keyBot+i.kw*Er*ci:i.keyBot,R=T-i.keyTop,v=Mt.refl&&r>=2?i.kw*9:0;for(let _=0;_<S;_++){let F=i.act[_],L=F[4]||0,P=F[3],k=_*4,C=i.kw*3.4;M.aRect.array[k]=F[0]-C/2,M.aRect.array[k+1]=i.keyTop,M.aRect.array[k+2]=C,M.aRect.array[k+3]=R+v,M.aCol.array[k]=P[0]/255,M.aCol.array[k+1]=P[1]/255,M.aCol.array[k+2]=P[2]/255,M.aCol.array[k+3]=(.7+.3*Math.exp(-L/.25))*(r>=3?1:.7)}W.kglow.u.uKH.value=R,W.kglow.u.uGain.value=Cr.halo*(o?.45:1)*(i.scene==="teich"?.7:1),W.kglow.u.uTime.value=i.time,W.kglow.u.uTilt.value=i.tilt?1:0,yt&&yt.deck&&yt.deck.u.uLum&&(yt.deck.u.uLum.value=Cr.key),zt(W.kglow,!i.fx||Cr.halo<=0?0:S,["aRect","aCol"])}W.dust.u.uTime.value=i.time,W.dust.u.uStyle.value=Il[i.scene]||0,zt(W.dust,i.fx&&r>=2&&Mt.part&&!Mt.rm?S:0,["aRect","aCol","aInfo"])}if(i.fx&&t>0)for(let m=0;m<d;m++){let p=i.act[m],y=p[3];if(Math.random()<t*7&&Ln(p[0]+(Math.random()-.5)*i.kw*.4,i.keyTop-1,0,0,.2,(Ni.on?Math.min(i.kw,16):i.kw)*(.7+Math.random()*.4),1,y,0),Je>1.5&&Je<2.5)for(let M=Math.floor(t*70*(r>=3?1:r===2?.5:.25)+Math.random());M>0;M--){let T=Math.random()<.5?-1:1,R=p[0]+T*(i.kw*.5+1+Math.random()*4),v=-Math.PI/2+T*(.35+Math.random()*.55),_=68+Math.random()*44,F=Math.random()<.75,L=Ln(R,i.keyTop-1-Math.random()*3,Math.cos(v)*_,Math.sin(v)*_,.5+Math.random()*.4,.8+Math.random()*.4,0,Math.random()<.7?[255,214,140]:[255,179,71],-14,.75,.9);L>=0&&(ne.hz[L]=18),L>=0&&F&&(ne.sk[L]=1)}let S=Je>2.5&&Je<3.5;if(Math.random()<t*(S?3:Je>3.5?5:Je>1.5?28:12)*(r>=3?1:r===2?.5:.25)){let M=-Math.PI/2+(Math.random()-.5)*(S?1.2:2),T=Je>1.5&&Je<2.5&&Math.random()<.85,R=(35+Math.random()*85)*(T?1.3:1)*(Je>3.5?.55:1),v=Ln(p[0]+(Math.random()-.5)*i.kw*.5,i.keyTop-1,Math.cos(M)*R,Math.sin(M)*R,S?.45+Math.random()*.8:T?.35+Math.random()*.3:.5+Math.random()*.5,S?.9+Math.random()*.7:.8+Math.random()*.5,0,Je>1.5&&Je<2.5&&Math.random()<.7?[255,214,140]:y,-30,S?1.4:T?1.3:2,Je>1.5&&Je<2.5?.75:1);v>=0&&T&&(ne.sk[v]=1)}}let x=!!i.tilt;if(yt.deck.reflOn=Mt.refl,x?yt.deck.set(i,nr.w,nr.b,W.act):yt.deck.show(!1),yt.act(W.act,i.kw,i),yt.end(i),W.handPass.enabled=yt.visible(),i.fx&&r>=2&&Mt.bloom){let m=[W.bg,W.stars,W.hstar,W.grid,W.shade,W.line,W.nrefl,W.flare,W.tail,W.dust,W.noteGlow,W.kglow];(i.scene==="glut"||Ni.on&&i.scene!=="teich")&&!W.bf.skG&&m.push(W.spark),m.forEach(S=>{S.mesh.visible=!1});{let S=Ca.compositeMaterial.uniforms.bloomFactors.value,M=i.scene==="glut"?qf:$u;for(let T=0;T<5;T++)S[T]=M[T];W.mix.uniforms.uK.value=(i.scene==="glut"?.85:1.15)*(o?.5:1)}W.note.u.uBloom.value=1,W.keyW.u.uBloom.value=1,W.spark.u.uBl.value=1;let p=Zu();zn.render(),Ju(p,"b"),m.forEach(S=>{S.mesh.visible=!0}),W.note.u.uBloom.value=0,W.keyW.u.uBloom.value=0,W.spark.u.uBl.value=0,x&&(W.keyW.mesh.visible=W.keyB.mesh.visible=W.shade.mesh.visible=!1);let y=Zu();Di.render(),lt.autoClear=!1,W.handPass.enabled&&(lt.clearDepth(),lt.render(yt.scene,yt.cam)),lt.render(ui,Cn),lt.autoClear=!0,Ju(y,"m"),W.keyW.mesh.visible=W.keyB.mesh.visible=W.shade.mesh.visible=!0}else{x&&(W.keyW.mesh.visible=W.keyB.mesh.visible=W.shade.mesh.visible=!1);let m=Zu();lt.render(Bi,Cn),lt.autoClear=!1,yt.visible()&&(lt.clearDepth(),lt.render(yt.scene,yt.cam)),lt.render(ui,Cn),lt.autoClear=!0,Ju(m,"m"),W.keyW.mesh.visible=W.keyB.mesh.visible=W.shade.mesh.visible=!0}}function Nl(i,e,t,n,r){let s=i.A.aRect.array;s[0]=e,s[1]=t,s[2]=n,s[3]=r,zt(i,1,["aRect"])}var nh=-99;function hb(i){nh=i}var th=0;function db(i,e,t){let n=th>0?th:Dn*.6,r=Math.round(t*.6);for(let s=0;s<r;s++){let a=s%5===4?[255,236,200]:s%2?i:e,o=Math.random();Ln(rn*(.04+.92*Math.random()),n-4-o*o*n*.45,(Math.random()-.5)*12,-(10+Math.random()*26),1.8+Math.random()*1.8,1.6+Math.random()*2.4,2,a,-4)}}function fb(){ne.life.fill(0),ne.live=0,nh=-99}function pb(){return!lt||lt.getContext().isContextLost()}function mb(i,e,t,n){yt&&yt.set(i,e,t,n)}window.KTStage3D={spur:Y1,fxv:i=>(Object.assign(Cr,i||{}),Cr),badge:W1,clear:fb,dbg:()=>yt,dbgM:()=>W,dbgP:()=>({R:lt,composer:Di,bloomComposer:zn,bloom:Ca}),gpu:ob,gpuRead:lb,probe:cb,sweep:hb,rain:db,init:V1,begin:K1,grid:q1,note:j1,label:Z1,labelWidth:J1,labelS:O1,labelWidthS:G1,arc:$1,veil:Q1,key:eb,hit:tb,release:nb,hand:mb,end:ub,lost:pb,names:Kf,atlas:Pr,live:()=>ne.live};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
