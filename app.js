(()=>{var H3=0,Fo=1,W3=2;var or=1,X3=2,os=3,hi=0,Le=1,un=2,Ti=0,ls=1,$n=2,Oo=3,Bo=4,q3=5;var Ei=100,Y3=101,Z3=102,J3=103,$3=104,K3=200,Q3=201,j3=202,t4=203,zo=204,ko=205,e4=206,n4=207,i4=208,s4=209,r4=210,a4=211,o4=212,l4=213,c4=214,h0=0,u0=1,d0=2,Ki=3,f0=4,p0=5,m0=6,g0=7,W0=0,h4=1,u4=2,Fn=0,Go=1,Vo=2,Ho=3,Wo=4,Xo=5,qo=6,Yo=7;var Zo=300,Kn=301,ui=302,lr=303,cr=304,Qi=1e3,An=1001,x0=1002,ge=1003,X0=1004;var Jo=1005;var He=1006,d4=1007;var Ai=1008;var Ye=1009,$o=1010,Ko=1011,cs=1012,q0=1013,Mn=1014,tn=1015,Sn=1016,Y0=1017,Z0=1018,Ri=1020,Qo=35902,jo=35899,t1=1021,e1=1022,bn=1023,Cn=1026,On=1027,J0=1028,$0=1029,di=1030,K0=1031;var Q0=1033,hr=33776,ur=33777,dr=33778,fr=33779,j0=35840,ta=35841,ea=35842,na=35843,ia=36196,sa=37492,ra=37496,aa=37488,oa=37489,pr=37490,la=37491,ca=37808,ha=37809,ua=37810,da=37811,fa=37812,pa=37813,ma=37814,ga=37815,xa=37816,_a=37817,va=37818,ya=37819,Ma=37820,Sa=37821,ba=36492,wa=36494,Ta=36495,Ea=36283,Aa=36284,mr=36285,Ra=36286;var Cs=2300,_0=2301,l0=2302,Eo=2303,Ao=2400,Ro=2401,Co=2402;var f4=3200;var Ca=0,p4=1,Qn="",Ge="srgb",Is="srgb-linear",Ps="linear",se="srgb";var c0=7680;var m4=519,g4=512,x4=513,_4=514,n1=515,v4=516,y4=517,i1=518,s1=519,M4=35044;var r1="300 es",hn=2e3,ji=2001;function Jl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var $l={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($l.Float16Array=Float16Array);function Kl(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S4(){let i=Ls("canvas");return i.style.display="block",i}var l3={},ts=null;function a1(...i){let t="THREE."+i.shift();ts?ts("log",t,...i):console.log(t,...i)}function b4(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=b4(i);let t="THREE."+i.shift();if(ts)ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=b4(i);let t="THREE."+i.shift();if(ts)ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rn(...i){let t=i.join(" ");t in l3||(l3[t]=!0,It(...i))}function w4(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var T4={[h0]:h0,[d0]:m0,[f0]:f0,[Ki]:p0,[u0]:u0,[m0]:d0,[g0]:g0,[p0]:Ki},In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var to=Math.PI/180,v0=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Ql(i,t){return(i%t+t)%t}function eo(i,t,e){return(1-e)*i+e*t}function Ia(i){return Math.pow(2,Math.floor(Math.log2(i)))}function o1(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=o1(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=o1(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var d1=class d1{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};d1.prototype.isVector2=!0;var kt=d1,Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==p||h!==x){let f=l*u+c*p+h*x+d*S;f<0&&(u=-u,p=-p,x=-x,S=-S,f=-f);let m=1-o;if(f<.9995){let M=Math.acos(f),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+u*o,c=c*m+p*o,h=h*m+x*o,d=d*m+S*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+x*o,d=d*m+S*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*p-c*u,t[e+1]=l*x+h*u+c*d-o*p,t[e+2]=c*x+h*p+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"YZX":this._x=u*h*d+c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d-u*p*x;break;case"XZY":this._x=u*h*d-c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d+u*p*x;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},f1=class f1{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(c3.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(c3.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};f1.prototype.isVector3=!0;var k=f1,no=new k,c3=new Pn,p1=class p1{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],x=n[8],S=s[0],f=s[3],m=s[6],M=s[1],E=s[4],b=s[7],R=s[2],w=s[5],g=s[8];return r[0]=a*S+o*M+l*R,r[3]=a*f+o*E+l*w,r[6]=a*m+o*b+l*g,r[1]=c*S+h*M+d*R,r[4]=c*f+h*E+d*w,r[7]=c*m+h*b+d*g,r[2]=u*S+p*M+x*R,r[5]=u*f+p*E+x*w,r[8]=u*m+p*b+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,x=e*d+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=d*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(io.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(io.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};p1.prototype.isMatrix3=!0;var Bt=p1,io=new Bt,h3=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u3=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ec(){let i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ps:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:t,whitePoint:n,transfer:Ps,toXYZ:h3,fromXYZ:u3,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:se,toXYZ:h3,fromXYZ:u3,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var Yt=ec();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,y0=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=Ls("canvas")),Fi.width=t.width,Fi.height=t.height;let s=Fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nc=0,es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?y0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var ic=0,ro=new k,We=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=He,a=Ai,o=bn,l=Ye,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=gr(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ro).x}get height(){return this.source.getSize(ro).y}get depth(){return this.source.getSize(ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case x0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case x0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Zo;We.DEFAULT_ANISOTROPY=1;var m1=class m1{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],x=l[9],S=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(x+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(p+1)/2,R=(m+1)/2,w=(h+u)/4,g=(d+S)/4,_=(x+f)/4;return E>b&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=g/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=_/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=_/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-x)*(f-x)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(f-x)/M,this.y=(d-S)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};m1.prototype.isVector4=!0;var ce=m1,M0=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends M0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ds=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var S0=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var H0=class H0{constructor(t,e,n,s,r,a,o,l,c,h,d,u,p,x,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,p,x,S,f)}set(t,e,n,s,r,a,o,l,c,h,d,u,p,x,S,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=x,m[11]=S,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new H0().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,x=o*h,S=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+x*c,e[5]=u-S*c,e[9]=-o*l,e[2]=S-u*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,x=c*h,S=c*d;e[0]=u+S*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=S+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,x=c*h,S=c*d;e[0]=u-S*o,e[4]=-a*d,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=S-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,x=o*h,S=o*d;e[0]=l*h,e[4]=x*c-p,e[8]=u*c+S,e[1]=l*d,e[5]=S*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,x=o*l,S=o*c;e[0]=l*h,e[4]=S-u*d,e[8]=x*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+x,e[10]=u-S*d}else if(t.order==="XZY"){let u=a*l,p=a*c,x=o*l,S=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+S,e[5]=a*h,e[9]=p*d-x,e[2]=x*d-p,e[6]=o*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sc,t,rc)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ei.crossVectors(n,Je),ei.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ei.crossVectors(n,Je)),ei.normalize(),Lr.crossVectors(Je,ei),s[0]=ei.x,s[4]=Lr.x,s[8]=Je.x,s[1]=ei.y,s[5]=Lr.y,s[9]=Je.y,s[2]=ei.z,s[6]=Lr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],x=n[2],S=n[6],f=n[10],m=n[14],M=n[3],E=n[7],b=n[11],R=n[15],w=s[0],g=s[4],_=s[8],C=s[12],T=s[1],L=s[5],F=s[9],I=s[13],N=s[2],G=s[6],z=s[10],U=s[14],q=s[3],B=s[7],W=s[11],nt=s[15];return r[0]=a*w+o*T+l*N+c*q,r[4]=a*g+o*L+l*G+c*B,r[8]=a*_+o*F+l*z+c*W,r[12]=a*C+o*I+l*U+c*nt,r[1]=h*w+d*T+u*N+p*q,r[5]=h*g+d*L+u*G+p*B,r[9]=h*_+d*F+u*z+p*W,r[13]=h*C+d*I+u*U+p*nt,r[2]=x*w+S*T+f*N+m*q,r[6]=x*g+S*L+f*G+m*B,r[10]=x*_+S*F+f*z+m*W,r[14]=x*C+S*I+f*U+m*nt,r[3]=M*w+E*T+b*N+R*q,r[7]=M*g+E*L+b*G+R*B,r[11]=M*_+E*F+b*z+R*W,r[15]=M*C+E*I+b*U+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],x=t[3],S=t[7],f=t[11],m=t[15],M=l*p-c*u,E=o*p-c*d,b=o*u-l*d,R=a*p-c*h,w=a*u-l*h,g=a*d-o*h;return e*(S*M-f*E+m*b)-n*(x*M-f*R+m*w)+s*(x*E-S*R+m*g)-r*(x*b-S*w+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],x=t[12],S=t[13],f=t[14],m=t[15],M=e*o-n*a,E=e*l-s*a,b=e*c-r*a,R=n*l-s*o,w=n*c-r*o,g=s*c-r*l,_=h*S-d*x,C=h*f-u*x,T=h*m-p*x,L=d*f-u*S,F=d*m-p*S,I=u*m-p*f,N=M*I-E*F+b*L+R*T-w*C+g*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/N;return t[0]=(o*I-l*F+c*L)*G,t[1]=(s*F-n*I-r*L)*G,t[2]=(S*g-f*w+m*R)*G,t[3]=(u*w-d*g-p*R)*G,t[4]=(l*T-a*I-c*C)*G,t[5]=(e*I-s*T+r*C)*G,t[6]=(f*b-x*g-m*E)*G,t[7]=(h*g-u*b+p*E)*G,t[8]=(a*F-o*T+c*_)*G,t[9]=(n*T-e*F-r*_)*G,t[10]=(x*w-S*b+m*M)*G,t[11]=(d*b-h*w-p*M)*G,t[12]=(o*C-a*L-l*_)*G,t[13]=(e*L-n*C+s*_)*G,t[14]=(S*E-x*R-f*M)*G,t[15]=(h*R-d*E+u*M)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,x=r*d,S=a*h,f=a*d,m=o*d,M=l*c,E=l*h,b=l*d,R=n.x,w=n.y,g=n.z;return s[0]=(1-(S+m))*R,s[1]=(p+b)*R,s[2]=(x-E)*R,s[3]=0,s[4]=(p-b)*w,s[5]=(1-(u+m))*w,s[6]=(f+M)*w,s[7]=0,s[8]=(x+E)*g,s[9]=(f-M)*g,s[10]=(1-(u+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),l=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);let c=1/a,h=1/o,d=1/l;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===hn)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ji)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===hn)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===ji)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};H0.prototype.isMatrix4=!0;var ae=H0,Oi=new k,mn=new ae,sc=new k(0,0,0),rc=new k(1,1,1),ei=new k,Lr=new k,Je=new k,d3=new ae,f3=new Pn,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return d3.makeRotationFromQuaternion(t),this.setFromRotationMatrix(d3,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return f3.setFromEuler(this),this.setFromQuaternion(f3,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ac=0,p3=new k,Bi=new Pn,kn=new ae,Dr=new k,Ms=new k,oc=new k,lc=new Pn,m3=new k(1,0,0),g3=new k(0,1,0),x3=new k(0,0,1),_3={type:"added"},cc={type:"removed"},zi={type:"childadded",child:null},ao={type:"childremoved",child:null},oo=!0,lo=!0,Ie=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new qn,n=new Pn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Bt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=oo,this.matrixWorldAutoUpdate=lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(m3,t)}rotateY(t){return this.rotateOnAxis(g3,t)}rotateZ(t){return this.rotateOnAxis(x3,t)}translateOnAxis(t,e){return p3.copy(t).applyQuaternion(this.quaternion),this.position.add(p3.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(m3,t)}translateY(t){return this.translateOnAxis(g3,t)}translateZ(t){return this.translateOnAxis(x3,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ms,Dr,this.up):kn.lookAt(Dr,Ms,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(kn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_3),zi.child=t,this.dispatchEvent(zi),zi.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cc),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_3),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,oc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,lc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lo=t}};Ie.DEFAULT_UP=new k(0,1,0);var yn=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},hc={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),m=this._getHandJoint(c,S);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hc)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},E4={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},vi={h:0,s:0,l:0};function co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Ql(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=co(a,r,t+1/3),this.g=co(a,r,t),this.b=co(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=E4[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Yt.workingToColorSpace(Be.copy(this),t),Math.round(Zt(Be.r*255,0,255))*65536+Math.round(Zt(Be.g*255,0,255))*256+Math.round(Zt(Be.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ge){Yt.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(vi),gn.s===0&&(gn.h=vi.h),vi.s===0&&(vi.h=gn.h);let n=eo(gn.h,vi.h,e),s=eo(gn.s,vi.s,e),r=eo(gn.l,vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Ct;Ct.NAMES=E4;var Us=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new k,Gn=new k,ho=new k,Vn=new k,ki=new k,Gi=new k,v3=new k,uo=new k,fo=new k,po=new k,mo=new ce,go=new ce,xo=new ce,Os=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Gn.subVectors(n,e),ho.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Gn),l=xn.dot(ho),c=Gn.dot(Gn),h=Gn.dot(ho),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mo.setScalar(0),go.setScalar(0),xo.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(xo,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Gn.subVectors(t,e),xn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),xn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),Gi.subVectors(r,n),uo.subVectors(t,n);let l=ki.dot(uo),c=Gi.dot(uo);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,s);let h=ki.dot(fo),d=Gi.dot(fo);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ki,a);po.subVectors(t,r);let p=ki.dot(po),x=Gi.dot(po);if(x>=0&&p<=x)return e.copy(r);let S=p*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Gi,o);let f=h*x-p*d;if(f<=0&&d-h>=0&&p-x>=0)return v3.subVectors(r,s),o=(d-h)/(d-h+(p-x)),e.copy(s).addScaledVector(v3,o);let m=1/(f+S+u);return a=S*m,o=u*m,e.copy(n).addScaledVector(ki,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ss),Ur.subVectors(this.max,Ss),Vi.subVectors(t.a,Ss),Hi.subVectors(t.b,Ss),Wi.subVectors(t.c,Ss),!_o(uc,Vi,Hi,Wi,Ur)))return!1;ni.subVectors(Hi,Vi),ii.subVectors(Wi,Hi),yi.subVectors(Vi,Wi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return _o(e,Vi,Hi,Wi,Ur)?(Fr.crossVectors(ni,ii),e=[Fr.x,Fr.y,Fr.z],_o(e,Vi,Hi,Wi,Ur)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hn=[new k,new k,new k,new k,new k,new k,new k,new k],_n=new k,Nr=new Ln,Vi=new k,Hi=new k,Wi=new k,ni=new k,ii=new k,yi=new k,Ss=new k,Ur=new k,Fr=new k,Mi=new k,uc=[1,0,0,0,1,0,0,0,1];function _o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mi.fromArray(i,r);let o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ye=new k,Or=new kt,dc=0,Ke=class extends In{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=M4,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?o1(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tc(t,this.array)}};var Bs=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zs=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},fc=new Ln,bs=new k,vo=new k,Yn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(vo)),this.expandByPoint(bs.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pc=0,cn=new ae,yo=new Ie,Xi=new k,$e=new Ln,ws=new Ln,Tn=new k,Br=new k,zr=new k,Ae=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?zs:Bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return yo.lookAt(t),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,$e.min),zr.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Br.addVectors($e.min,ws.min),zr.addVectors($e.max,ws.max),$e.expandByPoint(Br),$e.expandByPoint(zr)):($e.expandByPoint(ws.min),$e.expandByPoint(ws.max))}$e.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(t,c),Tn.add(Xi)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;let h=new k,d=new k,u=new k,p=new kt,x=new kt,S=new kt,f=new k,m=new k;function M(C,T,L){c[C]=c[T]=c[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,L),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,T),S.fromBufferAttribute(r,L),d.sub(h),u.sub(h),x.sub(p),S.sub(p);let F=1/(x.x*S.y-S.x*x.y);isFinite(F)&&(f.copy(d).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(F),m.copy(u).multiplyScalar(x.x).addScaledVector(d,-S.x).multiplyScalar(F),o[C].add(f),o[T].add(f),o[L].add(f),l[C].add(m),l[T].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,T=E.length;C<T;++C){let L=E[C],F=L.start,I=L.count;for(let N=F,G=Math.min(t.count,F+I);N<G;N+=3)M(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new k,R=new k,w=new k,g=new k;function _(C){w.fromBufferAttribute(s,C),g.copy(w);let T=o[C];b.copy(T),b.sub(w.multiplyScalar(w.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),R.crossVectors(g,T);let F=R.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,F)}for(let C=0,T=n.count;C<T;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),S=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*h;for(let m=0;m<h;m++)u[x++]=c[p++]}return new Ke(u,h,d)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mo=new k,mc=new k,gc=new Bt,vn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mo.subVectors(n,e).cross(mc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gc.getNormalMatrix(t),s=this.coplanarPoint(Mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xc=0,Zn=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=ls,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=ko,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m4,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=c0,this.stencilZFail=c0,this.stencilZPass=c0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wn=new k,So=new k,kr=new k,Gr=new k,ks=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){So.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),Gr.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a=-this.direction.dot(kr),o=Gr.dot(this.direction),l=-Gr.dot(kr),c=Gr.lengthSq(),h=Math.abs(1-a*a),d,u,p,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let S=1/h;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(So).addScaledVector(kr,u),p}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,S=e.y-a.y,f=e.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,b=Math.abs(l),R=Math.abs(c),w=Math.abs(h),g,_,C,T,L,F,I,N,G,z,U,q;if(b>=R&&b>=w?(C=l,F=d,G=x,q=m,l>=0?(g=c,_=h,T=u,L=p,I=S,N=f,z=M,U=E):(g=h,_=c,T=p,L=u,I=f,N=S,z=E,U=M)):R>=w?(C=c,F=u,G=S,q=M,c>=0?(g=h,_=l,T=p,L=d,I=f,N=x,z=E,U=m):(g=l,_=h,T=d,L=p,I=x,N=f,z=m,U=E)):(C=h,F=p,G=f,q=E,h>=0?(g=l,_=c,T=d,L=u,I=x,N=S,z=m,U=M):(g=c,_=l,T=u,L=d,I=S,N=x,z=M,U=m)),C===0)return null;let B=g/C,W=_/C,nt=1/C,it=T-B*F,gt=L-W*F,Z=I-B*G,rt=N-W*G,lt=z-B*q,wt=U-W*q,at=lt*rt-wt*Z,Ut=it*wt-gt*lt,ee=Z*gt-rt*it;if(s){if(at<0||Ut<0||ee<0)return null}else if((at<0||Ut<0||ee<0)&&(at>0||Ut>0||ee>0))return null;let At=at+Ut+ee;if(At===0)return null;let ne=nt*(at*F+Ut*G+ee*q);return(At>0?ne<0:ne>0)?null:this.at(ne/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=W0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},y3=new ae,Si=new ks,Vr=new Yn,M3=new k,Hr=new k,Wr=new k,Xr=new k,S3=new k,b3=new k,w3=new k,qr=new kt,Yr=new kt,Zr=new kt,bo=new ce,Jr=new ce,T3=new k,$r=new k,re=class extends Ie{constructor(t=new Ae,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Jr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(bo.fromBufferAttribute(a[c],e),o?Jr.addScaledVector(bo,d):Jr.addScaledVector(bo.sub(n),d))}n.add(Jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Vr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Vr,M3)===null||Si.origin.distanceToSquared(M3)>(t.far-t.near)**2))&&(y3.copy(r).invert(),Si.copy(t.ray).applyMatrix4(y3),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let f=u[x],m=a[f.materialIndex],M=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let b=M,R=E;b<R;b+=3){let w=o.getX(b),g=o.getX(b+1),_=o.getX(b+2);s=Kr(this,m,t,n,c,h,d,w,g,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let f=x,m=S;f<m;f+=3){let M=o.getX(f),E=o.getX(f+1),b=o.getX(f+2);s=Kr(this,a,t,n,c,h,d,M,E,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let f=u[x],m=a[f.materialIndex],M=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let b=M,R=E;b<R;b+=3){let w=b,g=b+1,_=b+2;s=Kr(this,m,t,n,c,h,d,w,g,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let f=x,m=S;f<m;f+=3){let M=f,E=f+1,b=f+2;s=Kr(this,a,t,n,c,h,d,M,E,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function _c(i,t,e,n,s,r,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;$r.copy(o),$r.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($r);return c<e.near||c>e.far?null:{distance:c,point:$r.clone(),object:i}}function Kr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Hr),i.getVertexAttribute("position",l,Wr),i.getVertexAttribute("position",c,Xr);let h=_c(i,t,e,n,Hr,Wr,Xr,T3);if(h){let d=new k;Os.getBarycoord(T3,Hr,Wr,Xr,d),s&&(i.getVertexAttribute("uv",o,qr),i.getVertexAttribute("uv",l,Yr),i.getVertexAttribute("uv",c,Zr),h.uv=new kt().addScaledVector(qr,d.x).addScaledVector(Yr,d.y).addScaledVector(Zr,d.z)),r&&(i.getVertexAttribute("uv1",o,qr),i.getVertexAttribute("uv1",l,Yr),i.getVertexAttribute("uv1",c,Zr),h.uv1=new kt().addScaledVector(qr,d.x).addScaledVector(Yr,d.y).addScaledVector(Zr,d.z)),a&&(i.getVertexAttribute("normal",o,S3),i.getVertexAttribute("normal",l,b3),i.getVertexAttribute("normal",c,w3),h.normal=new k().addScaledVector(S3,d.x).addScaledVector(b3,d.y).addScaledVector(w3,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Os.getNormal(Hr,Wr,Xr,u.normal),h.face=u,h.barycoord=d}return h}var Gs=class extends We{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,h=ge,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qi=new ae,E3=new ae,Qr=[],A3=new Ln,vc=new ae,Ts=new re,Es=new Yn,Hs=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),A3.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(A3)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Es.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),E3.multiplyMatrices(n,qi),Ts.matrixWorld=E3,Ts.raycast(t,Qr);for(let a=0,o=Qr.length;a<o;a++){let l=Qr[a];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,J0,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bi=new Yn,yc=new kt(.5,.5),jr=new k,ri=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],x=r[8],S=r[9],f=r[10],m=r[11],M=r[12],E=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,m-x,R-M).normalize(),s[1].setComponents(c+a,p+h,m+x,R+M).normalize(),s[2].setComponents(c+o,p+d,m+S,R+E).normalize(),s[3].setComponents(c-o,p-d,m-S,R-E).normalize(),n)s[4].setComponents(l,u,f,b).normalize(),s[5].setComponents(c-l,p-u,m-f,R-b).normalize();else if(s[4].setComponents(c-l,p-u,m-f,R-b).normalize(),e===hn)s[5].setComponents(c+l,p+u,m+f,R+b).normalize();else if(e===ji)s[5].setComponents(l,u,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);let e=yc.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},R3=new ae,b0=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];R3.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ri),n[s].setFromProjectionMatrix(R3,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var is=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},w0=new k,T0=new k,C3=new ae,As=new ks,t0=new Yn,wo=new k,I3=new k,E0=class extends Ie{constructor(t=new Ae,e=new is){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)w0.fromBufferAttribute(e,s-1),T0.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=w0.distanceTo(T0);t.setAttribute("lineDistance",new Qt(n,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),t0.copy(n.boundingSphere),t0.applyMatrix4(s),t0.radius+=r,t.ray.intersectsSphere(t0)===!1)return;C3.copy(s).invert(),As.copy(t.ray).applyMatrix4(C3);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=p,f=x-1;S<f;S+=c){let m=h.getX(S),M=h.getX(S+1),E=e0(this,t,As,l,m,M,S);E&&e.push(E)}if(this.isLineLoop){let S=h.getX(x-1),f=h.getX(p),m=e0(this,t,As,l,S,f,x-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=p,f=x-1;S<f;S+=c){let m=e0(this,t,As,l,S,S+1,S);m&&e.push(m)}if(this.isLineLoop){let S=e0(this,t,As,l,x-1,p,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function e0(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(w0.fromBufferAttribute(o,s),T0.fromBufferAttribute(o,r),e.distanceSqToSegment(w0,T0,wo,I3)>n)return;wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wo);if(!(c<t.near||c>t.far))return{distance:c,point:I3.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var P3=new k,L3=new k,Ws=class extends E0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)P3.fromBufferAttribute(e,s),L3.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+P3.distanceTo(L3);t.setAttribute("lineDistance",new Qt(n,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xs=class extends We{constructor(t=[],e=Kn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qs=class extends We{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends We{constructor(t,e,n=Mn,s,r,a,o=ge,l=ge,c,h=Cn,d=1){if(h!==Cn&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ys=class extends Jn{constructor(t,e=Mn,n=Kn,s,r,a=ge,o=ge,l,c=Cn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zs=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ai=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function x(S,f,m,M,E,b,R,w,g,_,C){let T=b/g,L=R/_,F=b/2,I=R/2,N=w/2,G=g+1,z=_+1,U=0,q=0,B=new k;for(let W=0;W<z;W++){let nt=W*L-I;for(let it=0;it<G;it++){let gt=it*T-F;B[S]=gt*M,B[f]=nt*E,B[m]=N,c.push(B.x,B.y,B.z),B[S]=0,B[f]=0,B[m]=w>0?1:-1,h.push(B.x,B.y,B.z),d.push(it/g),d.push(1-W/_),U+=1}}for(let W=0;W<_;W++)for(let nt=0;nt<g;nt++){let it=u+nt+G*W,gt=u+nt+G*(W+1),Z=u+(nt+1)+G*(W+1),rt=u+(nt+1)+G*W;l.push(it,gt,rt),l.push(gt,Z,rt),q+=6}o.addGroup(p,q,C),p+=q,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Js=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var A0=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new k,b=new k,R=new k;for(let w=0;w<e.length;w+=3)p(e[w+0],E),p(e[w+1],b),p(e[w+2],R),l(E,b,R,M)}function l(M,E,b,R){let w=R+1,g=[];for(let _=0;_<=w;_++){g[_]=[];let C=M.clone().lerp(b,_/w),T=E.clone().lerp(b,_/w),L=w-_;for(let F=0;F<=L;F++)F===0&&_===w?g[_][F]=C:g[_][F]=C.clone().lerp(T,F/L)}for(let _=0;_<w;_++)for(let C=0;C<2*(w-_)-1;C++){let T=Math.floor(C/2);C%2===0?(u(g[_][T+1]),u(g[_+1][T]),u(g[_][T])):(u(g[_][T+1]),u(g[_+1][T+1]),u(g[_+1][T]))}}function c(M){let E=new k;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(M),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function h(){let M=new k;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let b=f(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;a.push(b,1-R)}x(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],b=a[M+2],R=a[M+4],w=Math.max(E,b,R),g=Math.min(E,b,R);w>.9&&g<.1&&(E<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,E){let b=M*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function x(){let M=new k,E=new k,b=new k,R=new k,w=new kt,g=new kt,_=new kt;for(let C=0,T=0;C<r.length;C+=9,T+=6){M.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),w.set(a[T+0],a[T+1]),g.set(a[T+2],a[T+3]),_.set(a[T+4],a[T+5]),R.copy(M).add(E).add(b).divideScalar(3);let L=f(R);S(w,T+0,M,L),S(g,T+2,E,L),S(_,T+4,b,L)}}function S(M,E,b,R){R<0&&M.x===1&&(a[E]=M.x-1),b.x===0&&b.z===0&&(a[E]=R/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function Mc(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=A4(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ec(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let p=i[u],x=i[u+1];p<o&&(o=p),x<l&&(l=x),p>h&&(h=p),x>d&&(d=x)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return $s(r,a,e,o,l,c,0),a}function A4(i,t,e,n,s){let r;if(s===Oc(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=D3(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=D3(a/n|0,i[a],i[a+1],r);return r&&ss(r,r.next)&&(Qs(r),r=r.next),r}function wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ss(e,e.next)||me(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $s(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Pc(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?bc(i,n,s,r):Sc(i)){t.push(l.i,i.i,c.i),Qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=wc(wi(i),t),$s(i,t,e,n,s,r,2)):a===2&&Tc(i,t,e,n,s,r):$s(wi(i),t,e,n,s,r,1);break}}}function Sc(i){let t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=p&&Rs(s,o,r,l,a,c,x.x,x.y)&&me(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function bc(i,t,e,n){let s=i.prev,r=i,a=i.next;if(me(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),x=Math.min(h,d,u),S=Math.max(o,l,c),f=Math.max(h,d,u),m=Io(p,x,t,e,n),M=Io(S,f,t,e,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=m&&b&&b.z<=M;){if(E.x>=p&&E.x<=S&&E.y>=x&&E.y<=f&&E!==s&&E!==a&&Rs(o,h,l,d,c,u,E.x,E.y)&&me(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=p&&b.x<=S&&b.y>=x&&b.y<=f&&b!==s&&b!==a&&Rs(o,h,l,d,c,u,b.x,b.y)&&me(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=m;){if(E.x>=p&&E.x<=S&&E.y>=x&&E.y<=f&&E!==s&&E!==a&&Rs(o,h,l,d,c,u,E.x,E.y)&&me(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=M;){if(b.x>=p&&b.x<=S&&b.y>=x&&b.y<=f&&b!==s&&b!==a&&Rs(o,h,l,d,c,u,b.x,b.y)&&me(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wc(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ss(n,s)&&C4(n,e,e.next,s)&&Ks(n,s)&&Ks(s,n)&&(t.push(n.i,e.i,s.i),Qs(e),Qs(e.next),e=i=s),e=e.next}while(e!==i);return wi(e)}function Tc(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nc(a,o)){let l=I4(a,o);a=wi(a,a.next),l=wi(l,l.next),$s(a,t,e,n,s,r,0),$s(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ec(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=A4(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dc(c))}s.sort(Ac);for(let r=0;r<s.length;r++)e=Rc(s[r],e);return e}function Ac(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rc(i,t){let e=Cc(i,t);if(!e)return t;let n=I4(e,i);return wi(n,n.next),wi(e,e.next)}function Cc(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ss(i,e))return e;do{if(ss(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&R4(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ks(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Ic(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Ic(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function Pc(i,t,e,n){let s=i;do s.z===0&&(s.z=Io(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lc(s)}function Lc(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Io(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dc(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function R4(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Rs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&R4(i,t,e,n,s,r,a,o)}function Nc(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Uc(i,t)&&(Ks(i,t)&&Ks(t,i)&&Fc(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||ss(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ss(i,t){return i.x===t.x&&i.y===t.y}function C4(i,t,e,n){let s=i0(me(i,t,e)),r=i0(me(i,t,n)),a=i0(me(e,n,i)),o=i0(me(e,n,t));return!!(s!==r&&a!==o||s===0&&n0(i,e,t)||r===0&&n0(i,n,t)||a===0&&n0(e,i,n)||o===0&&n0(e,t,n))}function n0(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function i0(i){return i>0?1:i<0?-1:0}function Uc(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&C4(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ks(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function Fc(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function I4(i,t){let e=Po(i.i,i.x,i.y),n=Po(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function D3(i,t,e,n){let s=Po(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Po(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Oc(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Lo=class{static triangulate(t,e,n=2){return Mc(t,e,n)}},rs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];N3(t),U3(n,t);let a=t.length;e.forEach(N3);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,U3(n,e[l]);let o=Lo.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function N3(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function U3(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var js=class i extends A0{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Dn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],x=[],S=[],f=[];for(let m=0;m<h;m++){let M=m*u-a;for(let E=0;E<c;E++){let b=E*d-r;x.push(b,-M,0),S.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,b=M+c*(m+1),R=M+1+c*(m+1),w=M+1+c*m;p.push(E,b,w),p.push(b,R,w)}this.setIndex(p),this.setAttribute("position",new Qt(x,3)),this.setAttribute("normal",new Qt(S,3)),this.setAttribute("uv",new Qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var tr=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new k,u=new k,p=[],x=[],S=[],f=[];for(let m=0;m<=n;m++){let M=[],E=m/n,b=a+E*o,R=t*Math.cos(b),w=Math.sqrt(t*t-R*R),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let _=0;_<=e;_++){let C=_/e,T=s+C*r;d.x=-w*Math.cos(T),d.y=R,d.z=w*Math.sin(T),x.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),f.push(C+g,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let E=h[m][M+1],b=h[m][M],R=h[m+1][M],w=h[m+1][M+1];(m!==0||a>0)&&p.push(E,b,w),(m!==n-1||l<Math.PI)&&p.push(b,R,w)}this.setIndex(p),this.setAttribute("position",new Qt(x,3)),this.setAttribute("normal",new Qt(S,3)),this.setAttribute("uv",new Qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(F3(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(F3(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function F3(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bc(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function l1(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var P4={clone:Ci,merge:ze},zc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zc,this.fragmentShader=kc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=Bc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},R0=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Un=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=W0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},C0=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f4,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},I0=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function s0(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},P0=class extends oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ao,endingEnd:Ao}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ro:r=t,o=2*e-n;break;case Co:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ro:a=t,l=2*n-e;break;case Co:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),S=x*x,f=S*x,m=-u*f+2*u*S-u*x,M=(1+u)*f+(-1.5-2*u)*S+(-.5+u)*x+1,E=(-1-p)*f+(1.5+p)*S+.5*x,b=p*f-p*S;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+M*a[c+R]+E*a[l+R]+b*a[d+R];return r}},L0=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},D0=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},N0=class extends oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(s-e),S=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*S+a[l+f]*x;return r}let u=o*2,p=t-1;for(let x=0;x!==o;++x){let S=a[c+x],f=a[l+x],m=p*u+x*2,M=d[m],E=d[m+1],b=t*u+x*2,R=h[b],w=h[b+1],g=Vc(n,e,M,R,s);r[x]=L4(g,S,E,w,f)}return r}};function L4(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gc(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vc(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=L4(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Gc(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yi(e,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yi(t.times,Array),values:Yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),s0(t.settings)&&(n.settings={inTangents:Yi(t.settings.inTangents,Array),outTangents:Yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new D0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new L0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new P0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new N0(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cs:e=this.InterpolantFactoryMethodDiscrete;break;case _0:e=this.InterpolantFactoryMethodLinear;break;case l0:e=this.InterpolantFactoryMethodSmooth;break;case Eo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return _0;case this.InterpolantFactoryMethodSmooth:return l0;case this.InterpolantFactoryMethodBezier:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;s0(this.settings)&&(O3(this.settings.inTangents,t),O3(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;s0(this.settings)&&(B3(this.settings.inTangents,t),B3(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kl(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===l0,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let x=0;x!==n;++x){let S=e[d+x];if(S!==e[u+x]||S!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s0(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function O3(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function B3(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=_0;var li=class extends je{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Cs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var U0=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};U0.prototype.ValueTypeName="color";var F0=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};F0.prototype.ValueTypeName="number";var O0=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},er=class extends je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new O0(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends je{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Cs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var B0=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};B0.prototype.ValueTypeName="vector";var z0=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D4=new z0,k0=class{constructor(t){this.manager=t!==void 0?t:D4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};k0.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ir=class extends nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},To=new ae,z3=new k,k3=new k,G0=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;z3.setFromMatrixPosition(t.matrixWorld),e.position.copy(z3),k3.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(k3),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){To.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(To,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ji||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(To)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},r0=new k,a0=new Pn,En=new k,sr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(r0,a0,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(r0,a0,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(r0,a0,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(r0,a0,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},si=new k,G3=new kt,V3=new kt,Ve=class extends sr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=v0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return v0*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,G3,V3),e.subVectors(V3,G3)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(to*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var rr=class extends sr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Do=class extends G0{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Do}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zi=-90,Ji=1,as=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Zi,Ji,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Zi,Ji,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Zi,Ji,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Zi,Ji,t,e);o.layers=this.layers,this.add(o);let l=new Ve(Zi,Ji,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Zi,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},V0=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var c1="\\[\\]\\.:\\/",Hc=new RegExp("["+c1+"]","g"),h1="[^"+c1+"]",Wc="[^"+c1.replace("\\.","")+"]",Xc=/((?:WC+[\/:])*)/.source.replace("WC",h1),qc=/(WCOD+)?/.source.replace("WCOD",Wc),Yc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",h1),Zc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",h1),Jc=new RegExp("^"+Xc+qc+Yc+Zc+"$"),$c=["material","materials","bones","map"],o0=["__proto__","constructor","prototype"],No=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hc,"")}static parseTrackName(t){let e=Jc.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$c.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(o0.includes(n)||o0.includes(e.objectIndex)||o0.includes(s)||o0.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=No;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uf=new Float32Array(1);var g1=class g1{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};g1.prototype.isMatrix2=!0;var Uo=g1;function u1(i,t,e,n){let s=Kc(n);switch(e){case t1:return i*t;case J0:return i*t/s.components*s.byteLength;case $0:return i*t/s.components*s.byteLength;case di:return i*t*2/s.components*s.byteLength;case K0:return i*t*2/s.components*s.byteLength;case e1:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Q0:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:case na:return Math.max(i,16)*Math.max(t,8)/4;case j0:case ea:return Math.max(i,8)*Math.max(t,8)/2;case ia:case sa:case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case pr:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ba:case wa:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ea:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mr:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kc(i){switch(i){case Ye:case $o:return{byteLength:1,components:1};case cs:case Ko:case Sn:return{byteLength:2,components:1};case Y0:case Z0:return{byteLength:2,components:4};case Mn:case q0:case tn:return{byteLength:4,components:1};case Qo:case jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function el(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jc(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let S=u[p],f=u[x];f.start<=S.start+S.count+1?S.count=Math.max(S.count,f.start+f.count-S.start):(++p,u[p]=f)}u.length=p+1;for(let x=0,S=u.length;x<S;x++){let f=u[x];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var th=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eh=`#ifdef USE_ALPHAHASH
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
#endif`,nh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ih=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ah=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,oh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lh=`#ifdef USE_BATCHING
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
#endif`,ch=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fh=`#ifdef USE_IRIDESCENCE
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
#endif`,ph=`#ifdef USE_BUMPMAP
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
#endif`,mh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_h=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bh=`#define PI 3.141592653589793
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
} // validated`,wh=`vec3 transformedNormal = objectNormal;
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
#endif`,Th=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ah=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ch="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ih=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ph=`#ifdef USE_ENVMAP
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
#endif`,Lh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Nh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uh=`#ifdef USE_ENVMAP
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
#endif`,Fh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Oh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Xh=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$h=`PhysicalMaterial material;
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
#endif`,Kh=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Qh=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,tu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eu=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,nu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,su=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ru=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,au=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ou=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cu=`#if defined( USE_POINTS_UV )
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
#endif`,hu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,du=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fu=`#if defined( USE_MORPHCOLORS )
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
#endif`,pu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mu=`#ifdef USE_MORPHTARGETS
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
#endif`,gu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_u=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Su=`#ifdef USE_NORMALMAP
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
#endif`,bu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Au=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ru=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Du=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bu=`float getShadowMask() {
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
}`,zu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ku=`#ifdef USE_SKINNING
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
#endif`,Gu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vu=`#ifdef USE_SKINNING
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
#endif`,Hu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yu=`#ifdef USE_TRANSMISSION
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
#endif`,Zu=`#ifdef USE_TRANSMISSION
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ju=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`#include <common>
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
}`,a2=`#if DEPTH_PACKING == 3200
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
}`,o2=`#define DISTANCE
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
}`,l2=`#define DISTANCE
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,p2=`uniform vec3 diffuse;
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define LAMBERT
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
}`,x2=`#define MATCAP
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
}`,_2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,y2=`#define NORMAL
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
}`,M2=`#define PHONG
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
}`,S2=`#define PHONG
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
}`,b2=`#define STANDARD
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
}`,w2=`#define STANDARD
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
}`,T2=`#define TOON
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
}`,E2=`#define TOON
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
}`,A2=`uniform float size;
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
}`,R2=`uniform vec3 diffuse;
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
}`,C2=`#include <common>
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
}`,I2=`uniform vec3 color;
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
}`,P2=`uniform float rotation;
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
}`,L2=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:th,alphahash_pars_fragment:eh,alphamap_fragment:nh,alphamap_pars_fragment:ih,alphatest_fragment:sh,alphatest_pars_fragment:rh,aomap_fragment:ah,aomap_pars_fragment:oh,batching_pars_vertex:lh,batching_vertex:ch,begin_vertex:hh,beginnormal_vertex:uh,bsdfs:dh,iridescence_fragment:fh,bumpmap_pars_fragment:ph,clipping_planes_fragment:mh,clipping_planes_pars_fragment:gh,clipping_planes_pars_vertex:xh,clipping_planes_vertex:_h,color_fragment:vh,color_pars_fragment:yh,color_pars_vertex:Mh,color_vertex:Sh,common:bh,defaultnormal_vertex:wh,displacementmap_pars_vertex:Th,displacementmap_vertex:Eh,emissivemap_fragment:Ah,emissivemap_pars_fragment:Rh,colorspace_fragment:Ch,colorspace_pars_fragment:Ih,envmap_fragment:Ph,envmap_common_pars_fragment:Lh,envmap_pars_fragment:Dh,envmap_pars_vertex:Nh,envmap_physical_pars_fragment:Xh,envmap_vertex:Uh,fog_vertex:Fh,fog_pars_vertex:Oh,fog_fragment:Bh,fog_pars_fragment:zh,gradientmap_pars_fragment:kh,lightmap_pars_fragment:Gh,lights_lambert_fragment:Vh,lights_lambert_pars_fragment:Hh,lights_pars_begin:Wh,lights_toon_fragment:qh,lights_toon_pars_fragment:Yh,lights_phong_fragment:Zh,lights_phong_pars_fragment:Jh,lights_physical_fragment:$h,lights_physical_pars_fragment:Kh,lights_fragment_begin:Qh,lights_fragment_maps:jh,lights_fragment_end:tu,lightprobes_pars_fragment:eu,logdepthbuf_fragment:nu,logdepthbuf_pars_fragment:iu,logdepthbuf_pars_vertex:su,logdepthbuf_vertex:ru,map_fragment:au,map_pars_fragment:ou,map_particle_fragment:lu,map_particle_pars_fragment:cu,metalnessmap_fragment:hu,metalnessmap_pars_fragment:uu,morphinstance_vertex:du,morphcolor_vertex:fu,morphnormal_vertex:pu,morphtarget_pars_vertex:mu,morphtarget_vertex:gu,normal_fragment_begin:xu,normal_fragment_maps:_u,normal_pars_fragment:vu,normal_pars_vertex:yu,normal_vertex:Mu,normalmap_pars_fragment:Su,clearcoat_normal_fragment_begin:bu,clearcoat_normal_fragment_maps:wu,clearcoat_pars_fragment:Tu,iridescence_pars_fragment:Eu,opaque_fragment:Au,packing:Ru,premultiplied_alpha_fragment:Cu,project_vertex:Iu,dithering_fragment:Pu,dithering_pars_fragment:Lu,roughnessmap_fragment:Du,roughnessmap_pars_fragment:Nu,shadowmap_pars_fragment:Uu,shadowmap_pars_vertex:Fu,shadowmap_vertex:Ou,shadowmask_pars_fragment:Bu,skinbase_vertex:zu,skinning_pars_vertex:ku,skinning_vertex:Gu,skinnormal_vertex:Vu,specularmap_fragment:Hu,specularmap_pars_fragment:Wu,tonemapping_fragment:Xu,tonemapping_pars_fragment:qu,transmission_fragment:Yu,transmission_pars_fragment:Zu,uv_pars_fragment:Ju,uv_pars_vertex:$u,uv_vertex:Ku,worldpos_vertex:Qu,background_vert:ju,background_frag:t2,backgroundCube_vert:e2,backgroundCube_frag:n2,cube_vert:i2,cube_frag:s2,depth_vert:r2,depth_frag:a2,distance_vert:o2,distance_frag:l2,equirect_vert:c2,equirect_frag:h2,linedashed_vert:u2,linedashed_frag:d2,meshbasic_vert:f2,meshbasic_frag:p2,meshlambert_vert:m2,meshlambert_frag:g2,meshmatcap_vert:x2,meshmatcap_frag:_2,meshnormal_vert:v2,meshnormal_frag:y2,meshphong_vert:M2,meshphong_frag:S2,meshphysical_vert:b2,meshphysical_frag:w2,meshtoon_vert:T2,meshtoon_frag:E2,points_vert:A2,points_frag:R2,shadow_vert:C2,shadow_frag:I2,sprite_vert:P2,sprite_frag:L2},vr=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Ti});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=He),new as(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Da=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new as(1,10,null),this._boxMesh=new re(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Kn||t.mapping===ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=U4(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=N4(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=U4(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N4(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Na(i,t,e){return new vr(i,{minFilter:Ai,generateMipmaps:t,type:Sn,colorSpace:Is,depthBuffer:e})}function us(i,t,e){return new Nn({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:Le,blending:Ti,depthTest:!1,depthWrite:!1})}function N4(i){return us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function U4(i){return us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D2=256,F4=256,N2=512,v1=class{constructor(t){this._cubeMapGenerator=new Da(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ia(6/r),16),D2),o=Math.min(2*a,F4),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Na(a,!1,!1),n.texture.minFilter=He);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=U2());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Kn||t.mapping===ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ia(s),F4),N2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Na(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function U2(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var vt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},zn={basic:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:ze([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:ze([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:ze([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:ze([vt.points,vt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:ze([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:ze([vt.common,vt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:ze([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:ze([vt.sprite,vt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:ze([vt.common,vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:ze([vt.lights,vt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};zn.physical={uniforms:ze([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Pa={r:0,b:0,g:0},F2=new ae,nl=new Bt;nl.set(-1,0,0,0,1,0,0,0,1);function O2(i,t,e,n,s,r){let a=new Ct(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,x=null;function S(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let g=w.mapping;(g===Kn||g===ui||g===lr||g===cr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(R):w=t.get(w)}return w}function f(R){let w=R.background,g=p.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(R,g));let _=R.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==_){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new v1(i)),g.renderTarget=x.fromTexture(w,_,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function m(R){let w=!1,g=S(R);g===null?E(a,o):g&&g.isColor&&(E(g,1),w=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,w){let g=S(w);g&&g.isCubeTexture?(c===void 0&&(c=new re(new ai(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ci(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F2.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nl),c.material.toneMapped=Yt.getTransfer(g.colorSpace)!==se,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new re(new Dn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ci(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(g.colorSpace)!==se,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,w){R.getRGB(Pa,l1(i)),e.buffers.color.setClear(Pa.r,Pa.g,Pa.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:m,addToRenderList:M,dispose:b}}function B2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,I,N,G){let z=!1,U=d(L,N,I,F);r!==U&&(r=U,c(r.object)),z=p(L,N,I,G),z&&x(L,N,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(L,F,I,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,F,I,N){let G=N.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let U=L.isInstancedMesh===!0?L.id:0,q=z[U];q===void 0&&(q={},z[U]=q);let B=q[I.id];B===void 0&&(B={},q[I.id]=B);let W=B[G];return W===void 0&&(W=u(l()),B[G]=W),W}function u(L){let F=[],I=[],N=[];for(let G=0;G<e;G++)F[G]=0,I[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:N,object:L,attributes:{},index:null}}function p(L,F,I,N){let G=r.attributes,z=F.attributes,U=0,q=I.getAttributes();for(let B in q)if(q[B].location>=0){let nt=G[B],it=z[B];if(it===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),nt===void 0||nt.attribute!==it||it&&nt.data!==it.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function x(L,F,I,N){let G={},z=F.attributes,U=0,q=I.getAttributes();for(let B in q)if(q[B].location>=0){let nt=z[B];nt===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));let it={};it.attribute=nt,nt&&nt.data&&(it.data=nt.data),G[B]=it,U++}r.attributes=G,r.attributesNum=U,r.index=N}function S(){let L=r.newAttributes;for(let F=0,I=L.length;F<I;F++)L[F]=0}function f(L){m(L,0)}function m(L,F){let I=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;I[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),G[L]!==F&&(i.vertexAttribDivisor(L,F),G[L]=F)}function M(){let L=r.newAttributes,F=r.enabledAttributes;for(let I=0,N=F.length;I<N;I++)F[I]!==L[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function E(L,F,I,N,G,z,U){U===!0?i.vertexAttribIPointer(L,F,I,G,z):i.vertexAttribPointer(L,F,I,N,G,z)}function b(L,F,I,N){S();let G=N.attributes,z=I.getAttributes(),U=F.defaultAttributeValues;for(let q in z){let B=z[q];if(B.location>=0){let W=G[q];if(W===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let nt=W.normalized,it=W.itemSize,gt=t.get(W);if(gt===void 0)continue;let Z=gt.buffer,rt=gt.type,lt=gt.bytesPerElement,wt=rt===i.INT||rt===i.UNSIGNED_INT||W.gpuType===q0;if(W.isInterleavedBufferAttribute){let at=W.data,Ut=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ee=W.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let At=0;At<B.locationSize;At++)m(B.location+At,at.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let At=0;At<B.locationSize;At++)f(B.location+At);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let At=0;At<B.locationSize;At++)E(B.location+At,it/B.locationSize,rt,nt,Ut*lt,(ee+it/B.locationSize*At)*lt,wt)}else{if(W.isInstancedBufferAttribute){for(let at=0;at<B.locationSize;at++)m(B.location+at,W.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let at=0;at<B.locationSize;at++)f(B.location+at);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let at=0;at<B.locationSize;at++)E(B.location+at,it/B.locationSize,rt,nt,it*lt,it/B.locationSize*at*lt,wt)}}else if(U!==void 0){let nt=U[q];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(B.location,nt);break;case 3:i.vertexAttrib3fv(B.location,nt);break;case 4:i.vertexAttrib4fv(B.location,nt);break;default:i.vertexAttrib1fv(B.location,nt)}}}}M()}function R(){C();for(let L in n){let F=n[L];for(let I in F){let N=F[I];for(let G in N){let z=N[G];for(let U in z)h(z[U].object),delete z[U];delete N[G]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let I in F){let N=F[I];for(let G in N){let z=N[G];for(let U in z)h(z[U].object),delete z[U];delete N[G]}}delete n[L.id]}function g(L){for(let F in n){let I=n[F];for(let N in I){let G=I[N];if(G[L.id]===void 0)continue;let z=G[L.id];for(let U in z)h(z[U].object),delete z[U];delete G[L.id]}}}function _(L){for(let F in n){let I=n[F],N=L.isInstancedMesh===!0?L.id:0,G=I[N];if(G!==void 0){for(let z in G){let U=G[z];for(let q in U)h(U[q].object),delete U[q];delete G[z]}delete I[N],Object.keys(I).length===0&&delete n[F]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:f,disableUnusedAttributes:M}}function z2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==bn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ye&&g!==tn&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:b,maxSamples:R,samples:w}}function G2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,S=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let M=r?0:n,E=M*4,b=m.clippingState||null;l.value=b,b=h(x,u,E,p);for(let R=0;R!==E;++R)b[R]=e[R];m.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,x){let S=d!==null?d.length:0,f=null;if(S!==0){if(f=l.value,x!==!0||f===null){let m=p+S*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,b=p;E!==S;++E,b+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var O4=256,V2=3,H2=20,il=256,sl=16,W2=3,X2=new k,q2=new Ct,Ua=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Da(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=X2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(q2));let f=new as(n,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(O4,Ia(t))}_fromTexture(t,e){t.mapping===Kn||t.mapping===ui?this._setSize(t.image.length===0?O4:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Na(t,!1,!1),n=Math.log2(t)-V2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Na(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y2(),this._integrationMaterial=Z2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sl);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-W2)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(il*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=J2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Y2(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${il}u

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
	`)}function Z2(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sl}},`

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
	`)}function J2(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H2}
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
	`)}function $2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===lr||p===cr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new vr(x.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===lr||p===cr,S=p===Kn||p===ui;if(x||S){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ua(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let M=u.image;return x&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new Ua(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===lr?u.mapping=Kn:p===cr&&(u.mapping=ui),u}function l(u){let p=0,x=6;for(let S=0;S<x;S++)u[S]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function K2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function Q2(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(x){let S=x.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function d(x){let S=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let M=S!==null?S.count:f.count-1,E=f.count>=65535?zs:Bs,b=new E(Math.ceil(M/3)*6,1),R=b.array;if(S!==null){let g=S.array;m=S.version;for(let _=0,C=0;_<M;_+=3){let T=g[_+0],L=g[_+1],F=g[_+2];R[C++]=T,R[C++]=L,R[C++]=L,R[C++]=F,R[C++]=F,R[C++]=T}}else{m=f.version;for(let g=0,_=0;g<M;g+=3){let C=g+0,T=g+1,L=g+2;R[_++]=C,R[_++]=T,R[_++]=T,R[_++]=L,R[_++]=L,R[_++]=C}}b.version=m;let w=r.get(x);w&&t.remove(w),r.set(x,b)}function u(x){let S=r.get(x);if(S){let f=x.index;f!==null&&S.version<f.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function j2(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let S=0;for(let f=0;f<p;f++)S+=u[f];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function td(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ed(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;p===!0&&(E=1),x===!0&&(E=2),S===!0&&(E=3);let b=o.attributes.position.count*E,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*R*4*d),g=new Ds(w,b,R,d);g.type=tn,g.needsUpdate=!0;let _=E*4;for(let T=0;T<d;T++){let L=f[T],F=m[T],I=M[T],N=b*R*4*T;for(let G=0;G<L.count;G++){let z=G*_;p===!0&&(s.fromBufferAttribute(L,G),w[N+z+0]=s.x,w[N+z+1]=s.y,w[N+z+2]=s.z,w[N+z+3]=0),x===!0&&(s.fromBufferAttribute(F,G),w[N+z+4]=s.x,w[N+z+5]=s.y,w[N+z+6]=s.z,w[N+z+7]=0),S===!0&&(s.fromBufferAttribute(I,G),w[N+z+8]=s.x,w[N+z+9]=s.y,w[N+z+10]=s.z,w[N+z+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new kt(b,R)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function nd(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var id={[Go]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Ho]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function sd(i,t,e,n,s,r){let a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let d=new R0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new re(h,d),p=new rr(-1,1,1,-1,0,1),x=null,S=null,f=!1,m,M=null,E=[],b=!1,R=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let _=0;_<E.length;_++){let C=E[_];C.setSize&&C.setSize(w,g)}},this.setEffects=function(w){E=w,b=E.length>0&&E[0].isRenderPass===!0;let g=a.width,_=a.height;E.length>0&&o===null&&(o=new Qe(g,_,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(g,_,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Jn(g,_),r===!0&&(c.format=On,c.type=Ri)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<E.length;T++){let L=E[T];L.setSize&&L.setSize(g,_),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,g){if(f||w.toneMapping===Fn&&E.length===0)return!1;if(M=g,g!==null){let _=g.width,C=g.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Fn,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,f=!0;let g=performance.now(),_=(g-R)/1e3;R=g;let C=a,T=o;for(let L=0;L<E.length;L++){let F=E[L];F.enabled!==!1&&(F.render(w,T,C,_),F.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(x!==w.outputColorSpace||S!==w.toneMapping){x=w.outputColorSpace,S=w.toneMapping,d.defines={},Yt.getTransfer(x)===se&&(d.defines.SRGB_TRANSFER="");let L=id[S];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(M),w.render(u,p),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var rl=new We,al=new Jn(1,1),ol=new Ys(1),ll=new Ds,cl=new S0,hl=new Xs,B4=[],z4=[],k4=new Float32Array(16),G4=new Float32Array(9),V4=new Float32Array(4);function ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=B4[s];if(r===void 0&&(r=new Float32Array(s),B4[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oa(i,t){let e=z4[t];e===void 0&&(e=new Int32Array(t),z4[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ad(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function od(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function ld(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function cd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;V4.set(n),i.uniformMatrix2fv(this.addr,!1,V4),Te(e,n)}}function hd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;G4.set(n),i.uniformMatrix3fv(this.addr,!1,G4),Te(e,n)}}function ud(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;k4.set(n),i.uniformMatrix4fv(this.addr,!1,k4),Te(e,n)}}function dd(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function pd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function md(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function gd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function _d(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function vd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function Ba(i){return i.version===0&&(i.compareFunction=s1,i.needsUpdate=!0),i}function yd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ba(al):r=rl,e.setTexture2D(t||r,s)}function Md(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cl,s)}function Sd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ba(ol):r=hl,e.setTextureCube(t||r,s)}function bd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ll,s)}function wd(i){switch(i){case 5126:return rd;case 35664:return ad;case 35665:return od;case 35666:return ld;case 35674:return cd;case 35675:return hd;case 35676:return ud;case 5124:case 35670:return dd;case 35667:case 35671:return fd;case 35668:case 35672:return pd;case 35669:case 35673:return md;case 5125:return gd;case 36294:return xd;case 36295:return _d;case 36296:return vd;case 35678:case 36198:case 36298:case 36306:case 35682:return yd;case 35679:case 36299:case 36307:return Md;case 35680:case 36300:case 36308:case 36293:return Sd;case 36289:case 36303:case 36311:case 36292:return bd}}function Td(i,t){i.uniform1fv(this.addr,t)}function Ed(i,t){let e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function Ad(i,t){let e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Rd(i,t){let e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Cd(i,t){let e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Id(i,t){let e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pd(i,t){let e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ld(i,t){i.uniform1iv(this.addr,t)}function Dd(i,t){i.uniform2iv(this.addr,t)}function Nd(i,t){i.uniform3iv(this.addr,t)}function Ud(i,t){i.uniform4iv(this.addr,t)}function Fd(i,t){i.uniform1uiv(this.addr,t)}function Od(i,t){i.uniform2uiv(this.addr,t)}function Bd(i,t){i.uniform3uiv(this.addr,t)}function zd(i,t){i.uniform4uiv(this.addr,t)}function kd(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ba(al):a=rl;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Gd(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cl,r[a])}function Vd(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ba(ol):a=hl;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Hd(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ll,r[a])}function Wd(i){switch(i){case 5126:return Td;case 35664:return Ed;case 35665:return Ad;case 35666:return Rd;case 35674:return Cd;case 35675:return Id;case 35676:return Pd;case 5124:case 35670:return Ld;case 35667:case 35671:return Dd;case 35668:case 35672:return Nd;case 35669:case 35673:return Ud;case 5125:return Fd;case 36294:return Od;case 36295:return Bd;case 36296:return zd;case 35678:case 36198:case 36298:case 36306:case 35682:return kd;case 35679:case 36299:case 36307:return Gd;case 35680:case 36300:case 36308:case 36293:return Vd;case 36289:case 36303:case 36311:case 36292:return Hd}}var y1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wd(e.type)}},M1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wd(e.type)}},S1=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},x1=/(\w+)(\])?(\[|\.)?/g;function H4(i,t){i.seq.push(t),i.map[t.id]=t}function Xd(i,t,e){let n=i.name,s=n.length;for(x1.lastIndex=0;;){let r=x1.exec(n),a=x1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){H4(e,c===void 0?new y1(o,i,t):new M1(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new S1(o),H4(e,d)),e=d}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Xd(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function W4(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qd=37297,Yd=0;function Zd(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var X4=new Bt;function Jd(i){Yt._getMatrix(X4,Yt.workingColorSpace,i);let t=`mat3( ${X4.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case Ps:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function q4(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zd(i.getShaderSource(t),o)}else return r}function $d(i,t){let e=Jd(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kd={[Go]:"Linear",[Vo]:"Reinhard",[Ho]:"Cineon",[Wo]:"ACESFilmic",[qo]:"AgX",[Yo]:"Neutral",[Xo]:"Custom"};function Qd(i,t){let e=Kd[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var La=new k;function jd(){Yt.getLuminanceCoefficients(La);let i=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function e5(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n5(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _r(i){return i!==""}function Y4(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Z4(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i5=/^[ \t]*#include +<([\w\d./]+)>/gm;function b1(i){return i.replace(i5,s5)}function s5(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return b1(e)}var r5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J4(i){return i.replace(r5,a5)}function a5(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $4(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var o5={[or]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function l5(i){return o5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c5={[ui]:"ENVMAP_MODE_REFRACTION"};function h5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u5={[W0]:"ENVMAP_BLENDING_MULTIPLY",[h4]:"ENVMAP_BLENDING_MIX",[u4]:"ENVMAP_BLENDING_ADD"};function d5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u5[i.combine]||"ENVMAP_BLENDING_NONE"}function f5(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=l5(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h5(e),d=d5(e),u=t5(e),p=e5(r),x=s.createProgram(),S,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_r).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_r).join(`
`),f.length>0&&(f+=`
`)):(S=[$4(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),f=[$4(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Qd("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,$d("linearToOutputTexel",e.outputColorSpace),jd(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=b1(a),a=Y4(a,e),a=Z4(a,e),o=b1(o),o=Y4(o,e),o=Z4(o,e),a=J4(a),o=J4(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===r1?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===r1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=m+S+a,E=m+f+o,b=W4(s,s.VERTEX_SHADER,M),R=W4(s,s.FRAGMENT_SHADER,E);s.attachShader(x,b),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(R)||"",N=L.trim(),G=F.trim(),z=I.trim(),U=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,R);else{let B=q4(s,b,"vertex"),W=q4(s,R,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+B+`
`+W)}else N!==""?It("WebGLProgram: Program Info Log:",N):(G===""||z==="")&&(q=!1);q&&(T.diagnostics={runnable:U,programLog:N,vertexShader:{log:G,prefix:S},fragmentShader:{log:z,prefix:f}})}s.deleteShader(b),s.deleteShader(R),g=new hs(s,x),_=n5(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,qd)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yd++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=R,this}var p5=0,w1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new T1(t),e.set(t,n)),n}},T1=class{constructor(t){this.id=p5++,this.code=t,this.usedTimes=0}};function m5(i){return i===di||i===pr||i===mr}function g5(i,t,e,n,s,r){let a=new Ns,o=new w1,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,_,C,T,L,F){let I=T.fog,N=L.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=t.get(g.envMap||G,z),q=u[g.type],B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&It("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=W!==void 0?W.length:0,it=0;N.morphAttributes.position!==void 0&&(it=1),N.morphAttributes.normal!==void 0&&(it=2),N.morphAttributes.color!==void 0&&(it=3);let gt,Z,rt,lt;if(q){let _t=zn[q];gt=_t.vertexShader,Z=_t.fragmentShader}else{gt=g.vertexShader,Z=g.fragmentShader;let _t=o.getVertexShaderStage(g),Ht=o.getFragmentShaderStage(g);o.update(g,_t,Ht),rt=_t.id,lt=Ht.id}let wt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,ee=L.isBatchedMesh===!0,At=!!g.map,ne=!!g.matcap,Gt=!!U,Pt=Gt&&U.isPMREMTexture===!0,ie=!!g.aoMap,Jt=!!g.lightMap,he=!!g.bumpMap&&g.wireframe===!1,$t=!!g.normalMap,qe=!!g.displacementMap,Ce=!!g.emissiveMap,Ze=!!g.metalnessMap,an=!!g.roughnessMap,on=g.anisotropy>0,O=g.clearcoat>0,ln=g.diffuseRoughness>0,fe=g.dispersion>0,pe=g.retroreflectivity>0,ht=g.iridescence>0,Se=g.sheen>0,Lt=g.transmission>0,zt=on&&!!g.anisotropyMap,A=O&&!!g.clearcoatMap,v=O&&!!g.clearcoatNormalMap,V=O&&!!g.clearcoatRoughnessMap,j=ln&&!!g.diffuseRoughnessMap,Q=ht&&!!g.iridescenceMap,ot=ht&&!!g.iridescenceThicknessMap,ut=Se&&!!g.sheenColorMap,$=Se&&!!g.sheenRoughnessMap,K=!!g.specularMap,ct=!!g.specularColorMap,Mt=!!g.specularIntensityMap,P=Lt&&!!g.transmissionMap,J=Lt&&!!g.thicknessMap,tt=!!g.gradientMap,st=!!g.alphaMap,pt=g.alphaTest>0,xt=!!g.alphaHash,Dt=!!g.extensions,et=Fn;g.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Vt=Pt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Et={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:gt,fragmentShader:Z,defines:g.defines,customVertexShaderID:rt,customFragmentShaderID:lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:ee,batchingColor:ee&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:At,matcap:ne,envMap:Gt,envMapMode:Gt&&U.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Vt.length-1:null,envMapSize:Pt?Vt[0].width:null,aoMap:ie,lightMap:Jt,bumpMap:he,normalMap:$t,displacementMap:qe,emissiveMap:Ce,normalMapObjectSpace:$t&&g.normalMapType===p4,normalMapTangentSpace:$t&&g.normalMapType===Ca,packedNormalMap:$t&&g.normalMapType===Ca&&m5(g.normalMap.format),metalnessMap:Ze,roughnessMap:an,anisotropy:on,anisotropyMap:zt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:ln,diffuseRoughnessMap:j,dispersion:fe,retroreflection:pe,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:Se,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:K,specularColorMap:ct,specularIntensityMap:Mt,transmission:Lt,transmissionMap:P,thicknessMap:J,gradientMap:tt,opaque:g.transparent===!1&&g.blending===ls&&g.alphaToCoverage===!1,alphaMap:st,alphaTest:pt,alphaHash:xt,combine:g.combine,mapUv:At&&p(g.map.channel),aoMapUv:ie&&p(g.aoMap.channel),lightMapUv:Jt&&p(g.lightMap.channel),bumpMapUv:he&&p(g.bumpMap.channel),normalMapUv:$t&&p(g.normalMap.channel),displacementMapUv:qe&&p(g.displacementMap.channel),emissiveMapUv:Ce&&p(g.emissiveMap.channel),metalnessMapUv:Ze&&p(g.metalnessMap.channel),roughnessMapUv:an&&p(g.roughnessMap.channel),anisotropyMapUv:zt&&p(g.anisotropyMap.channel),clearcoatMapUv:A&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(g.sheenRoughnessMap.channel),specularMapUv:K&&p(g.specularMap.channel),specularColorMapUv:ct&&p(g.specularColorMap.channel),specularIntensityMapUv:Mt&&p(g.specularIntensityMap.channel),transmissionMapUv:P&&p(g.transmissionMap.channel),thicknessMapUv:J&&p(g.thicknessMap.channel),alphaMapUv:st&&p(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&($t||on),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(At||st),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&$t===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:it,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:At&&g.map.isVideoTexture===!0&&Yt.getTransfer(g.map.colorSpace)===se,decodeVideoTextureEmissive:Ce&&g.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(g.emissiveMap.colorSpace)===se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===un,flipSided:g.side===Le,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Dt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&g.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function S(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)_.push(C),_.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(f(_,g),m(_,g)),_.push(g.customProgramCacheKey),_.join()}function f(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function m(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let _=u[g.type],C;if(_){let T=zn[_];C=P4.clone(T.uniforms)}else C=g.uniforms;return C}function E(g,_){let C=h.get(_);return C!==void 0?++C.usedTimes:(C=new f5(i,_,g,s),c.push(C),h.set(_,C)),C}function b(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:w}}function x5(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _5(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function K4(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Q4(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,S,f,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:f,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=x,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=f,M.group=m),t++,M}function l(u,p,x,S,f,m,M){M.reversedDepth===!0&&(f=-f);let E=o(u,p,x,S,f,m);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):e.push(E)}function c(u,p,x,S,f,m){let M=o(u,p,x,S,f,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||_5),n.length>1&&n.sort(p||K4),s.length>1&&s.sort(p||K4)}function d(){for(let u=t,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function v5(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Q4,i.set(n,[a])):s>=r.length?(a=new Q4,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function y5(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ct};break;case"SpotLight":e={position:new k,direction:new k,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function M5(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var S5=0;function b5(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w5(i){let t=new y5,e=M5(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ae,a=new ae;function o(c){let h=0,d=0,u=0,p=0,x=0,S=0,f=0,m=0,M=0,E=0,b=0,R=0,w=0,g=0,_=0,C=0;c.sort(b5);for(let L=0,F=c.length;L<F;L++){let I=c[L],N=I.color,G=I.intensity,z=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===di?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*G,d+=N.g*G,u+=N.b*G;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[x]=W,n.sunShadowMap[x]=U;let nt=B.getViewportCount();for(let it=0;it<nt;it++)n.sunShadowMatrix[S+it]=B.getMatrix(it),n.sunShadowCascade[S+it]=B._cascadeData[it];S+=nt,x++}n.sun[p]=q,p++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=I.shadow.matrix,R++}n.directional[f]=q,f++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(N).multiplyScalar(G),q.distance=z,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[M]=q;let B=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,B.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[M]=B.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=U,g++}M++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(N).multiplyScalar(G),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=q,E++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let B=I.shadow,W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=q,m++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(G),q.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[b]=q,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==p||T.directionalLength!==f||T.pointLength!==m||T.spotLength!==M||T.rectAreaLength!==E||T.hemiLength!==b||T.numSunShadows!==x||T.numDirectionalShadows!==R||T.numPointShadows!==w||T.numSpotShadows!==g||T.numSpotMaps!==_)&&(n.sun.length=p,n.directional.length=f,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-C,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=C,T.sunLength=p,T.directionalLength=f,T.pointLength=m,T.spotLength=M,T.rectAreaLength=E,T.hemiLength=b,T.numSunShadows=x,T.numDirectionalShadows=R,T.numPointShadows=w,T.numSpotShadows=g,T.numSpotMaps=_,n.version=S5++)}function l(c,h){let d=0,u=0,p=0,x=0,S=0,f=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let b=c[M];if(b.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(b.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(b.isRectAreaLight){let R=n.rectArea[S];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let R=n.hemi[f];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function j4(i){let t=new w5(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function T5(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new j4(i),t.set(s,[o])):r>=a.length?(o=new j4(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var E5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A5=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,R5=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],C5=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],tl=new ae,xr=new k,_1=new k;function I5(i,t,e){let n=new ri,s=new kt,r=new kt,a=new ce,o=new C0,l=new I0,c={},h=e.maxTextureSize,d={[hi]:Le,[Le]:hi,[un]:un},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:E5,fragmentShader:A5}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ae;x.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new re(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let m=this.type;this.render=function(w,g,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===X3&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=m!==this.type;I&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=w.length;N<G;N++){let z=w[N],U=z.shadow;if(U===void 0){It("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===os){if(z.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Qe(s.x,s.y,{format:di,type:Sn,minFilter:He,magFilter:He,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new Jn(s.x,s.y,tn),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=Cn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ge,U.map.depthTexture.magFilter=ge}else z.isPointLight?(U.map=new vr(s.x),U.map.depthTexture=new Ys(s.x,Mn)):(U.map=new Qe(s.x,s.y),U.map.depthTexture=new Jn(s.x,s.y,Mn)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=Cn,this.type===or?(U.map.depthTexture.compareFunction=B?i1:n1,U.map.depthTexture.minFilter=He,U.map.depthTexture.magFilter=He):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ge,U.map.depthTexture.magFilter=ge);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,_);let nt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let it=0;it<W;it++){let gt=U.getCamera(it);if(z.isPointLight){let Z=U.camera,rt=U.matrix,lt=z.distance||Z.far;lt!==Z.far&&(Z.far=lt,Z.updateProjectionMatrix()),xr.setFromMatrixPosition(z.matrixWorld),Z.position.copy(xr),_1.copy(Z.position),_1.add(R5[it]),Z.up.copy(C5[it]),Z.lookAt(_1),Z.updateMatrixWorld(),rt.makeTranslation(-xr.x,-xr.y,-xr.z),tl.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(tl,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,it),i.clear();else{it===0&&(i.setRenderTarget(U.map),i.clear());let Z=U.getViewport(it);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=U.getFrustum(it),b(g,_,gt,z,nt,this.type)}U.isPointLightShadow!==!0&&this.type===os&&M(U,_),U.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(C,T,L)};function M(w,g){let _=t.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Qe(s.x,s.y,{format:di,type:Sn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,_,u,S,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,_,p,S,null)}function E(w,g,_,C){let T=null,L=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)T=L;else if(T=_.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=T.uuid,I=g.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let G=N[I];G===void 0&&(G=T.clone(),N[I]=G,g.addEventListener("dispose",R)),T=G}if(T.visible=g.visible,T.wireframe=g.wireframe,C===os?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=_}return T}function b(w,g,_,C,T,L){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===os)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let N=t.update(w),G=w.material;if(Array.isArray(G)){let z=N.groups;for(let U=0,q=z.length;U<q;U++){let B=z[U],W=G[B.materialIndex];if(W&&W.visible){let nt=E(w,W,C,L);w.onBeforeShadow(i,w,g,_,N,nt,B),i.renderBufferDirect(_,null,N,nt,w,B),w.onAfterShadow(i,w,g,_,N,nt,B)}}}else if(G.visible){let z=E(w,G,C,L);w.onBeforeShadow(i,w,g,_,N,z,null),i.renderBufferDirect(_,null,N,z,w,null),w.onAfterShadow(i,w,g,_,N,z,null)}}let I=w.children;for(let N=0,G=I.length;N<G;N++)b(I[N],g,_,C,T,L)}function R(w){w.target.removeEventListener("dispose",R);for(let _ in c){let C=c[_],T=w.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function P5(i,t){function e(){let P=!1,J=new ce,tt=null,st=new ce(0,0,0,0);return{setMask:function(pt){tt!==pt&&!P&&(i.colorMask(pt,pt,pt,pt),tt=pt)},setLocked:function(pt){P=pt},setClear:function(pt,xt,Dt,et,Vt){Vt===!0&&(pt*=et,xt*=et,Dt*=et),J.set(pt,xt,Dt,et),st.equals(J)===!1&&(i.clearColor(pt,xt,Dt,et),st.copy(J))},reset:function(){P=!1,tt=null,st.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,tt=null,st=null,pt=null;return{setReversed:function(xt){if(J!==xt){let Dt=t.get("EXT_clip_control");xt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),J=xt;let et=pt;pt=null,this.setClear(et)}},getReversed:function(){return J},setTest:function(xt){xt?at(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(xt){tt!==xt&&!P&&(i.depthMask(xt),tt=xt)},setFunc:function(xt){if(J&&(xt=T4[xt]),st!==xt){switch(xt){case h0:i.depthFunc(i.NEVER);break;case u0:i.depthFunc(i.ALWAYS);break;case d0:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case f0:i.depthFunc(i.EQUAL);break;case p0:i.depthFunc(i.GEQUAL);break;case m0:i.depthFunc(i.GREATER);break;case g0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){P=xt},setClear:function(xt){pt!==xt&&(pt=xt,J&&(xt=1-xt),i.clearDepth(xt))},reset:function(){P=!1,tt=null,st=null,pt=null,J=!1}}}function s(){let P=!1,J=null,tt=null,st=null,pt=null,xt=null,Dt=null,et=null,Vt=null;return{setTest:function(Et){P||(Et?at(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Et){J!==Et&&!P&&(i.stencilMask(Et),J=Et)},setFunc:function(Et,_t,Ht){(tt!==Et||st!==_t||pt!==Ht)&&(i.stencilFunc(Et,_t,Ht),tt=Et,st=_t,pt=Ht)},setOp:function(Et,_t,Ht){(xt!==Et||Dt!==_t||et!==Ht)&&(i.stencilOp(Et,_t,Ht),xt=Et,Dt=_t,et=Ht)},setLocked:function(Et){P=Et},setClear:function(Et){Vt!==Et&&(i.clearStencil(Et),Vt=Et)},reset:function(){P=!1,J=null,tt=null,st=null,pt=null,xt=null,Dt=null,et=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],S=null,f=!1,m=null,M=null,E=null,b=null,R=null,w=null,g=null,_=new Ct(0,0,0),C=0,T=!1,L=null,F=null,I=null,N=null,G=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=q>=2);let W=null,nt={},it=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Z=new ce().fromArray(it),rt=new ce().fromArray(gt);function lt(P,J,tt,st){let pt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(P,xt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<tt;Dt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(J+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return xt}let wt={};wt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Ki),$t(!1),qe(Fo),at(i.CULL_FACE),Jt(Ti);function at(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ut(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ee(P,J){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[P]===J?!1:(i.bindFramebuffer(P,J),u[P]=J,!0)}function At(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ne(P,J){let tt=x,st=!1;if(P){tt=p.get(J),tt===void 0&&(tt=[],p.set(J,tt));let pt=P.textures;if(tt.length!==pt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Dt=pt.length;xt<Dt;xt++)tt[xt]=i.COLOR_ATTACHMENT0+xt;tt.length=pt.length,st=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,st=!0);st&&i.drawBuffers(tt)}function Gt(P){return S!==P?(i.useProgram(P),S=P,!0):!1}let Pt={[Ei]:i.FUNC_ADD,[Y3]:i.FUNC_SUBTRACT,[Z3]:i.FUNC_REVERSE_SUBTRACT};Pt[J3]=i.MIN,Pt[$3]=i.MAX;let ie={[K3]:i.ZERO,[Q3]:i.ONE,[j3]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[r4]:i.SRC_ALPHA_SATURATE,[i4]:i.DST_COLOR,[e4]:i.DST_ALPHA,[t4]:i.ONE_MINUS_SRC_COLOR,[ko]:i.ONE_MINUS_SRC_ALPHA,[s4]:i.ONE_MINUS_DST_COLOR,[n4]:i.ONE_MINUS_DST_ALPHA,[a4]:i.CONSTANT_COLOR,[o4]:i.ONE_MINUS_CONSTANT_COLOR,[l4]:i.CONSTANT_ALPHA,[c4]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(P,J,tt,st,pt,xt,Dt,et,Vt,Et){if(P===Ti){f===!0&&(Ut(i.BLEND),f=!1);return}if(f===!1&&(at(i.BLEND),f=!0),P!==q3){if(P!==m||Et!==T){if((M!==Ei||R!==Ei)&&(i.blendEquation(i.FUNC_ADD),M=Ei,R=Ei),Et)switch(P){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFunc(i.ONE,i.ONE);break;case Oo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",P);break}else switch(P){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oo:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bo:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",P);break}E=null,b=null,w=null,g=null,_.set(0,0,0),C=0,m=P,T=Et}return}pt=pt||J,xt=xt||tt,Dt=Dt||st,(J!==M||pt!==R)&&(i.blendEquationSeparate(Pt[J],Pt[pt]),M=J,R=pt),(tt!==E||st!==b||xt!==w||Dt!==g)&&(i.blendFuncSeparate(ie[tt],ie[st],ie[xt],ie[Dt]),E=tt,b=st,w=xt,g=Dt),(et.equals(_)===!1||Vt!==C)&&(i.blendColor(et.r,et.g,et.b,Vt),_.copy(et),C=Vt),m=P,T=!1}function he(P,J){P.side===un?Ut(i.CULL_FACE):at(i.CULL_FACE);let tt=P.side===Le;J&&(tt=!tt),$t(tt),P.blending===ls&&P.transparent===!1?Jt(Ti):Jt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let st=P.stencilWrite;o.setTest(st),st&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ze(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function qe(P){P!==H3?(at(i.CULL_FACE),P!==F&&(P===Fo?i.cullFace(i.BACK):P===W3?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),F=P}function Ce(P){P!==I&&(U&&i.lineWidth(P),I=P)}function Ze(P,J,tt){P?(at(i.POLYGON_OFFSET_FILL),(N!==J||G!==tt)&&(N=J,G=tt,a.getReversed()&&(J=-J,tt=-tt),i.polygonOffset(J,tt))):Ut(i.POLYGON_OFFSET_FILL)}function an(P){P?at(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function on(P){P===void 0&&(P=i.TEXTURE0+z-1),W!==P&&(i.activeTexture(P),W=P)}function O(P,J,tt){tt===void 0&&(W===null?tt=i.TEXTURE0+z-1:tt=W);let st=nt[tt];st===void 0&&(st={type:void 0,texture:void 0},nt[tt]=st),(st.type!==P||st.texture!==J)&&(W!==tt&&(i.activeTexture(tt),W=tt),i.bindTexture(P,J||wt[P]),st.type=P,st.texture=J)}function ln(){let P=nt[W];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function ht(){try{i.texSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Se(){try{i.texSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function V(){try{i.texImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function j(){try{i.texImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Q(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function ot(P,J){d[P]!==J&&(i.pixelStorei(P,J),d[P]=J)}function ut(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function $(P){rt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),rt.copy(P))}function K(P,J){let tt=c.get(J);tt===void 0&&(tt=new WeakMap,c.set(J,tt));let st=tt.get(P);st===void 0&&(st=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,st,st),tt.set(P,st))}function ct(P,J,tt){let pt=c.get(J).get(P);l[pt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,tt),l[pt]=tt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,nt={},u={},l={},p=new WeakMap,x=[],S=null,f=!1,m=null,M=null,E=null,b=null,R=null,w=null,g=null,_=new Ct(0,0,0),C=0,T=!1,L=null,F=null,I=null,N=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ut,bindFramebuffer:ee,getBoundFramebuffer:At,drawBuffers:ne,useProgram:Gt,setBlending:Jt,setMaterial:he,setFlipSided:$t,setCullFace:qe,setLineWidth:Ce,setPolygonOffset:Ze,setScissorTest:an,activeTexture:on,bindTexture:O,unbindTexture:ln,compressedTexImage2D:fe,compressedTexImage3D:pe,texImage2D:V,texImage3D:j,pixelStorei:ot,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:ct,texStorage2D:A,texStorage3D:v,texSubImage2D:ht,texSubImage3D:Se,compressedTexSubImage2D:Lt,compressedTexSubImage3D:zt,scissor:ut,viewport:$,reset:Mt}}function L5(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d=new Set,u,p=new WeakMap,x=new Set,S=new FinalizationRegistry(A=>x.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return f?new OffscreenCanvas(A,v):Ls("canvas")}function M(A,v,V){let j=1,Q=zt(A);if((Q.width>V||Q.height>V)&&(j=V/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(j*Q.width),ut=Math.floor(j*Q.height);u===void 0&&(u=m(ot,ut));let $=v?m(ot,ut):u;return $.width=ot,$.height=ut,$.getContext("2d").drawImage(A,0,0,ot,ut),It("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ut+")."),$}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,v,V,j,Q,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;j&&(ut=t.get("EXT_texture_norm16"),ut||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8),V===i.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),V===i.SHORT&&ut&&($=ut.R16_SNORM_EXT)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),v===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8),V===i.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),V===i.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),V===i.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){let K=ot?Ps:Yt.getTransfer(Q);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=K===se?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),V===i.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function g(A,v){let V;return A?v===null||v===Mn||v===Ri?V=i.DEPTH24_STENCIL8:v===tn?V=i.DEPTH32F_STENCIL8:v===cs&&(V=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Mn||v===Ri?V=i.DEPTH_COMPONENT24:v===tn?V=i.DEPTH_COMPONENT32F:v===cs&&(V=i.DEPTH_COMPONENT16),V}function _(A,v){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==ge&&A.minFilter!==He?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=new WeakRef(A);n.get(A).__ref=v,x.add(v),S.register(A,v,v)}function T(A){let v=n.get(A).__ref;v!==void 0&&(x.delete(v),S.unregister(v))}function L(A){I(A.target)}function F(A){N(A.target)}function I(A){A.removeEventListener("dispose",L),T(A),z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function N(A){A.removeEventListener("dispose",F),T(A),q(A)}function G(){for(let A of x){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?N(v):I(v))}x.clear(),d.clear()}function z(A){let v=n.get(A);if(v.__webglInit===void 0)return;let V=A.source,j=p.get(V);if(j){let Q=j[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&U(A),Object.keys(j).length===0&&p.delete(V)}n.remove(A)}function U(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let V=A.source,j=p.get(V);delete j[v.__cacheKey],a.memory.textures--}function q(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&I(V),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let ot=0;ot<v.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(v.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let j=A.textures;for(let Q=0,ot=j.length;Q<ot;Q++){let ut=n.get(j[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(j[Q])}n.remove(A)}let B=0;function W(){B=0}function nt(){return B}function it(A){B=A}function gt(){let A=B;return A>=s.maxTextures&&It("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,A}function Z(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function rt(A,v){let V=n.get(A);if(A.isVideoTexture&&Se(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let j=A.image;if(j===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(V,A,v);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function lt(A,v){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Jt(V,A,v);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function wt(A,v){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Jt(V,A,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function at(A,v){let V=n.get(A);if(A.version>0&&V.__version!==A.version){he(V,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let Ut={[Qi]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[x0]:i.MIRRORED_REPEAT},ee={[ge]:i.NEAREST,[X0]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[d4]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},At={[g4]:i.NEVER,[s1]:i.ALWAYS,[x4]:i.LESS,[n1]:i.LEQUAL,[_4]:i.EQUAL,[i1]:i.GEQUAL,[v4]:i.GREATER,[y4]:i.NOTEQUAL};function ne(A,v){let V=v.magFilter,j=v.minFilter;if(v.type===tn&&v.format!==Cn&&v.format!==On&&t.has("OES_texture_float_linear")===!1&&((V!==ge||j!==ge&&j!==X0)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ge,j=j!==ge&&j!==He&&v.mipmaps.length>0?X0:ge),i.texParameteri(A,i.TEXTURE_WRAP_S,Ut[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ut[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ut[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ee[V]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ee[j]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,At[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ge||v.minFilter!==Jo&&v.minFilter!==Ai||v.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Gt(A,v){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",L),C(v));let j=v.source,Q=p.get(j);Q===void 0&&(Q={},p.set(j,Q));let ot=Z(v);if(ot!==A.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[ot].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&U(v)),A.__cacheKey=ot,A.__webglTexture=Q[ot].texture}return V}function Pt(A,v,V){return Math.floor(Math.floor(A/V)/v)}function ie(A,v,V,j){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,j,v.data);else{ot.sort((Mt,P)=>Mt.start-P.start);let ut=0;for(let Mt=1;Mt<ot.length;Mt++){let P=ot[ut],J=ot[Mt],tt=P.start+P.count,st=Pt(J.start,v.width,4),pt=Pt(P.start,v.width,4);J.start<=tt+1&&st===pt&&Pt(J.start+J.count-1,v.width,4)===st?P.count=Math.max(P.count,J.start+J.count-P.start):(++ut,ot[ut]=J)}ot.length=ut+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Mt=0,P=ot.length;Mt<P;Mt++){let J=ot[Mt],tt=Math.floor(J.start/4),st=Math.ceil(J.count/4),pt=tt%v.width,xt=Math.floor(tt/v.width),Dt=st,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,pt,xt,Dt,et,V,j,v.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Jt(A,v,V){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);let Q=Gt(A,v),ot=v.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+V);let ut=n.get(ot);if(ot.version!==ut.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let et=Yt.getPrimaries(Yt.workingColorSpace),Vt=v.colorSpace===Qn?null:Yt.getPrimaries(v.colorSpace),Et=v.colorSpace===Qn||et===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let K=M(v.image,!1,s.maxTextureSize);K=Lt(v,K);let ct=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),P=w(v.internalFormat,ct,Mt,v.normalized,v.colorSpace,v.isVideoTexture);ne(j,v);let J,tt=v.mipmaps,st=v.isVideoTexture!==!0,pt=ut.__version===void 0||Q===!0,xt=ot.dataReady,Dt=_(v,K);if(v.isDepthTexture)P=g(v.format===On,v.type),pt&&(st?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ct,Mt,null));else if(v.isDataTexture)if(tt.length>0){st&&pt&&e.texStorage2D(i.TEXTURE_2D,Dt,P,tt[0].width,tt[0].height);for(let et=0,Vt=tt.length;et<Vt;et++)J=tt[et],st?xt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,ct,Mt,J.data):e.texImage2D(i.TEXTURE_2D,et,P,J.width,J.height,0,ct,Mt,J.data);v.generateMipmaps=!1}else st?(pt&&e.texStorage2D(i.TEXTURE_2D,Dt,P,K.width,K.height),xt&&ie(v,K,ct,Mt)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ct,Mt,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,P,tt[0].width,tt[0].height,K.depth);for(let et=0,Vt=tt.length;et<Vt;et++)if(J=tt[et],v.format!==bn)if(ct!==null)if(st){if(xt)if(v.layerUpdates.size>0){let Et=u1(J.width,J.height,v.format,v.type);for(let _t of v.layerUpdates){let Ht=J.data.subarray(_t*Et/J.data.BYTES_PER_ELEMENT,(_t+1)*Et/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,_t,J.width,J.height,1,ct,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,J.width,J.height,K.depth,ct,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,P,J.width,J.height,K.depth,0,J.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,J.width,J.height,K.depth,ct,Mt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,P,J.width,J.height,K.depth,0,ct,Mt,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&pt&&e.texStorage2D(i.TEXTURE_2D,Dt,P,tt[0].width,tt[0].height);for(let et=0,Vt=tt.length;et<Vt;et++)J=tt[et],v.format!==bn?ct!==null?st?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,ct,J.data):e.compressedTexImage2D(i.TEXTURE_2D,et,P,J.width,J.height,0,J.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?xt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,J.width,J.height,ct,Mt,J.data):e.texImage2D(i.TEXTURE_2D,et,P,J.width,J.height,0,ct,Mt,J.data)}else if(v.isDataArrayTexture)if(st){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,P,K.width,K.height,K.depth),xt)if(v.layerUpdates.size>0){let et=u1(K.width,K.height,v.format,v.type);for(let Vt of v.layerUpdates){let Et=K.data.subarray(Vt*et/K.data.BYTES_PER_ELEMENT,(Vt+1)*et/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,ct,Mt,Et)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,Mt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ct,Mt,K.data);else if(v.isData3DTexture)st?(pt&&e.texStorage3D(i.TEXTURE_3D,Dt,P,K.width,K.height,K.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,Mt,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ct,Mt,K.data);else if(v.isFramebufferTexture){if(pt)if(st)e.texStorage2D(i.TEXTURE_2D,Dt,P,K.width,K.height);else{let et=K.width,Vt=K.height;for(let Et=0;Et<Dt;Et++)e.texImage2D(i.TEXTURE_2D,Et,P,et,Vt,0,ct,Mt,null),et>>=1,Vt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==et){et.appendChild(K),d.add(v),et.onpaint=Ht=>{let ve=Ht.changedElements;for(let fn of d)ve.includes(fn.image)&&(fn.needsUpdate=!0)},et.requestPaint();return}let Vt;try{Vt=et.getElementImageDefaultSize(K)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;et.requestPaint();return}let Et=Math.ceil(Vt.width),_t=Math.ceil(Vt.height);if(Et===0||_t===0)return;(pt||A.__width!==Et||A.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Et,A.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Et,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(st&&pt){let et=zt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,P,et.width,et.height)}for(let et=0,Vt=tt.length;et<Vt;et++)J=tt[et],st?xt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ct,Mt,J):e.texImage2D(i.TEXTURE_2D,et,P,ct,Mt,J);v.generateMipmaps=!1}else if(st){if(pt){let et=zt(K);e.texStorage2D(i.TEXTURE_2D,Dt,P,et.width,et.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Mt,K)}else e.texImage2D(i.TEXTURE_2D,0,P,ct,Mt,K);E(v)&&v.mipmapsAutoUpdate===!0&&b(j),ut.__version=ot.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function he(A,v,V){if(v.image.length!==6)return;let j=Gt(A,v),Q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let ot=n.get(Q);if(Q.version!==ot.__version||j===!0){e.activeTexture(i.TEXTURE0+V);let ut=Yt.getPrimaries(Yt.workingColorSpace),$=v.colorSpace===Qn?null:Yt.getPrimaries(v.colorSpace),K=v.colorSpace===Qn||ut===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ct=v.isCompressedTexture||v.image[0].isCompressedTexture,Mt=v.image[0]&&v.image[0].isDataTexture,P=[];for(let _t=0;_t<6;_t++)!ct&&!Mt?P[_t]=M(v.image[_t],!0,s.maxCubemapSize):P[_t]=Mt?v.image[_t].image:v.image[_t],P[_t]=Lt(v,P[_t]);let J=P[0],tt=r.convert(v.format,v.colorSpace),st=r.convert(v.type),pt=w(v.internalFormat,tt,st,v.normalized,v.colorSpace),xt=v.isVideoTexture!==!0,Dt=ot.__version===void 0||j===!0,et=Q.dataReady,Vt=_(v,J);ne(i.TEXTURE_CUBE_MAP,v);let Et;if(v.isDepthTexture){if(pt=g(v.format===On,v.type),Dt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pt,J.width,J.height,0,tt,st,null)}else if(ct){xt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,pt,J.width,J.height);for(let _t=0;_t<6;_t++){Et=P[_t].mipmaps;for(let Ht=0;Ht<Et.length;Ht++){let ve=Et[Ht];v.format!==bn?tt!==null?xt?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,0,0,ve.width,ve.height,tt,ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,pt,ve.width,ve.height,0,ve.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,0,0,ve.width,ve.height,tt,st,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,pt,ve.width,ve.height,0,tt,st,ve.data)}}}else{if(Et=v.mipmaps,xt&&Dt){Et.length>0&&Vt++;let _t=zt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,pt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Mt){xt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,P[_t].width,P[_t].height,tt,st,P[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pt,P[_t].width,P[_t].height,0,tt,st,P[_t].data);for(let Ht=0;Ht<Et.length;Ht++){let fn=Et[Ht].image[_t].image;xt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,0,0,fn.width,fn.height,tt,st,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,pt,fn.width,fn.height,0,tt,st,fn.data)}}else{xt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,tt,st,P[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pt,tt,st,P[_t]);for(let Ht=0;Ht<Et.length;Ht++){let ve=Et[Ht];xt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,0,0,tt,st,ve.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,pt,tt,st,ve.image[_t])}}}E(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ot.__version=Q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function $t(A,v,V,j,Q,ot){let ut=r.convert(V.format,V.colorSpace),$=r.convert(V.type),K=w(V.internalFormat,ut,$,V.normalized,V.colorSpace),ct=n.get(v),Mt=n.get(V);if(Mt.__renderTarget=v,!ct.__hasExternalTextures){let P=Math.max(1,v.width>>ot),J=Math.max(1,v.height>>ot);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,K,P,J,v.depth,0,ut,$,null):e.texImage2D(Q,ot,K,P,J,0,ut,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ht(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,Mt.__webglTexture,0,pe(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,Mt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(A,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let j=v.depthTexture,Q=j&&j.isDepthTexture?j.type:null,ot=g(v.stencilBuffer,Q),ut=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(v),ot,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,A)}else{let j=v.textures;for(let Q=0;Q<j.length;Q++){let ot=j[Q],ut=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),K=w(ot.internalFormat,ut,$,ot.normalized,ot.colorSpace);ht(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(v),K,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(v),K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(A,v,V){let j=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let ot=j?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||ot.width!==v.width||ot.height!==v.height)&&(ot.width=v.width,ot.height=v.height,v.depthTexture.needsUpdate=!0),j?at(v.depthTexture,0):rt(v.depthTexture,0);let ut=Q.__webglTexture,$=pe(v),K=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ct=v.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Cn)ht(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,ut,0);else if(v.depthTexture.format===On)ht(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(A){let v=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=j}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let j=0;j<6;j++)Ce(v.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?Ce(v.__webglFramebuffer[0],A,0):Ce(v.__webglFramebuffer,A,0);else if(V){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),qe(v.__webglDepthbuffer[j],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),qe(v.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function an(A,v,V){let j=n.get(A);v!==void 0&&$t(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ze(A)}function on(A){let v=A.texture,V=n.get(A),j=n.get(v);A.addEventListener("dispose",F),C(A);let Q=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,a.memory.textures++),ot){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let K=0;K<v.mipmaps.length;K++)V.__webglFramebuffer[$][K]=i.createFramebuffer()}else V.__webglFramebuffer[$]=i.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)V.__webglFramebuffer[$]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ut)for(let $=0,K=Q.length;$<K;$++){let ct=n.get(Q[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ht(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let K=Q[$];V.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let ct=r.convert(K.format,K.colorSpace),Mt=r.convert(K.type),P=w(K.internalFormat,ct,Mt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),J=pe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,V.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ne(i.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)$t(V.__webglFramebuffer[$][K],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else $t(V.__webglFramebuffer[$],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,K=Q.length;$<K;$++){let ct=Q[$],Mt=n.get(ct),P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Mt.__webglTexture),ne(P,ct),$t(V.__webglFramebuffer,A,ct,i.COLOR_ATTACHMENT0+$,P,0),E(ct)&&b(P)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,j.__webglTexture),ne($,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)$t(V.__webglFramebuffer[K],A,v,i.COLOR_ATTACHMENT0,$,K);else $t(V.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,$,0);E(v)?b($):v.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ze(A)}function O(A){let v=A.textures;for(let V=0,j=v.length;V<j;V++){let Q=v[V];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ot=R(A),ut=n.get(Q).__webglTexture;e.bindTexture(ot,ut),b(ot),e.unbindTexture()}}}let ln=[];function fe(A){if(A.samples>0){if(ht(A)===!1){let v=A.textures,V=A.width,j=A.height,Q=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(A),$=v.length>1;if($)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let Mt=n.get(v[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,Q,i.NEAREST),l===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ln.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let Mt=n.get(v[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function pe(A){return Math.min(s.maxSamples,A.samples)}function ht(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Se(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Lt(A,v){let V=A.colorSpace,j=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Is&&V!==Qn&&(Yt.getTransfer(V)===se?(j!==bn||Q!==Ye)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",V)),v}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=W,this.getTextureUnits=nt,this.setTextureUnits=it,this.setTexture2D=rt,this.setTexture2DArray=lt,this.setTexture3D=wt,this.setTextureCube=at,this.rebindTextures=an,this.setupRenderTarget=on,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=ht,this.dispose=G}function D5(i,t){function e(n,s=Qn){let r,a=Yt.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===Y0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Z0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$o)return i.BYTE;if(n===Ko)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===q0)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===t1)return i.ALPHA;if(n===e1)return i.RGB;if(n===bn)return i.RGBA;if(n===Cn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===J0)return i.RED;if(n===$0)return i.RED_INTEGER;if(n===di)return i.RG;if(n===K0)return i.RG_INTEGER;if(n===Q0)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===j0||n===ta||n===ea||n===na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===j0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ia||n===sa||n===ra||n===aa||n===oa||n===pr||n===la)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ia||n===sa)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ra)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===aa)return r.COMPRESSED_R11_EAC;if(n===oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pr)return r.COMPRESSED_RG11_EAC;if(n===la)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ca)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===da)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ma)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ga)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===wa||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ea||n===Aa||n===mr||n===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U5=`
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

}`,E1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:N5,fragmentShader:U5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},A1=class extends In{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,x=null,S=typeof XRWebGLBinding<"u",f=new E1,m={},M=e.getContextAttributes(),E=null,b=null,R=[],w=[],g=new kt,_=null,C=null,T=new Ve;T.viewport=new ce;let L=new Ve;L.viewport=new ce;let F=[T,L],I=new V0,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=R[Z];return rt===void 0&&(rt=new ns,R[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=R[Z];return rt===void 0&&(rt=new ns,R[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=R[Z];return rt===void 0&&(rt=new ns,R[Z]=rt),rt.getHandSpace()};function z(Z){let rt=w.indexOf(Z.inputSource);if(rt===-1)return;let lt=R[rt];lt!==void 0&&(lt.update(Z.inputSource,Z.frame,c||a),lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<R.length;Z++){let rt=w[Z];rt!==null&&(w[Z]=null,R[Z].disconnect(rt))}N=null,G=null,f.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(E),p=null,u=null,d=null,s=null,b=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,wt=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=M.stencil?On:Cn,wt=M.stencil?Ri:Mn);let Ut={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Qe(u.textureWidth,u.textureHeight,{format:bn,type:Ye,depthTexture:new Jn(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Qe(p.framebufferWidth,p.framebufferHeight,{format:bn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q(Z){for(let rt=0;rt<Z.removed.length;rt++){let lt=Z.removed[rt],wt=w.indexOf(lt);wt>=0&&(w[wt]=null,R[wt].disconnect(lt))}for(let rt=0;rt<Z.added.length;rt++){let lt=Z.added[rt],wt=w.indexOf(lt);if(wt===-1){for(let Ut=0;Ut<R.length;Ut++)if(Ut>=w.length){w.push(lt),wt=Ut;break}else if(w[Ut]===null){w[Ut]=lt,wt=Ut;break}if(wt===-1)break}let at=R[wt];at&&at.connect(lt)}}function B(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,lt=Z.far;f.texture!==null&&(f.depthNear>0&&(rt=f.depthNear),f.depthFar>0&&(lt=f.depthFar)),I.near=L.near=T.near=rt,I.far=L.far=T.far=lt,(N!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,G=I.far),I.layers.mask=Z.layers.mask|6,T.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let wt=Z.parent,at=I.cameras;B(I,wt);for(let Ut=0;Ut<at.length;Ut++)B(at[Ut],wt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,I,wt)};function W(Z,rt,lt){lt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=v0*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function(Z){return m[Z]};let nt=null;function it(Z,rt){if(h=rt.getViewerPose(c||a),x=rt,h!==null){let lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let wt=!1;lt.length!==I.cameras.length&&(I.cameras.length=0,wt=!0);for(let At=0;At<lt.length;At++){let ne=lt[At],Gt=null;if(p!==null)Gt=p.getViewport(ne);else{let ie=d.getViewSubImage(u,ne);Gt=ie.viewport,At===0&&(t.setRenderTargetTextures(b,ie.colorTexture,ie.depthStencilTexture),t.setRenderTarget(b))}let Pt=F[At];Pt===void 0&&(Pt=new Ve,Pt.layers.enable(At),Pt.viewport=new ce,F[At]=Pt),Pt.matrix.fromArray(ne.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(ne.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),At===0&&(I.matrix.copy(Pt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),wt===!0&&I.cameras.push(Pt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let At=d.getDepthInformation(lt[0]);At&&At.isValid&&At.texture&&f.init(At,s.renderState)}if(at&&at.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let At=0;At<lt.length;At++){let ne=lt[At].camera;if(ne){let Gt=m[ne];Gt||(Gt=new Zs,m[ne]=Gt);let Pt=d.getCameraImage(ne);Gt.sourceTexture=Pt}}}}for(let lt=0;lt<R.length;lt++){let wt=w[lt],at=R[lt];wt!==null&&at!==void 0&&at.update(wt,rt,c||a)}nt&&nt(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),x=null}let gt=new el;gt.setAnimationLoop(it),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},F5=new ae,ul=new Bt;ul.set(-1,0,0,0,1,0,0,0,1);function O5(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,l1(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,M,E,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,b)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),S(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,M,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Le&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Le&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let M=t.get(m),E=M.envMap,b=M.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(F5.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ul),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,M,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=E*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,M){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Le&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function S(f,m){let M=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B5(i,t,e,n){let s={},r={};function a(M,E){let b=E.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,E){let b=s[M.id];b===void 0&&(x(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",f));let R=E.program;n.updateUBOMapping(M,R);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let E=i.createBuffer(),b=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],b=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,g=b.length;w<g;w++){let _=b[w];if(Array.isArray(_))for(let C=0,T=_.length;C<T;C++)h(_[C],w,C,R);else h(_,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,b,R){if(u(M,E,b,R)===!0){let w=M.__offset,g=M.value;if(Array.isArray(g)){let _=0;for(let C=0;C<g.length;C++){let T=g[C],L=S(T,!0);d(T,M.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function d(M,E,b){typeof M=="number"||typeof M=="boolean"?E[b]=M:M.isMatrix3?(E[b]=M.elements[0],E[b+1]=M.elements[1],E[b+2]=M.elements[2],E[b+3]=0,E[b+4]=M.elements[3],E[b+5]=M.elements[4],E[b+6]=M.elements[5],E[b+7]=0,E[b+8]=M.elements[6],E[b+9]=M.elements[7],E[b+10]=M.elements[8],E[b+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-b),b):M.toArray(E,b)}function u(M,E,b,R){let w=M.value,g=E+"_"+b;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);let _=R[g],C=!1;for(let T=0;T<w.length;T++)p(w[T],_,T)===!0&&(C=!0);return C}return p(w,R,g)}function p(M,E,b){if(E[b]===void 0)return typeof M=="number"||typeof M=="boolean"?E[b]=M:ArrayBuffer.isView(M)?E[b]=M.slice():E[b]=M.clone(),!0;{let R=E[b];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return E[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function x(M){let E=M.uniforms,b=0,R=16;for(let g=0,_=E.length;g<_;g++){let C=Array.isArray(E[g])?E[g]:[E[g]];for(let T=0,L=C.length;T<L;T++){let F=C[T],I=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(E[g])||Array.isArray(F.value),G=b;for(let U=0,q=I.length;U<q;U++){let B=I[U],W=S(B,N),nt=b%R,it=nt%W.boundary,gt=nt+it;b+=it,gt!==0&&R-gt<W.storage&&(b+=R-gt),U===0&&(G=b),b+=W.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((b-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let w=b%R;return w>0&&(b+=R-w),M.__size=b,M.__cache={},this}function S(M,E){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):It("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(M){let E=M.target;E.removeEventListener("dispose",f),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var z5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function k5(){return Bn===null&&(Bn=new Gs(z5,16,16,di,Sn),Bn.name="DFG_LUT",Bn.minFilter=He,Bn.magFilter=He,Bn.wrapS=An,Bn.wrapT=An,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var Fa=class{constructor(t={}){let{canvas:e=S4(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ye}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=p,f=new Set([Q0,K0,$0]),m=new Set([Ye,Mn,cs,Ri,Y0,Z0]),M=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,g=[],_=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,F=null,I=null,N=null,G=null;this._outputColorSpace=Ge;let z=0,U=0,q=null,B=-1,W=null,nt=new ce,it=new ce,gt=null,Z=new Ct(0),rt=0,lt=e.width,wt=e.height,at=1,Ut=null,ee=null,At=new ce(0,0,lt,wt),ne=new ce(0,0,lt,wt),Gt=!1,Pt=new ri,ie=new b0,Jt=!1,he=!1,$t=new ae,qe=new k,Ce=new ce,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function on(){return q===null?at:1}let O=n;function ln(y,D){return e.getContext(y,D)}let fe,pe,ht,Se,Lt,zt,A,v,V,j,Q,ot,ut,$,K,ct,Mt,P,J,tt,st,pt,xt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){let D="webgl2";if(O=ln(D,y),O===null)throw ln(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(y){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Nt("WebGLRenderer: "+y.message),y}function Dt(){fe=new K2(O),fe.init(),st=new D5(O,fe),pe=new k2(O,fe,t,st),ht=new P5(O,fe),pe.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),I=O.createFramebuffer(),N=O.createFramebuffer(),G=O.createFramebuffer(),Se=new td(O),Lt=new x5,zt=new L5(O,fe,ht,Lt,pe,st,Se),A=new $2(T),v=new jc(O),pt=new B2(O,v),V=new Q2(O,v,Se,pt),j=new nd(O,V,v,pt,Se),P=new ed(O,pe,zt),K=new G2(Lt),Q=new g5(T,A,fe,pe,pt,K),ot=new O5(T,Lt),ut=new v5,$=new T5(fe),Mt=new O2(T,A,ht,j,x,l),ct=new I5(T,j,pe),xt=new B5(O,Se,pe,ht),J=new z2(O,fe,Se),tt=new j2(O,fe,Se),Se.programs=Q.programs,T.capabilities=pe,T.extensions=fe,T.properties=Lt,T.renderLists=ut,T.shadowMap=ct,T.state=ht,T.info=Se}S!==Ye&&(C=new sd(S,e.width,e.height,o,s,r));let et=new A1(T,O);this.xr=et,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=fe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=fe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(y){y===void 0||y===at||(at=y,this.setSize(lt,wt,!1))},this.getSize=function(y){return y.set(lt,wt)},this.setSize=function(y,D,Y=!0){if(et.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=y,wt=D,e.width=Math.floor(y*at),e.height=Math.floor(D*at),Y===!0&&(e.style.width=y+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(lt*at,wt*at).floor()},this.setDrawingBufferSize=function(y,D,Y){lt=y,wt=D,at=Y,e.width=Math.floor(y*Y),e.height=Math.floor(D*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(S===Ye){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(nt)},this.getViewport=function(y){return y.copy(At)},this.setViewport=function(y,D,Y,H){y.isVector4?At.set(y.x,y.y,y.z,y.w):At.set(y,D,Y,H),ht.viewport(nt.copy(At).multiplyScalar(on()).round())},this.getScissor=function(y){return y.copy(ne)},this.setScissor=function(y,D,Y,H){y.isVector4?ne.set(y.x,y.y,y.z,y.w):ne.set(y,D,Y,H),ht.scissor(it.copy(ne).multiplyScalar(on()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(y){ht.setScissorTest(Gt=y)},this.setOpaqueSort=function(y){Ut=y},this.setTransparentSort=function(y){ee=y},this.getClearColor=function(y){return y.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,Y=!0){let H=0;if(y){let X=!1;if(q!==null){let dt=q.texture.format;X=f.has(dt)}if(X){let dt=q.texture.type,St=m.has(dt),ft=Mt.getClearColor(),yt=Mt.getClearAlpha(),Rt=ft.r,Ft=ft.g,qt=ft.b;St?(M[0]=Rt,M[1]=Ft,M[2]=qt,M[3]=yt,O.clearBufferuiv(O.COLOR,0,M)):(E[0]=Rt,E[1]=Ft,E[2]=qt,E[3]=yt,O.clearBufferiv(O.COLOR,0,E))}else H|=O.COLOR_BUFFER_BIT}D&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),C!==null&&C.dispose(),Mt.dispose(),ut.dispose(),$.dispose(),zt.dispose(),Lt.dispose(),A.dispose(),j.dispose(),V.dispose(),pt.dispose(),xt.dispose(),Q.dispose(),et.dispose(),et.removeEventListener("sessionstart",Q1),et.removeEventListener("sessionend",j1),gi.stop()};function Vt(y){y.preventDefault(),a1("WebGLRenderer: Context Lost."),L=!0}function Et(){a1("WebGLRenderer: Context Restored."),L=!1;let y=Se.autoReset,D=ct.enabled,Y=ct.autoUpdate,H=ct.needsUpdate,X=ct.type;Dt(),Se.autoReset=y,ct.enabled=D,ct.autoUpdate=Y,ct.needsUpdate=H,ct.type=X}function _t(y){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ht(y){let D=y.target;D.removeEventListener("dispose",Ht),ve(D)}function ve(y){fn(y),Lt.remove(y)}function fn(y){let D=Lt.get(y).programs;D!==void 0&&(D.forEach(function(Y){Q.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,Y,H,X,dt){D===null&&(D=Ze);let St=X.isMesh&&X.matrixWorld.determinantAffine()<0,ft=ql(y,D,Y,H,X);ht.setMaterial(H,St);let yt=Y.index,Rt=1;if(H.wireframe===!0){if(yt=V.getWireframeAttribute(Y),yt===void 0)return;Rt=2}let Ft=Y.drawRange,qt=Y.attributes.position,Tt=Ft.start*Rt,Xt=(Ft.start+Ft.count)*Rt;dt!==null&&(Tt=Math.max(Tt,dt.start*Rt),Xt=Math.min(Xt,(dt.start+dt.count)*Rt)),yt!==null?(Tt=Math.max(Tt,0),Xt=Math.min(Xt,yt.count)):qt!=null&&(Tt=Math.max(Tt,0),Xt=Math.min(Xt,qt.count));let xe=Xt-Tt;if(xe<0||xe===1/0)return;pt.setup(X,H,ft,Y,yt);let le,oe=J;if(yt!==null&&(le=v.get(yt),oe=tt,oe.setIndex(le)),X.isMesh)H.wireframe===!0?(ht.setLineWidth(H.wireframeLinewidth*on()),oe.setMode(O.LINES)):oe.setMode(O.TRIANGLES);else if(X.isLine){let Ue=H.linewidth;Ue===void 0&&(Ue=1),ht.setLineWidth(Ue*on()),X.isLineSegments?oe.setMode(O.LINES):X.isLineLoop?oe.setMode(O.LINE_LOOP):oe.setMode(O.LINE_STRIP)}else X.isPoints?oe.setMode(O.POINTS):X.isSprite&&oe.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ue=X._multiDrawStarts,bt=X._multiDrawCounts,ke=X._multiDrawCount,jt=yt?v.get(yt).bytesPerElement:1,xi=Lt.get(H).currentProgram.getUniforms();for(let Fe=0;Fe<ke;Fe++)xi.setValue(O,"_gl_DrawID",Fe),oe.render(Ue[Fe]/jt,bt[Fe])}else if(X.isInstancedMesh)oe.renderInstances(Tt,xe,X.count);else if(Y.isInstancedBufferGeometry){let Ue=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,bt=Math.min(Y.instanceCount,Ue);oe.renderInstances(Tt,xe,bt)}else oe.render(Tt,xe)};function K1(y,D,Y,H){F!==null&&y.isNodeMaterial&&F.setObject(H,y),Jt===!0&&K.setState(y,Y,!1),y.transparent===!0&&y.side===un&&y.forceSinglePass===!1?(y.side=Le,y.needsUpdate=!0,ys(y,D,H),y.side=hi,y.needsUpdate=!0,ys(y,D,H),y.side=un):ys(y,D,H)}this.compile=function(y,D,Y=null){Y===null&&(Y=y),F!==null&&F.renderStart(y,D,Y),w=$.get(Y),w.init(D),_.push(w),Y.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),y!==Y&&y.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),he=this.localClippingEnabled,Jt=K.init(this.clippingPlanes,he),Jt===!0&&K.setGlobalState(this.clippingPlanes,D),F!==null&&ct.render(w.state.shadowsArray,Y,D);let H=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let dt=X.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){let ft=dt[St];K1(ft,Y,D,X),H.add(ft)}else K1(dt,Y,D,X),H.add(dt)}),w=_.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(y,D,Y=null){let H=this.compile(y,D,Y);return new Promise(X=>{function dt(){if(H.forEach(function(St){let yt=Lt.get(St).currentProgram;(yt===void 0||yt.isReady())&&H.delete(St)}),H.size===0){X(y);return}setTimeout(dt,10)}fe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Qa=null;function Wl(y){Qa&&Qa(y)}function Q1(){gi.stop()}function j1(){gi.start()}let gi=new el;gi.setAnimationLoop(Wl),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(y){Qa=y,et.setAnimationLoop(y),y===null?gi.stop():gi.start()},et.addEventListener("sessionstart",Q1),et.addEventListener("sessionend",j1),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(y,D);let Y=et.enabled===!0&&et.isPresenting===!0,H=C!==null&&(q===null||Y)&&C.begin(T,q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(D),D=et.getCamera()),y.isScene===!0&&y.onBeforeRender(T,y,D,q),w=$.get(y,_.length),w.init(D),w.state.textureUnits=zt.getTextureUnits(),_.push(w),$t.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ie.setFromArrayCamera(D):Pt.setFromProjectionMatrix($t,hn,D.reversedDepth),he=this.localClippingEnabled,Jt=K.init(this.clippingPlanes,he),R=ut.get(y,g.length),R.init(),g.push(R),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let St=T.xr.getDepthSensingMesh();St!==null&&ja(St,D,-1/0,T.sortObjects)}ja(y,D,0,T.sortObjects),R.finish(),F!==null&&F.updateLights(w.state.lightsArray),T.sortObjects===!0&&R.sort(Ut,ee),an=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,an&&Mt.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&K.beginShadows();let X=w.state.shadowsArray;if(ct.render(X,y,D),Jt===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let St=R.opaque,ft=R.transmissive;if(w.setupLights(),D.isArrayCamera){let yt=D.cameras;if(ft.length>0)for(let Rt=0,Ft=yt.length;Rt<Ft;Rt++){let qt=yt[Rt];e3(St,ft,y,qt)}an&&Mt.render(y);for(let Rt=0,Ft=yt.length;Rt<Ft;Rt++){let qt=yt[Rt];t3(R,y,qt,qt.viewport)}}else ft.length>0&&e3(St,ft,y,D),an&&Mt.render(y),t3(R,y,D)}q!==null&&U===0&&(zt.updateMultisampleRenderTarget(q),zt.updateRenderTargetMipmap(q)),H&&C.end(T),y.isScene===!0&&y.onAfterRender(T,y,D),pt.resetDefaultState(),B=-1,W=null,_.pop(),_.length>0?(w=_[_.length-1],zt.setTextureUnits(w.state.textureUnits),Jt===!0&&K.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,F!==null&&F.renderEnd()};function ja(y,D,Y,H){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let St=D.isArrayCamera?ie:Pt;if(!y.frustumCulled||y.intersectsFrustum(St)){H&&Ce.setFromMatrixPosition(y.matrixWorld).applyMatrix4($t);let ft=j.update(y),yt=y.material;yt.visible&&R.push(y,ft,yt,Y,Ce.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let St=D.isArrayCamera?ie:Pt;if(!y.frustumCulled||y.intersectsFrustum(St)){let ft=j.update(y),yt=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ce.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ce.copy(ft.boundingSphere.center)),Ce.applyMatrix4(y.matrixWorld).applyMatrix4($t)),Array.isArray(yt)){let Rt=ft.groups;for(let Ft=0,qt=Rt.length;Ft<qt;Ft++){let Tt=Rt[Ft],Xt=yt[Tt.materialIndex];Xt&&Xt.visible&&R.push(y,ft,Xt,Y,Ce.z,Tt,D)}}else yt.visible&&R.push(y,ft,yt,Y,Ce.z,null,D)}}}let dt=y.children;for(let St=0,ft=dt.length;St<ft;St++)ja(dt[St],D,Y,H)}function t3(y,D,Y,H){let{opaque:X,transmissive:dt,transparent:St}=y;w.setupLightsView(Y),Jt===!0&&K.setGlobalState(T.clippingPlanes,Y),H&&ht.viewport(nt.copy(H)),X.length>0&&Ir(X,D,Y),dt.length>0&&Ir(dt,D,Y),St.length>0&&Ir(St,D,Y),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function e3(y,D,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Tt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Qe(1,1,{generateMipmaps:!0,type:Tt?Sn:Ye,minFilter:Ai,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let dt=w.state.transmissionRenderTarget[H.id],St=H.viewport||nt;dt.setSize(St.z*T.transmissionResolutionScale,St.w*T.transmissionResolutionScale);let ft=T.getRenderTarget(),yt=T.getActiveCubeFace(),Rt=T.getActiveMipmapLevel();T.setRenderTarget(dt),T.getClearColor(Z),rt=T.getClearAlpha(),rt<1&&T.setClearColor(16777215,.5),T.clear(),an&&Mt.render(Y);let Ft=T.toneMapping;T.toneMapping=Fn;let qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),Jt===!0&&K.setGlobalState(T.clippingPlanes,H),Ir(y,Y,H),zt.updateMultisampleRenderTarget(dt),zt.updateRenderTargetMipmap(dt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Xt=0,xe=D.length;Xt<xe;Xt++){let le=D[Xt],{object:oe,geometry:Ue,material:bt,group:ke}=le;if(bt.side===un&&oe.layers.test(H.layers)){let jt=bt.side;bt.side=Le,bt.needsUpdate=!0,n3(oe,Y,H,Ue,bt,ke),bt.side=jt,bt.needsUpdate=!0,Tt=!0}}Tt===!0&&(zt.updateMultisampleRenderTarget(dt),zt.updateRenderTargetMipmap(dt))}T.setRenderTarget(ft,yt,Rt),T.setClearColor(Z,rt),qt!==void 0&&(H.viewport=qt),T.toneMapping=Ft}function Ir(y,D,Y){let H=D.isScene===!0?D.overrideMaterial:null;for(let X=0,dt=y.length;X<dt;X++){let St=y[X],{object:ft,geometry:yt,group:Rt}=St,Ft=St.material;Ft.allowOverride===!0&&H!==null&&(Ft=H),ft.layers.test(Y.layers)&&n3(ft,D,Y,yt,Ft,Rt)}}function n3(y,D,Y,H,X,dt){F!==null&&X.isNodeMaterial&&F.setObject(y,X),y.onBeforeRender(T,D,Y,H,X,dt),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(T,D,Y,H,y,dt),X.transparent===!0&&X.side===un&&X.forceSinglePass===!1?(X.side=Le,X.needsUpdate=!0,T.renderBufferDirect(Y,D,H,X,y,dt),X.side=hi,X.needsUpdate=!0,T.renderBufferDirect(Y,D,H,X,y,dt),X.side=un):T.renderBufferDirect(Y,D,H,X,y,dt),y.onAfterRender(T,D,Y,H,X,dt)}function i3(y){let D=0;for(let Y of y)Y.texture!==null&&D++;return D}function ys(y,D,Y){D.isScene!==!0&&(D=Ze);let H=Lt.get(y),X=w.state.lights,dt=w.state.shadowsArray,St=X.state.version,ft=Q.getParameters(y,X.state,dt,D,Y,w.state.lightProbeGridArray),yt=Q.getProgramCacheKey(ft),Rt=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Ft=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=A.get(y.envMap||H.environment,Ft),H.envMapRotation=H.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Rt===void 0&&(y.addEventListener("dispose",Ht),Rt=new Map,H.programs=Rt,H.programVariants=new Map);let qt=Rt.get(yt);if(qt!==void 0){if(H.currentProgram===qt&&H.lightsStateVersion===St)return r3(y,ft),qt}else ft.uniforms=Q.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,Y,ft),y.onBeforeCompile(ft,T),qt=Q.acquireProgram(ft,yt),Rt.set(yt,qt),H.uniforms=ft.uniforms;let Tt=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=K.uniform),r3(y,ft),H.needsLights=Zl(y),H.lightsStateVersion=St,H.needsLights&&(Tt.ambientLightColor.value=X.state.ambient,Tt.sunLights.value=X.state.sun,Tt.sunLightShadows.value=X.state.sunShadow,Tt.directionalLights.value=X.state.directional,Tt.directionalLightShadows.value=X.state.directionalShadow,Tt.spotLights.value=X.state.spot,Tt.spotLightShadows.value=X.state.spotShadow,Tt.rectAreaLights.value=X.state.rectArea,Tt.ltc_1.value=X.state.rectAreaLTC1,Tt.ltc_2.value=X.state.rectAreaLTC2,Tt.pointLights.value=X.state.point,Tt.pointLightShadows.value=X.state.pointShadow,Tt.hemisphereLights.value=X.state.hemi,Tt.sunShadowMatrix.value=X.state.sunShadowMatrix,Tt.sunShadowCascade.value=X.state.sunShadowCascade,Tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Tt.spotLightMatrix.value=X.state.spotLightMatrix,Tt.spotLightMap.value=X.state.spotLightMap,Tt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=i3(w.state.lightProbeGridArray),H.currentProgram=qt,H.uniformsList=null,qt}function Xl(y,D,Y,H,X){let dt=Lt.get(y),St=dt.currentProgram.id+","+H+","+X,ft=dt.programVariants.get(St);return ft===void 0?(ft=ys(y,D,Y),dt.programVariants.set(St,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=H,dt.toneMapping=X),ft}function s3(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=hs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function r3(y,D){let Y=Lt.get(y);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function ql(y,D,Y,H,X){D.isScene!==!0&&(D=Ze),zt.resetTextureUnits();let dt=D.fog,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,ft=q===null?T.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Yt.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Rt=A.get(H.envMap||St,yt),Ft=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!Y.morphAttributes.position,Xt=!!Y.morphAttributes.normal,xe=!!Y.morphAttributes.color,le=Fn;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(le=T.toneMapping);let oe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ue=oe!==void 0?oe.length:0,bt=Lt.get(H),ke=w.state.lights;if(Jt===!0&&(he===!0||y!==W)){let ue=y===W&&H.id===B;K.setState(H,y,ue)}let jt=!1,xi=!1;H.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==ke.state.version||X.isBatchedMesh&&bt.batching===!1||!X.isBatchedMesh&&bt.batching===!0||X.isBatchedMesh&&bt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&bt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&bt.instancing===!1||!X.isInstancedMesh&&bt.instancing===!0||X.isSkinnedMesh&&bt.skinning===!1||!X.isSkinnedMesh&&bt.skinning===!0||X.isInstancedMesh&&bt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&bt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&bt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&bt.instancingMorph===!1&&X.morphTexture!==null||bt.envMap!==Rt||H.fog===!0&&bt.fog!==dt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==K.numPlanes||bt.numIntersection!==K.numIntersection)||bt.vertexAlphas!==Ft||bt.vertexTangents!==qt||bt.morphTargets!==Tt||bt.morphNormals!==Xt||bt.morphColors!==xe||bt.morphTargetsCount!==Ue||bt.numLightProbeGrids!==i3(w.state.lightProbeGridArray)?jt=!0:(bt.outputColorSpace!==ft||bt.toneMapping!==le)&&(xi=!0):(jt=!0,bt.__version=H.version);let Fe=bt.currentProgram;(jt===!0||xi===!0)&&(Fe=xi===!0?Xl(H,D,X,ft,le):ys(H,D,X),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Fe,bt));let Pr=!1,ti=!1,_i=!1,Kt=Fe.getUniforms(),Ee=bt.uniforms;if(ht.useProgram(Fe.program)&&(Pr=!0,ti=!0,_i=!0),H.id!==B&&(B=H.id,ti=!0),Pr||W!==y){ht.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Kt.setValue(O,"projectionMatrix",y.projectionMatrix),Kt.setValue(O,"viewMatrix",y.matrixWorldInverse);let be=Kt.map.cameraPosition;be!==void 0&&be.setValue(O,qe.setFromMatrixPosition(y.matrixWorld)),pe.logarithmicDepthBuffer&&Kt.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Kt.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),W!==y&&(W=y,ti=!0,_i=!0)}if(bt.needsLights&&(ke.state.sunShadowMap.length>0&&Kt.setValue(O,"sunShadowMap",ke.state.sunShadowMap,zt),ke.state.directionalShadowMap.length>0&&Kt.setValue(O,"directionalShadowMap",ke.state.directionalShadowMap,zt),ke.state.spotShadowMap.length>0&&Kt.setValue(O,"spotShadowMap",ke.state.spotShadowMap,zt),ke.state.pointShadowMap.length>0&&Kt.setValue(O,"pointShadowMap",ke.state.pointShadowMap,zt)),X.isSkinnedMesh){Kt.setOptional(O,X,"bindMatrix"),Kt.setOptional(O,X,"bindMatrixInverse");let ue=X.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),Kt.setValue(O,"boneTexture",ue.boneTexture,zt))}X.isBatchedMesh&&(Kt.setOptional(O,X,"batchingTexture"),Kt.setValue(O,"batchingTexture",X._matricesTexture,zt),Kt.setOptional(O,X,"batchingIdTexture"),Kt.setValue(O,"batchingIdTexture",X._indirectTexture,zt),Kt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Kt.setValue(O,"batchingColorTexture",X._colorsTexture,zt));let pn=Y.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&P.update(X,Y,Fe),(ti||bt.receiveShadow!==X.receiveShadow)&&(bt.receiveShadow=X.receiveShadow,Kt.setValue(O,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(Ee.envMapIntensity.value=D.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=k5()),ti){if(Kt.setValue(O,"toneMappingExposure",T.toneMappingExposure),bt.needsLights&&Yl(Ee,_i),dt&&H.fog===!0&&ot.refreshFogUniforms(Ee,dt),ot.refreshMaterialUniforms(Ee,H,at,wt,w.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ue=b,be=0;for(let wn of w.state.lightProbeGridArray)wn.texture!==null&&(ue.textures[be]=wn.texture,ue.min[be]=wn.boundingBox.min,ue.max[be]=wn.boundingBox.max,ue.resolution[be]=wn.resolution,ue.intensity[be]=wn.intensity,be++);for(let wn in ue)ue[wn].length=be;Ee.probesSH.value=ue.textures,Ee.probesMin.value=ue.min,Ee.probesMax.value=ue.max,Ee.probesResolution.value=ue.resolution,Ee.probesIntensity.value=ue.intensity}hs.upload(O,s3(bt),Ee,zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(hs.upload(O,s3(bt),Ee,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Kt.setValue(O,"center",X.center),Kt.setValue(O,"modelViewMatrix",X.modelViewMatrix),Kt.setValue(O,"normalMatrix",X.normalMatrix),Kt.setValue(O,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let ue=H.uniformsGroups;for(let be=0,wn=ue.length;be<wn;be++){let o3=ue[be];xt.update(o3,Fe),xt.bind(o3,Fe)}}return Fe}function Yl(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Zl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(y,D,Y){let H=Lt.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Lt.get(y.texture).__webglTexture=D,Lt.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let Y=Lt.get(y);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,Y=0){q=y,z=D,U=Y;let H=null,X=!1,dt=!1;if(y){let ft=Lt.get(y);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,ft.__webglFramebuffer),nt.copy(y.viewport),it.copy(y.scissor),gt=y.scissorTest,ht.viewport(nt),ht.scissor(it),ht.setScissorTest(gt),B=-1;return}else if(ft.__webglFramebuffer===void 0)zt.setupRenderTarget(y);else if(ft.__hasExternalTextures)zt.rebindTextures(y,Lt.get(y.texture).__webglTexture,Lt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ft=y.depthTexture;if(ft.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(y.width!==Ft.image.width||y.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(y)}}let yt=y.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Rt=Lt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Rt[D])?H=Rt[D][Y]:H=Rt[D],X=!0):y.samples>0&&zt.useMultisampledRTT(y)===!1?H=Lt.get(y).__webglMultisampledFramebuffer:Array.isArray(Rt)?H=Rt[Y]:H=Rt,nt.copy(y.viewport),it.copy(y.scissor),gt=y.scissorTest}else nt.copy(At).multiplyScalar(at).round(),it.copy(ne).multiplyScalar(at).round(),gt=Gt;if(Y!==0&&(H=I),ht.bindFramebuffer(O.FRAMEBUFFER,H)&&ht.drawBuffers(y,H),ht.viewport(nt),ht.scissor(it),ht.setScissorTest(gt),X){let ft=Lt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,Y)}else if(dt){let ft=D;for(let yt=0;yt<y.textures.length;yt++){let Rt=Lt.get(y.textures[yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+yt,Rt.__webglTexture,Y,ft)}}else if(y!==null&&Y!==0){let ft=Lt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,Y)}B=-1};function a3(y){let D=Lt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=pe.textureFormatReadable(y.format),D.__typeReadable=pe.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,Y,H,X,dt,St,ft=0){if(!(y&&y.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt){let Rt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,yt);try{let Ft=y.textures[ft],qt=Ft.format,Tt=Ft.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let Xt=a3(Ft);if(Xt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-H&&Y>=0&&Y<=y.height-X&&O.readPixels(D,Y,H,X,st.convert(qt),st.convert(Tt),dt)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(y,D,Y,H,X,dt,St,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt)if(D>=0&&D<=y.width-H&&Y>=0&&Y<=y.height-X){let Rt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,yt);let Ft=y.textures[ft],qt=Ft.format,Tt=Ft.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let Xt=a3(Ft);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xe),O.bufferData(O.PIXEL_PACK_BUFFER,dt.byteLength,O.STREAM_READ),O.readPixels(D,Y,H,X,st.convert(qt),st.convert(Tt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,Rt);let le=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await w4(O,le,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(xe),O.deleteSync(le),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,Y=0){let H=Math.pow(2,-Y),X=Math.floor(y.image.width*H),dt=Math.floor(y.image.height*H),St=D!==null?D.x:0,ft=D!==null?D.y:0;zt.setTexture2D(y,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,St,ft,X,dt),ht.unbindTexture()},this.copyTextureToTexture=function(y,D,Y=null,H=null,X=0,dt=0){let St,ft,yt,Rt,Ft,qt,Tt,Xt,xe,le=y.isCompressedTexture?y.mipmaps[dt]:y.image;if(Y!==null)St=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,Rt=Y.min.x,Ft=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{let Kt=Math.pow(2,-X);St=Math.floor(y.width*Kt),ft=Math.floor(y.height*Kt),y.isDataArrayTexture?yt=le.depth:y.isData3DTexture?yt=Math.floor(le.depth*Kt):yt=1,Rt=0,Ft=0,qt=0}H!==null?(Tt=H.x,Xt=H.y,xe=H.z):(Tt=0,Xt=0,xe=0);let oe=st.convert(D.format),Ue=st.convert(D.type),bt;D.isData3DTexture?(zt.setTexture3D(D,0),bt=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(zt.setTexture2DArray(D,0),bt=O.TEXTURE_2D_ARRAY):(zt.setTexture2D(D,0),bt=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let ke=ht.getParameter(O.UNPACK_ROW_LENGTH),jt=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),xi=ht.getParameter(O.UNPACK_SKIP_PIXELS),Fe=ht.getParameter(O.UNPACK_SKIP_ROWS),Pr=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,le.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,le.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Rt),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,qt);let ti=y.isDataArrayTexture||y.isData3DTexture,_i=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Kt=Lt.get(y),Ee=Lt.get(D),pn=Lt.get(Kt.__renderTarget),ue=Lt.get(Ee.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,pn.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let be=0;be<yt;be++)ti&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(y).__webglTexture,X,qt+be),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(D).__webglTexture,dt,xe+be)),O.blitFramebuffer(Rt,Ft,Rt+St,Ft+ft,Tt,Xt,Tt+St,Xt+ft,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Lt.has(y)){let Kt=Lt.get(y),Ee=Lt.get(D);ht.bindFramebuffer(O.READ_FRAMEBUFFER,N),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let pn=0;pn<yt;pn++)ti?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,X,qt+pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,X),_i?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.__webglTexture,dt,xe+pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ee.__webglTexture,dt),X!==0?O.blitFramebuffer(Rt,Ft,Rt+St,Ft+ft,Tt,Xt,Tt+St,Xt+ft,O.COLOR_BUFFER_BIT,O.NEAREST):_i?O.copyTexSubImage3D(bt,dt,Tt,Xt,xe+pn,Rt,Ft,St,ft):O.copyTexSubImage2D(bt,dt,Tt,Xt,Rt,Ft,St,ft);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _i?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(bt,dt,Tt,Xt,xe,St,ft,yt,oe,Ue,le.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(bt,dt,Tt,Xt,xe,le.width,le.height,yt,oe,le.data):O.texSubImage3D(bt,dt,Tt,Xt,xe,St,ft,yt,oe,Ue,le):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,dt,Tt,Xt,St,ft,oe,Ue,le.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,dt,Tt,Xt,le.width,le.height,oe,le.data):O.texSubImage2D(O.TEXTURE_2D,dt,Tt,Xt,St,ft,oe,Ue,le);ht.pixelStorei(O.UNPACK_ROW_LENGTH,ke),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,jt),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,xi),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Fe),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,Pr),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(bt),ht.unbindTexture()},this.initRenderTarget=function(y){Lt.get(y).__webglFramebuffer===void 0&&zt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?zt.setTextureCube(y,0):y.isData3DTexture?zt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?zt.setTexture2DArray(y,0):zt.setTexture2D(y,0),ht.unbindTexture()},this.resetState=function(){z=0,U=0,q=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var dl={len:7087.634,n:2363,x:[-346.86,-345.34,-343.81,-342.27,-340.73,-339.19,-337.64,-336.09,-334.55,-333,-331.45,-329.89,-328.34,-326.78,-325.22,-323.66,-322.09,-320.51,-318.94,-317.36,-315.79,-314.21,-312.64,-311.08,-309.52,-307.97,-306.42,-304.87,-303.33,-301.79,-300.25,-298.72,-297.18,-295.64,-294.11,-292.57,-291.04,-289.5,-287.97,-286.43,-284.9,-283.36,-281.83,-280.29,-278.76,-277.22,-275.68,-274.15,-272.61,-271.08,-269.54,-268.01,-266.47,-264.94,-263.4,-261.87,-260.33,-258.79,-257.25,-255.71,-254.17,-252.62,-251.07,-249.51,-247.94,-246.36,-244.76,-243.15,-241.53,-239.89,-238.24,-236.59,-234.92,-233.24,-231.55,-229.86,-228.14,-226.42,-224.67,-222.89,-221.08,-219.24,-217.36,-215.46,-213.54,-211.61,-209.69,-207.8,-205.94,-204.13,-202.38,-200.68,-199.03,-197.42,-195.85,-194.31,-192.78,-191.27,-189.77,-188.28,-186.78,-185.29,-183.8,-182.31,-180.82,-179.33,-177.83,-176.34,-174.84,-173.33,-171.83,-170.32,-168.8,-167.29,-165.78,-164.28,-162.78,-161.28,-159.8,-158.32,-156.83,-155.35,-153.85,-152.35,-150.82,-149.28,-147.72,-146.13,-144.53,-142.9,-141.25,-139.56,-137.83,-136.06,-134.23,-132.34,-130.39,-128.36,-126.28,-124.14,-121.94,-119.7,-117.41,-115.09,-112.73,-110.33,-107.89,-105.42,-102.92,-100.38,-97.82,-95.22,-92.6,-89.96,-87.3,-84.62,-81.93,-79.22,-76.51,-73.78,-71.06,-68.33,-65.6,-62.87,-60.15,-57.44,-54.73,-52.02,-49.31,-46.59,-43.87,-41.13,-38.37,-35.6,-32.81,-30.01,-27.2,-24.38,-21.55,-18.72,-15.88,-13.05,-10.22,-7.38,-4.55,-1.72,1.11,3.93,6.76,9.59,12.42,15.25,18.07,20.9,23.72,26.55,29.37,32.19,35.01,37.82,40.63,43.44,46.25,49.06,51.86,54.67,57.47,60.27,63.07,65.86,68.66,71.46,74.26,77.05,79.85,82.64,85.44,88.23,91.03,93.83,96.62,99.42,102.21,105.01,107.8,110.6,113.39,116.19,118.98,121.78,124.57,127.37,130.16,132.96,135.75,138.55,141.35,144.14,146.94,149.73,152.53,155.32,158.12,160.91,163.71,166.5,169.3,172.09,174.89,177.68,180.47,183.27,186.06,188.86,191.65,194.44,197.24,200.03,202.83,205.62,208.42,211.21,214.01,216.8,219.6,222.39,225.19,227.99,230.78,233.58,236.37,239.17,241.97,244.76,247.55,250.35,253.14,255.94,258.73,261.52,264.32,267.11,269.91,272.7,275.5,278.29,281.09,283.88,286.68,289.48,292.27,295.07,297.87,300.67,303.46,306.26,309.06,311.86,314.66,317.47,320.27,323.07,325.88,328.68,331.49,334.3,337.11,339.91,342.72,345.53,348.34,351.16,353.98,356.8,359.64,362.49,365.36,368.26,371.18,374.13,377.1,380.09,383.09,386.08,389.04,391.96,394.79,397.52,400.09,402.48,404.64,406.56,408.25,409.73,411.03,412.18,413.21,414.16,415.04,415.88,416.69,417.49,418.28,419.06,419.83,420.61,421.39,422.17,422.95,423.73,424.51,425.29,426.08,426.86,427.64,428.42,429.19,429.97,430.74,431.51,432.28,433.04,433.8,434.56,435.32,436.07,436.83,437.58,438.34,439.1,439.86,440.63,441.39,442.16,442.93,443.7,444.47,445.24,446.01,446.78,447.55,448.32,449.1,449.87,450.65,451.42,452.2,452.97,453.75,454.52,455.3,456.08,456.85,457.64,458.42,459.21,460.02,460.83,461.65,462.49,463.34,464.2,465.08,465.97,466.87,467.8,468.75,469.73,470.74,471.8,472.9,474.04,475.24,476.47,477.74,479.03,480.35,481.67,482.99,484.31,485.61,486.9,488.17,489.42,490.65,491.85,493.03,494.18,495.29,496.36,497.39,498.38,499.32,500.22,501.09,501.92,502.74,503.53,504.31,505.08,505.84,506.6,507.36,508.12,508.87,509.63,510.38,511.14,511.89,512.65,513.41,514.17,514.93,515.69,516.47,517.27,518.09,518.95,519.87,520.87,521.98,523.23,524.65,526.28,528.15,530.27,532.66,535.27,538.05,540.95,543.92,546.91,549.91,552.88,555.84,558.77,561.67,564.57,567.45,570.32,573.2,576.06,578.93,581.8,584.67,587.54,590.41,593.28,596.15,599.02,601.89,604.76,607.63,610.51,613.39,616.26,619.14,622.03,624.91,627.8,630.69,633.58,636.47,639.36,642.26,645.15,648.04,650.94,653.84,656.73,659.63,662.53,665.42,668.32,671.21,674.1,676.99,679.86,682.74,685.6,688.45,691.3,694.14,696.96,699.78,702.59,705.38,708.16,710.92,713.65,716.36,719.04,721.69,724.3,726.87,729.42,731.93,734.42,736.88,739.32,741.74,744.14,746.54,748.92,751.3,753.67,756.05,758.42,760.79,763.17,765.54,767.93,770.32,772.72,775.12,777.54,779.96,782.4,784.84,787.28,789.73,792.18,794.63,797.08,799.53,801.96,804.39,806.8,809.19,811.56,813.9,816.21,818.48,820.72,822.92,825.08,827.2,829.29,831.34,833.37,835.37,837.35,839.31,841.25,843.18,845.1,847,848.9,850.79,852.68,854.57,856.45,858.34,860.22,862.11,863.99,865.88,867.78,869.68,871.58,873.5,875.41,877.34,879.26,881.18,883.09,884.99,886.88,888.73,890.56,892.35,894.1,895.81,897.47,899.09,900.66,902.2,903.71,905.2,906.67,908.13,909.59,911.05,912.51,913.97,915.43,916.88,918.33,919.76,921.17,922.56,923.93,925.28,926.62,927.95,929.27,930.6,931.94,933.28,934.64,936.01,937.38,938.77,940.15,941.54,942.93,944.32,945.7,947.07,948.44,949.8,951.15,952.49,953.83,955.15,956.47,957.77,959.06,960.33,961.59,962.83,964.05,965.24,966.42,967.58,968.71,969.82,970.9,971.95,972.96,973.92,974.84,975.69,976.49,977.23,977.9,978.52,979.08,979.59,980.06,980.5,980.9,981.28,981.64,981.98,982.3,982.61,982.91,983.2,983.49,983.76,984.03,984.3,984.56,984.82,985.07,985.32,985.56,985.8,986.04,986.28,986.51,986.75,986.98,987.22,987.45,987.69,987.93,988.18,988.43,988.68,988.94,989.21,989.49,989.78,990.08,990.41,990.75,991.12,991.51,991.91,992.34,992.78,993.24,993.72,994.22,994.74,995.28,995.84,996.42,997.03,997.66,998.3,998.94,999.59,1000.21,1000.81,1001.36,1001.84,1002.23,1002.49,1002.61,1002.53,1002.24,1001.68,1000.83,999.66,998.13,996.21,993.96,991.41,988.63,985.71,982.72,979.72,976.74,973.78,970.84,967.92,965.01,962.11,959.21,956.31,953.42,950.53,947.63,944.74,941.85,938.95,936.06,933.16,930.26,927.36,924.46,921.56,918.65,915.75,912.84,909.94,907.04,904.14,901.24,898.34,895.45,892.55,889.66,886.77,883.88,880.99,878.1,875.21,872.32,869.43,866.54,863.65,860.77,857.88,855,852.12,849.25,846.38,843.51,840.65,837.8,834.95,832.11,829.27,826.43,823.6,820.77,817.94,815.11,812.28,809.45,806.63,803.8,800.97,798.14,795.32,792.49,789.66,786.83,784,781.17,778.34,775.51,772.69,769.86,767.03,764.2,761.37,758.54,755.71,752.88,750.04,747.21,744.38,741.55,738.72,735.89,733.06,730.23,727.4,724.57,721.74,718.91,716.07,713.24,710.41,707.58,704.75,701.93,699.1,696.27,693.45,690.62,687.8,684.98,682.16,679.35,676.53,673.72,670.91,668.11,665.3,662.49,659.68,656.87,654.05,651.24,648.42,645.6,642.77,639.95,637.12,634.3,631.47,628.64,625.82,622.99,620.17,617.34,614.52,611.7,608.87,606.05,603.23,600.41,597.59,594.77,591.95,589.13,586.32,583.51,580.71,577.91,575.11,572.32,569.54,566.76,563.97,561.19,558.41,555.63,552.85,550.07,547.28,544.5,541.71,538.91,536.12,533.32,530.52,527.72,524.92,522.12,519.32,516.52,513.73,510.93,508.14,505.35,502.56,499.77,496.98,494.19,491.4,488.6,485.8,483,480.2,477.4,474.59,471.78,468.98,466.17,463.36,460.56,457.75,454.95,452.15,449.35,446.54,443.73,440.92,438.09,435.24,432.37,429.46,426.52,423.54,420.55,417.55,414.6,411.73,408.97,406.35,403.87,401.57,399.43,397.46,395.65,393.99,392.46,391.04,389.71,388.45,387.24,386.07,384.93,383.81,382.72,381.64,380.58,379.54,378.52,377.52,376.55,375.6,374.67,373.78,372.92,372.1,371.34,370.63,369.97,369.36,368.78,368.23,367.67,367.08,366.46,365.77,365.03,364.21,363.33,362.4,361.41,360.39,359.35,358.28,357.2,356.11,355.02,353.93,352.84,351.76,350.68,349.6,348.54,347.48,346.43,345.38,344.34,343.3,342.26,341.22,340.19,339.15,338.12,337.09,336.06,335.02,333.99,332.96,331.92,330.89,329.86,328.82,327.79,326.76,325.72,324.69,323.66,322.62,321.58,320.54,319.5,318.45,317.39,316.33,315.26,314.19,313.11,312.02,310.92,309.83,308.72,307.62,306.51,305.41,304.3,303.19,302.08,300.97,299.87,298.76,297.67,296.57,295.49,294.42,293.36,292.33,291.34,290.38,289.46,288.6,287.81,287.08,286.43,285.85,285.35,284.93,284.58,284.28,284.03,283.79,283.56,283.3,282.98,282.59,282.09,281.47,280.7,279.77,278.69,277.46,276.08,274.59,272.98,271.3,269.55,267.76,265.96,264.16,262.38,260.65,258.97,257.36,255.83,254.38,253.01,251.71,250.48,249.31,248.19,247.11,246.05,245.02,244.01,243.01,242.01,241.03,240.05,239.08,238.11,237.14,236.18,235.22,234.26,233.3,232.34,231.38,230.41,229.44,228.47,227.49,226.5,225.52,224.53,223.53,222.54,221.54,220.54,219.54,218.54,217.53,216.53,215.53,214.53,213.53,212.52,211.52,210.52,209.51,208.5,207.49,206.47,205.44,204.4,203.35,202.28,201.2,200.1,198.98,197.85,196.7,195.53,194.35,193.16,191.96,190.75,189.54,188.32,187.1,185.88,184.66,183.45,182.24,181.02,179.81,178.58,177.35,176.1,174.82,173.5,172.15,170.76,169.33,167.87,166.38,164.9,163.42,161.98,160.59,159.26,157.99,156.78,155.64,154.54,153.48,152.44,151.43,150.43,149.44,148.45,147.46,146.48,145.49,144.51,143.52,142.52,141.53,140.53,139.52,138.52,137.5,136.48,135.46,134.44,133.41,132.38,131.35,130.31,129.28,128.25,127.22,126.2,125.19,124.18,123.18,122.2,121.23,120.28,119.36,118.46,117.6,116.76,115.96,115.18,114.41,113.64,112.85,112.05,111.21,110.35,109.45,108.52,107.56,106.59,105.61,104.61,103.61,102.6,101.58,100.56,99.53,98.5,97.45,96.39,95.31,94.23,93.13,92.02,90.91,89.79,88.66,87.53,86.41,85.29,84.17,83.06,81.96,80.87,79.78,78.7,77.62,76.54,75.47,74.39,73.32,72.23,71.14,70.04,68.92,67.78,66.62,65.44,64.25,63.04,61.82,60.6,59.38,58.18,57,55.85,54.71,53.58,52.46,51.33,50.16,48.94,47.62,46.15,44.49,42.55,40.3,37.68,34.79,31.81,28.86,26.05,23.41,20.95,18.67,16.55,14.58,12.74,11.03,9.43,7.93,6.53,5.22,3.98,2.81,1.68,.6,-.45,-1.49,-2.52,-3.55,-4.57,-5.6,-6.64,-7.68,-8.73,-9.78,-10.84,-11.9,-12.97,-14.04,-15.11,-16.18,-17.24,-18.3,-19.36,-20.4,-21.43,-22.44,-23.42,-24.37,-25.29,-26.16,-26.99,-27.77,-28.51,-29.2,-29.86,-30.47,-31.05,-31.61,-32.13,-32.64,-33.13,-33.6,-34.05,-34.49,-34.91,-35.32,-35.7,-36.07,-36.41,-36.74,-37.06,-37.36,-37.64,-37.92,-38.18,-38.44,-38.68,-38.92,-39.15,-39.38,-39.6,-39.82,-40.04,-40.26,-40.48,-40.7,-40.92,-41.14,-41.35,-41.56,-41.76,-41.96,-42.14,-42.31,-42.47,-42.61,-42.74,-42.85,-42.96,-43.05,-43.13,-43.21,-43.28,-43.35,-43.42,-43.48,-43.55,-43.61,-43.68,-43.75,-43.82,-43.9,-43.98,-44.07,-44.16,-44.25,-44.36,-44.46,-44.57,-44.68,-44.79,-44.89,-44.99,-45.09,-45.17,-45.25,-45.32,-45.39,-45.46,-45.52,-45.59,-45.67,-45.75,-45.85,-45.97,-46.11,-46.27,-46.45,-46.67,-46.91,-47.18,-47.47,-47.8,-48.14,-48.51,-48.89,-49.29,-49.7,-50.11,-50.52,-50.91,-51.28,-51.61,-51.92,-52.19,-52.44,-52.66,-52.89,-53.12,-53.37,-53.65,-53.96,-54.3,-54.66,-55.04,-55.42,-55.81,-56.18,-56.54,-56.87,-57.18,-57.45,-57.71,-57.94,-58.16,-58.37,-58.59,-58.82,-59.06,-59.33,-59.63,-59.94,-60.27,-60.63,-60.99,-61.37,-61.76,-62.16,-62.56,-62.96,-63.38,-63.79,-64.2,-64.62,-65.04,-65.46,-65.88,-66.31,-66.73,-67.15,-67.57,-68,-68.43,-68.86,-69.29,-69.73,-70.19,-70.65,-71.13,-71.63,-72.15,-72.7,-73.28,-73.89,-74.53,-75.21,-75.92,-76.66,-77.45,-78.27,-79.14,-80.05,-81,-81.99,-83.03,-84.1,-85.19,-86.29,-87.37,-88.42,-89.41,-90.33,-91.18,-91.94,-92.63,-93.25,-93.82,-94.35,-94.85,-95.34,-95.81,-96.28,-96.75,-97.23,-97.71,-98.2,-98.7,-99.2,-99.71,-100.22,-100.73,-101.23,-101.73,-102.21,-102.69,-103.16,-103.62,-104.07,-104.52,-104.98,-105.43,-105.88,-106.34,-106.8,-107.26,-107.72,-108.19,-108.65,-109.11,-109.57,-110.03,-110.48,-110.93,-111.38,-111.82,-112.25,-112.67,-113.07,-113.47,-113.84,-114.19,-114.51,-114.79,-115.05,-115.27,-115.45,-115.59,-115.71,-115.79,-115.85,-115.89,-115.92,-115.93,-115.93,-115.91,-115.88,-115.84,-115.78,-115.7,-115.6,-115.48,-115.34,-115.17,-114.99,-114.78,-114.55,-114.3,-114.04,-113.76,-113.47,-113.17,-112.86,-112.54,-112.22,-111.89,-111.56,-111.22,-110.88,-110.53,-110.18,-109.83,-109.48,-109.13,-108.77,-108.42,-108.06,-107.71,-107.36,-107.01,-106.67,-106.33,-106,-105.67,-105.35,-105.03,-104.71,-104.4,-104.1,-103.79,-103.49,-103.2,-102.91,-102.64,-102.38,-102.13,-101.9,-101.69,-101.5,-101.34,-101.21,-101.11,-101.05,-101.03,-101.07,-101.16,-101.31,-101.53,-101.82,-102.18,-102.6,-103.09,-103.63,-104.22,-104.86,-105.53,-106.23,-106.95,-107.7,-108.47,-109.25,-110.06,-110.88,-111.72,-112.58,-113.46,-114.34,-115.23,-116.13,-117.04,-117.94,-118.84,-119.74,-120.63,-121.51,-122.39,-123.26,-124.13,-125,-125.86,-126.72,-127.59,-128.45,-129.32,-130.18,-131.05,-131.91,-132.76,-133.6,-134.44,-135.28,-136.14,-137.01,-137.91,-138.87,-139.89,-140.98,-142.15,-143.4,-144.74,-146.16,-147.64,-149.17,-150.75,-152.36,-153.98,-155.61,-157.24,-158.85,-160.46,-162.04,-163.6,-165.15,-166.68,-168.19,-169.69,-171.17,-172.65,-174.11,-175.57,-177.03,-178.49,-179.94,-181.4,-182.86,-184.33,-185.8,-187.27,-188.75,-190.23,-191.71,-193.19,-194.68,-196.17,-197.66,-199.15,-200.64,-202.14,-203.64,-205.14,-206.66,-208.19,-209.74,-211.32,-212.93,-214.59,-216.3,-218.08,-219.94,-221.88,-223.91,-226.04,-228.28,-230.61,-233.03,-235.54,-238.13,-240.78,-243.49,-246.24,-249.02,-251.82,-254.64,-257.46,-260.29,-263.13,-265.97,-268.8,-271.64,-274.48,-277.32,-280.16,-283,-285.84,-288.68,-291.52,-294.36,-297.2,-300.04,-302.87,-305.71,-308.55,-311.39,-314.22,-317.06,-319.89,-322.72,-325.55,-328.37,-331.19,-334.01,-336.82,-339.63,-342.44,-345.25,-348.05,-350.86,-353.65,-356.44,-359.22,-361.99,-364.75,-367.5,-370.24,-372.97,-375.69,-378.4,-381.11,-383.82,-386.53,-389.24,-391.94,-394.65,-397.35,-400.05,-402.76,-405.46,-408.16,-410.87,-413.58,-416.29,-419.01,-421.73,-424.46,-427.19,-429.93,-432.67,-435.41,-438.16,-440.9,-443.65,-446.4,-449.15,-451.91,-454.66,-457.41,-460.16,-462.92,-465.67,-468.42,-471.18,-473.94,-476.7,-479.45,-482.22,-484.98,-487.74,-490.5,-493.26,-496.03,-498.79,-501.56,-504.32,-507.08,-509.85,-512.61,-515.38,-518.14,-520.9,-523.67,-526.43,-529.2,-531.96,-534.73,-537.49,-540.25,-543.02,-545.78,-548.55,-551.31,-554.07,-556.84,-559.6,-562.37,-565.13,-567.89,-570.66,-573.42,-576.19,-578.95,-581.71,-584.48,-587.24,-590.01,-592.77,-595.53,-598.3,-601.06,-603.83,-606.59,-609.36,-612.12,-614.88,-617.65,-620.41,-623.18,-625.94,-628.7,-631.47,-634.23,-637,-639.76,-642.52,-645.29,-648.05,-650.82,-653.58,-656.35,-659.11,-661.88,-664.64,-667.41,-670.17,-672.94,-675.7,-678.46,-681.23,-683.99,-686.75,-689.51,-692.26,-695.01,-697.77,-700.51,-703.26,-706,-708.73,-711.47,-714.2,-716.92,-719.65,-722.37,-725.09,-727.81,-730.52,-733.24,-735.96,-738.68,-741.4,-744.12,-746.84,-749.56,-752.28,-755,-757.72,-760.44,-763.17,-765.89,-768.61,-771.33,-774.05,-776.78,-779.5,-782.22,-784.95,-787.67,-790.39,-793.12,-795.84,-798.57,-801.3,-804.04,-806.78,-809.52,-812.27,-815.02,-817.78,-820.54,-823.3,-826.07,-828.84,-831.61,-834.38,-837.15,-839.92,-842.69,-845.46,-848.23,-851,-853.77,-856.54,-859.31,-862.08,-864.84,-867.61,-870.37,-873.12,-875.88,-878.63,-881.37,-884.11,-886.84,-889.58,-892.3,-895.03,-897.75,-900.48,-903.2,-905.92,-908.64,-911.36,-914.08,-916.8,-919.51,-922.21,-924.91,-927.59,-930.25,-932.89,-935.48,-938.02,-940.5,-942.9,-945.22,-947.43,-949.52,-951.49,-953.31,-954.95,-956.41,-957.66,-958.67,-959.44,-959.94,-960.17,-960.16,-959.91,-959.44,-958.78,-957.95,-956.99,-955.92,-954.76,-953.54,-952.26,-950.96,-949.64,-948.31,-946.97,-945.64,-944.31,-942.99,-941.67,-940.36,-939.06,-937.76,-936.46,-935.16,-933.87,-932.57,-931.28,-929.98,-928.68,-927.38,-926.08,-924.78,-923.48,-922.17,-920.87,-919.56,-918.26,-916.95,-915.64,-914.33,-913.02,-911.71,-910.4,-909.1,-907.79,-906.48,-905.17,-903.86,-902.55,-901.24,-899.94,-898.65,-897.36,-896.08,-894.81,-893.55,-892.29,-891.05,-889.82,-888.6,-887.39,-886.18,-884.97,-883.76,-882.56,-881.35,-880.13,-878.91,-877.69,-876.46,-875.23,-874.01,-872.79,-871.59,-870.42,-869.28,-868.19,-867.15,-866.17,-865.26,-864.42,-863.65,-862.93,-862.25,-861.59,-860.91,-860.18,-859.34,-858.34,-857.09,-855.53,-853.59,-851.25,-848.63,-845.85,-842.96,-840.01,-837.04,-834.06,-831.07,-828.08,-825.08,-822.08,-819.09,-816.09,-813.09,-810.09,-807.09,-804.09,-801.09,-798.09,-795.1,-792.1,-789.11,-786.11,-783.12,-780.12,-777.13,-774.13,-771.14,-768.14,-765.15,-762.15,-759.15,-756.16,-753.16,-750.16,-747.16,-744.16,-741.16,-738.16,-735.17,-732.17,-729.17,-726.17,-723.18,-720.19,-717.19,-714.2,-711.21,-708.22,-705.23,-702.24,-699.26,-696.27,-693.29,-690.3,-687.32,-684.34,-681.35,-678.37,-675.39,-672.41,-669.43,-666.46,-663.48,-660.5,-657.52,-654.54,-651.57,-648.59,-645.61,-642.64,-639.66,-636.69,-633.72,-630.75,-627.78,-624.81,-621.84,-618.88,-615.91,-612.94,-609.98,-607.01,-604.04,-601.07,-598.09,-595.12,-592.14,-589.15,-586.16,-583.16,-580.16,-577.17,-574.19,-571.23,-568.31,-565.44,-562.63,-559.9,-557.26,-554.71,-552.28,-549.97,-547.81,-545.79,-543.92,-542.19,-540.61,-539.14,-537.76,-536.46,-535.21,-533.99,-532.78,-531.59,-530.39,-529.17,-527.94,-526.69,-525.42,-524.13,-522.82,-521.49,-520.16,-518.81,-517.46,-516.1,-514.74,-513.38,-512.02,-510.65,-509.29,-507.93,-506.56,-505.2,-503.84,-502.47,-501.11,-499.74,-498.37,-497,-495.62,-494.24,-492.86,-491.46,-490.06,-488.66,-487.24,-485.82,-484.39,-482.95,-481.51,-480.07,-478.63,-477.19,-475.75,-474.32,-472.9,-471.49,-470.09,-468.71,-467.34,-466,-464.67,-463.37,-462.08,-460.8,-459.53,-458.27,-457.01,-455.74,-454.46,-453.17,-451.87,-450.54,-449.2,-447.85,-446.48,-445.09,-443.69,-442.29,-440.87,-439.46,-438.03,-436.61,-435.18,-433.75,-432.31,-430.88,-429.43,-427.98,-426.52,-425.05,-423.58,-422.09,-420.6,-419.11,-417.61,-416.11,-414.6,-413.1,-411.6,-410.09,-408.59,-407.1,-405.61,-404.13,-402.66,-401.2,-399.75,-398.31,-396.86,-395.42,-393.98,-392.52,-391.05,-389.57,-388.08,-386.58,-385.07,-383.56,-382.06,-380.56,-379.06,-377.58,-376.1,-374.63,-373.17,-371.71,-370.26,-368.8,-367.36,-365.91,-364.46,-363.02,-361.58,-360.13,-358.69,-357.24,-355.78,-354.32,-352.85,-351.37,-349.88,-348.37],z:[-569.1,-566.51,-563.93,-561.36,-558.78,-556.21,-553.64,-551.07,-548.5,-545.93,-543.37,-540.8,-538.23,-535.67,-533.11,-530.55,-527.99,-525.44,-522.89,-520.34,-517.78,-515.23,-512.67,-510.12,-507.55,-504.99,-502.42,-499.85,-497.28,-494.7,-492.13,-489.55,-486.97,-484.4,-481.82,-479.24,-476.67,-474.09,-471.51,-468.94,-466.36,-463.78,-461.21,-458.63,-456.05,-453.48,-450.9,-448.32,-445.75,-443.17,-440.59,-438.02,-435.44,-432.86,-430.29,-427.71,-425.14,-422.56,-419.98,-417.41,-414.84,-412.27,-409.7,-407.14,-404.59,-402.04,-399.5,-396.97,-394.45,-391.93,-389.43,-386.93,-384.44,-381.95,-379.48,-377.02,-374.57,-372.14,-369.73,-367.35,-365,-362.68,-360.38,-358.1,-355.83,-353.54,-351.24,-348.91,-346.55,-344.14,-341.69,-339.21,-336.7,-334.16,-331.6,-329.02,-326.43,-323.84,-321.24,-318.63,-316.03,-313.42,-310.81,-308.2,-305.58,-302.96,-300.33,-297.7,-295.05,-292.39,-289.71,-287.02,-284.31,-281.6,-278.89,-276.18,-273.5,-270.83,-268.19,-265.58,-263,-260.44,-257.91,-255.39,-252.88,-250.38,-247.87,-245.37,-242.87,-240.37,-237.89,-235.43,-233,-230.61,-228.27,-225.98,-223.75,-221.57,-219.45,-217.37,-215.35,-213.37,-211.44,-209.55,-207.71,-205.91,-204.16,-202.46,-200.81,-199.21,-197.65,-196.14,-194.68,-193.26,-191.88,-190.53,-189.21,-187.91,-186.64,-185.39,-184.14,-182.89,-181.65,-180.39,-179.13,-177.85,-176.57,-175.28,-173.99,-172.72,-171.47,-170.25,-169.06,-167.92,-166.81,-165.74,-164.7,-163.69,-162.69,-161.7,-160.71,-159.73,-158.74,-157.76,-156.76,-155.77,-154.78,-153.78,-152.78,-151.78,-150.78,-149.78,-148.77,-147.77,-146.76,-145.75,-144.73,-143.71,-142.68,-141.64,-140.6,-139.56,-138.5,-137.44,-136.38,-135.31,-134.24,-133.16,-132.09,-131.01,-129.93,-128.84,-127.76,-126.67,-125.59,-124.5,-123.41,-122.33,-121.24,-120.15,-119.06,-117.98,-116.89,-115.8,-114.71,-113.63,-112.54,-111.45,-110.36,-109.28,-108.19,-107.1,-106.01,-104.93,-103.84,-102.75,-101.66,-100.57,-99.49,-98.4,-97.31,-96.22,-95.13,-94.05,-92.96,-91.87,-90.78,-89.69,-88.6,-87.51,-86.42,-85.33,-84.24,-83.15,-82.06,-80.97,-79.88,-78.79,-77.7,-76.61,-75.52,-74.43,-73.34,-72.25,-71.17,-70.08,-69,-67.91,-66.83,-65.74,-64.66,-63.57,-62.48,-61.39,-60.3,-59.21,-58.12,-57.03,-55.94,-54.85,-53.76,-52.66,-51.57,-50.49,-49.4,-48.31,-47.22,-46.14,-45.05,-43.97,-42.89,-41.8,-40.72,-39.64,-38.56,-37.48,-36.4,-35.33,-34.26,-33.19,-32.12,-31.06,-29.99,-28.93,-27.88,-26.82,-25.77,-24.71,-23.66,-22.61,-21.56,-20.53,-19.5,-18.5,-17.52,-16.59,-15.73,-14.94,-14.27,-13.72,-13.34,-13.13,-13.12,-13.33,-13.78,-14.48,-15.45,-16.7,-18.23,-20.04,-22.12,-24.43,-26.9,-29.51,-32.21,-34.98,-37.8,-40.64,-43.51,-46.39,-49.28,-52.17,-55.06,-57.96,-60.85,-63.75,-66.65,-69.54,-72.44,-75.34,-78.23,-81.13,-84.02,-86.92,-89.82,-92.71,-95.61,-98.51,-101.4,-104.3,-107.2,-110.1,-113.01,-115.91,-118.81,-121.71,-124.62,-127.52,-130.42,-133.32,-136.22,-139.12,-142.02,-144.92,-147.82,-150.72,-153.62,-156.52,-159.42,-162.32,-165.22,-168.11,-171.01,-173.91,-176.81,-179.7,-182.6,-185.5,-188.4,-191.29,-194.19,-197.09,-199.99,-202.88,-205.78,-208.67,-211.56,-214.45,-217.33,-220.21,-223.09,-225.96,-228.83,-231.69,-234.55,-237.4,-240.25,-243.08,-245.91,-248.71,-251.51,-254.28,-257.03,-259.76,-262.48,-265.19,-267.88,-270.58,-273.27,-275.96,-278.66,-281.37,-284.09,-286.82,-289.55,-292.3,-295.06,-297.83,-300.62,-303.42,-306.23,-309.07,-311.91,-314.77,-317.65,-320.53,-323.41,-326.31,-329.2,-332.1,-335,-337.9,-340.81,-343.71,-346.61,-349.51,-352.42,-355.32,-358.22,-361.12,-364.03,-366.93,-369.83,-372.73,-375.63,-378.52,-381.4,-384.28,-387.13,-389.96,-392.74,-395.47,-398.11,-400.62,-402.97,-405.09,-406.89,-408.37,-409.48,-410.23,-410.63,-410.74,-410.58,-410.22,-409.69,-409.04,-408.31,-407.52,-406.68,-405.83,-404.96,-404.09,-403.21,-402.34,-401.46,-400.58,-399.71,-398.84,-397.96,-397.1,-396.23,-395.36,-394.5,-393.65,-392.8,-391.95,-391.12,-390.29,-389.47,-388.65,-387.84,-387.04,-386.24,-385.45,-384.66,-383.87,-383.09,-382.31,-381.53,-380.75,-379.97,-379.19,-378.41,-377.63,-376.84,-376.03,-375.21,-374.37,-373.51,-372.61,-371.69,-370.74,-369.77,-368.76,-367.74,-366.68,-365.59,-364.45,-363.28,-362.05,-360.76,-359.41,-358,-356.52,-354.99,-353.4,-351.76,-350.08,-348.37,-346.62,-344.85,-343.06,-341.25,-339.43,-337.61,-335.77,-333.94,-332.1,-330.27,-328.43,-326.61,-324.79,-322.97,-321.17,-319.38,-317.6,-315.84,-314.08,-312.34,-310.6,-308.87,-307.14,-305.41,-303.68,-301.94,-300.19,-298.43,-296.64,-294.83,-292.99,-291.12,-289.2,-287.25,-285.25,-283.21,-281.13,-279.01,-276.85,-274.67,-272.46,-270.23,-267.97,-265.7,-263.42,-261.12,-258.81,-256.5,-254.17,-251.85,-249.52,-247.18,-244.85,-242.52,-240.18,-237.85,-235.52,-233.19,-230.86,-228.54,-226.23,-223.92,-221.61,-219.31,-217.01,-214.7,-212.39,-210.07,-207.74,-205.38,-203,-200.6,-198.16,-195.69,-193.2,-190.67,-188.12,-185.55,-182.95,-180.35,-177.74,-175.12,-172.49,-169.87,-167.25,-164.63,-162.01,-159.39,-156.76,-154.13,-151.48,-148.82,-146.15,-143.48,-140.79,-138.1,-135.41,-132.72,-130.04,-127.36,-124.68,-122.01,-119.35,-116.68,-114.03,-111.37,-108.71,-106.05,-103.39,-100.72,-98.05,-95.38,-92.7,-90.02,-87.33,-84.64,-81.94,-79.24,-76.53,-73.82,-71.09,-68.36,-65.62,-62.87,-60.11,-57.35,-54.57,-51.78,-48.98,-46.17,-43.35,-40.51,-37.65,-34.78,-31.89,-28.98,-26.06,-23.12,-20.17,-17.22,-14.26,-11.29,-8.32,-5.34,-2.36,.62,3.6,6.58,9.57,12.55,15.54,18.52,21.51,24.5,27.49,30.47,33.46,36.45,39.44,42.43,45.42,48.41,51.4,54.39,57.38,60.37,63.36,66.35,69.34,72.33,75.32,78.31,81.3,84.29,87.27,90.26,93.24,96.22,99.2,102.18,105.15,108.12,111.09,114.06,117.02,119.98,122.94,125.9,128.85,131.79,134.74,137.67,140.61,143.54,146.47,149.4,152.33,155.27,158.22,161.18,164.15,167.14,170.13,173.13,176.11,179.06,181.93,184.69,187.26,189.57,191.54,193.1,194.22,194.86,195.09,195.02,194.7,194.22,193.63,192.95,192.23,191.47,190.7,189.91,189.12,188.33,187.54,186.75,185.96,185.18,184.4,183.62,182.85,182.08,181.32,180.57,179.82,179.06,178.31,177.56,176.8,176.03,175.26,174.49,173.71,172.92,172.13,171.33,170.54,169.74,168.94,168.13,167.33,166.52,165.71,164.9,164.08,163.25,162.42,161.58,160.72,159.85,158.96,158.05,157.13,156.19,155.24,154.27,153.29,152.31,151.32,150.32,149.33,148.33,147.33,146.33,145.33,144.33,143.33,142.33,141.33,140.33,139.33,138.33,137.34,136.34,135.34,134.35,133.35,132.36,131.37,130.37,129.38,128.39,127.39,126.4,125.41,124.42,123.43,122.43,121.44,120.45,119.46,118.47,117.48,116.49,115.5,114.5,113.51,112.52,111.53,110.53,109.53,108.53,107.53,106.52,105.51,104.49,103.47,102.44,101.41,100.37,99.32,98.27,97.22,96.16,95.11,94.06,93.02,91.98,90.95,89.92,88.9,87.89,86.88,85.88,84.88,83.87,82.87,81.86,80.86,79.85,78.84,77.83,76.81,75.8,74.78,73.77,72.75,71.73,70.71,69.68,68.65,67.61,66.55,65.49,64.41,63.32,62.22,61.1,59.99,58.86,57.74,56.61,55.49,54.36,53.24,52.13,51.02,49.92,48.83,47.74,46.66,45.58,44.51,43.44,42.36,41.28,40.2,39.11,38.02,36.93,35.83,34.73,33.63,32.53,31.43,30.34,29.25,28.17,27.09,26.02,24.96,23.9,22.84,21.79,20.73,19.67,18.61,17.54,16.48,15.41,14.34,13.27,12.22,11.19,10.19,9.25,8.39,7.65,7.07,6.7,6.58,6.77,7.3,8.15,9.32,10.76,12.46,14.37,16.47,18.73,21.12,23.62,26.2,28.84,31.53,34.25,37,39.76,42.53,45.32,48.11,50.91,53.71,56.53,59.35,62.18,65.01,67.86,70.71,73.57,76.45,79.33,82.23,85.15,88.07,91.01,93.95,96.9,99.85,102.79,105.72,108.64,111.55,114.44,117.3,120.15,122.99,125.81,128.62,131.42,134.22,137.01,139.81,142.6,145.4,148.19,150.99,153.79,156.6,159.4,162.21,165.02,167.83,170.65,173.46,176.28,179.09,181.91,184.72,187.54,190.36,193.17,195.99,198.8,201.62,204.44,207.25,210.07,212.88,215.7,218.51,221.33,224.15,226.96,229.77,232.59,235.4,238.21,241.02,243.82,246.63,249.43,252.22,255.02,257.81,260.6,263.39,266.18,268.97,271.76,274.54,277.33,280.12,282.91,285.69,288.48,291.27,294.07,296.86,299.66,302.47,305.29,308.12,310.96,313.82,316.69,319.58,322.49,325.42,328.36,331.32,334.29,337.27,340.25,343.24,346.23,349.22,352.21,355.19,358.17,361.12,364.06,366.95,369.81,372.6,375.34,378,380.6,383.13,385.61,388.05,390.46,392.85,395.25,397.67,400.12,402.61,405.14,407.72,410.34,413.01,415.71,418.45,421.21,423.99,426.79,429.6,432.41,435.24,438.06,440.89,443.73,446.56,449.4,452.24,455.08,457.92,460.76,463.6,466.44,469.28,472.13,474.96,477.8,480.64,483.48,486.31,489.14,491.97,494.8,497.63,500.46,503.29,506.11,508.94,511.77,514.6,517.42,520.25,523.08,525.9,528.73,531.56,534.38,537.21,540.03,542.85,545.67,548.48,551.29,554.1,556.89,559.68,562.47,565.24,568.01,570.78,573.53,576.29,579.04,581.78,584.52,587.26,590,592.75,595.49,598.23,600.97,603.72,606.46,609.2,611.93,614.65,617.37,620.06,622.74,625.4,628.04,630.65,633.26,635.87,638.48,641.11,643.76,646.45,649.17,651.92,654.69,657.48,660.28,663.1,665.92,668.75,671.58,674.41,677.25,680.08,682.91,685.74,688.58,691.41,694.24,697.06,699.89,702.71,705.54,708.36,711.18,714,716.82,719.63,722.45,725.26,728.08,730.9,733.72,736.54,739.36,742.18,745.01,747.85,750.68,753.53,756.38,759.25,762.12,765,767.89,770.78,773.68,776.58,779.48,782.37,785.25,788.12,790.98,793.83,796.68,799.51,802.35,805.18,808,810.83,813.65,816.47,819.29,822.1,824.91,827.72,830.52,833.31,836.11,838.89,841.68,844.46,847.24,850.02,852.8,855.58,858.37,861.15,863.94,866.74,869.53,872.33,875.13,877.93,880.73,883.53,886.33,889.12,891.92,894.71,897.49,900.26,903.03,905.79,908.54,911.28,914.02,916.76,919.51,922.26,925.01,927.78,930.56,933.34,936.12,938.89,941.66,944.4,947.09,949.71,952.19,954.48,956.45,957.89,958.68,958.82,958.31,957.28,955.86,954.15,952.21,950.09,947.83,945.46,943,940.46,937.86,935.21,932.51,929.78,927.02,924.24,921.44,918.63,915.82,913,910.18,907.36,904.55,901.73,898.92,896.11,893.3,890.5,887.69,884.89,882.09,879.28,876.48,873.68,870.87,868.06,865.25,862.43,859.61,856.77,853.93,851.07,848.2,845.32,842.43,839.52,836.6,833.67,830.74,827.79,824.85,821.89,818.94,815.98,813.02,810.05,807.08,804.11,801.14,798.17,795.19,792.21,789.23,786.25,783.26,780.28,777.29,774.3,771.31,768.32,765.33,762.34,759.35,756.36,753.37,750.38,747.39,744.4,741.41,738.41,735.42,732.43,729.44,726.45,723.45,720.46,717.46,714.47,711.47,708.48,705.48,702.48,699.48,696.49,693.49,690.49,687.49,684.49,681.49,678.49,675.49,672.5,669.5,666.5,663.5,660.5,657.5,654.51,651.51,648.51,645.51,642.52,639.52,636.52,633.52,630.52,627.53,624.53,621.53,618.53,615.53,612.53,609.54,606.54,603.54,600.54,597.54,594.55,591.55,588.55,585.56,582.57,579.58,576.59,573.61,570.62,567.65,564.67,561.69,558.72,555.75,552.78,549.81,546.83,543.86,540.88,537.89,534.9,531.92,528.92,525.93,522.94,519.95,516.97,513.98,511,508.03,505.05,502.08,499.1,496.13,493.15,490.17,487.18,484.2,481.21,478.22,475.23,472.23,469.24,466.25,463.26,460.28,457.29,454.31,451.33,448.35,445.37,442.4,439.42,436.45,433.48,430.5,427.53,424.56,421.59,418.62,415.65,412.68,409.71,406.74,403.77,400.8,397.83,394.87,391.9,388.93,385.96,382.99,380.03,377.07,374.1,371.15,368.19,365.24,362.3,359.36,356.43,353.51,350.6,347.69,344.8,341.92,339.04,336.18,333.34,330.51,327.7,324.89,322.1,319.31,316.51,313.7,310.87,308.02,305.14,302.24,299.32,296.39,293.44,290.49,287.53,284.57,281.61,278.65,275.69,272.72,269.76,266.8,263.85,260.89,257.93,254.98,252.02,249.07,246.11,243.15,240.19,237.22,234.26,231.29,228.33,225.36,222.4,219.43,216.47,213.51,210.54,207.58,204.61,201.65,198.69,195.72,192.76,189.79,186.83,183.86,180.9,177.93,174.96,171.99,169.01,166.04,163.06,160.07,157.09,154.1,151.11,148.12,145.12,142.12,139.12,136.13,133.13,130.13,127.13,124.13,121.13,118.13,115.13,112.13,109.13,106.14,103.14,100.14,97.15,94.15,91.16,88.17,85.18,82.19,79.21,76.22,73.24,70.25,67.27,64.29,61.31,58.33,55.35,52.37,49.39,46.41,43.43,40.45,37.47,34.49,31.52,28.54,25.56,22.58,19.6,16.62,13.64,10.66,7.68,4.7,1.71,-1.27,-4.25,-7.24,-10.22,-13.2,-16.19,-19.17,-22.16,-25.15,-28.14,-31.13,-34.12,-37.11,-40.11,-43.11,-46.1,-49.1,-52.1,-55.1,-58.1,-61.09,-64.09,-67.07,-70.05,-73.02,-75.98,-78.93,-81.87,-84.8,-87.72,-90.64,-93.55,-96.45,-99.35,-102.25,-105.14,-108.02,-110.9,-113.77,-116.64,-119.51,-122.37,-125.23,-128.09,-130.96,-133.82,-136.68,-139.54,-142.41,-145.28,-148.15,-151.02,-153.89,-156.76,-159.63,-162.51,-165.38,-168.25,-171.12,-173.99,-176.87,-179.74,-182.62,-185.5,-188.38,-191.26,-194.12,-196.98,-199.82,-202.64,-205.42,-208.17,-210.88,-213.54,-216.16,-218.75,-221.3,-223.83,-226.34,-228.83,-231.33,-233.82,-236.32,-238.83,-241.36,-243.89,-246.44,-248.99,-251.56,-254.14,-256.72,-259.32,-261.91,-264.52,-267.12,-269.73,-272.34,-274.95,-277.55,-280.16,-282.76,-285.36,-287.96,-290.56,-293.16,-295.76,-298.35,-300.95,-303.55,-306.14,-308.74,-311.34,-313.93,-316.52,-319.11,-321.7,-324.27,-326.83,-329.37,-331.88,-334.35,-336.76,-339.09,-341.33,-343.46,-345.47,-347.34,-349.07,-350.67,-352.14,-353.51,-354.77,-355.96,-357.09,-358.16,-359.2,-360.22,-361.21,-362.2,-363.17,-364.14,-365.11,-366.08,-367.05,-368.02,-368.98,-369.95,-370.92,-371.88,-372.85,-373.82,-374.78,-375.75,-376.72,-377.69,-378.66,-379.63,-380.61,-381.59,-382.58,-383.58,-384.58,-385.59,-386.62,-387.65,-388.68,-389.73,-390.78,-391.83,-392.89,-393.97,-395.05,-396.15,-397.28,-398.42,-399.6,-400.8,-402.02,-403.27,-404.53,-405.81,-407.09,-408.38,-409.68,-410.97,-412.26,-413.56,-414.86,-416.16,-417.46,-418.76,-420.06,-421.35,-422.64,-423.92,-425.19,-426.45,-427.7,-428.93,-430.16,-431.38,-432.59,-433.8,-435,-436.2,-437.4,-438.59,-439.79,-440.98,-442.17,-443.37,-444.56,-445.74,-446.93,-448.11,-449.3,-450.47,-451.65,-452.82,-453.99,-455.16,-456.33,-457.5,-458.66,-459.83,-460.99,-462.16,-463.32,-464.49,-465.65,-466.82,-467.98,-469.15,-470.31,-471.47,-472.64,-473.8,-474.97,-476.13,-477.3,-478.46,-479.63,-480.79,-481.96,-483.12,-484.29,-485.45,-486.62,-487.78,-488.95,-490.11,-491.28,-492.44,-493.61,-494.77,-495.93,-497.1,-498.26,-499.43,-500.59,-501.76,-502.92,-504.08,-505.25,-506.41,-507.58,-508.74,-509.91,-511.07,-512.24,-513.4,-514.57,-515.73,-516.9,-518.06,-519.22,-520.39,-521.55,-522.72,-523.88,-525.04,-526.21,-527.37,-528.53,-529.7,-530.86,-532.02,-533.19,-534.35,-535.52,-536.68,-537.86,-539.03,-540.21,-541.39,-542.58,-543.78,-544.98,-546.19,-547.41,-548.64,-549.87,-551.12,-552.37,-553.62,-554.88,-556.15,-557.42,-558.68,-559.95,-561.22,-562.49,-563.76,-565.02,-566.29,-567.55,-568.81,-570.07,-571.33,-572.59,-573.85,-575.11,-576.37,-577.63,-578.89,-580.15,-581.41,-582.67,-583.92,-585.18,-586.44,-587.69,-588.94,-590.18,-591.42,-592.66,-593.88,-595.09,-596.3,-597.49,-598.67,-599.85,-601.01,-602.17,-603.32,-604.48,-605.62,-606.77,-607.92,-609.07,-610.22,-611.36,-612.51,-613.67,-614.82,-615.97,-617.13,-618.29,-619.45,-620.63,-621.81,-623,-624.2,-625.41,-626.63,-627.86,-629.1,-630.35,-631.6,-632.86,-634.12,-635.38,-636.64,-637.9,-639.16,-640.43,-641.7,-642.98,-644.27,-645.59,-646.93,-648.31,-649.75,-651.26,-652.85,-654.54,-656.34,-658.24,-660.27,-662.41,-664.68,-667.06,-669.57,-672.18,-674.91,-677.73,-680.63,-683.58,-686.57,-689.57,-692.56,-695.52,-698.44,-701.33,-704.17,-706.97,-709.74,-712.47,-715.19,-717.89,-720.59,-723.27,-725.96,-728.65,-731.34,-734.03,-736.72,-739.42,-742.12,-744.82,-747.53,-750.23,-752.94,-755.64,-758.35,-761.05,-763.76,-766.46,-769.16,-771.87,-774.57,-777.27,-779.97,-782.67,-785.37,-788.07,-790.77,-793.47,-796.16,-798.86,-801.56,-804.26,-806.96,-809.66,-812.36,-815.06,-817.75,-820.46,-823.16,-825.86,-828.57,-831.28,-834,-836.72,-839.45,-842.18,-844.91,-847.65,-850.4,-853.14,-855.89,-858.63,-861.38,-864.12,-866.87,-869.61,-872.34,-875.08,-877.82,-880.55,-883.3,-886.05,-888.81,-891.58,-894.37,-897.19,-900.02,-902.88,-905.76,-908.66,-911.57,-914.49,-917.42,-920.34,-923.25,-926.13,-928.95,-931.68,-934.24,-936.51,-938.37,-939.84,-940.93,-941.73,-942.31,-942.73,-943.04,-943.28,-943.46,-943.6,-943.71,-943.79,-943.83,-943.85,-943.84,-943.8,-943.73,-943.64,-943.52,-943.39,-943.24,-943.08,-942.91,-942.73,-942.56,-942.39,-942.22,-942.06,-941.9,-941.76,-941.63,-941.51,-941.4,-941.3,-941.23,-941.17,-941.14,-941.14,-941.17,-941.23,-941.33,-941.45,-941.6,-941.77,-941.96,-942.16,-942.38,-942.61,-942.85,-943.09,-943.35,-943.62,-943.9,-944.19,-944.49,-944.8,-945.12,-945.45,-945.79,-946.13,-946.47,-946.82,-947.17,-947.52,-947.87,-948.23,-948.59,-948.95,-949.32,-949.69,-950.08,-950.47,-950.87,-951.28,-951.7,-952.12,-952.55,-952.99,-953.42,-953.86,-954.3,-954.74,-955.17,-955.59,-956.01,-956.41,-956.78,-957.12,-957.4,-957.61,-957.73,-957.73,-957.58,-957.28,-956.79,-956.12,-955.25,-954.2,-952.96,-951.55,-949.96,-948.21,-946.29,-944.22,-942.01,-939.66,-937.21,-934.66,-932.05,-929.38,-926.68,-923.96,-921.22,-918.47,-915.72,-912.97,-910.23,-907.49,-904.77,-902.05,-899.34,-896.64,-893.95,-891.27,-888.59,-885.91,-883.23,-880.56,-877.89,-875.22,-872.55,-869.87,-867.2,-864.53,-861.86,-859.19,-856.52,-853.85,-851.18,-848.51,-845.84,-843.17,-840.51,-837.85,-835.19,-832.54,-829.89,-827.25,-824.61,-821.97,-819.34,-816.71,-814.08,-811.45,-808.82,-806.18,-803.55,-800.91,-798.26,-795.61,-792.94,-790.27,-787.59,-784.9,-782.2,-779.49,-776.78,-774.06,-771.34,-768.62,-765.9,-763.19,-760.48,-757.78,-755.09,-752.4,-749.73,-747.06,-744.4,-741.75,-739.1,-736.45,-733.81,-731.17,-728.53,-725.89,-723.25,-720.62,-717.99,-715.36,-712.74,-710.12,-707.5,-704.89,-702.28,-699.68,-697.08,-694.48,-691.88,-689.29,-686.69,-684.1,-681.5,-678.9,-676.3,-673.7,-671.09,-668.47,-665.85,-663.23,-660.6,-657.97,-655.34,-652.71,-650.09,-647.47,-644.87,-642.26,-639.67,-637.07,-634.48,-631.89,-629.29,-626.69,-624.08,-621.47,-618.86,-616.24,-613.62,-611,-608.37,-605.75,-603.12,-600.49,-597.86,-595.23,-592.6,-589.97,-587.35,-584.72,-582.1,-579.49,-576.88,-574.28,-571.69],hw:[6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.91,6.91,6.91,6.92,6.92,6.93,6.94,6.95,6.97,6.99,7.01,7.04,7.07,7.11,7.15,7.2,7.26,7.31,7.38,7.44,7.52,7.59,7.66,7.74,7.81,7.88,7.96,8.02,8.09,8.14,8.2,8.25,8.29,8.33,8.36,8.39,8.41,8.43,8.45,8.46,8.47,8.48,8.48,8.49,8.49,8.49,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.49,8.49,8.49,8.48,8.48,8.47,8.46,8.45,8.43,8.41,8.39,8.36,8.33,8.29,8.25,8.2,8.14,8.09,8.02,7.96,7.88,7.81,7.74,7.66,7.59,7.52,7.44,7.38,7.31,7.26,7.2,7.15,7.11,7.07,7.04,7.01,6.99,6.97,6.95,6.94,6.93,6.92,6.92,6.91,6.91,6.91,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.89,6.89,6.89,6.88,6.88,6.87,6.86,6.85,6.83,6.81,6.79,6.76,6.73,6.69,6.65,6.6,6.54,6.49,6.42,6.36,6.28,6.21,6.14,6.06,5.99,5.92,5.84,5.78,5.71,5.66,5.6,5.55,5.51,5.47,5.44,5.41,5.39,5.37,5.35,5.34,5.33,5.32,5.32,5.31,5.31,5.31,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.31,5.31,5.31,5.32,5.32,5.33,5.34,5.35,5.37,5.39,5.41,5.44,5.47,5.51,5.55,5.6,5.66,5.71,5.78,5.84,5.92,5.99,6.06,6.14,6.21,6.28,6.36,6.42,6.49,6.54,6.6,6.65,6.69,6.73,6.76,6.79,6.81,6.83,6.85,6.86,6.87,6.88,6.88,6.89,6.89,6.89,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.91,6.91,6.92,6.92,6.93,6.94,6.96,6.98,7.01,7.04,7.08,7.13,7.18,7.25,7.32,7.41,7.5,7.61,7.73,7.86,7.99,8.13,8.28,8.43,8.57,8.72,8.87,9.01,9.14,9.27,9.39,9.5,9.59,9.68,9.75,9.82,9.87,9.92,9.96,9.99,10.02,10.04,10.06,10.07,10.08,10.08,10.09,10.09,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.09,10.09,10.08,10.08,10.07,10.06,10.04,10.02,9.99,9.96,9.92,9.87,9.82,9.75,9.68,9.59,9.5,9.39,9.27,9.14,9.01,8.87,8.72,8.57,8.43,8.28,8.13,7.99,7.86,7.73,7.61,7.5,7.41,7.32,7.25,7.18,7.13,7.08,7.04,7.01,6.98,6.96,6.95,6.94,6.93,6.92,6.92,6.92,6.92,6.91,6.91,6.92,6.92,6.92,6.92,6.93,6.93,6.94,6.95,6.97,6.99,7.01,7.04,7.07,7.11,7.15,7.2,7.26,7.31,7.38,7.44,7.52,7.59,7.66,7.74,7.81,7.88,7.96,8.02,8.09,8.14,8.2,8.25,8.29,8.33,8.36,8.39,8.41,8.43,8.45,8.46,8.47,8.48,8.48,8.49,8.49,8.49,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.49,8.49,8.49,8.48,8.48,8.47,8.46,8.45,8.43,8.41,8.39,8.36,8.33,8.29,8.25,8.2,8.14,8.09,8.02,7.96,7.88,7.81,7.74,7.66,7.59,7.52,7.44,7.38,7.31,7.26,7.2,7.15,7.11,7.07,7.04,7.01,6.99,6.97,6.95,6.94,6.93,6.92,6.92,6.91,6.91,6.91,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.91,6.91,6.91,6.92,6.92,6.93,6.94,6.95,6.97,6.99,7.01,7.04,7.07,7.11,7.15,7.2,7.26,7.31,7.38,7.44,7.52,7.59,7.66,7.74,7.81,7.88,7.96,8.02,8.09,8.14,8.2,8.25,8.29,8.33,8.36,8.39,8.41,8.43,8.45,8.46,8.47,8.48,8.48,8.49,8.49,8.49,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.49,8.49,8.48,8.48,8.47,8.45,8.43,8.41,8.38,8.34,8.29,8.23,8.16,8.08,7.98,7.87,7.74,7.59,7.43,7.26,7.07,6.87,6.65,6.44,6.21,5.99,5.76,5.55,5.33,5.13,4.94,4.77,4.61,4.46,4.33,4.22,4.12,4.04,3.97,3.91,3.86,3.82,3.79,3.77,3.75,3.73,3.72,3.72,3.71,3.71,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.7,3.71,3.71,3.71,3.72,3.72,3.73,3.74,3.75,3.77,3.79,3.81,3.84,3.87,3.91,3.95,4,4.06,4.11,4.18,4.24,4.32,4.39,4.46,4.54,4.61,4.68,4.76,4.82,4.89,4.94,5,5.05,5.09,5.13,5.16,5.19,5.21,5.23,5.25,5.26,5.27,5.28,5.28,5.29,5.29,5.29,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.31,5.31,5.31,5.32,5.32,5.33,5.34,5.35,5.37,5.39,5.41,5.44,5.47,5.51,5.55,5.6,5.66,5.71,5.78,5.84,5.92,5.99,6.06,6.14,6.21,6.28,6.36,6.42,6.49,6.54,6.6,6.65,6.69,6.73,6.76,6.79,6.81,6.83,6.85,6.86,6.87,6.88,6.88,6.89,6.89,6.89,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9],sl:[3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4],sr:[3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,2.86,2.38,1.97,1.6,1.34,1.17,1.05,.95,.91,.9,.91,.93,.96,.96,.96,.95,.95,.95,.94,.94,.93,.93,.92,.92,.92,.92,.91,.91,.91,.91,.9,.9,.9,.9,.9,.9,.9,.91,.91,.91,.91,.91,.91,.91,.91,.91,.91,.91,.9,.9,.9,.91,.95,1.02,1.14,1.32,1.56,1.85,2.22,2.67,3.21,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.34,2.78,2.3,1.9,1.58,1.32,1.11,.97,.88,.84,.83,.83,.85,.86,.88,.89,.9,.9,.9,.9,.9,.91,.91,.91,.91,.91,.9,.9,.9,.9,.9,.9,.9,.91,.91,.91,.91,.92,.92,.92,.92,.93,.93,.94,.94,.95,.95,.95,.96,.96,.93,.91,.9,.91,.95,1.05,1.22,1.47,1.81,2.25,2.78,3.38,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4,3.4],curv:[-.00112,-94e-5,-76e-5,-58e-5,-43e-5,-31e-5,-23e-5,-19e-5,-18e-5,-2e-4,-25e-5,-31e-5,-38e-5,-44e-5,-47e-5,-45e-5,-38e-5,-26e-5,-1e-4,9e-5,27e-5,44e-5,55e-5,62e-5,62e-5,58e-5,51e-5,41e-5,32e-5,23e-5,16e-5,11e-5,7e-5,4e-5,2e-5,1e-5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1e-5,-2e-5,-4e-5,-7e-5,-13e-5,-2e-4,-3e-4,-44e-5,-62e-5,-82e-5,-.00103,-.00125,-.00144,-.00159,-.00168,-.0017,-.00167,-.00159,-.00151,-.00146,-.00148,-.00163,-.00192,-.00235,-.0029,-.00348,-.00399,-.0043,-.00428,-.00381,-.00287,-.0015,18e-5,.00197,.00368,.00511,.0061,.00659,.00659,.00616,.00544,.00455,.00362,.00275,.002,.00138,92e-5,58e-5,35e-5,21e-5,15e-5,14e-5,17e-5,23e-5,29e-5,35e-5,41e-5,44e-5,43e-5,39e-5,29e-5,14e-5,-6e-5,-3e-4,-58e-5,-88e-5,-.00119,-.00148,-.00172,-.00191,-.00202,-.00207,-.00209,-.00212,-.00223,-.00249,-.00297,-.00368,-.00461,-.00568,-.00678,-.00778,-.00856,-.00902,-.00914,-.00896,-.00856,-.00805,-.00755,-.00713,-.00684,-.00668,-.00662,-.00661,-.00659,-.00654,-.00641,-.0062,-.00592,-.00558,-.00518,-.00474,-.00425,-.00371,-.00313,-.0025,-.00183,-.00114,-47e-5,14e-5,62e-5,9e-4,94e-5,68e-5,14e-5,-63e-5,-.00155,-.0025,-.00335,-.00397,-.00429,-.00428,-.00396,-.00341,-.00273,-.00201,-.00134,-76e-5,-33e-5,-3e-5,16e-5,25e-5,27e-5,26e-5,23e-5,19e-5,16e-5,16e-5,17e-5,21e-5,27e-5,35e-5,44e-5,53e-5,61e-5,67e-5,72e-5,73e-5,72e-5,69e-5,64e-5,57e-5,51e-5,44e-5,38e-5,33e-5,28e-5,23e-5,19e-5,16e-5,12e-5,9e-5,7e-5,5e-5,3e-5,2e-5,1e-5,1e-5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1e-5,1e-5,1e-5,1e-5,1e-5,2e-5,2e-5,2e-5,3e-5,3e-5,3e-5,3e-5,3e-5,3e-5,3e-5,2e-5,2e-5,1e-5,0,-1e-5,-2e-5,-3e-5,-5e-5,-7e-5,-8e-5,-9e-5,-1e-4,-1e-4,-8e-5,-6e-5,-2e-5,1e-5,5e-5,8e-5,1e-4,11e-5,11e-5,1e-4,9e-5,6e-5,4e-5,1e-5,-1e-5,-4e-5,-6e-5,-8e-5,-9e-5,-1e-4,-1e-4,-1e-4,-1e-4,-9e-5,-9e-5,-8e-5,-8e-5,-9e-5,-11e-5,-14e-5,-17e-5,-21e-5,-24e-5,-28e-5,-3e-4,-31e-5,-31e-5,-29e-5,-26e-5,-23e-5,-19e-5,-18e-5,-2e-4,-29e-5,-46e-5,-75e-5,-.0012,-.00189,-.00285,-.00413,-.00576,-.00772,-.00997,-.01241,-.01494,-.01744,-.01985,-.02214,-.02435,-.02655,-.02878,-.03103,-.03317,-.03498,-.03603,-.03585,-.03417,-.03112,-.02719,-.02288,-.01861,-.01462,-.0111,-.00814,-.00575,-.00391,-.00254,-.00156,-89e-5,-46e-5,-2e-4,-4e-5,3e-5,6e-5,6e-5,5e-5,2e-5,-1e-5,-4e-5,-8e-5,-13e-5,-18e-5,-24e-5,-29e-5,-34e-5,-36e-5,-36e-5,-33e-5,-27e-5,-19e-5,-9e-5,1e-5,1e-4,17e-5,21e-5,22e-5,22e-5,19e-5,16e-5,13e-5,1e-4,8e-5,7e-5,6e-5,6e-5,6e-5,7e-5,8e-5,8e-5,7e-5,6e-5,5e-5,3e-5,3e-5,3e-5,7e-5,14e-5,25e-5,39e-5,57e-5,77e-5,97e-5,.00115,.0013,.00141,.0015,.00157,.00167,.00183,.00208,.00244,.00292,.00347,.00406,.00459,.00499,.00516,.00507,.00468,.00402,.00316,.00217,.00117,22e-5,-59e-5,-.00124,-.00174,-.00211,-.0024,-.00269,-.003,-.00336,-.00376,-.00416,-.00452,-.00478,-.00487,-.00477,-.00449,-.00404,-.00348,-.00286,-.00225,-.00169,-.00122,-84e-5,-55e-5,-34e-5,-2e-4,-11e-5,-5e-5,-2e-5,0,3e-5,7e-5,16e-5,31e-5,56e-5,96e-5,.00157,.00246,.00371,.0054,.00759,.01036,.01374,.01772,.02228,.02729,.03245,.03718,.0407,.04245,.04232,.04052,.03736,.03322,.02851,.02364,.01892,.01461,.01085,.00773,.00526,.0034,.00208,.00118,61e-5,27e-5,7e-5,-4e-5,-11e-5,-16e-5,-2e-4,-25e-5,-31e-5,-38e-5,-46e-5,-55e-5,-63e-5,-71e-5,-77e-5,-81e-5,-82e-5,-79e-5,-73e-5,-66e-5,-57e-5,-48e-5,-4e-4,-34e-5,-29e-5,-25e-5,-21e-5,-15e-5,-6e-5,9e-5,31e-5,62e-5,99e-5,.00143,.00189,.00232,.00269,.00296,.00312,.00319,.00322,.00327,.00342,.00372,.0042,.00482,.00554,.00626,.00688,.00734,.00757,.00755,.0073,.00687,.00629,.00563,.00492,.0042,.00349,.00283,.00223,.00169,.00123,83e-5,49e-5,19e-5,-1e-4,-38e-5,-66e-5,-93e-5,-.00118,-.00138,-.00152,-.00157,-.00154,-.00143,-.00124,-99e-5,-68e-5,-33e-5,6e-5,5e-4,.001,.00156,.00218,.00284,.00353,.00421,.00484,.00538,.00578,.00602,.00609,.00598,.00571,.00533,.00487,.00437,.00387,.00339,.00294,.00252,.00214,.00179,.00146,.00116,89e-5,65e-5,44e-5,26e-5,1e-4,-4e-5,-18e-5,-32e-5,-46e-5,-6e-4,-7e-4,-76e-5,-74e-5,-62e-5,-37e-5,2e-5,54e-5,.00117,.00189,.00267,.00345,.00419,.00483,.00532,.00561,.00568,.00551,.00511,.00451,.00378,.00296,.00214,.00139,76e-5,32e-5,11e-5,13e-5,36e-5,76e-5,.00125,.00173,.00211,.0023,.00227,.00201,.00156,99e-5,39e-5,-18e-5,-64e-5,-97e-5,-.00113,-.00115,-.00103,-82e-5,-55e-5,-24e-5,6e-5,34e-5,57e-5,75e-5,86e-5,93e-5,98e-5,.00103,.0011,.0012,.00134,.00151,.0017,.00189,.00206,.00221,.00232,.00241,.00251,.00265,.00286,.00315,.00356,.00407,.00465,.00526,.00583,.00631,.00663,.00676,.00667,.00639,.00594,.00537,.00475,.00413,.00354,.00301,.00254,.00215,.00181,.00152,.00127,.00107,9e-4,77e-5,67e-5,59e-5,54e-5,5e-4,47e-5,43e-5,39e-5,34e-5,28e-5,21e-5,14e-5,7e-5,0,-7e-5,-14e-5,-21e-5,-28e-5,-37e-5,-47e-5,-61e-5,-78e-5,-98e-5,-.00122,-.00147,-.00171,-.00193,-.00209,-.0022,-.00223,-.00221,-.00216,-.0021,-.00207,-.00209,-.00216,-.00226,-.00237,-.00243,-.00239,-.00221,-.00183,-.00122,-36e-5,77e-5,.00217,.00387,.00589,.00824,.01094,.01402,.01744,.0212,.02525,.02959,.03425,.03924,.04424,.04864,.0518,.05327,.05257,.04924,.0433,.03571,.02785,.0208,.01499,.01045,.00704,.00457,.00285,.00169,93e-5,43e-5,11e-5,-1e-4,-24e-5,-35e-5,-43e-5,-51e-5,-56e-5,-57e-5,-53e-5,-44e-5,-3e-4,-12e-5,8e-5,27e-5,43e-5,55e-5,62e-5,63e-5,6e-4,55e-5,48e-5,41e-5,34e-5,29e-5,26e-5,25e-5,26e-5,29e-5,36e-5,46e-5,6e-4,79e-5,.001,.00124,.00147,.00167,.00182,.0019,.0019,.00181,.00165,.00143,.00119,95e-5,72e-5,53e-5,37e-5,24e-5,15e-5,9e-5,4e-5,1e-5,-1e-5,-3e-5,-4e-5,-6e-5,-7e-5,-7e-5,-8e-5,-8e-5,-7e-5,-7e-5,-6e-5,-5e-5,-4e-5,-4e-5,-3e-5,-3e-5,-3e-5,-3e-5,-3e-5,-3e-5,-3e-5,-3e-5,-2e-5,-1e-5,-1e-5,0,1e-5,2e-5,3e-5,4e-5,7e-5,1e-4,14e-5,18e-5,24e-5,31e-5,39e-5,46e-5,54e-5,61e-5,66e-5,68e-5,68e-5,63e-5,54e-5,42e-5,25e-5,7e-5,-13e-5,-32e-5,-5e-4,-63e-5,-71e-5,-73e-5,-7e-4,-62e-5,-5e-4,-36e-5,-22e-5,-8e-5,3e-5,12e-5,17e-5,2e-4,2e-4,18e-5,15e-5,12e-5,11e-5,12e-5,18e-5,28e-5,44e-5,63e-5,84e-5,.00105,.00122,.00133,.00138,.00134,.00122,.00105,83e-5,59e-5,35e-5,12e-5,-9e-5,-28e-5,-44e-5,-58e-5,-69e-5,-76e-5,-77e-5,-73e-5,-62e-5,-46e-5,-27e-5,-6e-5,13e-5,3e-4,41e-5,46e-5,46e-5,41e-5,32e-5,19e-5,4e-5,-12e-5,-29e-5,-45e-5,-58e-5,-66e-5,-69e-5,-66e-5,-57e-5,-43e-5,-28e-5,-11e-5,4e-5,17e-5,25e-5,27e-5,2e-4,0,-36e-5,-97e-5,-.00189,-.00324,-.00511,-.00758,-.0107,-.01447,-.01878,-.02342,-.02799,-.03189,-.03454,-.03566,-.03541,-.0342,-.03239,-.03025,-.02793,-.02545,-.02282,-.02004,-.01717,-.0143,-.01157,-.00911,-.00702,-.00536,-.00413,-.00329,-.00277,-.00249,-.00237,-.00236,-.00241,-.00252,-.0027,-.00296,-.00333,-.00381,-.00436,-.00491,-.00534,-.0055,-.00527,-.00454,-.00329,-.0016,36e-5,.00237,.0042,.00565,.00658,.00695,.0068,.00623,.00539,.00442,.00344,.00254,.00174,.00108,54e-5,12e-5,-2e-4,-43e-5,-59e-5,-69e-5,-72e-5,-72e-5,-67e-5,-6e-4,-5e-4,-41e-5,-31e-5,-23e-5,-16e-5,-11e-5,-7e-5,-4e-5,-2e-5,-1e-5,0,0,0,0,0,0,1e-5,2e-5,4e-5,8e-5,12e-5,18e-5,26e-5,35e-5,45e-5,55e-5,64e-5,72e-5,77e-5,78e-5,76e-5,71e-5,63e-5,53e-5,43e-5,33e-5,24e-5,16e-5,9e-5,3e-5,-4e-5,-12e-5,-23e-5,-38e-5,-59e-5,-87e-5,-.00124,-.00171,-.00228,-.00296,-.00372,-.00455,-.00541,-.00627,-.00706,-.00772,-.0082,-.00842,-.00832,-.00786,-.00701,-.00573,-.00404,-.00196,45e-5,.00312,.00592,.00874,.0114,.01374,.01561,.01688,.01745,.01732,.01649,.01505,.01309,.01074,.00809,.00529,.00244,-33e-5,-.0029,-.00517,-.00703,-.0084,-.00925,-.00957,-.00941,-.00886,-.00801,-.00698,-.00588,-.0048,-.00381,-.00294,-.00224,-.00168,-.00127,-98e-5,-77e-5,-63e-5,-52e-5,-43e-5,-33e-5,-23e-5,-12e-5,0,12e-5,23e-5,34e-5,42e-5,47e-5,5e-4,5e-4,47e-5,42e-5,36e-5,29e-5,23e-5,17e-5,12e-5,8e-5,5e-5,3e-5,3e-5,3e-5,4e-5,7e-5,11e-5,18e-5,27e-5,4e-4,57e-5,77e-5,.001,.00124,.00147,.00168,.00185,.00197,.00201,.00199,.00191,.00178,.0016,.00139,.00116,91e-5,66e-5,42e-5,2e-4,3e-5,-8e-5,-9e-5,-1e-5,2e-4,55e-5,.00103,.00164,.00235,.00311,.0038,.00429,.00445,.00414,.0033,.00195,19e-5,-.00178,-.00371,-.00534,-.00648,-.00704,-.007,-.00647,-.0056,-.00457,-.00353,-.00259,-.0018,-.00118,-72e-5,-38e-5,-14e-5,3e-5,15e-5,25e-5,33e-5,39e-5,44e-5,49e-5,51e-5,52e-5,5e-4,47e-5,41e-5,34e-5,25e-5,15e-5,3e-5,-11e-5,-26e-5,-42e-5,-6e-4,-79e-5,-.00101,-.00126,-.00158,-.00195,-.00236,-.00277,-.00311,-.00328,-.0032,-.0028,-.00209,-.0011,4e-5,.00118,.00217,.00289,.00328,.00334,.00312,.00271,.00223,.00175,.00135,.00106,89e-5,83e-5,86e-5,94e-5,.00107,.00121,.00133,.00139,.00138,.0013,.00115,94e-5,68e-5,4e-4,12e-5,-14e-5,-37e-5,-56e-5,-68e-5,-75e-5,-77e-5,-72e-5,-63e-5,-49e-5,-31e-5,-1e-4,15e-5,43e-5,73e-5,.00107,.00142,.00174,.00201,.00215,.00213,.0019,.00145,81e-5,6e-5,-72e-5,-.0014,-.00184,-.00196,-.00167,-91e-5,39e-5,.00236,.00514,.00897,.01415,.02099,.02976,.04037,.05177,.06178,.06798,.06907,.06533,.05818,.04957,.04125,.03419,.02853,.02404,.0205,.01772,.01552,.01373,.01218,.01072,.00927,.00779,.0063,.00486,.00353,.00237,.00142,67e-5,13e-5,-25e-5,-49e-5,-63e-5,-68e-5,-66e-5,-59e-5,-48e-5,-34e-5,-19e-5,-3e-5,15e-5,37e-5,63e-5,97e-5,.00138,.00188,.00244,.00303,.00361,.00415,.00458,.00489,.00504,.00503,.00487,.00459,.0042,.00376,.0033,.00288,.00251,.00223,.00205,.00195,.00193,.00196,.00201,.00204,.00204,.00199,.00189,.00176,.00162,.00147,.00132,.00119,.00107,94e-5,82e-5,69e-5,55e-5,42e-5,29e-5,18e-5,11e-5,7e-5,8e-5,14e-5,24e-5,38e-5,56e-5,76e-5,96e-5,.00115,.00132,.00144,.0015,.0015,.00143,.0013,.00113,95e-5,75e-5,56e-5,4e-4,25e-5,13e-5,3e-5,-6e-5,-15e-5,-23e-5,-31e-5,-39e-5,-47e-5,-52e-5,-55e-5,-54e-5,-49e-5,-39e-5,-25e-5,-7e-5,13e-5,32e-5,49e-5,62e-5,68e-5,68e-5,6e-4,45e-5,23e-5,-6e-5,-39e-5,-76e-5,-.00116,-.00155,-.00193,-.00226,-.00253,-.00274,-.00288,-.00295,-.00296,-.00291,-.00279,-.00259,-.00231,-.00193,-.00144,-82e-5,-7e-5,75e-5,.00158,.00233,.00287,.0031,.00296,.00242,.00154,45e-5,-69e-5,-.00169,-.00241,-.00275,-.0027,-.0023,-.00164,-8e-4,1e-4,96e-5,.00171,.00228,.00261,.00268,.00247,.002,.00132,52e-5,-31e-5,-.00107,-.00167,-.00209,-.00229,-.0023,-.00217,-.00193,-.00165,-.00137,-.00111,-89e-5,-72e-5,-58e-5,-46e-5,-37e-5,-3e-4,-23e-5,-18e-5,-14e-5,-1e-4,-8e-5,-8e-5,-9e-5,-13e-5,-19e-5,-29e-5,-43e-5,-62e-5,-85e-5,-.00114,-.00147,-.00183,-.00219,-.00255,-.00289,-.00319,-.00345,-.00367,-.00387,-.00404,-.00419,-.00435,-.00452,-.00469,-.00483,-.00487,-.00469,-.00421,-.00331,-.00197,-21e-5,.00182,.00392,.00582,.00729,.00815,.00834,.00792,.00703,.00587,.00461,.0034,.00233,.00142,7e-4,13e-5,-3e-4,-58e-5,-73e-5,-73e-5,-6e-4,-38e-5,-8e-5,23e-5,52e-5,74e-5,88e-5,92e-5,86e-5,72e-5,54e-5,34e-5,15e-5,-1e-5,-13e-5,-2e-4,-23e-5,-21e-5,-15e-5,-7e-5,2e-5,11e-5,21e-5,3e-4,4e-4,51e-5,63e-5,79e-5,98e-5,.00122,.00151,.00185,.00224,.00265,.00305,.00341,.00368,.00384,.00386,.00372,.00346,.00311,.0027,.0023,.00196,.00171,.00157,.00154,.0016,.00173,.0019,.00207,.00221,.00232,.00238,.00239,.00235,.00227,.00215,.00201,.00183,.00164,.00144,.00124,.00105,88e-5,74e-5,62e-5,54e-5,48e-5,43e-5,38e-5,34e-5,28e-5,22e-5,15e-5,7e-5,-1e-5,-1e-4,-19e-5,-28e-5,-36e-5,-43e-5,-48e-5,-51e-5,-52e-5,-51e-5,-49e-5,-46e-5,-45e-5,-46e-5,-5e-4,-59e-5,-73e-5,-92e-5,-.00116,-.00142,-.0017,-.00199,-.00228,-.00259,-.00293,-.00333,-.0038,-.00435,-.00496,-.0056,-.00622,-.00675,-.00715,-.00736,-.00736,-.00716,-.00676,-.00621,-.00556,-.00486,-.00418,-.00358,-.00308,-.0027,-.00245,-.00229,-.00219,-.0021,-.00199,-.00183,-.00161,-.00133,-.00102,-69e-5,-37e-5,-7e-5,19e-5,4e-4,55e-5,63e-5,65e-5,59e-5,48e-5,34e-5,19e-5,6e-5,-2e-5,-3e-5,3e-5,16e-5,32e-5,47e-5,52e-5,41e-5,5e-5,-59e-5,-.00154,-.00276,-.00418,-.00568,-.00712,-.00834,-.00922,-.00967,-.00963,-.00912,-.00818,-.00692,-.00545,-.00391,-.00241,-.00105,9e-5,97e-5,.00161,.00201,.00223,.00229,.00225,.00212,.00193,.00169,.00142,.00112,81e-5,51e-5,23e-5,0,-18e-5,-31e-5,-38e-5,-41e-5,-41e-5,-38e-5,-34e-5,-3e-4,-25e-5,-22e-5,-2e-4,-2e-4,-22e-5,-28e-5,-4e-4,-61e-5,-91e-5,-.00135,-.00194,-.00272,-.00369,-.00489,-.00633,-.00801,-.00989,-.01189,-.01388,-.0157,-.01716,-.01806,-.01827,-.01775,-.01659,-.01491,-.01291,-.01078,-.00869,-.00676,-.00509,-.0037,-.0026,-.00177,-.00116,-73e-5,-44e-5,-26e-5,-14e-5,-8e-5,-4e-5,-2e-5,-1e-5,0,1e-5,2e-5,4e-5,6e-5,11e-5,16e-5,24e-5,34e-5,45e-5,58e-5,71e-5,82e-5,91e-5,96e-5,97e-5,93e-5,88e-5,82e-5,81e-5,87e-5,.00102,.00128,.00163,.00202,.0024,.00272,.0029,.00292,.00277,.00247,.00205,.00159,.00115,78e-5,5e-4,32e-5,23e-5,19e-5,16e-5,12e-5,2e-5,-12e-5,-31e-5,-53e-5,-75e-5,-95e-5,-.00111,-.00121,-.00124,-.00121,-.00112,-.001,-85e-5,-69e-5,-55e-5,-41e-5,-3e-4,-22e-5,-17e-5,-14e-5,-14e-5,-15e-5,-18e-5,-21e-5,-25e-5,-28e-5,-3e-4,-31e-5,-31e-5,-29e-5,-26e-5,-22e-5,-18e-5,-14e-5,-1e-4,-7e-5,-5e-5,-3e-5,-2e-5,-1e-5,-1e-5,0,0,0,0,0,0,0,1e-5,1e-5,1e-5,1e-5,1e-5,1e-5,0,0,0,0,0,-1e-5,-1e-5,-1e-5,-1e-5,-1e-5,-1e-5,-1e-5,-1e-5,0,0,0,0,0,0,0,0,1e-5,1e-5,1e-5,1e-5,0,0,0,0,0,-1e-5,-1e-5,-1e-5,-1e-5,-2e-5,-2e-5,-3e-5,-3e-5,-3e-5,-3e-5,-3e-5,-1e-5,1e-5,5e-5,9e-5,14e-5,2e-4,27e-5,34e-5,42e-5,51e-5,6e-4,69e-5,78e-5,85e-5,92e-5,95e-5,97e-5,95e-5,89e-5,81e-5,71e-5,58e-5,45e-5,32e-5,19e-5,8e-5,-1e-5,-7e-5,-12e-5,-14e-5,-14e-5,-13e-5,-12e-5,-1e-4,-7e-5,-6e-5,-4e-5,-3e-5,-2e-5,-2e-5,-2e-5,-3e-5,-4e-5,-7e-5,-1e-4,-15e-5,-23e-5,-32e-5,-43e-5,-57e-5,-72e-5,-87e-5,-.00101,-.00111,-.00118,-.00119,-.00115,-.00105,-92e-5,-76e-5,-59e-5,-43e-5,-29e-5,-17e-5,-8e-5,-2e-5,3e-5,7e-5,11e-5,15e-5,2e-4,28e-5,37e-5,5e-4,64e-5,8e-4,95e-5,.00108,.00118,.00122,.0012,.00112,.001,84e-5,67e-5,5e-4,36e-5,26e-5,2e-4,22e-5,31e-5,5e-4,82e-5,.0013,.00199,.00291,.00408,.0055,.00713,.00891,.01074,.01255,.01425,.0158,.01723,.01859,.01996,.02142,.02299,.02462,.02619,.02752,.02842,.02873,.02838,.02737,.02579,.02374,.02136,.01874,.01599,.01326,.01065,.00827,.00616,.00434,.00284,.00165,75e-5,1e-4,-32e-5,-56e-5,-66e-5,-66e-5,-6e-4,-49e-5,-36e-5,-24e-5,-12e-5,-3e-5,4e-5,9e-5,12e-5,14e-5,15e-5,16e-5,16e-5,15e-5,14e-5,13e-5,1e-4,8e-5,5e-5,3e-5,1e-5,0,1e-5,1e-5,2e-5,1e-5,-2e-5,-9e-5,-2e-4,-34e-5,-51e-5,-68e-5,-85e-5,-.001,-.00111,-.00117,-.0012,-.00117,-.00109,-97e-5,-8e-4,-6e-4,-37e-5,-13e-5,9e-5,29e-5,42e-5,47e-5,4e-4,2e-4,-16e-5,-68e-5,-.00137,-.00221,-.00319,-.00423,-.00528,-.00622,-.00694,-.00731,-.00723,-.00661,-.00536,-.00341,-63e-5,.0031,.00799,.0142,.02184,.03065,.03966,.04694,.05035,.04883,.04321,.03544,.02737,.02019,.01444,.01022,.00736,.00554,.00445,.00383,.0035,.00331,.00319,.00307,.00291,.0027,.00242,.00208,.00171,.00131,9e-4,51e-5,15e-5,-17e-5,-45e-5,-68e-5,-86e-5,-.00102,-.00117,-.00133,-.00153,-.00178,-.00207,-.0024,-.00272,-.00301,-.00321,-.00331,-.00327,-.0031,-.00283,-.0025,-.00215,-.00182,-.00155,-.00134,-.00121,-.00115,-.00114,-.00115,-.00116,-.00116,-.00113,-.00108,-99e-5,-87e-5,-74e-5,-61e-5,-49e-5,-39e-5,-32e-5,-28e-5,-27e-5,-31e-5,-38e-5,-48e-5,-6e-4,-73e-5,-84e-5,-92e-5,-95e-5,-93e-5,-85e-5,-73e-5,-59e-5,-43e-5,-27e-5,-11e-5,6e-5,26e-5,53e-5,91e-5,.00146,.00225,.00332,.00471,.00644,.00847,.01074,.01312,.01545,.01756,.0193,.02057,.02139,.02182,.02202,.02214,.02228,.02246,.0226,.02255,.02211,.02113,.01953,.01738,.01483,.01207,.00934,.00678,.00453,.00261,.00105,-17e-5,-.00108,-.00172,-.00211,-.00227,-.00225,-.00208,-.00182,-.00151,-.00119,-89e-5,-64e-5,-44e-5,-29e-5,-18e-5,-1e-4,-6e-5,-3e-5,-3e-5,-3e-5,-5e-5,-8e-5,-13e-5,-19e-5,-27e-5,-37e-5,-49e-5,-61e-5,-72e-5,-82e-5,-89e-5,-92e-5,-91e-5,-85e-5,-75e-5,-62e-5,-45e-5,-26e-5,-5e-5,19e-5,45e-5,75e-5,.00106,.00139,.0017,.00197,.00217,.00226,.00224,.00209,.00183,.00146,.00101,51e-5,-1e-5,-52e-5,-99e-5,-.00139,-.0017,-.00191,-.002,-.00198,-.00186,-.00166,-.00142,-.00116,-92e-5,-72e-5,-57e-5,-48e-5,-45e-5,-47e-5,-53e-5,-62e-5,-72e-5,-81e-5,-88e-5,-93e-5,-93e-5,-88e-5,-8e-4,-69e-5,-55e-5,-4e-4,-25e-5,-9e-5,8e-5,26e-5,44e-5,63e-5,81e-5,96e-5,.00105,.00105,93e-5,69e-5,33e-5,-1e-4,-55e-5,-94e-5,-.00123,-.00134,-.00127,-.00103,-66e-5,-24e-5,18e-5,53e-5,78e-5,91e-5,94e-5,88e-5,77e-5,64e-5,52e-5,42e-5,33e-5,27e-5,2e-4,13e-5,4e-5,-9e-5,-26e-5,-46e-5,-69e-5,-91e-5,-.00111,-.00125,-.00133,-.00133,-.00125],lanes:[4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],open:["00000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011000000001110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000000000000011000000000000000000000000000000000000000000000000000001111110000000000000011000000000000000000000000000000000000000111100000000000000000000000000000111000001100000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000111100000000000000000000000000000000000000111000011100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000000000000000000000000000000000000000000110000000000000000000001000000000000000000010000000000000000000110000000000000000000011000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110011000000000000000000000000000000000000000000000111100001111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000110000000011111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000001100000000000000000011000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111110001111000000000000000000000000000000000000000000000000000000000000000000000000000000000000001110000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111011111110000001100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111000000000000000000000000000","00000000000000000000000000000000000000000000000000000000000000000000111110000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111110000100000000000000000000000000000000011000000000000000000000000000011000000000000000000000000000000000000000000000000000000000000000000000000000000000111110000111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011001100000000000000000000000000000000000000000000000000000000000000000000000011100001111000000000000000000000000001111111000001111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000001111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000011000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000"],sec:[[0,"Jl. Tunjungan"],[149,"Jl. Gubernur Suryo"],[332,"Jl. Yos Sudarso"],[472,"Jl. Walikota Mustajab"],[570,"Jl. Gubeng Pojok"],[752,"Jl. Pemuda"],[961,"Jl. Panglima Sudirman"],[1312,"Jl. Basuki Rahmat"],[1698,"Jl. Tunjungan"],[1797,"Jl. Embong Malang"],[2031,"Jl. Blauran"],[2118,"Jl. Praban"],[2224,"Jl. Tunjungan"]],streets:[[60,-714,3707,-657,3734,-599,3760,-520,3788,-441,3817,-362,3846,-276,3877,-191,3908,-105,3939,-47,3959,11,3980,123,4022,235,4064,346,4106,458,4148,570,4190],[60,1197,4425,1298,4463,1399,4501,1500,4539,1600,4577,1701,4615,1796,4649,1891,4684,1985,4718,2080,4753,2175,4787],[62,4287,-4513,4324,-4551,4348,-4614,4359,-4680,4378,-4775],[62,4614,-5e3,4585,-4896,4555,-4809,4525,-4723,4495,-4636,4483,-4578,4484,-4510],[62,3682,898,3629,951,3575,1003,3550,1069,3525,1134,3490,1232,3455,1330,3421,1429,3386,1527,3351,1625,3316,1723,3285,1812,3253,1904,3221,1996,3189,2088,3157,2176,3125,2263,3093,2351,3062,2439,3023,2540,2985,2641,2947,2743,2909,2844,2870,2945,2832,3046,2789,3129,2745,3212,2691,3304,2619,3372,2547,3448,2510,3497,2473,3547,2453,3646,2451,3749,2454,3848,2457,3951,2450,4042,2423,4135,2383,4232,2344,4330,2310,4421,2276,4513,2243,4604,2209,4696,2175,4787,2140,4884,2105,4981,2071,5077,2036,5174,1997,5285,1959,5396,1924,5488,1885,5586,1846,5685,1807,5783,1768,5882,1729,5981,1698,6070,1659,6176,1620,6280,1610,6346,1600,6412],[50,2911,5051,2868,5159,2825,5267,2782,5375,2739,5483,2697,5591,2654,5699,2611,5807,2568,5915,2525,6023,2482,6131,2439,6239,2396,6347,2353,6456,2310,6563,2266,6671,2223,6779,2179,6887,2135,6995,2092,7102,2048,7210,2004,7318,1961,7426,1917,7534,1873,7642,1830,7749,1786,7857,1742,7965,1699,8073,1655,8181,1611,8289,1568,8396],[62,1268,8272,1368,8314,1468,8355,1568,8396,1669,8436,1771,8475,1873,8515,1974,8554,2076,8594],[62,-9787,-6713,-9763,-6622,-9757,-6562,-9762,-6497,-9766,-6432],[62,6796,-3244,6887,-3272,6979,-3299,7059,-3301,7139,-3303,7201,-3299,7264,-3295,7351,-3275,7448,-3259,7513,-3246,7559,-3226,7604,-3189],[62,11025,-281,10906,-292,10787,-302,10669,-312,10574,-332,10480,-352,10386,-371,10273,-392,10209,-396,10144,-401,10053,-405,9962,-409],[62,-157,-2932,-140,-2814,-123,-2707,-106,-2601,-80,-2505,-54,-2409,-38,-2347,-23,-2284,-4,-2227,14,-2169,44,-2088,73,-2007,102,-1925,113,-1899],[62,4546,-2609,4449,-2584,4353,-2559,4256,-2534,4160,-2509,4091,-2491,3985,-2463,3878,-2435,3772,-2406,3666,-2378,3592,-2362,3510,-2345,3427,-2336],[124,-1165,-1535,-1167,-1599,-1168,-1662,-1162,-1713,-1147,-1748,-1117,-1796,-1082,-1833,-1056,-1855,-1036,-1869,-1008,-1877,-982,-1880,-969,-1879,-960,-1876,-864,-1838,-768,-1801,-672,-1764,-628,-1748,-555,-1723,-491,-1711,-426,-1698],[155,3768,-109,3825,-62,3860,-20,3900,50,3925,112,3951,174],[93,4200,28,4154,-48,4129,-102,4112,-171,4101,-244],[124,5004,-4257,5093,-4235,5183,-4213,5275,-4188,5367,-4163,5460,-4138],[124,5004,-4257,5021,-4195,5027,-4126,5018,-4064,5e3,-3974,4973,-3897,4946,-3820,4919,-3742,4893,-3648,4866,-3553,4839,-3459,4812,-3364,4784,-3267,4757,-3169,4729,-3071,4715,-3e3,4701,-2928,4679,-2859,4658,-2790,4615,-2693,4597,-2659,4546,-2609],[62,8746,1680,8681,1741,8649,1775,8611,1815,8556,1890],[62,10219,1646,10271,1706,10322,1766,10353,1799,10384,1825,10401,1835,10423,1844,10460,1855,10482,1855,10506,1854,10559,1843],[124,-2440,-3977,-2434,-3910,-2436,-3885,-2445,-3861,-2455,-3845,-2467,-3831,-2550,-3769,-2574,-3755,-2600,-3746,-2633,-3742,-2683,-3743,-2780,-3769,-2877,-3795,-2974,-3821,-3071,-3846,-3156,-3854,-3217,-3853,-3278,-3852],[62,-8257,-9607,-8295,-9616,-8352,-9642,-8409,-9669,-8489,-9711,-8568,-9752,-8604,-9778],[60,-7409,-10577,-7465,-10484,-7502,-10427,-7540,-10371,-7572,-10329,-7593,-10299,-7636,-10239,-7678,-10179,-7743,-10100,-7801,-10050,-7869,-9986,-7937,-9922,-7981,-9876,-8024,-9831,-8093,-9765,-8162,-9700,-8209,-9653,-8257,-9607],[50,-2130,1732,-2108,1670],[62,-2199,1475,-2122,1457,-2023,1435,-1972,1417],[62,-580,5172,-670,5157,-759,5142,-849,5127,-922,5115,-995,5103,-1109,5087,-1223,5072,-1337,5056,-1450,5041,-1554,5019,-1658,4998,-1742,4978],[62,-1742,4742,-1642,4764,-1541,4787,-1441,4810,-1341,4828,-1240,4847,-1140,4866,-1039,4885,-939,4903,-838,4922,-796,4930,-700,4944,-604,4958],[62,6221,-5110,6191,-4995,6160,-4880,6129,-4765,6098,-4650,6068,-4535,6039,-4427,6010,-4320,5982,-4212,5953,-4104,5925,-3990],[124,9197,-1708,9272,-1628,9348,-1549,9400,-1477,9458,-1381,9516,-1285,9574,-1189],[62,-3624,-6513,-3547,-6520,-3469,-6527,-3364,-6536,-3259,-6545,-3153,-6553,-3063,-6558,-2973,-6563,-2895,-6564,-2818,-6564,-2720,-6560,-2622,-6556],[62,-1076,1036,-970,992,-850,989,-740,1031,-630,1072,-520,1113,-410,1154,-302,1197,-195,1240,-87,1284,21,1327],[62,2048,2090,2138,2127,2166,2137,2230,2162,2294,2186,2352,2206,2410,2225,2473,2245,2535,2266,2643,2301,2752,2337,2860,2373,2968,2408,3062,2439],[62,3155,2465,3260,2504,3366,2543,3472,2582,3577,2622,3683,2661,3794,2702,3904,2743,4015,2784,4126,2826,4237,2867],[62,984,-181,955,-84,926,13,897,109],[62,984,-181,897,-224,810,-268,724,-311,618,-368,532,-413,472,-470,423,-526,385,-573,364,-670,361,-723,374,-794,397,-851,420,-909,449,-959,489,-1051,528,-1142,553,-1200,579,-1258,610,-1329],[60,4769,1595,4657,1553,4546,1512,4434,1470,4336,1430,4238,1390,4139,1351,4041,1311,3943,1271,3844,1231,3746,1192,3648,1152],[62,2535,761,2633,798,2730,833,2800,858,2870,882,2924,902,3021,940,3128,980,3234,1021,3292,1046,3369,1075,3447,1105,3525,1134],[62,2473,3547,2361,3512,2250,3477,2139,3443,2027,3408,1926,3369,1825,3330,1724,3291,1622,3252],[62,233,2730,124,2690,15,2650,-94,2609,-177,2577,-260,2544,-343,2511,-448,2472,-553,2434,-658,2395,-762,2356,-867,2318,-972,2279],[60,2830,3666,2933,3709,3037,3752,3141,3796,3244,3839,3355,3883,3465,3927,3575,3971,3686,4015,3796,4059,3906,4103],[50,-3995,-8065,-3891,-8048,-3787,-8031,-3683,-8013,-3578,-7996,-3461,-7976,-3344,-7955],[62,6796,-3244,6909,-3249,7022,-3253,7134,-3258,7188,-3249,7233,-3228,7275,-3203,7305,-3163,7323,-3115,7333,-3051],[62,6388,865,6420,775,6431,742,6443,709,6458,669,6481,604,6489,580,6519,471,6549,363,6580,254,6610,145,6640,36,6665,-71,6690,-178,6714,-285],[50,-7744,-6890,-7787,-6785,-7829,-6679,-7872,-6574,-7914,-6468,-7957,-6363,-7999,-6257,-8042,-6152,-8084,-6047],[50,-1658,4998,-1692,5110,-1701,5132],[50,1996,3499,1963,3599,1930,3699,1896,3799,1889,3849,1898,3894,1922,3929,1954,3956,2060,3996,2167,4037,2252,4070,2337,4102,2423,4135],[50,-10458,-8063,-10356,-8033,-10260,-7993,-10164,-7952,-10074,-7899,-9984,-7846],[50,-10329,-7021,-10300,-7101,-10271,-7181,-10241,-7262,-10202,-7374,-10162,-7487,-10118,-7577,-10073,-7667,-10029,-7757,-9984,-7846],[50,-10613,-7652,-10548,-7634,-10483,-7616,-10376,-7573,-10269,-7530,-10162,-7487],[50,-6422,-9989,-6463,-10002,-6579,-1e4,-6694,-9998,-6809,-9996,-6924,-9994,-6994,-9989,-7064,-9985,-7138,-9989,-7226,-10005,-7313,-10022,-7386,-10042,-7458,-10063,-7521,-10085,-7567,-10105,-7622,-10142,-7678,-10179],[50,-5739,-10562,-5830,-10562,-5921,-10563,-6011,-10563,-6102,-10563,-6218,-10577,-6291,-10580,-6365,-10583,-6447,-10588,-6529,-10594,-6624,-10603,-6719,-10613,-6814,-10622],[50,1363,10373,1271,10319,1179,10264,1088,10209,996,10154,904,10099,812,10045,755,10009,660,9950,565,9891,470,9832,374,9773],[62,-5518,-9654,-5440,-9662,-5360,-9665,-5261,-9660,-5178,-9649,-5083,-9637,-4988,-9625,-4894,-9612,-4799,-9600,-4682,-9582,-4565,-9564,-4448,-9547,-4331,-9529,-4213,-9511],[62,10234,2465,10227,2361,10216,2302,10200,2252,10177,2198,10148,2163,10100,2099,10022,2032],[124,-9827,-9439,-9730,-9430,-9633,-9420,-9537,-9411,-9510,-9410,-9410,-9407,-9310,-9404,-9210,-9401,-9110,-9398,-9010,-9395,-8910,-9392,-8798,-9400,-8685,-9408,-8573,-9416],[62,-8573,-9416,-8577,-9489,-8582,-9561,-8593,-9670,-8604,-9778,-8622,-9867,-8641,-9957,-8659,-10047,-8677,-10136,-8676,-10251,-8674,-10358,-8669,-10419,-8658,-10471,-8668,-10551],[93,-5709,-10782,-5702,-10682,-5697,-10622,-5693,-10562,-5686,-10462,-5679,-10361,-5668,-10297,-5657,-10233,-5633,-10116,-5618,-10031,-5612,-9991,-5607,-9972,-5577,-9866,-5548,-9760,-5518,-9654],[124,4534,-4370,4602,-4353],[93,-5763,-9597,-5681,-9616,-5599,-9635,-5518,-9654],[62,10379,2163,10400,2246,10421,2329],[60,3464,5268,3353,5225,3243,5181,3132,5138,3021,5094,2911,5051,2823,5017,2735,4984,2646,4950,2556,4914,2466,4877,2376,4841,2286,4805],[50,9197,-1708,9261,-1662,9326,-1616,9390,-1562,9455,-1508,9511,-1436,9567,-1365,9619,-1285,9670,-1206,9721,-1127],[50,10441,-1445,10388,-1353,10335,-1261,10283,-1169,10230,-1077,10177,-985,10124,-893,10072,-801,10043,-741],[50,3513,-2384,3526,-2471,3540,-2558,3553,-2645],[50,3667,-3023,3653,-2920,3629,-2847,3605,-2775,3579,-2710,3553,-2645],[62,-8658,-10471,-8615,-10514,-8572,-10557,-8559,-10572],[62,7318,-2980,7289,-2874,7260,-2769,7232,-2663],[62,7333,-3051,7397,-3108,7436,-3147,7474,-3178,7504,-3191,7529,-3195,7566,-3196,7604,-3189],[62,-5518,-9654,-5628,-9684,-5667,-9686,-5726,-9680,-5828,-9659,-5925,-9648,-6022,-9636,-6119,-9624,-6215,-9612,-6312,-9601,-6368,-9593,-6453,-9584,-6566,-9570,-6678,-9557,-6791,-9544,-6894,-9531,-6997,-9519,-7101,-9507,-7204,-9494,-7294,-9490,-7383,-9485,-7477,-9490,-7571,-9495,-7665,-9499,-7759,-9504,-7878,-9520,-7996,-9535,-8110,-9557,-8184,-9582,-8257,-9607],[50,8203,-3228,8195,-3191,8177,-3114,8158,-3038,8128,-2928],[50,7861,-3114,7938,-3132,8015,-3151,8114,-3194,8158,-3234,8192,-3285,8225,-3336],[62,6566,-7,6531,103,6496,213,6461,323,6427,433,6392,542,6353,635,6337,674,6322,709,6308,743,6274,825],[62,-9854,-6856,-9819,-6810,-9802,-6772,-9787,-6713],[155,-9420,-6534,-9533,-6538,-9591,-6527,-9643,-6511,-9689,-6481,-9766,-6432],[62,-9854,-6856,-9792,-6843,-9750,-6836,-9726,-6836],[93,-9787,-6713,-9857,-6739,-9949,-6775,-10042,-6806,-10136,-6836,-10229,-6867,-10290,-6886],[93,-10266,-6941,-10212,-6929,-10121,-6910,-10029,-6891,-9938,-6872,-9854,-6856],[62,-10326,-6933,-10361,-6942,-10466,-6971,-10572,-7e3,-10677,-7029,-10782,-7058],[62,10795,1710,10773,1770,10750,1830,10696,1920,10642,1992,10587,2064,10509,2153,10473,2203,10449,2250,10421,2329],[62,10379,2163,10433,2070,10486,1978,10500,1958],[62,8556,1890,8531,1822,8506,1753,8475,1689,8451,1641,8420,1589],[62,10095,3111,10117,3028,10141,2933,10166,2838,10183,2744,10200,2651,10217,2558,10234,2465],[62,10345,2013,10285,2015,10224,2018,10123,2025,10022,2032],[62,10345,2013,10362,2088,10379,2163],[60,10031,1122,10025,1233,10019,1344,10005,1409,9992,1474],[93,-4038,-9332,-4137,-9340,-4236,-9349,-4351,-9364,-4466,-9379,-4581,-9394,-4695,-9409,-4761,-9417,-4824,-9432,-4888,-9447,-4974,-9460,-5061,-9474,-5127,-9491,-5194,-9509,-5251,-9524,-5312,-9551,-5366,-9580,-5420,-9609,-5518,-9654],[62,-5612,-9991,-5619,-9971,-5642,-9907,-5680,-9836,-5731,-9777,-5779,-9718,-5828,-9659],[62,10421,2329,10406,2428,10391,2527,10367,2620,10342,2713,10318,2805,10294,2898,10269,2989,10248,3064],[62,10820,1583,10774,1672,10728,1761,10687,1824,10645,1886,10593,1923,10500,1958],[62,10977,-65,10970,34,10963,134,10955,233,10944,352,10932,471,10921,589,10909,708,10898,827,10886,945,10875,1064,10863,1183,10852,1301,10840,1420,10830,1501,10820,1583,10808,1646,10795,1710],[62,10855,-483,10857,-598,10858,-714],[62,10848,-75,10846,-171,10849,-275,10852,-379,10855,-483],[62,2119,8687,2020,8648,1921,8609,1822,8570,1723,8531,1623,8492,1539,8457,1455,8422,1353,8380,1251,8339],[50,2911,3077,3001,3113,3091,3149,3180,3185,3270,3221,3360,3257,3404,3286,3422,3331,3416,3384,3382,3475,3347,3566,3313,3657,3279,3748,3244,3839,3211,3934,3178,4030,3145,4125,3112,4221,3079,4316,3046,4352,3001,4360,2942,4357,2872,4344,2801,4320,2731,4296,2653,4261,2575,4225,2496,4190],[62,10500,1958,10529,1900,10559,1843],[62,10500,1958,10478,1965,10411,1992,10345,2013],[124,4602,-4353,4702,-4329,4803,-4305,4903,-4281,5004,-4257],[93,-78,10728,-46,10620,-12,10516,18,10424,48,10332,79,10240,109,10148,128,10063,147,9979,151,9903,145,9814,133,9704,127,9668,111,9600,94,9532,74,9448,54,9363],[50,-2108,1670,-2088,1694,-2077,1743,-2078,1782,-2091,1858,-2104,1935],[50,-2104,1935,-2122,1819,-2127,1753,-2130,1732],[62,-2204,1641,-2266,1617,-2347,1591],[50,-2108,2006,-2114,2092,-2123,2200,-2133,2309,-2142,2395,-2153,2485,-2164,2576],[50,-2108,1670,-2088,1598,-2070,1549,-2057,1508,-2042,1470,-2023,1435],[62,-2108,1670,-2204,1641],[62,-2130,1732,-2157,1692,-2178,1671,-2204,1641],[62,-1972,1417,-1909,1381,-1819,1311,-1729,1242,-1640,1172,-1579,1127,-1519,1082,-1451,1042,-1376,997,-1300,953,-1223,909,-1147,865],[62,-1814,1653,-1896,1630,-1942,1609,-1975,1583,-1992,1548,-1999,1514,-1997,1484,-1992,1459,-1972,1417],[62,-1854,1658,-1895,1706,-1937,1753,-1988,1807,-2040,1863,-2062,1895,-2104,1935],[50,-2339,1527,-2265,1541,-2212,1564,-2174,1590,-2108,1670],[62,-5607,-9972,-5563,-9906,-5519,-9840,-5458,-9763,-5409,-9728,-5335,-9694,-5261,-9660],[50,10343,-593,10400,-693,10457,-793,10515,-892,10572,-992,10629,-1092,10687,-1192],[50,-322,6284,-227,6295,-132,6306,-37,6317,62,6343,162,6369,261,6395,360,6420],[50,-370,-1678,-384,-1603,-403,-1497,-423,-1390,-442,-1283,-461,-1176,-481,-1069,-495,-953,-510,-837,-514,-722,-528,-685,-550,-652,-665,-633,-781,-615,-855,-612,-930,-610],[50,-4898,-8317,-5005,-8277,-5111,-8237,-5218,-8198,-5302,-8169,-5386,-8140,-5470,-8112,-5583,-8077,-5695,-8043,-5807,-8009,-5897,-7981,-5987,-7953,-6028,-7943],[50,-7248,-8256,-7333,-8293,-7420,-8331],[124,9837,-388,9850,-275,9863,-162,9876,-50,9889,63,9902,176,9915,288,9928,401,9940,514,9953,626,9969,742,9984,858,9994,938,10005,1018,10031,1122],[124,10219,1646,10248,1725,10276,1804,10305,1884,10313,1907,10345,2013],[62,10559,1843,10592,1787,10626,1731,10683,1632,10717,1563,10746,1488,10767,1382,10774,1295,10781,1207,10788,1120,10793,1009,10798,898,10803,787,10808,676,10813,565,10818,454,10823,343,10828,232,10836,130,10843,29,10848,-75],[124,9220,-1515,9259,-1489,9298,-1453,9339,-1404,9386,-1319,9433,-1234,9480,-1148,9527,-1063,9575,-978,9618,-884,9661,-790,9705,-696,9748,-603,9792,-509,9815,-448,9837,-388],[50,9721,-1127,9763,-1074,9805,-1021,9839,-970,9873,-918,9938,-824,9980,-785,10043,-741,10128,-692],[50,10128,-692,10099,-599,10071,-506,10061,-438,10052,-369,10050,-285,10048,-202,10049,-82,10050,37,10051,156,10052,275,10053,394,10056,507,10058,619,10060,732,10062,845,10056,931,10041,1032,10031,1122],[62,9962,-409,9881,-395,9837,-388],[62,-1159,1513,-1266,1532,-1334,1551,-1401,1569,-1486,1587,-1570,1606,-1651,1622,-1732,1637,-1814,1653,-1854,1658],[50,-2080,-3448,-1979,-3507,-1881,-3565,-1784,-3622,-1686,-3680,-1628,-3692,-1539,-3692,-1499,-3688,-1399,-3677,-1298,-3665,-1198,-3654,-1098,-3643,-992,-3634,-886,-3626,-780,-3617],[50,784,-2524,873,-2458,974,-2400,1076,-2343,1164,-2311,1251,-2279,1338,-2247,1426,-2215,1521,-2182,1616,-2149,1711,-2117,1806,-2084,1914,-2046,2023,-2007,2131,-1969,2239,-1931],[50,3270,-1798,3368,-1821,3465,-1844,3562,-1867,3660,-1890,3761,-1913,3863,-1936,3964,-1959,4065,-1983,4172,-2008,4278,-2034,4385,-2060,4491,-2086,4598,-2112],[60,7141,-2176,7158,-2276,7176,-2376,7193,-2476,7210,-2575],[62,7232,-2663,7210,-2575],[60,7210,-2575,7176,-2478,7141,-2381,7107,-2283,7072,-2186],[124,7148,-3627,7164,-3691,7179,-3756,7197,-3832,7215,-3908,7241,-4019,7267,-4130,7293,-4241,7319,-4352,7345,-4463,7370,-4574,7396,-4685,7422,-4796],[124,-899,2860,-905,2800,-913,2735,-928,2621,-943,2507,-957,2393,-972,2279,-988,2189,-1003,2099,-1019,2009,-1035,1919,-1048,1835,-1061,1752,-1074,1669,-1080,1571,-1085,1473,-1086,1391,-1086,1309,-1083,1226,-1079,1144,-1076,1036,-1065,928,-1054,821,-1043,713,-1032,606,-1021,498,-1010,391,-1004,339,-996,269,-987,181,-977,94,-967,11,-957,-77,-948,-165,-938,-253,-934,-323,-930,-393,-927,-493,-930,-610,-935,-697,-942,-757,-959,-832,-987,-928,-1016,-1025,-1044,-1121,-1073,-1217,-1103,-1323,-1134,-1429,-1165,-1535],[62,-1165,-1535,-1199,-1648,-1232,-1761,-1256,-1817,-1291,-1880,-1338,-1952,-1385,-2025],[124,10022,2032,9962,2013,9901,1993],[124,10031,1122,10058,1197,10085,1273,10111,1349,10147,1448,10183,1547,10219,1646],[124,9051,-1866,9106,-1812,9151,-1760,9197,-1708],[62,4733,-2549,4698,-2587,4665,-2605,4628,-2612,4546,-2609],[62,4843,-2750,4918,-2793,4994,-2837,5070,-2872,5147,-2908,5223,-2942,5300,-2976,5400,-3007,5501,-3038,5589,-3056,5677,-3074,5765,-3092,5854,-3109,5942,-3126,6031,-3143,6120,-3160,6225,-3173,6330,-3186,6436,-3199,6541,-3212,6626,-3223,6711,-3233,6796,-3244],[62,7333,-3051,7318,-2980],[62,7604,-3189,7612,-3188],[62,7632,-3180,7711,-3128,7790,-3075,7869,-3022,7948,-2970,8036,-2903,8125,-2836,8201,-2763,8277,-2690,8343,-2617,8409,-2545,8475,-2473,8548,-2382,8621,-2292,8679,-2224,8751,-2133,8824,-2043,8896,-1952,8940,-1891,8985,-1830,9035,-1768,9085,-1707,9148,-1625],[93,4191,-4459,4305,-4429,4420,-4400,4534,-4370],[62,-4761,-9417,-4871,-9402,-4961,-9379,-5007,-9359,-5072,-9327,-5137,-9296],[62,4484,-4510,4500,-4458,4534,-4370],[62,4191,-4459,4287,-4513],[62,1458,-999,1419,-894,1380,-789,1344,-692,1307,-595,1275,-541,1244,-486,1199,-427,1155,-369,1111,-321,1067,-273,1026,-227,984,-181],[124,8988,-1926,9051,-1866],[62,-5137,-9296,-5144,-9293,-5175,-9280,-5214,-9264,-5251,-9240,-5331,-9193],[50,10128,-692,10235,-642,10343,-593,10428,-570,10514,-546,10600,-523,10685,-509,10770,-496,10855,-483],[50,-3715,-5841,-3802,-5785,-3832,-5773,-3866,-5765,-3895,-5765,-3925,-5777,-4029,-5820,-4134,-5863],[60,-3917,-6475,-3824,-6488,-3732,-6501,-3624,-6513],[50,-10361,-6942,-10329,-7021],[60,-10326,-6933,-10266,-6941],[60,-10290,-6886,-10326,-6933],[50,8225,-3336,8248,-3422,8270,-3507,8295,-3616,8321,-3726,8346,-3835,8371,-3944,8396,-4053,8426,-4161],[50,-3590,-5907,-3630,-5886,-3715,-5841],[50,-452,6273,-387,6279,-322,6284],[62,8556,1890,8538,1995,8520,2099,8493,2197,8466,2295,8457,2319,8424,2408,8391,2496,8356,2588,8321,2679,8282,2779],[50,8203,-3228,8215,-3285,8225,-3336],[62,-9766,-6432,-9815,-6324,-9864,-6215,-9913,-6106,-9962,-5998,-10011,-5889,-10060,-5780,-10109,-5672,-10158,-5563],[62,-10220,-5715,-10175,-5819,-10131,-5922,-10086,-6026,-10042,-6130,-9997,-6233,-9953,-6337,-9908,-6440,-9864,-6544,-9825,-6628,-9787,-6713],[50,750,10512,685,10500,620,10489,608,10436,645,10329,681,10222,718,10116,755,10009],[62,-838,4922,-782,5011,-775,5048,-778,5073,-796,5099,-849,5127],[60,113,-1899,148,-1812,183,-1726,203,-1674,231,-1626,276,-1558,321,-1490,367,-1422],[60,-174,-1613,-59,-1647,-1,-1677,41,-1712,71,-1751,92,-1825,113,-1899],[62,-849,3199,-858,3149,-871,3064,-884,2980,-892,2920,-899,2860],[62,903,8276,876,8349,849,8423,817,8508,784,8594,748,8690,711,8786,679,8870,647,8954,635,8986,607,9061,579,9136,589,9186],[124,429,9618,402,9695,374,9773,342,9854,310,9935,278,10017,237,10128,197,10240,156,10352,115,10464,79,10577,42,10690,6,10803],[62,7612,-3188,7632,-3180],[62,10234,2465,10273,2386,10311,2307,10319,2291,10349,2227,10379,2163],[62,6633,-311,6611,-210,6588,-108,6566,-7],[50,-5693,-10562,-5739,-10562],[62,3592,-2362,3551,-2376,3513,-2384,3481,-2376,3450,-2361],[62,4483,-4578,4438,-4574,4413,-4574,4390,-4584,4348,-4614],[50,-8084,-6047,-8117,-5963],[62,1173,8233,1268,8272],[62,1030,8098,1073,8156,1119,8198,1173,8233],[62,1147,8299,1090,8289,1031,8290,959,8297],[62,1251,8339,1147,8299],[124,-5518,-9654,-5474,-9543,-5430,-9432],[50,2027,3408,1996,3499],[50,2832,3046,2737,3016,2641,2986,2546,2956,2451,2926,2356,2896,2307,2888,2267,2895,2234,2923,2208,2981,2163,3087,2118,3194,2072,3301,2027,3408],[155,-9420,-6534,-9467,-6555,-9526,-6582,-9585,-6609,-9646,-6640,-9708,-6672,-9787,-6713],[62,-9787,-6713,-9757,-6774,-9726,-6836,-9665,-6917,-9604,-6997],[50,-2104,1935,-2106,1967,-2108,2006],[50,-4021,-9214,-4026,-9098,-4031,-8982,-4036,-8865,-4041,-8749,-4046,-8633,-4051,-8516,-4056,-8400],[50,-4056,-8400,-3939,-8389,-3822,-8377,-3705,-8366,-3589,-8355],[124,9574,-1189,9609,-1125,9645,-1061,9698,-976,9751,-890,9800,-826,9849,-762,9928,-702,10017,-638,10087,-597,10146,-570,10204,-543,10271,-519,10337,-494,10413,-469,10490,-444,10556,-431,10622,-418,10737,-396,10852,-388,10967,-380],[62,-604,4958,-613,4902,-620,4834,-633,4742,-646,4649,-660,4546,-674,4443,-689,4340,-708,4233,-728,4125,-748,4017,-768,3910,-788,3802,-807,3694,-821,3630,-834,3565,-851,3472,-868,3379,-885,3285,-897,3207,-910,3128],[62,-537,5307,-565,5263,-580,5172],[62,-580,5172,-592,5065,-604,4958],[62,-885,3285,-849,3199],[62,-1854,1658,-1957,1672,-2035,1673,-2108,1670],[62,-2264,1488,-2199,1475],[62,-2342,1501,-2264,1488],[62,959,8297,903,8276],[62,974,8078,1030,8098],[62,1142,7701,1081,7755,1045,7863,1009,7970,974,8078,950,8148,927,8212,903,8276],[62,-807,3694,-714,3707]],bld:[[70,-8570,-7245,-8968,-7378,-8937,-7469,-9043,-7505,-9001,-7630,-9070,-7653,-9e3,-7830,-8941,-7808,-8910,-7900,-8852,-7880,-8833,-7938,-8818,-7933,-8791,-8010,-8751,-7997,-8745,-8015,-8410,-7903,-8447,-7791,-7895,-7606,-8042,-7171,-8107,-7192,-8148,-7072,-8239,-7102,-8198,-7223,-8300,-7257,-8319,-7201,-8339,-7182,-8371,-7179,-8480,-7215,-8507,-7135,-8598,-7165],[105,-8384,-5104,-8350,-5177,-8325,-5186,-8387,-5352,-8290,-5566,-8102,-5640,-7996,-5582,-7974,-5518,-7836,-5460,-7817,-5402,-7769,-5421,-7774,-5432,-7735,-5510,-7658,-5539,-7583,-5502,-7556,-5420,-7596,-5345,-7669,-5318,-7690,-5329,-7746,-5210,-7732,-5171,-7742,-5146,-7792,-5127,-7762,-5111,-7667,-4855,-7751,-4665,-7989,-4570,-8123,-4642,-8261,-4600,-8441,-4674,-8499,-4816,-8443,-4932,-8337,-4974],[165,8407,-3255,8503,-3272,8518,-3387,8485,-3399,8609,-3975,10018,-3722,9995,-3598,10035,-3574,10007,-3418,10010,-3270,10044,-3154,10093,-3079,9958,-2945,10679,-2216,10640,-2166,10642,-2125,10681,-2091,10347,-1758,9404,-2645,9376,-2622,9396,-2552,9262,-2545,9087,-2568,8883,-2645,8726,-2745,8600,-2863,8440,-3105],[420,975,9753,902,9713,869,9773,585,9618,654,9494,634,9483,676,9405,651,9391,687,9326,650,9306,732,9159,709,9146,837,8914,978,8991,1024,8908,1195,9001,1171,9045,1321,9127],[317,-9168,-10551,-9071,-10399,-9020,-10347,-8914,-10269,-8876,-10213,-8872,-10161,-8914,-9772,-8902,-9714,-8912,-9658,-8938,-9613,-8975,-9579,-9020,-9562,-9066,-9561,-9115,-9573,-9160,-9597,-9516,-9624,-9502,-9880,-9654,-9885,-9705,-9898,-9772,-9970,-9783,-10021,-9737,-10665,-11203,-11121,-11275,-11214,-11159,-11660,-9446,-11120,-9328,-11047,-9240,-10931,-9222,-10834,-9231,-10729,-9224,-10692],[175,6587,-2511,6714,-2280,6810,-2250,6726,-1947,6749,-1958,6828,-1808,6681,-1736,6656,-1662,6778,-1431,6759,-1362,6722,-1344,6699,-1353,6679,-1290,6665,-1297,6647,-1289,6661,-1257,6656,-1217,6476,-1122,6447,-1131,6443,-1141,6341,-1173,6325,-1209,6316,-1206,6104,-1611,6225,-1677,6212,-1708,6240,-1721,6182,-1837,6230,-1862,6222,-1883,6421,-1984],[175,6964,-599,7249,-498,7283,-445,7434,-388,7485,-403,7535,-405,7600,-366,7644,-280,7678,-290,7969,331,7937,347,8095,726,8068,801,8130,820,8039,1093,7947,1122,7800,1070,7786,1109,6778,752,6602,406,6727,64,6684,47,6914,-590],[133,-5200,-6213,-4971,-6176,-5042,-5651,-5289,-5681],[210,4471,-971,4702,-943,4672,-703,4442,-731],[107,8554,-1023,8746,-1151,8840,-1012,8649,-883],[200,7098,-1385,7506,-1238,7526,-1215,7518,-1137,7345,-667,7315,-642,7248,-631,6887,-763],[220,-5332,-4109,-4902,-4110,-4902,-3930,-5015,-3930,-5015,-3590,-4893,-3590,-4893,-3512,-5331,-3512],[123,4114,-3669,4409,-3588,4389,-3517,4094,-3598],[210,-4742,-4347,-4318,-4178,-4316,-3510,-4740,-3509],[70,2669,924,2861,992,2696,1432,2508,1355],[104,3889,-4373,4049,-4333,3957,-3968,3797,-4007],[189,-7266,-5447,-7089,-5368,-7245,-5020,-7423,-5099],[169,-6835,-5266,-6705,-5203,-6941,-4723,-7071,-4786],[350,-2554,-2875,-2040,-2745,-1813,-2325,-1864,-2290,-2659,-2481],[216,-267,-4658,-88,-4591,-276,-4095,-454,-4161],[122,4224,-3174,4518,-3100,4463,-2882,4168,-2957],[90,6025,-2015,5885,-1864,5851,-1893,5830,-1865,5783,-1907,5806,-1933,5771,-1968,5780,-1978,5743,-2009,5929,-2226,6058,-2111,6047,-2097,6105,-2040,6089,-1967],[280,-575,-2045,-601,-2030,-636,-2093,-610,-2108,-636,-2154,-482,-2244,-500,-2288,-426,-2327,-401,-2287,-239,-2373,-213,-2327,-187,-2342,-152,-2279,-178,-2264,-148,-2212,-545,-1993],[215,-3877,-9065,-3626,-9050,-3659,-8517,-3909,-8533],[105,-3294,-5658,-3022,-5822,-2963,-5932,-2749,-5810,-2776,-5766,-2849,-5722,-2843,-5711,-3223,-5486,-3308,-5612],[70,4489,-4149,4772,-4081,4738,-3944,4455,-4012],[179,-6639,-5170,-6508,-5116,-6713,-4629,-6844,-4684],[194,-2715,-8726,-2549,-8714,-2558,-8168,-2743,-8173],[134,5e3,565,5028,576,5048,525,5113,550,5093,601,5129,615,4955,1059,4826,1009],[102,-1684,-600,-1232,-570,-1278,-57,-1715,-90],[245,5870,-192,6251,-55,6111,329,5730,192],[111,4449,-3863,4707,-3795,4673,-3667,4414,-3735],[70,5131,-5967,5164,-5958,5196,-6069,5283,-6044,5274,-6009,5339,-5991,5320,-5923,5479,-5879,5499,-5949,5585,-5925,5568,-5863,5713,-5823,5731,-5884,5760,-5876,5738,-5798,6034,-5715,6065,-5826,6164,-5799,6071,-5469,6051,-5475,6034,-5415,5960,-5436,5976,-5491,5878,-5518,5861,-5460,5626,-5526,5621,-5509,5490,-5546,5495,-5564,5266,-5628,5282,-5685,5198,-5708,5182,-5655,5108,-5676,5126,-5738,5071,-5753],[70,-3536,-9062,-3294,-9054,-3315,-8408,-3557,-8416],[96,4382,-3456,4615,-3406,4583,-3257,4350,-3306],[165,7722,-1266,7862,-1204,7826,-1092,7977,-1025,7776,-470,7470,-573],[175,-4828,-8441,-4902,-8564,-5031,-8815,-4597,-8922,-4582,-9223,-4063,-9213,-4080,-8622],[350,-6656,-4660,-6522,-4969,-6500,-4960,-6469,-4973,-6339,-4914,-6327,-4885,-6307,-4876,-6441,-4568],[140,-4666,-6299,-4687,-6404,-4871,-6367,-4891,-6466,-4345,-6570,-4305,-6371],[217,-565,-4090,-247,-4042,-265,-3893,-288,-3807,-335,-3757,-410,-3750,-597,-3775],[135,1690,-3309,1835,-3623,1887,-3599,1933,-3695,2e3,-3690,2053,-3634,2018,-3551,2079,-3523,1930,-3199],[70,-2514,-3913,-2563,-3881,-2552,-3866,-2628,-3825,-2639,-3841,-2694,-3811,-2754,-3832,-2769,-3852,-2784,-3842,-2836,-3925,-3071,-4023,-2971,-4081,-2933,-4020,-2918,-4014,-2817,-4076,-2799,-4053,-2653,-4139],[245,-1543,2416,-1529,2217,-1501,2180,-1458,2165,-1416,2176,-1387,2207,-1380,2228,-1394,2427,-1429,2463,-1478,2471,-1519,2453],[96,-1330,3260,-1024,3291,-1041,3455,-1347,3424],[105,-1551,2829,-1546,2775,-1667,2765,-1650,2570,-1331,2597,-1338,2671,-1228,2680,-1243,2855],[129,-1516,1695,-1417,1693,-1409,2045,-1507,2047],[245,-1578,2519,-1683,2508,-1685,2526,-1988,2492,-1981,2438,-1999,2415,-1985,2382,-1974,2377,-1972,2353,-1988,2330,-1975,2297,-1964,2292,-1962,2272,-1981,2249,-1967,2215,-1955,2211,-1937,2058,-1921,2059,-1916,2014,-1925,2013,-1921,1983,-1881,1923,-1834,1910,-1790,1933,-1720,2026,-1730,2113,-1534,2136],[604,-1052,3658,-1053,3667,-1132,3654,-1130,3645,-1431,3599,-1429,3587,-1488,3578,-1484,3551,-1498,3549,-1486,3473,-1411,3484,-1414,3503,-1115,3550,-1112,3530,-982,3550,-1e3,3666],[153,-1974,4527,-1899,4238,-1826,4244,-1809,4211,-1764,4209,-1753,4151,-1631,4170,-1695,4464,-1744,4504,-1767,4555],[81,-1173,4342,-884,4342,-884,4500,-1173,4500],[73,-1664,4532,-1442,4570,-1473,4751,-1695,4713],[70,-1864,3786,-1996,3772,-1991,3729,-2083,3720,-2073,3623,-2092,3621,-2081,3512,-2047,3515,-2032,3364,-1916,3376,-1927,3482,-1706,3504,-1720,3638,-1847,3625],[130,-2119,3807,-1811,3838,-1833,4043,-2140,4011],[70,-1493,3055,-1331,3077,-1347,3190,-1508,3168],[97,-1830,2951,-1598,2983,-1620,3146,-1853,3115],[106,-2267,4447,-2213,4219,-2044,4258,-2098,4486],[82,-1775,1820,-1641,1736,-1559,1865,-1693,1949],[55,-1239,2804,-1233,2734,-1159,2740,-1165,2811],[56,-1392,1857,-1209,1857,-1209,1931,-1392,1931],[61,-1328,3118,-1100,3141,-1108,3221,-1336,3198],[105,-1440,2871,-1130,2897,-1141,3028,-1240,3043,-1326,3037,-1317,2928,-1444,2917],[144,-1571,4148,-1181,4207,-1224,4490,-1609,4443],[455,-164,7894,130,7831,220,8260,-77,8325],[455,591,8003,768,8072,674,8337,487,8271],[595,-198,7454,128,7507,106,7641,301,7673,290,7744,-232,7660],[105,344,7287,364,7175,295,7162,281,7239,223,7229,240,7136,299,7147,305,7115,407,7134,409,7122,475,7134,378,7656,152,7614,162,7559,265,7578,294,7417,190,7398,181,7446,-219,7373,-185,7191],[178,-7095,-7472,-6887,-7971,-6654,-7876,-6862,-7376],[71,-2684,-5893,-2650,-5964,-2499,-5892,-2532,-5821],[134,3595,1589,3846,1683,3763,1900,3513,1806],[119,-2483,2641,-2325,2692,-2411,2958,-2569,2908],[70,-13,2282,130,2338,66,2499,-76,2443],[603,1377,3514,1441,3340,1902,3508,1837,3682],[35,227,2228,339,2272,323,2313,338,2319,287,2449,313,2459,292,2511,139,2451],[213,-2516,1718,-2457,1718,-2453,1684,-2351,1687,-2353,1716,-2322,1716,-2321,1741,-2252,1744,-2261,1830,-2303,1878,-2270,1876,-2278,1974,-2301,1993,-2553,1974],[133,-2122,1059,-1968,1075,-1985,1241,-2146,1226],[163,-278,5925,715,6075,687,6257,-306,6106],[483,-315,4819,89,4771,110,4943,75,4947,82,5007,-108,5030,-112,4995,-222,5009,-225,4980,-294,4988],[278,-352,5153,-113,5189,-97,5088,838,5226,828,5294,885,5303,805,5828,650,5804,637,5890,530,5874,522,5923,382,5902,391,5838,166,5804,144,5947,-193,5895,-170,5743,-209,5737,-143,5308,-371,5273],[175,-434,4144,-450,3956,-371,3949,-368,3976,-334,3973,-332,3995,-280,3990,-279,4005,-234,4002,-233,4014,-203,4011,-201,4031,-165,4028,-157,4121],[117,-445,4176,-266,4162,-238,4510,-417,4524],[55,-1142,5972,-1161,6026,-1310,5974,-1291,5920],[58,-1815,-461,-1710,-459,-1711,-419,-1815,-421],[130,-2014,-395,-1803,-373,-1804,-311,-1756,-305,-1760,-271,-1801,-282,-2025,-298],[123,-2271,-510,-2166,-513,-2165,-478,-2132,-479,-2131,-442,-2101,-443,-2098,-337,-2266,-332],[70,-1909,5196,-1998,5546,-2286,5473,-2197,5124],[131,-380,9016,-302,9128,-311,9175,-295,9200,-311,9302,-335,9317,-343,9374,-453,9451,-634,9420,-662,9376,-716,9387,-881,9361,-875,9317,-902,9313,-847,8990,-832,8993,-827,8959,-812,8945,-683,8968,-669,8982,-676,9015,-660,9018,-653,8986,-633,8976],[35,3585,3416,3835,3511,3752,3729,3502,3635],[157,3460,3677,3592,3727,3611,3676,3928,3796,3858,3976,3784,3948,3826,3839,3738,3806,3699,3907,3413,3799],[103,-458,-721,-254,-685,-290,-483,-581,-534,-566,-619,-478,-604],[175,10,-1110,-16,-1037,-364,-1158,-338,-1231,-357,-1237,-307,-1378,-289,-1372,-264,-1444,84,-1323,59,-1251,77,-1245,28,-1104],[69,221,-811,294,-785,246,-654,173,-681],[140,-656,-1211,-664,-1297,-676,-1295,-688,-1410,-656,-1413,-620,-1516,-601,-1510,-597,-1521,-559,-1519,-525,-1496,-535,-1467,-513,-1447,-554,-1185,-631,-1197],[105,-3334,3762,-2918,3882,-3013,4202,-3199,4148,-3144,3961,-3290,3918,-3380,4224,-3463,4200],[70,960,-2329,2166,-1948,2146,-1887,2319,-1832,2241,-1591,2190,-1607,2088,-1294,2138,-1279,2071,-1072,1895,-1129,2079,-1694,1831,-1774,1818,-1733,1730,-1761,1690,-1641,1599,-1670,1577,-1602,1466,-1637,1488,-1703,1406,-1729,1445,-1849,1339,-1883,1352,-1923,1100,-2005,930,-1474,711,-1544,762,-1703,739,-1718,867,-2110,956,-2083,966,-2109,900,-2131],[47,-35,-802,51,-774,37,-733,-49,-761],[40,2213,-1048,2313,-1017,2263,-855,2162,-886],[88,8170,1700,8365,1770,8404,1841,8368,1941,8116,1850],[175,4060,637,4226,697,4176,836,4011,776,4013,699],[121,6701,1232,6751,1256,6602,1555,6514,1511,6484,1572,6429,1545,6648,1106,6741,1152],[297,2993,7960,2886,8190,2856,8184,2829,8245,2759,8269,2754,8310,2601,8355,2539,8339,2500,8351,2453,8351,2408,8325,2392,8357,2288,8298,2510,7811,2603,7774],[79,8835,1440,8874,1440,8874,1567,8834,1567],[70,487,9952,517,9878,598,9927],[129,88,11029,235,11068,230,11086,305,11103,289,11175,210,11157,173,11294,25,11259],[103,-1320,5620,-1139,5625,-1143,5757,-1324,5752],[78,6945,-4788,7233,-4714,7194,-4567,6906,-4641],[73,6377,-4880,6690,-4784,6653,-4665,6340,-4761],[89,6529,-5350,6773,-5275,6726,-5124,6482,-5199],[89,7136,-5337,7315,-5281,7270,-5135,7090,-5190],[96,7220,-4941,7181,-4800,7010,-4847,7049,-4988],[218,6838,-4387,6819,-4311,6646,-4355,6560,-4081,6342,-4148,6451,-4497],[127,4185,-3708,4179,-3711,4208,-3778,4163,-3791,4228,-4008,4333,-3977,4268,-3760,4242,-3768,4224,-3725,4408,-3677,4392,-3617,4176,-3674],[94,3322,-3408,3572,-3357,3549,-3249,3300,-3300],[124,3857,-3765,3971,-3834,4073,-3669,3958,-3600],[85,4045,-3308,4135,-3293,4117,-3182,4027,-3196],[102,3073,-2806,3215,-2785,3187,-2598,3045,-2619],[92,3832,-3320,3981,-3287,3935,-3085,3786,-3118],[94,3717,-2765,3871,-2795,3904,-2620,3750,-2591],[48,4036,-3114,4127,-3099,4101,-2943,4009,-2958],[48,4318,-4271,4433,-4239,4394,-4104,4280,-4136],[110,3377,-3624,3570,-3580,3539,-3446,3346,-3489],[97,3913,-3579,4061,-3535,4006,-3354,3858,-3398],[141,4031,-5002,4313,-4918,4234,-4655,3952,-4739],[80,3457,-2768,3333,-2799,3383,-2999,3507,-2969],[107,3952,-2943,4098,-2926,4082,-2782,3936,-2799],[76,3966,-2779,4083,-2759,4055,-2601,3938,-2622],[87,8001,-4098,8237,-4035,8216,-3900,8025,-3939,8040,-4005,7986,-4020],[95,8120,-4368,8310,-4320,8286,-4197,8174,-4083,8057,-4126],[72,7455,-4114,7782,-4033,7768,-3924,7780,-3918,7770,-3844,7413,-3933],[102,7975,-3765,8189,-3709,8162,-3609,7949,-3665],[70,1668,7978,1571,8220,1478,8255,1418,8231,1541,7927],[124,10256,-58,10426,-55,10429,-130,10674,-121,10671,-47,10760,-45,10757,112,10256,89],[72,10664,287,10661,455,10583,453,10585,272],[88,-1805,5840,-1556,5921,-1600,6046,-1841,5966],[105,-256,6246,-256,6181,-224,6181,-224,6246],[245,-661,2485,-500,2546,-580,2741,-796,2657,-779,2613,-728,2633,-717,2607,-744,2596,-723,2544,-689,2557],[50,-6,4005,-39,4151,-99,4166,-123,3957],[35,86,4053,64,4106,-15,4074,7,4021],[105,-1540,5201,-1410,5234,-1478,5504,-1608,5466],[150,4121,2160,4183,2183,4099,2403,4076,2395,4067,2418,4091,2426,4028,2592,3921,2552,3912,2574,3835,2545,3842,2526,3810,2514,3875,2342,3908,2354,3941,2266,4063,2311],[101,11769,2292,11748,2559,11309,2525,11330,2259],[70,11492,1505,11724,1521,11678,2200,11446,2185],[70,11630,1457,11480,1448,11497,1160,11617,1168,11627,1005,11569,1001,11565,1056,11474,1051,11481,942,11553,947,11560,827,11638,832,11649,664,11565,659,11580,421,11883,439,11874,589,11906,591,11901,670,11942,673,11936,758,11894,756,11888,847,11952,851,11940,1044,11878,1040,11873,1117,11923,1120,11918,1193,11870,1191,11867,1240,11810,1237,11798,1428,11632,1418],[137,5955,-762,6283,-689,6237,-442,6220,-447,6188,-294,5874,-360],[100,10303,1492,10356,1405,10618,1413,10512,1601],[111,10791,-876,10768,-527,10638,-549,10718,-893],[106,9294,-4307,9231,-3967,8984,-4012,9047,-4352],[105,-5031,-8815,-5197,-9124,-5206,-9173,-5179,-9209,-5125,-9226,-4582,-9223,-4597,-8922],[175,-6045,-8489,-5476,-8653,-5472,-8640,-5377,-8668,-5314,-8621,-5258,-8431,-5304,-8417,-5290,-8369,-5356,-8350,-5347,-8318,-5655,-8230,-5647,-8200,-6030,-8090,-6039,-8119,-6119,-8096,-6135,-8152,-6337,-8155,-6338,-8127,-6627,-8131,-6626,-8159,-6644,-8159,-6640,-8496],[140,459,8346,313,8292,446,7952,591,8003],[113,-184,6981,136,7040,110,7174,-209,7114],[153,8051,2901,7949,3152,7530,2984,7623,2755,7891,2863,7900,2840],[177,5321,-885,5283,-767,5304,-696,5238,-441,4738,-602,4782,-763,4745,-772,4723,-1028,4709,-1065,4720,-1142,4777,-1184,4852,-1182,4882,-1161,4905,-1129,4911,-1099,5059,-1053,5049,-1019,5299,-938],[82,5297,-1456,5512,-1459,5515,-1239,5423,-1238,5425,-1139,5302,-1137],[70,-675,-393,-468,-365,-444,-329,-455,-249,-488,-223,-695,-251,-744,-286,-733,-369],[305,-1234,-2462,-873,-2811,-643,-2613,-711,-2522,-486,-2347,-739,-2075,-912,-2193],[70,-6863,-9352,-6549,-9351,-6549,-9206,-6864,-9207],[90,-6910,-9211,-6808,-9175,-6905,-8908,-7007,-8944],[98,-6870,-8983,-6623,-8981,-6624,-8875,-6871,-8877],[71,-6614,-9006,-6504,-9010,-6502,-8974,-6455,-8976,-6457,-9011,-6280,-9018,-6277,-8931,-6611,-8919],[314,-1126,6195,-1177,6173,-1185,6133,-1168,6092,-1121,6069,-1076,6084,-1017,6131,-998,6090,-966,6071,-902,6076,-865,6113,-845,6164,-863,6189,-738,6187,-744,6234,-716,6255,-699,6601,-898,6814,-988,6812,-1066,6742,-1111,6797,-1295,6649,-1306,6377],[875,-1714,7630,-1717,7518,-1561,7517,-1560,7582,-1491,7582,-1489,7628,-1450,7629,-1451,7826,-1491,7825,-1490,7873,-1727,7870,-1728,7824,-1767,7825,-1768,7628],[121,-807,7617,-756,7619,-756,7634,-694,7636,-698,7744,-761,7742,-763,7787,-930,7781,-925,7612,-892,7613,-891,7577,-806,7580],[126,-1882,7255,-1876,7236,-2109,7169,-2115,7188,-2154,7177,-2009,6681,-1688,6773,-1713,6859,-1733,6854,-1835,7203,-1821,7207,-1839,7268],[925,-3999,-1849,-3921,-1843,-3876,-1855,-3850,-1762,-3877,-1739,-3856,-1641,-3923,-1602,-4390,-1636,-4450,-1684,-4415,-1778,-4439,-1805,-4400,-1893,-4358,-1874,-4277,-1868,-4164,-2163,-4145,-2179,-4094,-2178,-4076,-2154],[245,-2688,-2251,-2621,-2241,-2614,-2287,-2505,-2270,-2513,-2223,-2486,-2219,-2478,-2267,-2336,-2244,-2338,-2230,-2208,-2209,-2251,-1949,-2423,-1977,-2413,-2041,-2539,-2061,-2601,-1683,-2777,-1712],[75,-538,-3221,-292,-3238,-284,-3129,-530,-3111],[65,-1386,-3225,-1323,-3114,-1421,-3059,-1484,-3170],[69,-841,-3022,-609,-3063,-596,-2991,-828,-2949],[52,-1083,-3590,-1001,-3580,-1019,-3429,-1100,-3439],[103,-979,-3574,-886,-3566,-905,-3334,-998,-3342],[101,-488,-2944,-544,-2939,-595,-2955,-556,-3085,-217,-3114,-204,-2968,-365,-2955,-360,-2894,-483,-2883],[108,-693,-3445,-378,-3426,-388,-3252,-554,-3262,-559,-3188,-638,-3192,-640,-3151,-711,-3155],[130,7479,-3842,7671,-3805,7545,-3585,7365,-3687,7362,-3720,7428,-3834,7463,-3814],[116,7766,-3608,7753,-3530,7711,-3457,7530,-3559,7671,-3805,7743,-3765,7719,-3723,7748,-3706,7732,-3677,7764,-3659,7743,-3622],[200,-5911,-4827,-5502,-4645,-5469,-4620,-5451,-4589,-5453,-4021,-6137,-4325],[159,1126,5239,1372,5279,1698,5405,1644,5570,1322,5452,1094,5417],[196,1126,5239,1015,5857,851,5828,963,5210],[84,1736,5311,1698,5405,1372,5279,1156,5242,1182,5139,1230,5152,1238,5121,1304,5140,1316,5090,1375,5185],[241,-91,3791,-137,3772,-146,3795,-385,3699,-310,3516,-347,3422,-601,3319,-508,3091,39,3311],[218,232,2033,40,1963,67,1889,138,1915,193,1765,23,1704,117,1447,177,1469,142,1563,374,1646],[196,-13,2282,-49,2374,-142,2338,-93,2212,-160,2186,-65,1947,95,2009,55,2110,127,2138,59,2310],[187,4071,4274,4312,4372,4295,4416,4333,4431,4262,4603,4233,4591,4207,4654,4e3,4570,4026,4507,3982,4489],[95,3605,4095,3620,4100,3567,4235,3533,4221,3514,4271,3336,4202,3398,4044,3457,4067,3467,4041,3506,4056,3521,4017,3620,4056],[101,-768,1980,-942,2011,-968,1825,-832,1830,-646,1865,-631,1767,-498,1820,-672,2272,-783,2232,-705,2003],[280,-403,2845,-473,3021,-634,2959,-653,2912,-652,2886,-672,2850,-660,2802,-617,2777,-590,2779,-587,2772],[42,3771,2960,3932,3021,3917,3060,3756,2999],[104,3683,4631,3789,4671,3595,5142,3489,5101],[114,1200,4249,1292,4002,1437,4055,1345,4302],[190,3226,2628,3292,2653,3136,3062,3070,3037,3049,2990,3079,2977,3068,2954,3094,2942,3083,2917,3109,2906,3097,2879,3123,2868,3112,2842,3136,2831,3123,2801,3147,2790,3136,2766,3162,2754,3152,2730,3176,2720,3162,2689,3184,2680,3171,2651],[90,3817,2804,3986,2868,3936,2997,3767,2933],[65,-580,2741,-478,2481,-372,2522,-475,2782],[68,3628,3015,3664,2920,3771,2960,3735,3055],[140,1636,3822,1693,3668,1837,3720,1781,3875],[104,3543,4574,3683,4631,3459,5174,3320,5117,3488,4686],[115,3353,5015,3236,4967,3340,4713,3457,4760],[84,3874,3217,3953,2998,4083,3045,4003,3263],[175,435,2108,232,2033,380,1630,573,1700],[73,2740,2583,2808,2408,2897,2442,2830,2617],[81,3314,2671,3342,2595,3526,2664,3497,2740],[200,3526,2664,3716,2736,3549,3173,3359,3101],[201,1522,4413,1696,3945,1863,4007,1689,4475],[82,-240,2453,-203,2357,-101,2396,-139,2492],[82,3737,4807,3865,4853,3744,5158,3615,5105],[210,2584,4338,2977,4489,2820,4893,2427,4743],[124,1672,2804,1735,2638,2099,2776,2035,2941],[77,3739,4521,3837,4283,3964,4335,3866,4572],[97,3626,3114,3786,3036,3860,3187,3699,3264],[48,3664,2920,3729,2752,3811,2783,3747,2952],[134,2721,2640,2863,2694,2784,2901,2642,2847],[107,4245,3004,4340,3038,4231,3339,4136,3305],[86,3983,4289,4053,4317,3899,4690,3829,4662],[101,3928,3796,3752,3729,3874,3410,4050,3477],[85,1292,4002,1267,4007,1196,3986,1246,3743,1372,3789],[150,1606,2809,1910,2924,1879,3006,2039,3067,1974,3235,1510,3059],[315,-893,1809,-899,1591,-620,1602,-620,1706,-638,1813],[133,-355,2048,-264,2080,-286,2139,-249,2153,-318,2342,-446,2296],[175,4548,3615,4714,3159,4895,3224,4729,3679],[91,3250,4390,3301,4259,3434,4311,3444,4284,3548,4324,3486,4482],[83,436,2359,531,2390,564,2310,633,2338,613,2387,672,2411,604,2576,476,2524,498,2470,453,2456,394,2594,353,2576],[90,3062,4927,3184,4629,3267,4663,3339,4489,3385,4507,3191,4979],[101,3252,2876,3409,2935,3355,3077,3236,3032,3257,2976,3219,2962],[108,4002,3603,4116,3647,3978,4008,3921,3987,3944,3928,3885,3906],[133,3574,4516,3648,4328,3708,4352,3614,4591,3230,4441,3250,4390],[176,-653,2221,-484,1785,-201,1893,-263,2051,-362,2017,-472,2290],[89,4328,3070,4506,3134,4389,3455,4322,3431,4335,3396,4224,3356],[103,5201,3903,5009,4403,4791,4320,4935,3946,5099,4008,5131,3925,4971,3864,4987,3822],[98,3978,4008,4149,3562,4204,3582,4177,3654,4282,3693,4168,3990,4063,3950,4033,4029],[105,4323,3586,4618,3698,4558,3852,4518,3837,4424,4082,4218,4004,4312,3759,4264,3740],[123,435,2108,568,1716,744,1776,690,1924,599,1891,581,1941,677,1976,606,2170],[91,4102,2992,4232,3039,4150,3266,4082,3241,4044,3346,4109,3370,4084,3438,3956,3393],[128,3123,4617,3161,4525,3070,4488,3105,4403,3253,4463,3062,4927,2929,4873,3047,4586],[79,-761,1158,-563,1222,-620,1395,-818,1330],[97,-790,1387,-561,1458,-598,1574,-702,1544,-707,1570,-1004,1559,-1004,1427,-812,1469],[82,9178,491,9236,493,9242,348,9347,352,9344,428,9384,430,9377,599,9174,591],[248,173,7016,234,6782,177,6767,125,6968,-184,6889,-85,6507,159,6569,214,6624,191,6714,248,6728,271,6638,247,6632,261,6575,547,6647,426,7113,211,7058,219,7028],[160,1302,10229,1486,9807,1550,9835,1610,9698,1813,9788,1528,10336,1444,10300,1472,10234,1431,10216,1405,10274],[210,4194,6475,4302,6551,4213,6675,3978,6509,3991,6492,3591,6208,3287,6028,3364,5899,3679,6085,4207,6457],[105,2248,5895,2269,5842,2372,5883,2364,5905,2392,5916,2301,6142,2054,6044,2132,5849],[65,3449,5392,3589,5455,3481,5694,3439,5675,3424,5708,3368,5684,3308,5816,3427,5869,3408,5911,3247,5840],[68,1006,4740,1049,4632,1076,4643,1089,4611,1117,4623,1151,4538,1276,4587,1230,4703,1261,4715,1218,4823],[154,887,6713,1122,6804,1102,6855,1191,6889,1161,6966,1125,6952,1074,7084,1133,7107,1074,7259,962,7216,948,7249,713,7159],[119,760,4852,845,4638,866,4646,942,4455,1010,4482,992,4529,1040,4548,963,4742,882,4710,847,4800,946,4839,916,4914],[35,2581,5627,2466,5912,2387,5880,2462,5695,2401,5671,2336,5834,2159,5763,2174,5727,2135,5711,2174,5616,2212,5631,2230,5586,2263,5599,2297,5514],[98,288,9036,146,9042,147,9028,132,9032,99,8958,82,8949,42,8844,75,8832,281,8828],[74,231,4704,330,4721,268,5076,169,5059],[75,2165,7279,2199,7206,2571,7373,2538,7446],[150,1094,6113,1206,5822,1542,5948,1431,6240],[182,713,7159,1051,7289,973,7491,634,7361],[111,3163,6372,3417,6525,3368,6606,3114,6453],[64,1207,8454,1036,8382,1070,8303,1240,8375],[76,3222,6247,3343,6072,3445,6141,3324,6317],[85,1886,7920,1950,7789,2236,7914,2180,8052],[110,2311,6227,2193,6520,1838,6378,1956,6086],[123,1697,7207,1529,7141,1582,7008,1750,7075],[105,466,8998,298,9007,298,8952,481,8944],[110,-266,4162,-109,4150,-79,4530,-236,4542],[67,905,8717,989,8516,1162,8588,1078,8789],[192,1582,6969,1691,6700,2047,6842,1939,7111],[72,2106,7407,2165,7279,2432,7399,2374,7527],[84,2972,6987,3279,7123,3225,7243,2918,7107],[204,409,4273,593,4345,435,4741,251,4669],[72,1543,4898,1374,4832,1442,4660,1560,4706,1572,4668,1624,4685],[105,300,9076,298,9007,466,8998,448,9070],[135,2402,7761,2022,7591,2106,7407,2486,7577],[124,973,5129,1013,4971,1187,5015,1146,5172],[114,1800,7905,2073,8027,2016,8151,1744,8029],[70,2742,5926,2801,5795,3002,5884,2942,6016],[110,65,4319,-69,4267,-3,4100,131,4153],[91,665,4593,733,4421,880,4479,812,4651],[111,978,8991,816,8904,904,8741,1067,8828],[191,579,7465,937,7602,835,7864,477,7727],[61,1787,7166,1818,7090,1970,7150,1939,7226],[109,665,4593,836,4660,760,4852,588,4785],[71,1385,9603,1455,9639,1272,10058,1168,10003],[85,1996,8141,1960,8221,1708,8108,1744,8029],[210,161,9174,155,9078,435,9072,441,9161],[191,2917,5155,3089,5224,2899,5693,2727,5625],[81,-6,8635,98,8632,97,8587,250,8582,255,8727,286,8728,286,8796,61,8804,61,8787,47,8791],[119,528,4538,597,4364,721,4413,653,4587],[87,1149,6397,1205,6254,1445,6346,1389,6490],[95,-67,8429,129,8423,134,8574,-62,8581],[92,1194,8517,1374,8593,1250,8884,1069,8807],[110,2095,8186,1976,8447,1877,8402,1996,8141],[171,2174,7195,2310,6895,2633,7044,2506,7344],[94,1933,7768,2009,7601,2247,7708,2173,7867],[118,792,5137,841,4884,959,4931,917,5161],[179,1833,9750,1960,9815,1720,10278,1592,10213],[74,1028,9656,1125,9709,1010,9936,907,9881],[90,1444,9664,1532,9702,1302,10229,1214,10191],[219,1229,9521,1385,9603,1109,10113,958,10032],[103,906,7466,864,7574,579,7465,622,7356],[220,537,5096,588,4785,841,4884,792,5137],[94,1218,4823,1315,4579,1453,4633,1374,4832,1294,4800,1276,4846],[166,131,4153,390,4254,222,4677,14,4595,91,4402,40,4382],[89,891,6681,1004,6391,1395,6541,1362,6625,1061,6510,981,6715],[44,1205,6254,1223,6207,1079,6151,1094,6113,1285,6186,1251,6271],[86,1960,8221,1877,8402,1711,8328,1735,8276,1664,8245,1723,8115],[51,2641,6699,2602,6787,2406,6699,2430,6646,2529,6690,2542,6656],[101,1416,7394,1815,7553,1789,7618,1645,7560,1596,7682,1341,7581],[90,2736,5765,2784,5659,3338,5907,3308,5973,2981,5826,2963,5867],[109,3259,6936,3367,6744,3461,6796,3508,6713,3756,6850,3628,7078,3577,7050,3551,7097],[97,2631,7583,2583,7562,2498,7747,2439,7721,2560,7454,2608,7475,2659,7362,2719,7389],[151,3481,5802,3648,5470,3750,5521,3730,5561,3791,5591,3585,6e3,3521,5968,3579,5851],[156,1909,6509,1926,6466,2201,6575,2104,6816,1829,6706,1848,6660,1772,6630,1833,6479],[145,2899,5693,3079,5246,3246,5313,3126,5609,3009,5562,2972,5654,3097,5704,3074,5763],[205,3085,5779,3269,5324,3418,5383,3301,5673,3203,5634,3172,5711,3275,5753,3239,5841],[85,1074,6523,1340,6626,1306,6715,1272,6702,1247,6767,1045,6689,1070,6624,1039,6612],[67,2246,6866,2280,6792,2344,6821,2356,6795,2502,6861,2535,6789,2668,6848,2588,7023],[89,4668,710,4765,465,4815,485,4834,436,4942,478,4922,526,4964,542,4868,788],[210,3116,382,3080,368,3069,388,2975,351,3013,257,2982,243,3002,183,3025,40,3093,-138,3285,-65],[105,4445,314,4536,350,4547,320,4612,345,4600,375,4733,426,4527,951,4310,867,4447,519,4375,491],[70,-764,171,-594,191,-615,361,-785,340],[122,7399,1577,7369,1591,7299,1784,7119,1719,7199,1499,7196,1472,7227,1385,7249,1393,7256,1374,7288,1385,7281,1405,7386,1442,7425,1504],[780,5428,632,5674,756,5628,845,5649,855,5526,1096,5505,1086,5430,1234,5184,1110,5292,898,5189,846,5271,685,5308,704,5332,656,5399,689],[55,1459,-663,1482,-734,1578,-704,1569,-672,1649,-647,1637,-608],[138,6088,907,6496,1063,6417,1267,6398,1259,6253,1634,5857,1483,5881,1422,5919,1436,5981,1274,6047,1299,6106,1146,6009,1109],[132,4866,2334,5059,1797,5148,1829,5119,1910,5198,1939,5186,1972,5217,1983,5206,2012,5284,2040,5199,2277,5091,2238,5035,2394],[197,2653,1791,3085,1951,3049,2046,3027,2038,2973,2181,2950,2173,2911,2277,2632,2173,2653,2117,2641,2113,2730,1877,2634,1841],[65,6341,2693,6303,2681,6310,2661,6262,2643,6279,2595,6222,2574,6314,2327,6341,2337,6352,2306,6426,2333,6402,2398,6443,2414],[83,3345,713,3391,587,3581,678,3542,777,3449,754],[83,3964,1114,3939,1132,3910,1137,3881,1129,3859,1109,3848,1081,3850,1051,3865,1026,3805,994,3861,885,3959,934,4043,997,4105,1088,3996,1162],[106,-49,-624,74,-612,71,-582,189,-570,185,-531,207,-527,198,-426,175,-425,170,-382,150,-384,148,-365,126,-368,122,-327,-77,-346],[164,2436,128,2094,6,2257,-447,2357,-411,2378,-468,2516,-419,2494,-357,2598,-320],[350,5430,1234,5505,1086,5526,1096,5553,1043,5588,1061,5461,1308,5229,1191,5217,1215,5003,1108,5130,860,5195,891,5208,867,5287,907,5184,1110],[167,4522,2710,4559,2614,4578,2621,4594,2579,4575,2572,4604,2494,4592,2490,4613,2434,4769,2493,4802,2407,4632,2343,4656,2282,4885,2367,4802,2585,4778,2576,4738,2681,4753,2687,4717,2783],[163,4866,2334,4586,2234,4765,1735,5046,1835],[116,4928,1476,5002,1276,5141,1327,5067,1527],[104,4021,1861,4066,1743,4236,1806,4191,1925],[90,5067,1527,5161,1270,5252,1303,5158,1559],[83,-49,-761,-199,-809,-174,-885,-24,-836],[134,4547,1044,4629,1074,4529,1350,4447,1320],[75,5361,1592,5452,1381,5586,1439,5494,1649],[82,1572,-403,1328,-479,1344,-530,1588,-454],[187,7160,3463,7248,3244,7694,3420,7606,3640],[70,1571,-327,1637,-523,2112,-365,2046,-169],[44,4021,1861,4146,1908,4104,2017,3980,1970],[82,6621,2115,6531,2077,6682,1725,6772,1764],[57,-419,-76,-400,-196,-348,-188,-367,-67],[43,-339,296,-290,301,-303,411,-352,405],[116,4742,1408,4845,1128,5031,1195,4928,1476],[209,2419,1656,2605,1725,2481,2087,2283,2009],[110,8368,1941,8268,2217,8118,2163,8222,1886],[76,3391,587,3278,884,3132,829,3245,532],[79,2041,-477,2079,-604,2170,-577,2131,-450],[125,8568,2154,8803,2225,8767,2348,8697,2325,8676,2376,8516,2331],[92,5604,2029,5756,2082,5659,2352,5509,2298],[43,3929,2210,3956,2139,4023,2110,4045,2118,4e3,2237],[158,5991,2744,5845,2690,6011,2244,6157,2298],[118,4711,1398,4624,1366,4584,1302,4672,1063,4815,1115],[66,2219,1108,2105,1066,2199,838,2305,878],[78,8737,2392,8713,2470,8465,2394,8489,2317],[126,-764,-1458,-752,-1402,-805,-1388,-791,-1354,-1007,-1275,-1033,-1369],[61,4201,461,4177,525,3967,448,3990,384],[76,6739,1281,6854,1338,6687,1672,6572,1616],[35,2099,1084,1939,1027,2044,748,2209,807],[70,2153,489,1935,418,2002,213,2220,284],[128,6760,2841,6622,2790,6739,2477,6877,2527],[76,-724,-1279,-712,-1216,-951,-1133,-965,-1205],[65,6622,2790,6482,2738,6611,2391,6730,2435,6663,2615,6681,2622],[115,4765,1735,4650,2054,4552,2020,4561,1995,4522,1981,4628,1686],[70,4522,1981,4380,1930,4504,1583,4597,1616,4587,1644,4637,1662],[127,7148,2241,7253,1898,7327,1920,7272,2102,7379,2134,7330,2296],[133,3085,1951,2632,1784,2727,1531,2812,1563,2784,1639,3151,1775],[133,3725,1550,3744,1498,3712,1487,3759,1359,4319,1563,4252,1743],[201,150,-1338,411,-1240,299,-947,133,-1010,71,-847,-24,-882],[130,8617,2166,8667,1967,8625,1956,8647,1872,8880,1929,8809,2213],[158,4134,1166,4185,1025,4039,973,4075,875,4547,1044,4460,1283],[88,2387,536,2464,301,2614,349,2524,622,2404,583,2416,545],[127,4541,969,4571,893,4750,962,4775,898,4842,924,4786,1064],[72,7004,2198,7126,1799,7179,1815,7145,1927,7235,1954,7148,2241],[123,7126,2656,7266,2707,7183,2930,7100,2900,7110,2873,7053,2852],[129,4008,584,4047,478,4177,525,4201,461,4299,498,4236,668],[211,3990,384,4053,217,4156,151,4351,222,4254,481],[117,4376,2384,4593,2465,4487,2744,4400,2711,4390,2737,4261,2689],[117,5465,1958,5605,2007,5488,2334,5418,2309,5396,2369,5325,2344],[98,4538,1986,4469,2179,4242,2098,4265,2034,4390,2079,4436,1950],[156,5355,1841,5489,1889,5285,2456,5212,2430,5268,2274,5207,2252],[94,5873,2126,6026,2181,5926,2457,5839,2426,5832,2443,5767,2420],[97,5741,2121,5860,2163,5728,2529,5677,2511,5719,2392,5653,2368],[133,2858,410,3065,464,2959,741,2910,723,2904,737,2755,681],[72,6473,2761,6339,2712,6459,2388,6525,2412,6535,2385,6604,2410],[66,2278,1392,2305,1320,2370,1345,2491,1024,2598,1063,2451,1456],[151,1480,746,1400,716,1411,688,1280,639,1292,605,1193,568,1262,384,1572,499],[109,6340,1980,6393,1844,6344,1825,6432,1603,6545,1647,6471,1837,6603,1888,6536,2057],[133,2654,381,2842,452,2757,674,2704,654,2693,685,2613,655,2624,624,2570,604],[131,4028,2592,4207,2119,4281,2147,4228,2287,4386,2347,4248,2708,4102,2652,4080,2611],[114,7315,3029,7398,2807,7512,2849,7430,3071,7409,3064,7383,3134,7312,3108,7339,3038],[280,-785,-912,-610,-951,-594,-879,-571,-867,-606,-710,-733,-682,-769,-767],[120,2029,721,1964,894,1936,884,1841,1138,1638,1063,1733,808,1712,801,1777,628],[123,2264,1305,2305,1320,2278,1392,2132,1338,2201,1156,2305,1195],[122,6827,3047,6991,2606,7126,2656,7041,2885,6965,2857,6913,2994,6951,3008,6923,3083],[113,3245,532,3140,810,3094,792,3082,822,2972,781,2983,750,2959,741,3065,464],[130,1268,1598,1180,1566,1372,1045,1751,1182,1686,1357,1470,1279,1402,1463,1328,1436],[96,6913,2816,6789,2768,6867,2554,6907,2569,6928,2511,6987,2533,6966,2590,6993,2601],[110,-1156,-1678,-1143,-1688,-1128,-1744,-1025,-1835,-969,-1846,-962,-1861,-949,-1859,-942,-1844,-904,-1830,-913,-1798,-798,-1760,-792,-1743,-759,-1730,-747,-1737,-679,-1714,-764,-1458,-1053,-1363,-1139,-1650,-1156,-1661],[35,1637,-608,1588,-454,1411,-509,1459,-663],[140,-790,827,-842,795,-860,739,-798,429,-518,485,-595,866],[196,-311,526,-136,560,-246,1108,-421,1073],[206,-518,485,-311,526,-396,952,-604,911],[105,-1278,-57,-1260,-35,-1296,449,-1863,407,-1825,-98],[74,-1876,655,-1871,535,-1792,536,-1798,654],[109,3881,-723,3798,-457,3777,-461,3766,-432,3626,-466,3612,-408,3533,-433,3549,-498,3508,-513,3464,-495,3401,-515,3374,-567,3395,-627,3441,-652,3509,-845],[70,3497,-1773,3534,-1761,3551,-1813,3578,-1805,3595,-1857,3689,-1827,3697,-1850,3745,-1835,3740,-1819,3834,-1789,3827,-1766,3976,-1719,3994,-1775,4146,-1727,4128,-1671,4174,-1657,4159,-1609,4179,-1603,4173,-1586,4261,-1558,4230,-1460,4142,-1488,4137,-1474,4118,-1480,4103,-1433,4059,-1447,4046,-1407,3892,-1455,3905,-1496,3756,-1543,3749,-1522,3654,-1552,3651,-1541,3602,-1556,3580,-1486,3422,-1536],[205,3546,-893,3678,-1295,3765,-1267,3777,-1304,4031,-1221,4017,-1178,4059,-1164,4013,-1024,4129,-986,4089,-867,3951,-912,3906,-776],[35,244,-2382,162,-2606,354,-2676,327,-2751,409,-2780,404,-2794,531,-2840,579,-2706,492,-2675,557,-2495],[72,1,-2676,305,-2790,332,-2717,293,-2702,300,-2686,238,-2663,231,-2679,130,-2641,141,-2613,74,-2588,63,-2616,29,-2603],[123,-5,-2985,25,-2994,1,-3073,128,-3111,141,-3067,62,-3043,83,-2974,132,-2988,165,-2880,39,-2842,25,-2886,-4,-2877,-22,-2938,7,-2947],[70,578,-2508,957,-2386,733,-1699,682,-1715,648,-1612,550,-1643,591,-1766,603,-1762,625,-1830,569,-1848,594,-1927,650,-1909,694,-2043,451,-2121],[100,239,-1960,168,-2131,332,-2199,403,-2028],[44,4102,-1800,4120,-1875,4188,-1854,4163,-1777],[72,3656,-1354,3679,-1424,4060,-1302,4037,-1232],[119,168,-2131,101,-2291,569,-2482,500,-2271],[121,27,-2685,-17,-2802,188,-2876,207,-2828,361,-2882,384,-2820],[115,246,-1776,197,-1894,257,-1918,239,-1960,403,-2028,419,-2020,330,-1747],[179,3174,-706,2940,-787,3095,-1228,3081,-1233,3109,-1311,3306,-1242,3288,-1189,3338,-1171],[66,10802,2995,10832,2727,10939,2739,10909,3007],[160,9960,3135,9536,3022,9554,2959,9653,2985,9668,2930,9585,2908,9615,2798,9723,2827,9751,2727,10049,2806],[78,9929,3249,9715,3192,9746,3078,9960,3135],[107,9809,2371,9843,2244,10137,2323,10103,2450],[190,9262,3582,9375,3371,9809,3489,9748,3713],[122,9881,3427,9406,3301,9490,3132,9929,3249],[191,2874,6943,2931,6816,3182,6926,3608,7199,3582,7257],[85,9674,2706,9694,2631,9903,2687,9883,2762],[96,9843,2244,9882,2101,10105,2160,10082,2243,10133,2256,10117,2317],[117,2783,7344,2877,7135,3355,7349,3261,7557],[72,-10389,-7432,-10363,-7505,-10277,-7473,-10322,-7348,-10386,-7376,-10371,-7414],[67,-9741,-7345,-9679,-7324,-9692,-7286,-9754,-7307],[45,-9809,-7471,-9718,-7436,-9764,-7317,-9856,-7352],[74,-9797,-7150,-9702,-7108,-9722,-7063,-9817,-7105],[62,-9820,-7103,-9723,-7061,-9745,-7010,-9842,-7053],[69,-10080,-7127,-9866,-7054,-9892,-6979,-10106,-7051],[53,-10196,-7302,-10109,-7273,-10162,-7116,-10250,-7146],[48,-10033,-7173,-9845,-7109,-9855,-7081,-10043,-7145],[43,-10055,-7240,-9862,-7175,-9875,-7137,-10068,-7202],[47,-10055,-7530,-9976,-7495,-10010,-7417,-10090,-7452],[73,-10008,-7640,-9915,-7599,-9946,-7528,-10040,-7569],[61,-9900,-7348,-9790,-7305,-9835,-7189,-9945,-7231],[105,-10689,-7390,-10442,-7306,-10477,-7202,-10726,-7282],[46,-9771,-7290,-9715,-7271,-9756,-7152,-9812,-7171],[117,-10800,-6431,-10590,-6352,-10644,-6211,-10854,-6290],[84,-10179,-6764,-10089,-6738,-10123,-6621,-10213,-6647],[65,-10393,-6837,-10237,-6791,-10264,-6696,-10421,-6742],[61,-10254,-6550,-9992,-6441,-10019,-6378,-10280,-6487],[130,-10540,-6407,-10723,-6456,-10662,-6676,-10482,-6624],[74,-10082,-6610,-10115,-6620,-10080,-6729,-10047,-6719],[68,-10151,-6529,-10245,-6558,-10225,-6624,-10131,-6596],[59,-10040,-6491,-10129,-6518,-10108,-6587,-10019,-6560],[124,-10830,-6887,-10619,-6829,-10723,-6456,-10934,-6513],[63,-10001,-6709,-9899,-6678,-9918,-6615,-10021,-6645],[115,-10477,-6437,-10066,-6310,-10092,-6224,-10504,-6352],[63,-10045,-6597,-10073,-6604,-10045,-6708,-10017,-6701],[84,-10482,-6864,-10399,-6840,-10457,-6640,-10540,-6664],[45,-10240,-6612,-10280,-6624,-10237,-6766,-10197,-6754],[69,-10390,-7331,-10308,-7309,-10344,-7172,-10426,-7193],[46,-9568,-5928,-9463,-5888,-9497,-5800,-9602,-5839],[68,-9864,-6051,-9596,-5926,-9632,-5851,-9899,-5976],[86,-10437,-5975,-10236,-5903,-10280,-5780,-10482,-5851],[46,-9544,-5707,-9495,-5691,-9543,-5549,-9592,-5565],[113,-10754,-5945,-10959,-6020,-10877,-6240,-10673,-6165],[80,-9802,-5791,-9696,-5736,-9715,-5699,-9821,-5754],[80,-9828,-5864,-9712,-5806,-9729,-5771,-9846,-5829],[67,-9803,-5911,-9690,-5865,-9705,-5829,-9818,-5876],[50,-9888,-5939,-9830,-5914,-9861,-5843,-9919,-5868],[68,-9817,-6110,-9749,-6087,-9768,-6034,-9835,-6057],[118,-10621,-5800,-10763,-5850,-10660,-6139,-10518,-6089],[44,-8278,-6236,-8316,-6250,-8274,-6360,-8235,-6346],[43,-8055,-6152,-8107,-6173,-8039,-6342,-7987,-6321],[113,-8279,-6901,-8308,-6770,-8497,-6802,-8465,-6941],[80,-8209,-6407,-8147,-6390,-8212,-6213,-8267,-6230],[46,-8173,-6825,-7994,-6761,-8005,-6731,-8184,-6795],[42,-8089,-6754,-7967,-6711,-7986,-6657,-8109,-6699],[72,-8106,-6613,-8239,-6652,-8225,-6698,-8092,-6658],[40,-8306,-6472,-8246,-6448,-8312,-6285,-8372,-6309],[76,-8252,-6642,-8120,-6598,-8151,-6506,-8283,-6549],[76,-9033,-7021,-8974,-7009,-9015,-6820,-9074,-6832],[60,-8180,-6287,-8144,-6273,-8167,-6218,-8203,-6232],[59,-8941,-7084,-8817,-7059,-8838,-6959,-8962,-6984],[54,-8145,-6383,-8087,-6360,-8118,-6281,-8176,-6304],[81,-8129,-6696,-8215,-6724,-8195,-6787,-8109,-6759],[70,-8115,-6519,-8030,-6480,-8052,-6432,-8137,-6470],[57,-8104,-6561,-8023,-6540,-8030,-6512,-8112,-6533],[66,-8149,-6884,-7980,-6825,-7997,-6775,-8167,-6833],[73,-8043,-6654,-7945,-6610,-7977,-6538,-8076,-6582],[129,-9364,-7320,-9005,-7206,-9067,-7012,-9427,-7125],[102,-9157,-6274,-9036,-6226,-9110,-6042,-9232,-6090],[315,-9251,-7025,-9056,-6954,-9108,-6685,-9344,-6770],[280,-9716,-6151,-9626,-6355,-9370,-6243,-9460,-6039],[95,-8965,-6975,-8842,-6949,-8880,-6766,-9003,-6792],[47,-9305,-6354,-9263,-6336,-9297,-6255,-9339,-6273],[72,-8662,-6686,-8607,-6674,-8637,-6535,-8692,-6546],[82,-9414,-5648,-9353,-5629,-9388,-5521,-9448,-5540],[40,-9163,-5567,-9100,-5555,-9118,-5467,-9180,-5479],[84,-9089,-5563,-9050,-5555,-9071,-5447,-9110,-5455],[48,-9031,-5552,-8964,-5535,-8992,-5428,-9059,-5445],[69,-8574,-5989,-8538,-5986,-8549,-5860,-8585,-5863],[60,-9055,-5423,-8938,-5392,-8950,-5348,-9067,-5379],[73,-9357,-5994,-9239,-5955,-9254,-5911,-9372,-5950],[69,-9212,-6020,-9154,-6006,-9166,-5959,-9224,-5973],[54,-9322,-6062,-9223,-6034,-9238,-5982,-9336,-6010],[81,-8942,-5541,-8901,-5526,-8937,-5424,-8979,-5439],[85,-9178,-5152,-9021,-5113,-9061,-4957,-9217,-4996],[47,-9204,-5944,-9141,-5926,-9157,-5869,-9221,-5886],[62,-9380,-5751,-9452,-5776,-9428,-5844,-9356,-5819],[68,-8529,-5951,-8342,-5874,-8402,-5822,-8520,-5878],[80,-9263,-5535,-9325,-5551,-9310,-5607,-9248,-5591],[49,-8997,-5639,-8867,-5606,-8881,-5555,-9010,-5589],[216,10716,2239,10713,2268,10763,2274,10730,2553,10772,2558,10756,2690,10740,2688,10736,2718,10709,2715,10695,2834,10640,2827,10636,2853,10559,2844,10562,2821,10517,2816,10584,2255,10647,2263,10651,2232],[70,10737,2056,10725,2142,10641,2131,10653,2044],[124,10582,1287,10574,1382,10441,1371,10439,1398,10357,1392,10359,1366,10344,1365,10351,1270],[53,10706,486,10738,490,10731,553,10699,549],[120,10398,777,10708,808,10699,890,10390,858],[40,10668,549,10730,555,10723,626,10663,620],[68,10540,492,10701,508,10697,543,10536,527],[133,10295,854,10680,893,10667,1020,10282,981],[99,10304,1166,10641,1207,10633,1277,10295,1236],[80,10426,1008,10512,1015,10497,1178,10412,1171],[82,10608,717,10715,728,10707,801,10600,790],[62,10156,758,10268,770,10260,848,10148,837],[78,10337,1002,10420,1011,10404,1166,10321,1157],[76,10268,450,10540,478,10533,527,10264,505],[56,10269,770,10361,779,10353,853,10262,843],[77,-7317,-5920,-7271,-5899,-7299,-5839,-7345,-5860],[41,-6905,-5692,-6874,-5679,-6923,-5564,-6953,-5576],[84,-7399,-4876,-7339,-4860,-7360,-4779,-7420,-4795],[64,-6815,-5521,-6874,-5544,-6841,-5628,-6782,-5604],[66,-6989,-5759,-6900,-5725,-6916,-5683,-7006,-5716],[45,-7460,-4985,-7383,-4964,-7408,-4875,-7485,-4897],[46,-6679,-5685,-6593,-5653,-6616,-5590,-6703,-5622],[70,-6701,-6072,-6667,-6182,-6580,-6156,-6613,-6046],[73,-6535,-5742,-6446,-5713,-6462,-5663,-6552,-5692],[78,-7199,-5978,-7153,-5959,-7174,-5908,-7220,-5928],[83,-7069,-6046,-7026,-6036,-7048,-5947,-7090,-5957],[70,-6934,-5930,-6869,-5909,-6881,-5870,-6947,-5890],[84,-6940,-5875,-6880,-5854,-6891,-5822,-6951,-5843],[70,-6725,-6015,-6640,-5996,-6668,-5868,-6753,-5887],[53,-7374,-5467,-7285,-5428,-7345,-5289,-7409,-5318],[45,-7494,-4786,-7315,-4732,-7330,-4683,-7509,-4737],[62,-6566,-5983,-6402,-5926,-6420,-5875,-6584,-5932],[49,-7152,-5946,-7106,-5929,-7127,-5872,-7174,-5889],[51,-7016,-6059,-6943,-6039,-6967,-5953,-7040,-5973],[84,-7086,-5811,-7025,-5782,-7041,-5748,-7103,-5778],[43,-6837,-6068,-6888,-6078,-6872,-6153,-6822,-6143],[50,-6587,-5917,-6433,-5851,-6457,-5796,-6611,-5862],[75,-7140,-5862,-7084,-5839,-7114,-5767,-7170,-5791],[73,-6897,-6063,-6846,-6052,-6856,-6004,-6907,-6015],[84,-6814,-5873,-6741,-5845,-6772,-5766,-6845,-5794],[41,-6642,-5769,-6552,-5727,-6562,-5705,-6652,-5747],[83,-6850,-5703,-6800,-5682,-6812,-5654,-6862,-5675],[83,-6500,-5602,-6516,-5557,-6578,-5579,-6563,-5623,-6580,-5629,-6566,-5667,-6479,-5637,-6492,-5599],[64,-6712,-5601,-6629,-5563,-6648,-5522,-6731,-5560],[64,-6510,-5557,-6443,-5527,-6491,-5422,-6557,-5451],[66,-7470,-6091,-7433,-6076,-7508,-5903,-7545,-5919],[74,-7602,-5957,-7535,-6118,-7480,-6095,-7547,-5934],[52,-6905,-6006,-6859,-5993,-6879,-5926,-6925,-5939],[43,-7445,-6e3,-7379,-5965,-7428,-5873,-7494,-5908],[62,-7361,-6086,-7282,-6062,-7293,-6028,-7371,-6053],[83,-7291,-5961,-7364,-5984,-7349,-6032,-7275,-6008],[50,-7370,-5966,-7348,-5955,-7387,-5878,-7409,-5889],[52,-7240,-5908,-7181,-5884,-7199,-5841,-7257,-5865],[75,-7277,-6116,-7211,-6090,-7222,-6063,-7288,-6088],[62,-7119,-6096,-7064,-6080,-7071,-6055,-7126,-6071],[62,-6458,-5642,-6400,-5620,-6421,-5566,-6479,-5588],[47,-6613,-5848,-6422,-5771,-6443,-5720,-6634,-5797],[85,-6778,-5707,-6733,-5684,-6765,-5620,-6811,-5642],[41,-6535,-6041,-6414,-6001,-6429,-5957,-6550,-5997],[43,-6522,-6118,-6390,-6088,-6405,-6023,-6537,-6053],[48,-5713,-5355,-5592,-5327,-5600,-5289,-5722,-5317],[61,-4951,-5347,-4883,-5326,-4904,-5259,-4971,-5280],[82,-5837,-5591,-5787,-5572,-5806,-5520,-5857,-5539],[72,-4985,-5295,-5025,-5308,-4995,-5396,-4955,-5383],[79,-5746,-5726,-5702,-5720,-5713,-5642,-5756,-5647],[66,-5652,-5271,-5606,-5254,-5641,-5159,-5687,-5176],[83,-5845,-5277,-5784,-5236,-5829,-5169,-5890,-5210],[47,-5065,-5006,-5027,-4989,-5068,-4895,-5107,-4912],[47,-5018,-4877,-5057,-4898,-5012,-4980,-4973,-4958],[70,-5400,-4942,-5465,-4958,-5443,-5044,-5378,-5028],[66,-6159,-5578,-6121,-5560,-6136,-5529,-6174,-5548],[76,-5495,-5539,-5436,-5527,-5455,-5434,-5514,-5446],[55,-5400,-5341,-5306,-5319,-5313,-5287,-5407,-5308],[50,-6185,-5807,-6114,-5787,-6136,-5709,-6208,-5729],[68,-6208,-5497,-6139,-5468,-6153,-5435,-6222,-5463],[50,-5070,-5370,-5025,-5358,-5050,-5269,-5095,-5281],[52,-6191,-5583,-6258,-5614,-6218,-5699,-6151,-5668],[44,-5237,-5305,-5141,-5277,-5151,-5241,-5247,-5269],[70,-5216,-5351,-5120,-5319,-5131,-5287,-5227,-5319],[54,-5483,-5166,-5362,-5114,-5393,-5044,-5514,-5095],[65,-5541,-5432,-5443,-5398,-5501,-5232,-5599,-5266],[59,-5112,-5231,-5036,-5217,-5059,-5095,-5135,-5109],[70,-6121,-5615,-6066,-5590,-6080,-5559,-6135,-5584],[74,-5905,-5815,-5858,-5804,-5870,-5750,-5918,-5761],[67,-5420,-5617,-5335,-5585,-5354,-5537,-5439,-5569],[54,-5993,-5337,-5890,-5310,-5916,-5212,-6019,-5238],[43,-4928,-4834,-4998,-4865,-4959,-4953,-4890,-4923],[79,-6143,-5402,-6015,-5344,-6037,-5296,-6165,-5354],[62,-5524,-5746,-5460,-5722,-5477,-5679,-5540,-5703],[71,-5595,-5771,-5535,-5761,-5540,-5726,-5601,-5736],[44,-5182,-4912,-5140,-4893,-5174,-4821,-5215,-4840],[48,-5319,-4959,-5198,-4909,-5222,-4852,-5343,-4901],[41,-6326,-5723,-6276,-5702,-6306,-5632,-6356,-5653],[55,-5612,-5608,-5537,-5596,-5541,-5568,-5617,-5580],[80,-5161,-5540,-5053,-5505,-5065,-5469,-5172,-5505],[61,-6071,-5979,-6125,-5994,-6107,-6058,-6053,-6043],[53,-5015,-5528,-5084,-5544,-5061,-5639,-4993,-5623],[45,-6194,-5966,-6142,-5951,-6154,-5910,-6206,-5925],[77,-6294,-6012,-6251,-6006,-6269,-5872,-6312,-5878],[48,-6338,-5473,-6275,-5454,-6292,-5401,-6354,-5420],[63,-5235,-5121,-5152,-5110,-5157,-5076,-5239,-5086],[75,-5223,-5207,-5143,-5192,-5148,-5165,-5228,-5181],[58,-5233,-5173,-5159,-5165,-5162,-5129,-5237,-5136],[55,-5347,-5522,-5254,-5495,-5263,-5462,-5357,-5489],[66,-6038,-5930,-5923,-5899,-5959,-5769,-6074,-5800],[51,-5349,-5472,-5259,-5450,-5274,-5389,-5363,-5410],[54,-6071,-5775,-6e3,-5749,-6037,-5651,-6108,-5677],[49,-5387,-5392,-5300,-5369,-5312,-5328,-5398,-5351],[47,-5818,-5910,-5750,-5902,-5761,-5811,-5829,-5820],[79,-5925,-5490,-5852,-5457,-5869,-5418,-5943,-5452],[69,-5897,-5911,-5860,-5905,-5873,-5830,-5910,-5836],[84,-5800,-5685,-5760,-5678,-5766,-5641,-5807,-5648],[43,-5961,-5632,-6014,-5645,-6003,-5686,-5951,-5672],[85,-5818,-5718,-5762,-5717,-5763,-5686,-5819,-5688],[50,-6101,-5661,-6016,-5624,-6031,-5591,-6116,-5628],[54,-6066,-5568,-5968,-5523,-5982,-5493,-6080,-5538],[80,-5853,-5688,-5808,-5682,-5812,-5647,-5857,-5653],[64,-5870,-5647,-5816,-5639,-5822,-5596,-5877,-5604],[56,-6094,-5530,-6033,-5505,-6043,-5480,-6105,-5505],[56,-6025,-5366,-6147,-5417,-6122,-5476,-6e3,-5424],[73,-5478,-4959,-5536,-4979,-5508,-5058,-5450,-5037],[43,-6278,-5815,-6235,-5796,-6265,-5732,-6307,-5751],[45,-5558,-5074,-5524,-5061,-5548,-4998,-5583,-5012],[49,-5014,-4832,-4941,-4799,-4965,-4747,-5038,-4779],[83,-5657,-5494,-5568,-5450,-5581,-5424,-5670,-5468],[60,-5148,-4876,-5092,-4853,-5120,-4785,-5176,-4808],[46,-5621,-5561,-5544,-5536,-5553,-5508,-5630,-5533],[44,-6267,-5600,-6207,-5570,-6222,-5540,-6282,-5570],[79,-6254,-5288,-6301,-5313,-6225,-5455,-6177,-5430],[71,-6319,-5511,-6298,-5558,-6228,-5528,-6249,-5481],[64,-6260,-6042,-6305,-6054,-6294,-6098,-6248,-6086],[62,-5209,-5398,-5099,-5357,-5112,-5324,-5221,-5365],[78,-5170,-5448,-5077,-5418,-5089,-5382,-5182,-5412],[63,-5164,-5489,-5074,-5465,-5083,-5435,-5172,-5459],[58,-5029,-5193,-4988,-5184,-5010,-5084,-5051,-5093],[53,-6323,-5858,-6283,-5844,-6313,-5763,-6353,-5777],[83,-4978,-5183,-4934,-5174,-4955,-5073,-4999,-5082],[83,-6359,-5401,-6306,-5371,-6319,-5348,-6372,-5377],[66,-5321,-5589,-5228,-5561,-5245,-5501,-5338,-5529],[94,-6789,-4426,-6692,-4397,-6762,-4168,-6859,-4197],[84,-5842,-4052,-5806,-4043,-5823,-3969,-5859,-3977],[83,-5796,-4031,-5753,-4015,-5777,-3949,-5820,-3965],[60,-4584,-4576,-4503,-4728,-4458,-4705,-4540,-4552],[55,-4255,-4429,-4192,-4543,-4163,-4527,-4226,-4413],[78,-4472,-4532,-4520,-4553,-4462,-4682,-4414,-4660],[49,-4410,-4561,-4351,-4671,-4303,-4646,-4362,-4536],[53,-4288,-4480,-4261,-4533,-4220,-4512,-4246,-4459],[81,-4055,-4453,-4027,-4502,-3964,-4467,-3992,-4417],[47,-4434,-4599,-4388,-4691,-4358,-4676,-4405,-4585],[58,-4339,-4571,-4301,-4643,-4267,-4625,-4304,-4554],[46,-4169,-4563,-4120,-4650,-4090,-4633,-4139,-4546],[105,-3881,-4370,-3066,-4818,-2917,-4560,-3564,-4199],[66,-3955,-4431,-3888,-4402,-3922,-4321,-3990,-4350],[84,-4309,-4547,-4277,-4531,-4320,-4444,-4352,-4459],[61,-4197,-4630,-4154,-4602,-4183,-4559,-4226,-4587],[61,-4152,-4533,-4094,-4506,-4118,-4453,-4177,-4480],[82,-4125,-4441,-4143,-4404,-4162,-4413,-4174,-4389,-4215,-4409,-4185,-4470],[68,-1324,6023,-1311,5989,-1178,6040,-1191,6074],[54,-428,8778,-400,8747,-322,8815,-350,8846],[77,-1952,-231,-1854,-228,-1856,-177,-1953,-179],[80,-1438,593,-1376,595,-1378,671,-1440,670],[52,-1452,606,-1453,664,-1489,664,-1488,605],[71,-1528,724,-1480,726,-1485,831,-1533,829],[79,-1542,603,-1493,604,-1496,717,-1544,716],[67,-1598,600,-1604,691,-1656,688,-1655,663,-1729,659,-1725,593],[70,-1915,93,-1931,258,-2027,248,-2011,84],[101,-2497,2208,-2497,2287,-2624,2273,-2701,2349,-2811,2323,-2792,2245,-2702,2182],[43,-1781,3158,-1537,3164,-1539,3238,-1783,3231],[67,-1448,2983,-1396,2983,-1396,3035,-1448,3035],[41,-490,9584,-450,9594,-473,9684,-512,9674],[45,-563,9983,-519,9994,-544,10098,-588,10088],[42,-499,9740,-457,9748,-484,9888,-525,9880],[70,-666,9755,-628,9762,-645,9850,-683,9843],[69,-435,9578,-374,9590,-392,9678,-452,9666],[43,-423,9773,-369,9780,-381,9868,-435,9861],[69,-106,10012,-114,10040,-124,10036,-128,10049,-157,10043,-145,1e4],[84,-143,9623,-159,9698,-228,9684,-211,9608],[49,-130,10165,-65,10184,-90,10271,-155,10252],[52,-259,9601,-217,9610,-231,9676,-273,9667],[105,507,10287,603,10318,529,10549,433,10518],[61,831,10096,864,10109,827,10197,795,10184],[60,-250,9816,-175,9830,-200,9964,-275,9950],[82,-298,10035,-264,10044,-292,10146,-326,10137],[55,538,10232,610,10256,595,10299,523,10275],[72,754,10065,820,10086,758,10278,692,10256],[56,-103,9868,-74,9876,-106,9990,-136,9981],[80,814,10244,876,10267,833,10380,771,10357],[126,987,10175,1102,10227,1011,10426,896,10374],[80,-298,9807,-260,9815,-285,9928,-323,9920],[60,-69,9911,-3,9930,-27,10012,-93,9993],[59,-34,9814,35,9834,11,9916,-58,9896],[74,682,10324,766,10346,735,10459,651,10436],[63,-138,9660,-50,9672,-64,9768,-151,9756],[44,867,10124,937,10155,892,10255,822,10224],[197,309,10828,360,10844,403,10701,452,10716,380,10934,417,10946,383,11048,129,10971,261,10511,389,10547],[50,-263,10169,-201,10186,-214,10232,-276,10216],[61,-307,10218,-236,10232,-245,10275,-316,10261],[62,-136,10144,-118,10089,-66,10106,-83,10161],[41,-219,10032,-202,9974,-165,9985,-182,10042],[70,-3148,-4407,-3156,-4428,-2917,-4560,-2873,-4481,-2927,-4452,-2889,-4377,-2845,-4399,-2818,-4351,-2864,-4325,-2824,-4253,-2754,-4292,-2712,-4226,-3016,-4057,-3102,-4220,-3162,-4187,-3159,-4227,-3171,-4273,-3220,-4371],[603,-1381,-2654,-1117,-2918,-1082,-2884,-1029,-2938,-1004,-2913,-993,-2924,-922,-2855,-1250,-2525],[46,-9964,-7350,-9984,-7291,-10039,-7309,-10051,-7272,-10142,-7302,-10110,-7398],[116,-9453,-7570,-9497,-7481,-9562,-7512,-9549,-7539,-9596,-7562,-9603,-7547,-9670,-7580,-9696,-7526,-9648,-7503,-9673,-7453,-9785,-7507,-9697,-7688],[81,-9657,-7186,-9686,-7119,-9747,-7145,-9718,-7212],[108,-10345,-6266,-10114,-6178,-10175,-6023,-10406,-6111],[76,-10612,-6190,-10555,-6340,-10358,-6266,-10415,-6116],[153,-8420,-6763,-8413,-6782,-8244,-6723,-8392,-6305,-8522,-6351,-8469,-6500,-8419,-6482,-8356,-6658,-8447,-6687,-8563,-6360,-8647,-6390,-8504,-6792],[69,-9199,-5572,-9216,-5509,-9258,-5520,-9242,-5583],[52,-9308,-5848,-9340,-5738,-9372,-5747,-9340,-5857],[78,-9277,-5801,-9299,-5717,-9335,-5726,-9313,-5810],[50,-5117,-4998,-5083,-4980,-5119,-4910,-5154,-4928],[83,-5521,-5605,-5441,-5579,-5449,-5555,-5529,-5581],[63,-5745,-5250,-5713,-5235,-5746,-5166,-5778,-5181],[72,-5443,-5619,-5455,-5590,-5530,-5621,-5519,-5649],[43,-605,9687,-543,9687,-543,9731,-605,9731],[61,-705,9581,-598,9589,-605,9677,-712,9668],[83,-871,9614,-838,9493,-738,9520,-771,9641],[71,-9979,-7683,-9938,-7766,-9784,-7691,-9825,-7608],[85,-9758,-6028,-9733,-6080,-9669,-6049,-9695,-5997],[50,-9811,-6121,-9792,-6166,-9426,-6014,-9445,-5969],[68,-9300,-5830,-9291,-5881,-9247,-5874,-9256,-5822],[83,-9289,-5698,-9271,-5751,-9208,-5730,-9225,-5677],[85,-7287,-6020,-7270,-6065,-7223,-6047,-7240,-6002],[77,-7664,-6056,-7645,-6095,-7583,-6064,-7603,-6026],[61,-6627,-5520,-6605,-5568,-6553,-5544,-6575,-5497],[77,-7224,-6007,-7215,-6052,-7138,-6036,-7147,-5991],[79,-7728,-6141,-7654,-6105,-7696,-6021,-7770,-6058],[66,-7863,-6077,-7809,-6183,-7735,-6146,-7789,-6040],[48,-7989,-6130,-7940,-6226,-7836,-6175,-7885,-6078],[52,-5118,-5090,-5067,-5080,-5073,-5049,-5124,-5059],[83,-5716,-5583,-5696,-5653,-5623,-5631,-5644,-5561],[49,-6159,-5882,-6104,-5867,-6118,-5816,-6173,-5831],[78,-5002,-5577,-4935,-5561,-4949,-5506,-5015,-5522],[58,-5973,-5381,-5954,-5429,-5871,-5395,-5890,-5348],[74,-6437,-5678,-6403,-5768,-6352,-5749,-6386,-5659],[44,-6215,-6154,-6166,-6140,-6201,-6020,-6250,-6034],[52,-6393,-5942,-6362,-6041,-6313,-6026,-6343,-5927],[51,-4946,-5051,-4840,-5033,-4847,-4994,-4952,-5013],[67,-5694,-5750,-5681,-5806,-5606,-5789,-5619,-5734],[72,-6225,-5850,-6213,-5909,-6161,-5899,-6173,-5840],[63,-4848,-5055,-4943,-5075,-4934,-5121,-4900,-5113,-4889,-5165,-4827,-5153],[69,-1992,-55,-1870,-44,-1873,-16,-1994,-27],[42,-1979,-88,-1892,-81,-1894,-52,-1981,-60],[77,-2014,-22,-1856,-8,-1861,42,-2019,28],[204,3280,1229,3148,1602,2830,1492,2961,1119],[73,-5589,-3786,-5655,-3815,-5630,-3871,-5687,-3897,-5658,-3961,-5535,-3907],[55,776,6816,765,6857,674,6831,686,6790],[44,549,6850,610,6871,598,6904,537,6883],[79,890,6485,869,6541,789,6512,810,6456],[72,550,7378,531,7417,450,7379,469,7339],[58,918,6269,964,6285,931,6379,885,6362],[55,618,6561,669,6577,659,6607,608,6591],[48,269,6301,257,6369,164,6353,176,6285],[49,396,6510,476,6536,459,6585,379,6559],[80,864,6251,904,6262,878,6357,838,6347],[57,248,6468,350,6486,340,6540,238,6522],[52,696,6639,678,6705,601,6683,619,6618],[60,759,6875,745,6917,654,6888,668,6845],[80,-217,6284,-207,6178,-154,6184,-165,6289],[73,135,6265,123,6338,29,6323,41,6250],[73,1008,8402,1081,8435,1045,8516,971,8484],[74,749,6939,729,6983,673,6959,693,6914],[79,-123,6365,-48,6379,-54,6417,-130,6404],[62,730,6480,721,6510,647,6490,656,6459],[40,528,7455,513,7502,434,7478,448,7430],[84,868,6553,853,6590,763,6554,778,6517],[84,590,6692,681,6724,667,6766,576,6733],[75,924,6207,959,6103,1008,6119,973,6223],[83,775,6319,806,6227,850,6241,819,6334],[55,166,6438,222,6455,201,6524,145,6507],[78,1708,7350,1657,7473,1431,7381,1482,7258],[58,387,6318,436,6330,417,6410,368,6398],[47,561,6802,640,6827,630,6858,551,6833],[63,-264,6175,-266,6229,-321,6227,-319,6172],[41,-35,6240,8,6245,1,6316,-42,6311],[42,527,6903,618,6933,604,6976,513,6946],[73,-133,6416,-56,6432,-65,6475,-142,6460],[71,633,6502,707,6524,694,6565,621,6542],[60,76,6400,128,6411,108,6504,56,6493],[46,499,7107,542,7114,531,7181,488,7174],[54,856,6611,836,6673,737,6641,757,6579],[53,802,6757,786,6797,691,6760,707,6719],[68,414,6434,509,6450,499,6506,405,6490],[54,579,7307,559,7354,481,7322,501,7275],[73,818,6182,838,6100,886,6112,865,6194],[74,690,6341,733,6354,705,6444,662,6431],[63,742,6216,788,6229,763,6315,717,6302],[54,296,6320,376,6334,367,6389,286,6376],[69,2448,6508,2625,6588,2589,6667,2412,6587],[43,-101,6191,-58,6194,-66,6307,-109,6305],[42,496,7006,583,7028,573,7069,486,7047],[61,-39,6478,-30,6421,12,6428,3,6485],[69,7,6369,54,6377,47,6420,0,6412],[60,619,7218,596,7278,524,7251,547,7191],[53,827,6696,813,6746,702,6713,717,6663],[132,1555,7160,1895,7298,1864,7373,1671,7294,1658,7325,1510,7265],[67,747,6357,807,6375,793,6422,757,6411,743,6459,720,6452],[77,8858,-4237,8846,-4150,8736,-4165,8757,-4329,8787,-4325,8790,-4345,8886,-4332,8883,-4314,8935,-4307,8925,-4228],[116,-7683,-10262,-7760,-10184,-7738,-10162,-7766,-10133,-7858,-10223,-7730,-10352,-7667,-10343,-7613,-10290,-7662,-10241],[80,-7993,-10188,-7960,-10221,-7848,-10111,-7881,-10078],[70,-7953,-10227,-7914,-10266,-7793,-10147,-7831,-10108],[70,-7908,-10031,-8007,-10129,-7972,-10163,-7873,-10065],[166,-8959,-11019,-8685,-10969,-8787,-10552,-9061,-10601],[79,-8497,-10127,-8324,-10153,-8346,-10057,-8480,-10039],[78,-7448,-10602,-7541,-10652,-7451,-10818,-7398,-10790,-7314,-10947,-7274,-10926],[55,-8441,-10029,-8415,-9960,-8365,-9894,-8409,-9859,-8486,-9896,-8546,-10043],[55,-8078,-9985,-8049,-9907,-8149,-9847,-8220,-9851,-8249,-9871,-8238,-9917,-8183,-9915],[132,-8114,-10092,-8090,-10103,-8069,-10076,-8122,-10019,-8108,-9996,-8118,-9962,-8326,-10019,-8299,-10142],[193,-8044,-10356,-8023,-10334,-8070,-10218,-8156,-10121,-8386,-10213,-8397,-10177,-8531,-10162,-8562,-10333,-8500,-10514],[160,5761,-6184,5860,-6520,6101,-6450,6003,-6113,5902,-6142,5880,-6067,5815,-6086,5837,-6162],[78,-6977,-9622,-6983,-9679,-6910,-9686,-6904,-9629],[111,-7238,-10732,-6974,-10645,-7004,-10555,-7268,-10642],[75,-6836,-9984,-6794,-9988,-6789,-9936,-6830,-9932],[50,-7036,-10320,-6989,-10304,-7018,-10219,-7065,-10235],[51,-7584,-9817,-7549,-9806,-7567,-9749,-7602,-9759],[73,-6887,-10169,-6818,-10167,-6821,-10052,-6890,-10054],[43,-7521,-9584,-7517,-9702,-7454,-9699,-7458,-9581],[64,-7264,-9593,-7262,-9671,-7208,-9669,-7211,-9591],[71,-7449,-9598,-7445,-9718,-7404,-9717,-7409,-9596],[79,-7368,-10443,-7251,-10374,-7327,-10246,-7444,-10315],[71,-6956,-9981,-6916,-9982,-6912,-9887,-6952,-9886],[55,-7892,-9776,-7826,-9759,-7858,-9640,-7924,-9658],[43,-6653,-10356,-6603,-10339,-6623,-10279,-6674,-10296],[66,-6851,-10265,-6804,-10250,-6828,-10180,-6874,-10195],[42,-6727,-10111,-6656,-10109,-6657,-10071,-6728,-10073],[62,-6924,-10292,-6883,-10279,-6914,-10187,-6955,-10200],[62,-6779,-9989,-6726,-9989,-6727,-9920,-6779,-9921],[72,-7014,-10145,-6954,-10143,-6957,-10053,-7017,-10055],[80,-7086,-10151,-7028,-10150,-7029,-10118,-7086,-10119],[60,-6916,-9795,-6858,-9800,-6843,-9645,-6900,-9639],[53,-7853,-9890,-7807,-9943,-7748,-9893,-7794,-9840],[76,-7242,-10099,-7229,-10201,-7151,-10191,-7164,-10089],[63,-7830,-9742,-7763,-9731,-7780,-9633,-7846,-9644],[75,-7501,-10244,-7402,-10175,-7427,-10139,-7527,-10208],[64,-7265,-9989,-7217,-9978,-7259,-9798,-7307,-9810],[73,-7201,-9607,-7198,-9710,-7136,-9708,-7140,-9605],[59,-7510,-9716,-7507,-9807,-7452,-9805,-7455,-9714],[51,-7213,-9995,-7169,-9991,-7176,-9907,-7220,-9911],[42,-6899,-9978,-6840,-9984,-6825,-9832,-6883,-9826],[80,-7076,-10334,-7040,-10322,-7066,-10245,-7102,-10257],[50,-7945,-9844,-7883,-9804,-7924,-9742,-7986,-9782],[50,-7468,-10272,-7377,-10208,-7399,-10177,-7490,-10241],[82,-7327,-10013,-7279,-9999,-7317,-9872,-7365,-9886],[65,-6746,-10234,-6658,-10225,-6666,-10153,-6754,-10163],[71,-7094,-10073,-7025,-10072,-7025,-10051,-7094,-10052],[80,-7093,-10114,-7027,-10113,-7027,-10076,-7093,-10077],[67,-7718,-1e4,-7661,-10059,-7610,-10009,-7668,-9951],[41,-7382,-9596,-7378,-9703,-7298,-9700,-7302,-9593],[45,-7105,-9972,-7039,-9972,-7039,-9845,-7105,-9845],[68,-6728,-10381,-6699,-10371,-6727,-10289,-6756,-10298],[78,-7160,-10071,-7150,-10158,-7092,-10151,-7101,-10065],[71,-6531,-9979,-6478,-9979,-6477,-9877,-6530,-9877],[47,-6801,-10156,-6730,-10154,-6731,-10108,-6802,-10110],[77,-6548,-10099,-6497,-10097,-6499,-10021,-6551,-10022],[83,-7541,-10215,-7474,-10169,-7500,-10132,-7567,-10178],[43,-7985,-9770,-7924,-9730,-7952,-9687,-8013,-9726],[80,-7928,-9849,-7907,-9880,-7838,-9835,-7859,-9804],[60,-7558,-9908,-7501,-9869,-7539,-9813,-7597,-9852],[66,-6642,-10094,-6564,-10092,-6565,-10053,-6643,-10055],[82,-7483,-10061,-7417,-10038,-7459,-9916,-7526,-9939],[67,-7008,-9841,-6932,-9848,-6918,-9707,-6995,-9700],[48,-7029,-9980,-6984,-9980,-6984,-9879,-7029,-9879],[70,-7400,-10039,-7337,-10017,-7398,-9843,-7461,-9865],[57,-6694,-10371,-6661,-10359,-6685,-10288,-6719,-10299],[62,-6950,-10146,-6894,-10145,-6897,-10058,-6953,-10059],[60,-6644,-10145,-6558,-10142,-6559,-10094,-6645,-10096],[43,-6975,-10300,-6930,-10285,-6971,-10163,-7016,-10178],[82,-6471,-9979,-6409,-9979,-6409,-9886,-6471,-9886],[79,-7164,-9979,-7112,-9975,-7120,-9876,-7172,-9880],[46,-6802,-10105,-6730,-10103,-6731,-10053,-6804,-10055],[71,-6550,-10176,-6487,-10174,-6489,-10120,-6551,-10122],[64,-7826,-9828,-7761,-9786,-7781,-9756,-7845,-9798],[70,-6727,-10153,-6658,-10151,-6659,-10112,-6728,-10114],[48,-6448,-10137,-6422,-10137,-6426,-10023,-6483,-10024,-6479,-10169,-6447,-10168],[74,-7785,-9946,-7738,-9995,-7583,-9885,-7621,-9834,-7667,-9852,-7735,-9898],[76,-6482,-10297,-6504,-10298,-6500,-10354,-6438,-10344,-6445,-10254,-6485,-10257],[82,-7666,-9844,-7593,-9818,-7612,-9750,-7648,-9755,-7647,-9766,-7781,-9837,-7737,-9893],[46,-7107,-9778,-7054,-9778,-7054,-9611,-7107,-9611],[191,-7864,-10502,-7822,-10474,-7913,-10380,-8424,-10581,-8375,-10703],[79,-7208,-9801,-7229,-9801,-7229,-9855,-7112,-9855,-7112,-9757,-7208,-9757],[62,-8099,-10036,-8047,-10092,-7952,-1e4,-7990,-9955,-8015,-9973,-8022,-9966,-8055,-9998,-8064,-9991],[133,7161,-4385,7085,-4403,7082,-4393,6883,-4434,6902,-4525,6873,-4531,6887,-4598,7197,-4535],[103,6751,-3468,6764,-3516,6720,-3528,6743,-3607,6845,-3578,6835,-3546,6935,-3516,6920,-3452,6869,-3464,6862,-3440],[101,6477,-4494,6481,-4508,6382,-4536,6419,-4663,6516,-4636,6520,-4653,6736,-4592,6722,-4544,6649,-4566,6616,-4456],[86,6980,-4147,6960,-4072,7046,-4051,7013,-3908,6975,-3916,6983,-3957,6860,-3985,6884,-4089,6922,-4080,6952,-4192,7035,-4174,7029,-4138],[80,6119,-3570,6163,-3573,6167,-3518,6224,-3522,6233,-3399,6121,-3391,6121,-3383,6075,-3380,6071,-3441,6048,-3440,6046,-3466,6069,-3467,6061,-3581,6107,-3584,6112,-3514,6123,-3515],[97,6341,-3664,6350,-3662,6325,-3577,6222,-3606,6232,-3640,6202,-3648,6182,-3571,6105,-3593,6113,-3622,6141,-3614,6155,-3662,6130,-3669,6148,-3731,6344,-3675],[81,7973,-3502,7987,-3539,8021,-3546,8042,-3606,8099,-3597,8086,-3524,8098,-3521,8089,-3444,8082,-3445,8071,-3388,7928,-3417,7937,-3460,7915,-3462,7919,-3502],[135,6582,-3433,6528,-3429,6530,-3407,6420,-3400,6421,-3385,6366,-3382,6360,-3480,6398,-3482,6397,-3501,6522,-3510,6524,-3485,6582,-3490,6582,-3525,6628,-3525,6628,-3493,6730,-3500,6734,-3444,6628,-3436,6628,-3400,6582,-3400],[79,7059,-4282,7064,-4310,7128,-4298,7116,-4238,7096,-4241,7090,-4206,6966,-4229,6978,-4291,6961,-4294,6966,-4323,6930,-4333,6932,-4342,6870,-4358,6878,-4390,6987,-4365,6977,-4326,7026,-4316,7021,-4289],[93,7691,-4989,7883,-4950,7854,-4812,7662,-4852],[61,6687,-3628,6733,-3616,6711,-3536,6665,-3549],[79,6339,-3577,6366,-3659,6402,-3647,6375,-3565],[43,5910,-3481,5935,-3483,5943,-3361,5918,-3360],[80,7731,-4122,7838,-4098,7828,-4057,7722,-4081],[82,5950,-3483,6034,-3489,6043,-3368,5959,-3362],[76,7867,-3630,7908,-3618,7868,-3482,7827,-3494],[75,6243,-4710,6314,-4691,6278,-4553,6207,-4571],[79,5891,-3568,6061,-3581,6065,-3524,5895,-3513],[53,6747,-4294,6812,-4276,6778,-4155,6712,-4173],[47,5786,-3432,5887,-3446,5901,-3345,5799,-3331],[70,7639,-4795,7841,-4742,7804,-4599,7601,-4652],[55,6327,-4679,6401,-4658,6365,-4533,6290,-4554],[70,6741,-4710,6778,-4700,6760,-4634,6723,-4645],[58,7741,-4245,7869,-4216,7861,-4177,7732,-4206],[73,8154,-4651,8412,-4595,8382,-4457,8123,-4512],[54,6807,-4216,6852,-4208,6829,-4090,6784,-4099],[84,5932,-3637,5942,-3656,6006,-3642,6002,-3591,5887,-3588,5903,-3636],[99,7847,-4329,7861,-4325,7838,-4242,7533,-4313,7567,-4459,7862,-4392],[47,8133,-3807,8125,-3778,8052,-3798,8084,-3916,8158,-3896,8149,-3866,8169,-3861,8152,-3801],[71,7507,-4164,7519,-4216,7500,-4219,7513,-4290,7603,-4273,7601,-4265,7716,-4239,7689,-4123],[42,5848,-3724,5864,-3778,5945,-3755,5913,-3645,5832,-3668,5839,-3692,5778,-3709,5787,-3741],[42,5721,-3548,5798,-3557,5806,-3487,5765,-3482,5775,-3404,5737,-3399],[42,6079,-3682,6072,-3661,5982,-3687,6010,-3782,6100,-3756,6096,-3739,6129,-3730,6113,-3672],[35,6444,-3665,6450,-3694,6558,-3672,6540,-3587,6432,-3610,6436,-3627,6414,-3633,6424,-3671],[67,6258,-3512,6348,-3518,6357,-3396,6322,-3393,6323,-3371,6292,-3369,6290,-3391,6267,-3389],[83,-9215,-9252,-9134,-9251,-9135,-9207,-9216,-9208],[53,-6778,-9795,-6685,-9797,-6683,-9713,-6776,-9710],[68,-7235,-9293,-7180,-9293,-7180,-9244,-7235,-9245],[64,-8890,-9178,-8831,-9212,-8796,-9151,-8854,-9117],[42,-6774,-9692,-6701,-9694,-6700,-9636,-6772,-9634],[50,-7602,-9247,-7602,-9140,-7651,-9140,-7651,-9247],[67,-6824,-9760,-6795,-9761,-6791,-9630,-6820,-9629],[69,-9089,-9308,-8981,-9306,-8984,-9178,-9092,-9180],[53,-7226,-9355,-7184,-9354,-7184,-9302,-7226,-9303],[43,-9290,-9334,-9219,-9332,-9221,-9220,-9293,-9222],[72,-7670,-9354,-7623,-9354,-7623,-9248,-7671,-9248],[59,-6718,-9994,-6677,-9993,-6681,-9808,-6722,-9809],[80,-7599,-9250,-7555,-9250,-7556,-9144,-7599,-9144],[80,-9224,-9204,-9134,-9202,-9136,-9111,-9226,-9113],[47,-9371,-9327,-9310,-9326,-9312,-9245,-9373,-9247],[77,-8969,-9286,-8855,-9283,-8831,-9242,-8857,-9199,-8971,-9201],[70,-7725,-9148,-7725,-9232,-7680,-9231,-7680,-9203,-7667,-9203,-7668,-9146],[71,-8116,-9373,-8059,-9365,-8069,-9246,-8117,-9252,-8113,-9279,-8127,-9281],[99,10226,-939,10360,-839,10323,-785,10342,-775,10311,-734,10246,-771,10238,-764,10180,-807,10187,-820,10154,-827,10164,-862,10211,-860],[71,10401,-873,10336,-912,10356,-944,10265,-998,10286,-1033,10377,-978,10380,-983,10445,-944],[81,10638,-873,10588,-787,10617,-778,10608,-742,10659,-729,10628,-616,10535,-634,10512,-667,10540,-731,10527,-741,10551,-790,10539,-806,10607,-893],[110,10187,-1470,10209,-1505,10316,-1440,10265,-1358,10165,-1420,10158,-1409,10050,-1476,10111,-1575,10160,-1544,10122,-1484,10138,-1475,10149,-1493],[112,9902,-1268,10026,-1185,9948,-1070,9825,-1153],[54,10106,-255,10151,-277,10166,-247,10121,-225],[75,10227,-293,10249,-307,10326,-307,10243,-271],[55,10165,-273,10217,-298,10233,-266,10181,-240],[53,10268,-980,10331,-942,10305,-899,10241,-937],[78,10351,-1146,10477,-1070,10457,-1037,10331,-1114],[78,10065,-1458,10248,-1341,10186,-1245,9977,-1379,10027,-1457,10053,-1441],[66,10438,-1015,10462,-1001,10443,-970,10289,-1064,10317,-1108,10447,-1030],[41,10026,-1102,9994,-1055,9964,-1076,10022,-1163,10031,-1157,10043,-1175,10113,-1127,10074,-1069],[103,9963,-1370,10019,-1332,9991,-1291,10021,-1272,10040,-1301,10171,-1214,10121,-1140,9905,-1284],[86,7367,-1304,7437,-1505,7642,-1440,7604,-1324,7561,-1339,7527,-1245],[74,8115,-1065,8284,-1007,8261,-942,8232,-952,8134,-646,7995,-690],[114,7957,-1741,8173,-1282,8201,-1295,8226,-1245,8061,-1166,7797,-1728,7962,-1808,7991,-1760],[76,5782,-1507,6076,-1603,6037,-1422,5989,-1438,5833,-1382],[184,7971,-2071,7968,-2060,8e3,-2044,7975,-1990,8013,-1977,8007,-1923,7970,-1819,7845,-1863,7838,-1839,7712,-1884,7672,-1877,7640,-1923,7645,-1934,7635,-1975,7656,-1991,7723,-2160],[116,6333,-2682,6516,-2644,6447,-2421,6339,-2455,6308,-2357,6260,-2371],[199,5498,-2430,5570,-2434,5732,-2511,5744,-2501,5794,-2532,6099,-2620,6106,-2665,6263,-2653,6239,-2302,5945,-2329,5933,-2244,5872,-2192,5770,-2184,5754,-2025,5733,-2023,5743,-1921,5724,-1859,5701,-1874,5627,-1851],[62,8626,-1228,8709,-1278,8774,-1171,8691,-1121],[55,7420,-2370,7469,-2357,7457,-2310,7408,-2323],[73,7350,-2555,7437,-2531,7414,-2448,7328,-2472],[67,7681,-2375,7727,-2353,7655,-2202,7608,-2224],[51,7323,-2438,7401,-2421,7391,-2374,7313,-2390],[131,7995,-669,8148,-617,8004,-211,7874,-168,7825,-175],[73,7663,-2175,7711,-2155,7639,-1984,7590,-2005],[103,6137,-2201,6207,-2188,6108,-1725,6048,-1738],[41,8577,-1526,8652,-1588,8696,-1535,8596,-1452,8523,-1542,8548,-1562],[108,5340,-2293,5386,-2309,5413,-2232,5398,-2227,5443,-2110,5332,-2069,5336,-2058,5348,-2062,5363,-2024,5293,-1998,5278,-2036,5288,-2040,5269,-2089,5156,-2060,5134,-2144,5170,-2154,5145,-2227,5285,-2274,5278,-2294,5333,-2313],[59,4529,-643,4640,-632,4626,-605,4484,-614,4486,-646,4500,-645,4498,-700,4648,-690,4645,-646,4529,-654],[84,4831,-1998,4905,-2024,4890,-2071,4974,-2097,4988,-2054,5059,-2080,5109,-1944,5032,-1916,5051,-1855,4967,-1828,4948,-1886,4880,-1862],[81,4579,-1189,4578,-1179,4553,-1183,4549,-1170,4506,-1170,4509,-1237,4548,-1276,4559,-1276,4561,-1307,4610,-1304,4608,-1267,4684,-1263,4682,-1218,4606,-1222,4604,-1193],[120,4640,-1116,4705,-1113,4700,-1007,4707,-1006,4704,-951,4614,-956,4617,-1012,4635,-1010,4637,-1051,4606,-1053,4603,-1019,4489,-1026,4492,-1076,4561,-1071,4566,-1170,4612,-1168,4607,-1066,4638,-1064],[118,5589,-889,5773,-843,5738,-707,5554,-753],[77,4435,-707,4478,-707,4460,-610,4426,-611],[35,4812,-2172,5060,-2260,5093,-2169,4845,-2080],[47,5119,-1857,5185,-1880,5200,-1840,5134,-1816],[84,5076,-2050,5132,-2068,5188,-1890,5133,-1873],[62,4443,-606,4540,-597,4536,-562,4439,-572],[49,5457,-1666,5406,-1652,5395,-1695,5356,-1681,5341,-1721,5431,-1753],[151,2297,-1231,2248,-1084,2101,-1131,2150,-1280,2093,-1299,2185,-1568,2396,-1497,2304,-1228],[110,2185,-1571,2196,-1602,2242,-1587,2265,-1654,2437,-1599,2401,-1500],[152,1416,-163,1433,-212,1277,-266,1308,-356,1349,-342,1362,-379,2027,-152,1965,25],[102,-7729,-9650,-7733,-9719,-7717,-9746,-7584,-9747,-7584,-9692,-7568,-9675,-7570,-9599,-7601,-9597,-7601,-9582,-7677,-9582],[65,-7601,-10008,-7576,-9992,-7619,-9926,-7644,-9942],[74,-6967,-9299,-7004,-9319,-6977,-9371,-6940,-9351],[50,-6657,-9761,-6591,-9761,-6591,-9641,-6657,-9641],[80,-7935,-9351,-7856,-9343,-7875,-9163,-7954,-9171],[59,-7274,-10103,-7258,-10221,-7228,-10217,-7244,-10099],[70,-7322,-9222,-7272,-9222,-7273,-9142,-7322,-9142],[63,-7987,-9304,-7953,-9297,-7970,-9200,-8005,-9206],[75,-7357,-9171,-7324,-9171,-7324,-9115,-7357,-9115],[51,-8054,-9183,-8041,-9300,-8e3,-9295,-8013,-9179],[83,-6657,-9990,-6536,-9989,-6538,-9786,-6659,-9787],[46,-6478,-9842,-6423,-9851,-6407,-9755,-6462,-9746],[49,-7573,-9997,-7526,-9967,-7573,-9895,-7619,-9924],[69,-7113,-9233,-7067,-9233,-7068,-9140,-7114,-9141],[69,-7584,-10093,-7538,-10077,-7558,-10019,-7605,-10035],[76,-7408,-10133,-7345,-10213,-7275,-10167,-7285,-10118,-7297,-10103,-7293,-10081,-7377,-10100,-7377,-10115],[50,6360,1753,6306,1899,6266,1885,6302,1786,6257,1772,6272,1724],[83,8522,2451,8649,2491,8637,2531,8510,2492],[60,8510,2492,8617,2525,8602,2571,8495,2538],[117,7803,2440,8167,2567,8138,2648,7775,2520],[72,8534,2415,8697,2466,8685,2502,8522,2451],[119,7838,-122,8063,-210,8184,92,8217,79,8300,288,8080,375,8012,203,7974,218],[200,8033,1748,7955,1964,7826,1921,7604,2483,7346,2384,7563,1827,7465,1788,7543,1573],[46,8318,831,8286,834,8270,691,8310,686,8310,678,8367,675,8376,849,8319,852],[78,2478,259,2458,309,2446,304,2461,266,2351,228,2312,357,2391,389,2394,380,2431,393,2419,426,2382,413,2389,396,2377,391,2320,548,2209,508,2265,354,2205,337,2250,186],[60,2551,2604,2659,2642,2640,2697,2531,2659],[59,2699,1482,2732,1494,2641,1734,2611,1722],[140,1144,-76,1192,-217,1723,-40,1676,100,1646,91,1623,159,1271,42,1229,-48],[55,2192,2710,2276,2739,2259,2788,2175,2759],[70,2512,2713,2621,2752,2601,2816,2490,2777],[43,2531,2659,2640,2697,2621,2752,2512,2713],[66,2569,2554,2675,2592,2659,2642,2551,2604],[67,2283,2348,2289,2331,2357,2354,2351,2370,2382,2380,2309,2606,2182,2565,2255,2340],[61,-5071,-9918,-4929,-9918,-4929,-9784,-5071,-9784],[50,-5172,-9904,-5172,-9819,-5261,-9824,-5323,-9804,-5393,-9869,-5315,-9899],[55,-5826,-10515,-5784,-10515,-5784,-10399,-5826,-10399],[43,-4862,-9841,-4825,-9839,-4831,-9718,-4868,-9720],[81,-5130,-10085,-5048,-10085,-5048,-9985,-5130,-9985],[80,-4694,-9901,-4650,-9901,-4650,-9709,-4694,-9709],[58,-4914,-9850,-4864,-9848,-4871,-9717,-4921,-9719],[61,-5969,-10433,-5888,-10432,-5888,-10385,-5969,-10385],[76,-5879,-10514,-5834,-10514,-5834,-10426,-5879,-10426],[41,-4788,-10016,-4726,-10016,-4726,-9918,-4788,-9918],[80,-4764,-9810,-4721,-9810,-4721,-9716,-4764,-9716],[70,-4643,-9908,-4600,-9908,-4600,-9699,-4643,-9699],[132,-5990,-10264,-5770,-10263,-5770,-10167,-5990,-10168],[72,-4764,-9897,-4698,-9897,-4698,-9846,-4764,-9846],[65,-4822,-9862,-4773,-9859,-4781,-9719,-4829,-9721],[76,-5182,-10335,-5141,-10335,-5140,-10236,-5181,-10236],[53,-5138,-9922,-5138,-9958,-5090,-9958,-5090,-9985,-5054,-9985,-5054,-9922],[52,-5259,-9811,-5161,-9811,-5161,-9824,-5084,-9824,-5084,-9736,-5259,-9737],[120,-6125,-10790,-6218,-10769,-6271,-10768,-6280,-10790,-6278,-10962,-6134,-10961,-6134,-10889,-6125,-10889],[74,1907,4368,1972,4391,1975,4381,2112,4430,2086,4503,1849,4415,1863,4374,1900,4388],[55,2358,5068,2428,5097,2379,5215,2308,5186],[61,1457,4965,1526,4992,1470,5133,1401,5106],[56,1670,4954,1790,5001,1771,5049,1651,5002],[44,1647,4667,1703,4689,1679,4749,1623,4727],[68,-98,4283,-61,4280,-51,4403,-88,4405],[68,1536,5009,1620,5037,1584,5142,1500,5114],[62,1542,5182,1624,5214,1608,5255,1525,5223],[87,2236,5325,2413,5390,2371,5502,2195,5437],[61,2162,4185,2257,4219,2196,4389,2101,4356],[53,2428,5097,2529,5138,2479,5256,2379,5215],[52,1466,5162,1531,5187,1517,5221,1452,5195],[91,1734,4706,1927,4782,1848,4982,1654,4906],[56,1637,5209,1718,5241,1699,5288,1618,5257],[46,2016,4330,2151,4378,2133,4430,1998,4382],[42,2529,5138,2553,5132,2566,5194,2530,5281,2479,5256],[82,2410,4896,2517,4934,2500,4982,2393,4945],[88,2675,5451,2529,5398,2559,5316,2608,5334,2702,5109,2798,5149],[77,2509,5399,2586,5428,2563,5493,2410,5438,2430,5385,2504,5412],[76,2010,4195,1974,4295,1899,4268,1962,4092,2005,4107,2013,4084,2059,4100,2024,4199],[68,2071,4103,2287,4180,2276,4210,2163,4170,2127,4271,2021,4234],[82,1737,5196,1728,5219,1585,5164,1638,5027,1782,5082,1774,5101,1794,5108,1757,5204],[48,1511,4914,1648,4968,1637,4994,1476,4933,1483,4918,1506,4927],[77,-1229,3055,-1060,3049,-1059,3094,-1228,3100],[74,-865,4177,-800,4181,-803,4238,-868,4235],[75,-1486,2933,-1372,2952,-1377,2978,-1490,2959],[51,-1502,5611,-1343,5629,-1353,5718,-1527,5700],[80,-979,4157,-875,4175,-885,4233,-989,4215],[77,-1355,5797,-1249,5851,-1259,5898,-1362,5870],[44,-580,6068,-647,6066,-646,6029,-708,6028,-707,5988,-577,5992],[79,369,10183,515,10235,498,10283,352,10231],[111,731,10039,666,10209,521,10149,590,9959],[91,571,9964,556,10023,501,10157,372,10105,435,9980],[73,9421,333,9372,371,9342,334,9331,333,9332,324,9322,335,9285,299,9326,257,9362,291,9390,294],[128,10377,127,10546,136,10542,212,10564,213,10554,387,10478,382,10480,317,10479,336,10310,325,10319,176,10374,180],[118,10268,714,10283,715,10294,590,10280,589,10284,535,10492,552,10488,595,10552,601,10539,745,10488,740,10485,772,10265,751],[51,10101,443,10250,444,10250,501,10101,499],[65,10423,414,10507,418,10505,455,10421,450],[72,10180,360,10268,365,10264,430,10176,425],[72,10675,398,10737,401,10732,480,10671,477],[83,10400,375,10398,413,10306,444,10276,402,10345,377],[87,2732,6846,2772,6863,2761,6889,2853,6927,2779,7104,2621,7039,2648,6974,2712,7001,2742,6929,2704,6913],[134,2622,6183,2673,6072,2983,6211,2932,6322],[72,2726,6049,2689,6033,2710,5988,2746,6004,2759,5975,2936,6054,2890,6155,2713,6076],[64,-2014,579,-2003,489,-1960,494,-1970,584],[210,-1078,6995,-805,7071,-918,7472,-1191,7396],[66,-3087,-6893,-3084,-6949,-3008,-6944,-3011,-6888,-3003,-6887,-3012,-6763,-3148,-6772,-3156,-6781,-3144,-6950,-3100,-6947,-3104,-6894],[109,-2394,-7047,-2273,-7013,-2372,-6672,-2493,-6707],[89,-3167,-7261,-3090,-7239,-3161,-6995,-3048,-6987,-3050,-6955,-3169,-6963,-3199,-6863,-3276,-6885],[88,-4906,-8119,-4852,-8019,-5220,-7955,-5222,-7970,-5169,-7985,-5197,-8076],[35,-3510,-6457,-3358,-6466,-3413,-6295,-3478,-6317,-3651,-6206,-3706,-6306,-3716,-6367,-3690,-6424,-3640,-6453,-3514,-6477],[72,-4616,-7525,-4588,-7538,-4546,-7455,-4592,-7436,-4614,-7460,-4842,-7416,-4851,-7479],[209,-5078,-6638,-4721,-6714,-4719,-6697,-4561,-6739,-4558,-6725,-4486,-6743,-4459,-6591,-4723,-6541,-4716,-6499,-5046,-6441],[70,-4729,-7253,-4690,-7151,-4638,-7169,-4627,-7137,-4807,-7058,-4868,-7196],[85,-4729,-7253,-4508,-7351,-4434,-7217,-4627,-7137,-4638,-7169,-4690,-7151],[43,-4146,-7596,-4070,-7615,-4040,-7494,-4117,-7477],[64,-4355,-7664,-4250,-7688,-4244,-7666,-4152,-7692,-4133,-7606,-4295,-7563],[149,-3870,-6703,-3798,-6744,-3803,-6755,-3310,-7024,-3242,-7003,-3293,-6821,-3319,-6827,-3345,-6734,-3380,-6740,-3418,-6661,-3408,-6661,-3409,-6650,-3788,-6610,-3838,-6644],[67,-4198,-7450,-4134,-7342,-4206,-7301,-4268,-7415],[85,-5179,-7962,-4852,-8019,-4835,-7985,-5202,-7925,-5205,-7944,-5176,-7948],[119,-3560,-7155,-3835,-7006,-3919,-7153,-3645,-7305],[35,-4143,-7465,-4091,-7366,-4134,-7342,-4198,-7450],[103,-5184,-7716,-5096,-7725,-5022,-7423,-5098,-7407],[53,-4864,-7613,-4680,-7646,-4656,-7662,-4622,-7602,-4644,-7586,-4852,-7548],[109,-3976,-7385,-3878,-7205,-4041,-7116,-4050,-7133,-4128,-7091,-4170,-7181,-4150,-7191,-4195,-7269],[70,-5004,-7507,-4919,-7515,-4920,-7531,-4860,-7539,-4842,-7416,-4979,-7402],[99,-4435,-6276,-4278,-6306,-4214,-5996,-4380,-5990],[48,-5021,-7596,-4864,-7613,-4851,-7543,-5004,-7525],[52,-4832,-7552,-4644,-7586,-4622,-7602,-4588,-7538,-4616,-7525,-4819,-7484],[210,-4889,-7676,-4712,-7710,-4686,-7723,-4656,-7662,-4680,-7646,-4879,-7612],[86,-4139,-6403,-3991,-6430,-3973,-6339,-4085,-6318,-4079,-6286,-4266,-6247,-4281,-6320,-4131,-6351],[93,-4266,-6247,-3953,-6311,-3925,-6153,-4235,-6098],[121,-4146,-7596,-4117,-7477,-4222,-7449,-4273,-7425,-4326,-7524,-4311,-7553],[181,-4581,-7935,-4075,-8053,-3879,-8028,-3909,-7846,-3856,-7836,-3871,-7698,-3958,-7676,-3965,-7706,-4074,-7680,-4065,-7649,-4138,-7630,-4152,-7692,-4244,-7666,-4250,-7688,-4355,-7664,-4406,-7741,-4443,-7734,-4475,-7768,-4494,-7766],[116,-3559,-7123,-3454,-7178,-3449,-7169,-3306,-7249,-3257,-7240,-3246,-7284,-3167,-7261,-3242,-7003,-3310,-7024,-3831,-6740,-3951,-6943,-3572,-7149],[84,-3318,-6730,-3319,-6659,-3409,-6650,-3408,-6661,-3418,-6661,-3380,-6740],[218,-4986,-8240,-4940,-8153,-5032,-8132,-5023,-8105,-5197,-8076,-5169,-7985,-5903,-7786,-5932,-7944],[127,5331,-3285,5357,-3290,5368,-3235,5412,-3242,5409,-3259,5462,-3267,5477,-3183,5382,-3167,5384,-3158,5258,-3132,5231,-3265,5265,-3272,5254,-3327,5320,-3340],[58,5412,-3339,5306,-3363,5311,-3386,5265,-3397,5283,-3473,5329,-3462,5332,-3478,5371,-3469,5373,-3480,5433,-3467,5431,-3456,5438,-3454],[77,5696,-3412,5713,-3416,5731,-3344,5716,-3341,5726,-3303,5692,-3294,5681,-3332,5691,-3293,5604,-3271,5594,-3311,5574,-3306,5556,-3378,5575,-3383,5565,-3421,5652,-3443,5655,-3431,5688,-3441],[79,4441,-4238,4542,-4215,4525,-4142,4424,-4165],[48,5435,-3648,5562,-3620,5553,-3581,5426,-3610],[49,4417,-3580,4645,-3529,4632,-3473,4404,-3525],[57,5435,-3648,5417,-3577,5390,-3583,5382,-3546,5313,-3561,5322,-3598,5314,-3600,5330,-3671],[80,5501,-3533,5526,-3528,5509,-3454,5377,-3484,5394,-3557,5419,-3552,5432,-3607,5514,-3589],[67,4420,-3677,4499,-3659,4492,-3629,4632,-3598,4624,-3561,4405,-3613],[70,-6762,-8360,-6762,-8850,-6669,-8850,-6669,-8222,-6762,-8222,-6762,-8268,-6869,-8268,-6869,-8360],[52,-8477,-8794,-8529,-8809,-8506,-8891,-8560,-8906,-8552,-8937,-8414,-8902,-8453,-8763,-8484,-8772],[44,-7873,-6433,-7805,-6406,-7821,-6365,-7889,-6392],[74,-7702,-8903,-7653,-8896,-7666,-8813,-7715,-8820],[50,-8145,-9012,-8089,-9e3,-8114,-8892,-8169,-8904],[56,-7605,-9076,-7544,-9075,-7545,-8948,-7607,-8949],[42,-7647,-6575,-7606,-6558,-7636,-6487,-7677,-6504],[67,-7334,-6364,-7266,-6334,-7284,-6295,-7351,-6325],[67,-8120,-8697,-8049,-8678,-8080,-8565,-8151,-8584],[57,-7934,-8967,-7879,-8960,-7894,-8848,-7949,-8856],[59,-8625,-8339,-8602,-8332,-8621,-8260,-8645,-8266],[70,-7932,-6635,-7878,-6614,-7920,-6510,-7973,-6531],[45,-8345,-8385,-8296,-8372,-8317,-8292,-8367,-8305],[78,-8540,-8168,-8454,-8140,-8484,-8050,-8569,-8078],[59,-7425,-9086,-7357,-9084,-7358,-9021,-7426,-9022],[40,-8397,-8189,-8313,-8167,-8327,-8115,-8411,-8137],[82,-7184,-8863,-7162,-8859,-7185,-8727,-7207,-8731],[74,-7764,-6739,-7613,-6680,-7637,-6620,-7788,-6679],[46,-7642,-8853,-7606,-8848,-7613,-8789,-7649,-8794],[70,-8490,-9072,-8380,-9036,-8401,-8973,-8511,-9009],[47,-8124,-8190,-8057,-8169,-8085,-8080,-8152,-8101],[41,-8414,-8756,-8301,-8719,-8329,-8634,-8442,-8671],[76,-8295,-8371,-8258,-8361,-8278,-8289,-8314,-8299],[61,-8603,-8324,-8548,-8309,-8566,-8242,-8621,-8256],[114,-7034,-8892,-6896,-8892,-6896,-8506,-7034,-8506],[182,-7513,-7868,-7368,-8258,-7009,-8127,-7154,-7737],[54,-7269,-6484,-7186,-6450,-7219,-6371,-7302,-6406],[73,-8539,-8311,-8409,-8276,-8427,-8208,-8557,-8243],[50,-7304,-8925,-7270,-8924,-7272,-8870,-7307,-8871],[45,-7629,-8928,-7593,-8926,-7597,-8859,-7634,-8861],[59,-8123,-8381,-8075,-8368,-8111,-8236,-8159,-8249],[42,-9349,-8030,-9258,-7999,-9288,-7911,-9379,-7942],[51,-7150,-8508,-7123,-8580,-7044,-8551,-7070,-8479],[73,-8360,-9067,-8308,-9051,-8339,-8952,-8391,-8968],[52,-8194,-8076,-8149,-8064,-8163,-8011,-8208,-8022],[75,-7389,-8912,-7324,-8908,-7334,-8764,-7399,-8768],[65,-8233,-8394,-8178,-8379,-8211,-8259,-8266,-8274],[72,-8606,-8560,-8559,-8545,-8571,-8509,-8664,-8536,-8636,-8630,-8589,-8616],[56,-8610,-8249,-8558,-8235,-8569,-8193,-8621,-8207],[65,-7235,-9061,-7167,-9058,-7173,-8940,-7241,-8943],[58,-7702,-6230,-7575,-6163,-7592,-6131,-7719,-6198],[43,-7289,-6197,-7198,-6148,-7223,-6103,-7314,-6152],[79,-8555,-8239,-8430,-8207,-8445,-8152,-8569,-8185],[52,-7900,-6388,-7839,-6365,-7883,-6253,-7944,-6277],[61,-7809,-8978,-7715,-8964,-7728,-8805,-7837,-8824],[50,-7503,-9064,-7443,-9063,-7444,-8972,-7504,-8973],[51,-9395,-8149,-9324,-8127,-9354,-8030,-9425,-8052],[74,-8176,-8378,-8141,-8369,-8170,-8261,-8206,-8271],[62,-8294,-9034,-8245,-9018,-8280,-8914,-8329,-8930],[63,-7999,-8956,-7949,-8948,-7963,-8875,-8012,-8884],[59,-8221,-8017,-8177,-8006,-8190,-7957,-8234,-7969],[72,-8141,-8521,-8091,-8508,-8124,-8386,-8174,-8399],[63,-8660,-8347,-8637,-8340,-8656,-8268,-8679,-8274],[77,-8677,-8212,-8633,-8196,-8663,-8114,-8708,-8130],[69,-7150,-9057,-7085,-9053,-7092,-8940,-7156,-8943],[61,-7199,-6315,-7119,-6277,-7147,-6218,-7227,-6256],[46,-8382,-8249,-8298,-8227,-8312,-8171,-8397,-8193],[65,-7253,-6231,-7179,-6191,-7197,-6157,-7271,-6197],[47,-8560,-8806,-8514,-8788,-8522,-8768,-8494,-8758,-8518,-8696,-8592,-8725],[113,-8190,-8902,-8248,-8920,-8213,-9032,-8370,-9080,-8333,-9200,-8119,-9134],[76,-9183,-8558,-9154,-8546,-9170,-8508,-9126,-8490,-9170,-8387,-9243,-8417],[93,-7705,-7477,-7732,-7487,-7537,-7983,-7493,-7966,-7584,-7736,-7526,-7714,-7636,-7434,-7711,-7463],[81,-3358,-6466,-3232,-6473,-3301,-6254,-3413,-6295],[87,-2188,-6012,-2200,-6018,-2244,-5939,-2298,-5969,-2258,-6042,-2266,-6046,-2208,-6161,-2162,-6139,-2218,-6028,-2202,-6020,-2140,-6143,-2054,-6100,-2157,-5892,-2232,-5933],[79,-2826,-5975,-2796,-6084,-2749,-6072,-2780,-5962],[72,-2957,-6152,-2886,-6132,-2921,-6005,-2993,-6025],[61,-2715,-5996,-2650,-5964,-2688,-5889,-2753,-5921],[181,-1074,-6108,-890,-6068,-996,-5585,-1180,-5625],[69,-2696,-6126,-2663,-6111,-2752,-5927,-2784,-5942],[105,-3193,-5505,-2736,-5777,-2631,-5606,-3093,-5330],[42,-3322,-4830,-3176,-4916,-3141,-4860,-3203,-4821,-3173,-4767,-3259,-4719],[144,-898,-4882,-277,-4659,-399,-4326,-1020,-4549],[81,-2883,-6124,-2815,-6105,-2847,-5991,-2914,-6010],[126,-3234,-6026,-3164,-5925,-3357,-5787,-3421,-5881],[66,-2214,-5788,-2295,-5694,-2418,-5768,-2353,-5871,-2363,-5876,-2317,-5951,-2173,-5864],[105,-1080,-4980,-1018,-4946,-1025,-4933,-971,-4906,-1127,-4596,-1254,-4664],[69,-7885,-8688,-7820,-8677,-7830,-8620,-7895,-8631],[45,-7976,-8473,-7930,-8458,-7956,-8375,-8003,-8389],[75,-9418,-8361,-9356,-8343,-9416,-8150,-9477,-8169],[79,-7547,-6493,-7460,-6458,-7477,-6416,-7564,-6450],[41,-7541,-8864,-7498,-8862,-7514,-8785,-7557,-8787],[67,-7755,-8582,-7701,-8562,-7740,-8456,-7794,-8476],[74,-7875,-6847,-7819,-6829,-7855,-6720,-7911,-6739],[48,-7242,-8812,-7203,-8806,-7210,-8765,-7250,-8771],[71,-8041,-8494,-7978,-8474,-8007,-8384,-8070,-8404],[84,-8257,-8547,-8201,-8532,-8211,-8494,-8267,-8509],[51,-7389,-6268,-7353,-6251,-7388,-6176,-7425,-6193],[60,-7338,-9063,-7292,-9061,-7297,-8938,-7343,-8940],[69,-7732,-8749,-7670,-8739,-7696,-8577,-7758,-8586],[50,-7539,-8936,-7495,-8933,-7498,-8862,-7541,-8864],[61,-7595,-8718,-7527,-8715,-7532,-8599,-7600,-8601],[50,-8263,-8505,-8215,-8492,-8225,-8456,-8273,-8469],[54,-7288,-9063,-7241,-9061,-7246,-8952,-7293,-8954],[82,-7224,-8885,-7184,-8879,-7192,-8837,-7231,-8844],[83,-9367,-8270,-9294,-8248,-9329,-8134,-9402,-8157],[73,-8402,-8583,-8305,-8552,-8340,-8441,-8437,-8471],[54,-8778,-9158,-8751,-9100,-8802,-8999,-8870,-9033,-8818,-9135],[48,-7359,-8971,-7409,-8971,-7409,-8989,-7426,-8989,-7425,-9012,-7359,-9011],[123,-3478,-6317,-3324,-6264,-3340,-6223,-3346,-6226,-3357,-6193,-3419,-6142,-3414,-6135,-3552,-6041,-3651,-6206],[66,-3232,-6474,-3180,-6475,-3212,-6367,-3157,-6352,-3200,-6217,-3301,-6254],[125,-3332,-6208,-3311,-6184,-3245,-6235,-3133,-6191,-3186,-6060,-3241,-6083,-3258,-6055,-3331,-5995,-3310,-5967,-3427,-5877,-3516,-6025,-3461,-6064,-3475,-6087],[84,-3180,-6487,-3125,-6495,-3130,-6428,-3157,-6352,-3212,-6367],[59,-3124,-6506,-3058,-6499,-3127,-6299,-3169,-6315,-3130,-6428],[152,-2784,-6524,-2490,-6497,-2528,-6362,-2632,-6193,-2865,-6266],[50,-3293,-6821,-3286,-6848,-3221,-6766,-3225,-6671,-3319,-6659,-3318,-6730,-3345,-6734,-3319,-6827],[68,-7297,-8661,-7242,-8647,-7267,-8544,-7322,-8557],[79,-7784,-6667,-7630,-6607,-7641,-6580,-7795,-6640],[77,-8634,-8492,-8599,-8481,-8613,-8437,-8648,-8448],[47,-8090,-8827,-8019,-8803,-8056,-8700,-8126,-8725],[61,-7500,-6614,-7458,-6596,-7479,-6548,-7521,-6566],[75,-8421,-8450,-8339,-8424,-8371,-8322,-8454,-8348],[66,-7484,-6394,-7442,-6377,-7458,-6335,-7501,-6351],[44,-7661,-8465,-7624,-8581,-7587,-8570,-7624,-8453],[62,-8534,-8620,-8492,-8607,-8527,-8496,-8569,-8509],[42,-8737,-8471,-8704,-8461,-8719,-8411,-8753,-8421],[41,-7462,-6444,-7421,-6428,-7437,-6387,-7479,-6403],[67,-8570,-8488,-8517,-8472,-8553,-8357,-8606,-8374],[95,-2565,2422,-2366,2484,-2383,2554,-2524,2507,-2549,2789,-2598,2787],[105,-4860,-7198,-4931,-7379,-4611,-7415,-4569,-7320],[105,-1807,-6904,-878,-6680,-986,-6237,-1915,-6460],[70,-7974,-6513,-7920,-6490,-7979,-6351,-8033,-6374],[70,-3135,-5947,-3030,-6213,-2974,-6195,-3034,-6045,-3015,-5956,-3092,-5818,-3303,-5676,-3371,-5776],[35,-3645,-7305,-3865,-7183,-3963,-7362,-3915,-7388,-3906,-7373,-3880,-7388,-3866,-7361,-3784,-7396,-3762,-7359,-3696,-7394],[80,-5294,-7613,-5161,-7621,-5160,-7595,-5293,-7588],[78,-5237,-7778,-5176,-7789,-5168,-7745,-5229,-7734],[60,-5453,-7378,-5348,-7380,-5347,-7339,-5452,-7337],[82,-5227,-7267,-5164,-7268,-5164,-7240,-5226,-7239],[52,-5188,-7354,-5094,-7375,-5081,-7319,-5176,-7299],[49,-3633,-7783,-3581,-7778,-3589,-7695,-3641,-7700],[51,-5472,-7531,-5379,-7536,-5378,-7502,-5471,-7497],[55,-5453,-7419,-5334,-7421,-5333,-7381,-5453,-7379],[60,-5047,-7167,-5129,-7147,-5138,-7184,-5056,-7205],[74,-5211,-7455,-5122,-7471,-5108,-7396,-5197,-7380],[83,-3887,-8196,-3823,-8189,-3834,-8092,-3898,-8100],[66,-4613,-7996,-4587,-8009,-4128,-8113,-4114,-8044,-4581,-7935],[67,-3726,-7672,-3671,-7667,-3682,-7552,-3737,-7557],[60,-3882,-8360,-3831,-8354,-3849,-8221,-3894,-8227],[68,-5300,-7576,-5152,-7584,-5149,-7533,-5297,-7525],[76,-5306,-7761,-5262,-7770,-5246,-7699,-5291,-7689],[76,-3789,-7678,-3729,-7672,-3742,-7531,-3802,-7537],[52,-4054,-7584,-3930,-7616,-3906,-7527,-4030,-7494],[59,-5225,-7349,-5188,-7354,-5180,-7287,-5217,-7283],[60,-3686,-7800,-3655,-7797,-3663,-7710,-3694,-7713],[46,-4264,-8225,-4142,-8254,-4139,-8239,-4097,-8248,-4100,-8193,-4248,-8157],[83,-5280,-7446,-5230,-7448,-5228,-7414,-5278,-7412],[61,-5278,-7411,-5230,-7413,-5228,-7372,-5275,-7369],[72,-6478,-7938,-6334,-7935,-6338,-7751,-6482,-7754],[65,-4988,-6937,-4976,-6878,-5110,-6850,-5123,-6909],[43,-5082,-7312,-5059,-7223,-5133,-7205,-5155,-7293],[62,-5545,-7756,-5459,-7761,-5456,-7703,-5541,-7698],[79,-4e3,-8179,-3918,-8168,-3927,-8104,-4008,-8115],[63,-5472,-7496,-5367,-7498,-5367,-7462,-5472,-7461],[46,-4074,-7680,-3965,-7706,-3954,-7655,-4060,-7628],[54,-5076,-7373,-5015,-7386,-4993,-7283,-5053,-7270],[81,-5291,-7689,-5231,-7692,-5228,-7636,-5287,-7633],[46,-3670,-7666,-3614,-7661,-3625,-7545,-3680,-7550],[63,-5017,-7057,-5004,-7003,-5131,-6972,-5144,-7025],[53,-3799,-7998,-3707,-7988,-3724,-7829,-3817,-7840],[65,-3837,-7681,-3792,-7677,-3806,-7540,-3826,-7542,-3841,-7585],[76,-5002,-7e3,-4989,-6947,-5120,-6916,-5133,-6969],[56,-5455,-7456,-5346,-7458,-5345,-7421,-5454,-7419],[50,-5508,-7685,-5332,-7695,-5326,-7601,-5502,-7591],[65,-5332,-7093,-5192,-7111,-5187,-7075,-5327,-7056],[41,-5019,-7057,-5107,-7035,-5121,-7093,-5033,-7115],[47,-3991,-8242,-3909,-8231,-3918,-8168,-4e3,-8179],[43,-5033,-7116,-5159,-7085,-5172,-7136,-5045,-7167],[59,-3691,-7975,-3635,-7970,-3649,-7814,-3705,-7819],[77,-5546,-7868,-5386,-7911,-5374,-7869,-5535,-7826],[68,-5292,-7507,-5134,-7527,-5128,-7481,-5286,-7461],[56,-3866,-8012,-3815,-8006,-3831,-7878,-3883,-7885],[35,-4143,-7465,-3995,-7498,-3961,-7429,-4087,-7361],[73,-5006,-7090,-4951,-7104,-4946,-7087,-4882,-7103,-4874,-7068,-4938,-7052,-4917,-6968,-4971,-6955],[133,-4423,-7117,-4396,-7056,-4805,-6976,-4833,-7045,-4448,-7211,-4401,-7128],[35,-3689,-4957,-3766,-5096,-3682,-5142,-3614,-5015,-3565,-5040,-3505,-4930,-3550,-4905,-3469,-4768,-3587,-4700,-3665,-4838,-3928,-4688,-3987,-4789],[105,-5726,-5304,-5684,-5281,-5705,-5243,-5747,-5266],[72,-3889,-5058,-3791,-5114,-3705,-4962,-3803,-4907],[44,-4785,-4770,-4754,-4761,-4782,-4654,-4813,-4662],[62,-4455,-5040,-4377,-5020,-4391,-4967,-4469,-4988],[79,-3708,-5542,-3543,-5641,-3514,-5593,-3681,-5492],[53,-4169,-5376,-4070,-5408,-4054,-5344,-4171,-5312],[84,-5328,-5762,-5294,-5752,-5326,-5647,-5360,-5657],[70,-4867,-4796,-4804,-4787,-4813,-4723,-4876,-4732],[48,-4726,-5001,-4662,-4992,-4668,-4950,-4732,-4959],[76,-4123,-5532,-4079,-5544,-4047,-5444,-4096,-5429],[54,-4301,-5320,-4184,-5302,-4192,-5262,-4309,-5280],[52,-4229,-6068,-4103,-6087,-4093,-6032,-4217,-6009],[44,-4543,-5062,-4485,-5047,-4499,-4994,-4558,-5009],[68,-3846,-5614,-3793,-5630,-3763,-5530,-3812,-5514],[71,-4563,-5359,-4511,-5353,-4518,-5292,-4570,-5298],[80,-3984,-5212,-3886,-5249,-3868,-5207,-3972,-5165],[65,-4507,-5296,-4460,-5285,-4472,-5231,-4519,-5241],[40,-4650,-5414,-4618,-5412,-4623,-5354,-4655,-5356],[61,-4365,-5558,-4328,-5547,-4362,-5432,-4399,-5443],[75,-5601,-5680,-5556,-5666,-5571,-5618,-5616,-5631],[57,-4684,-4877,-4639,-4866,-4657,-4787,-4702,-4798],[81,-4356,-4825,-4324,-4817,-4344,-4738,-4377,-4747],[47,-4605,-6026,-4561,-6013,-4572,-5977,-4616,-5990],[76,-4188,-5573,-4133,-5561,-4095,-5425,-4177,-5398,-4167,-5472],[58,-4551,-5953,-4515,-5947,-4535,-5828,-4571,-5834],[43,-5165,-5032,-5118,-5012,-5154,-4928,-5201,-4948],[55,-4705,-5101,-4653,-5094,-4657,-5065,-4709,-5073],[71,-4110,-5131,-3994,-5162,-3989,-5143,-4094,-5083],[54,-3898,-5615,-3851,-5628,-3815,-5521,-3838,-5515,-3832,-5499,-3861,-5490],[72,-5690,-5413,-5628,-5391,-5641,-5353,-5704,-5374],[58,-4591,-4722,-4531,-4695,-4551,-4652,-4611,-4679],[63,-4037,-5552,-3960,-5575,-3945,-5521,-3930,-5527,-3919,-5484,-4009,-5457],[51,-4240,-5083,-4155,-5094,-4135,-5061,-4211,-5019,-4243,-5019],[64,-3905,-5352,-3803,-5392,-3787,-5349,-3865,-5320,-3863,-5314,-3888,-5305],[41,-4497,-4954,-4458,-4944,-4503,-4772,-4542,-4782],[48,-5816,-5508,-5697,-5460,-5717,-5411,-5836,-5458],[70,-4266,-4867,-4223,-4836,-4281,-4755,-4324,-4785],[68,-4708,-4750,-4639,-4732,-4669,-4618,-4738,-4635],[50,-4477,-5997,-4272,-5981,-4263,-5924,-4300,-5934,-4319,-5879,-4500,-5932],[76,-4454,-5230,-4408,-5217,-4431,-5138,-4476,-5151],[53,-4003,-5261,-3901,-5297,-3886,-5249,-3984,-5212],[52,-4603,-4873,-4544,-4858,-4558,-4804,-4617,-4820],[45,-5902,-5550,-5820,-5516,-5837,-5476,-5918,-5511],[42,-4610,-5967,-4559,-5959,-4591,-5759,-4643,-5767],[67,-4200,-5530,-4183,-5525,-4167,-5472,-4192,-5385,-4255,-5400,-4226,-5498,-4212,-5494],[56,-5645,-5525,-5557,-5489,-5567,-5466,-5654,-5502],[63,-5215,-5061,-5162,-5038,-5201,-4948,-5253,-4969],[41,-4036,-5240,-4028,-5206,-4167,-5174,-4173,-5211],[73,-4171,-5263,-4035,-5293,-4026,-5247,-4162,-5213],[63,-3466,-5498,-3437,-5446,-3740,-5283,-3762,-5336,-3636,-5385,-3646,-5404],[48,-4378,-5347,-4339,-5337,-4370,-5216,-4409,-5226],[53,-4370,-4947,-4334,-4931,-4364,-4867,-4399,-4882],[41,-4427,-4848,-4383,-4829,-4402,-4788,-4446,-4807],[52,-4305,-5378,-4169,-5359,-4171,-5308,-4316,-5327],[73,-4379,-5079,-4254,-5070,-4255,-5058,-4241,-5058,-4243,-5019,-4384,-5035],[80,-4715,-5064,-4665,-5057,-4669,-5025,-4719,-5031],[83,-4330,-5284,-4177,-5259,-4183,-5232,-4170,-5230,-4179,-5192,-4344,-5232],[84,-4606,-4783,-4505,-4746,-4520,-4705,-4621,-4743],[45,-3793,-5630,-3772,-5639,-3761,-5610,-3736,-5619,-3712,-5556,-3763,-5530],[49,-4839,-5440,-4751,-5427,-4761,-5361,-4849,-5373],[83,-4474,-4835,-4447,-4825,-4470,-4767,-4496,-4777],[72,-4702,-5428,-4669,-5420,-4686,-5350,-4719,-5358],[60,-3746,-5645,-3590,-5691,-3563,-5647,-3714,-5562],[83,-4202,-4790,-4157,-4758,-4180,-4726,-4225,-4757],[46,-4843,-5298,-4792,-5290,-4798,-5249,-4849,-5256],[45,-4608,-5063,-4574,-5059,-4592,-4934,-4625,-4939],[68,-4680,-5329,-4621,-5318,-4654,-5150,-4713,-5162],[51,-4161,-5165,-4005,-5205,-3994,-5162,-4124,-5127,-4129,-5143,-4157,-5136],[56,-6355,-5562,-6314,-5542,-6357,-5450,-6398,-5469],[83,-5603,-5419,-5568,-5405,-5590,-5348,-5626,-5362],[43,-4320,-4948,-4269,-4927,-4304,-4844,-4355,-4866],[40,-4611,-4662,-4567,-4641,-4597,-4580,-4641,-4601],[82,-5734,-5807,-5696,-5804,-5703,-5729,-5741,-5733],[66,-4356,-5176,-4207,-5155,-4217,-5114,-4364,-5132],[59,-4500,-5344,-4443,-5339,-4447,-5292,-4504,-5296],[61,-4652,-6089,-4609,-6077,-4636,-5987,-4679,-6e3],[75,-4368,-5126,-4247,-5117,-4248,-5080,-4377,-5086],[69,-4601,-5374,-4569,-5371,-4575,-5293,-4607,-5295],[60,-4344,-5232,-4179,-5192,-4187,-5153,-4356,-5176],[46,-4754,-4761,-4708,-4750,-4736,-4642,-4782,-4654],[58,-4448,-4788,-4396,-4767,-4412,-4726,-4465,-4748],[58,-4753,-5339,-4707,-5332,-4714,-5289,-4759,-5295],[77,-5444,-5729,-5373,-5702,-5389,-5663,-5460,-5690],[80,-4532,-5232,-4471,-5219,-4496,-5107,-4557,-5120],[56,-4472,-4984,-4385,-4961,-4391,-4936,-4478,-4959],[69,-4048,-5345,-4035,-5293,-4171,-5263,-4171,-5308],[46,-5682,-5730,-5638,-5729,-5639,-5662,-5683,-5662],[70,-3848,-5745,-3670,-5838,-3590,-5702,-3742,-5658,-3747,-5670,-3798,-5643],[113,-4025,-6019,-4089,-6009,-4100,-6073,-3810,-6113,-3720,-5951,-3732,-5887,-3903,-5800],[83,-4273,-5497,-4262,-5529,-4233,-5519,-4272,-5406,-4353,-5431,-4327,-5514],[74,-3825,-5489,-3708,-5542,-3658,-5450,-3667,-5445,-3636,-5385,-3762,-5336,-3800,-5438,-3815,-5444],[79,-4817,-4872,-4813,-4913,-4769,-4909,-4777,-4818,-4854,-4823,-4851,-4874],[54,-4084,-5561,-4043,-5573,-4007,-5449,-4045,-5438],[66,-4034,-5361,-4052,-5418,-3951,-5448,-3934,-5394],[47,-4170,-4725,-4137,-4760,-4099,-4706,-4141,-4647,-4183,-4677,-4154,-4711],[76,-4732,-4802,-4737,-4784,-4781,-4795,-4757,-4887,-4703,-4872,-4713,-4800],[66,-4777,-4999,-4782,-4967,-4819,-4973,-4790,-5112,-4716,-5101,-4732,-4993],[53,-4583,-4905,-4580,-4948,-4526,-4944,-4523,-4980,-4509,-4979,-4514,-4902],[49,-3911,-5350,-3927,-5397,-3820,-5437,-3803,-5392],[65,-4258,-4674,-4227,-4652,-4239,-4636,-4309,-4685,-4278,-4729,-4239,-4701],[85,-3412,-5386,-3588,-5286,-3623,-5346,-3444,-5442],[73,-5729,-9379,-5729,-9350,-5807,-9350,-5805,-9454,-5690,-9449,-5694,-9378],[58,-5496,-10260,-5363,-10292,-5351,-10240,-5483,-10208],[53,-5237,-10269,-5188,-10269,-5188,-10210,-5237,-10210],[83,-5938,-9843,-5886,-9843,-5886,-9810,-5937,-9809],[80,-5975,-10351,-5768,-10348,-5769,-10274,-5976,-10278],[82,-6124,-9936,-6061,-9936,-6061,-9884,-6124,-9884],[69,-5217,-10072,-5139,-10072,-5139,-9963,-5217,-9963],[48,-6120,-10378,-6078,-10377,-6079,-10235,-6121,-10235],[45,-6278,-9933,-6186,-9930,-6187,-9886,-6279,-9888],[65,-4923,-10105,-4892,-10105,-4888,-9924,-4919,-9923],[68,-6208,-10109,-6158,-10110,-6155,-9976,-6205,-9975],[82,-6277,-10337,-6256,-10335,-6268,-10225,-6289,-10227],[69,-4993,-9968,-4992,-10082,-4929,-10081,-4931,-9968],[53,-6201,-10364,-6132,-10364,-6135,-10205,-6218,-10206],[54,-5455,-10024,-5348,-10050,-5337,-10002,-5444,-9977],[58,-5109,-10220,-5068,-10220,-5068,-10126,-5109,-10126],[47,-5897,-10023,-5729,-10023,-5729,-9966,-5897,-9966],[53,-5316,-10186,-5263,-10186,-5263,-10134,-5316,-10134],[66,-5468,-10149,-5329,-10182,-5310,-10103,-5449,-10070],[46,-6229,-9874,-6176,-9875,-6174,-9730,-6227,-9729],[44,-6280,-10137,-6209,-10133,-6219,-9964,-6290,-9968],[57,-6338,-10343,-6284,-10336,-6298,-10225,-6352,-10232],[74,-5861,-10113,-5743,-10113,-5743,-10029,-5861,-10029],[61,-6360,-10146,-6307,-10142,-6314,-10054,-6367,-10058],[85,-5298,-10066,-5234,-10066,-5234,-9989,-5298,-9989],[47,-6392,-10364,-6349,-10361,-6360,-10232,-6403,-10236],[82,-5016,-10218,-4974,-10216,-4977,-10155,-5019,-10157],[75,-5263,-10186,-5194,-10186,-5194,-10134,-5263,-10134],[45,-5482,-10205,-5349,-10237,-5335,-10180,-5468,-10149],[47,-5440,-9952,-5294,-9986,-5279,-9923,-5424,-9888],[54,-6153,-9871,-6096,-9870,-6098,-9737,-6155,-9738],[111,-5654,-11025,-5454,-11048,-5439,-10922,-5639,-10899],[71,-5894,-9952,-5718,-9952,-5718,-9850,-5894,-9850],[52,-6091,-9873,-5972,-9872,-5936,-9767,-6070,-9729],[76,-6051,-9968,-5909,-9968,-5909,-9891,-6051,-9891],[56,-5402,-10367,-5355,-10371,-5352,-10328,-5399,-10325,-5396,-10292,-5494,-10284,-5501,-10370,-5403,-10378],[117,-5549,-10562,-5223,-10586,-5216,-10499,-5278,-10494,-5272,-10427,-5372,-10420,-5377,-10487,-5542,-10474],[50,-5174,-10224,-5124,-10224,-5124,-10196,-5111,-10196,-5111,-10138,-5124,-10138,-5124,-10129,-5174,-10129],[70,319,10272,479,10311,430,10509,269,10470],[104,-11319,-6439,-11128,-6377,-11136,-6353,-11122,-6348,-11105,-6399,-11e3,-6365,-11083,-6107,-11189,-6141,-11144,-6279,-11159,-6283,-11207,-6136,-11397,-6197],[67,-11278,-6578,-11019,-6491,-11051,-6398,-11310,-6485],[91,-11168,-7043,-10970,-6992,-11025,-6784,-11222,-6836],[78,-10966,-6782,-10886,-6757,-10970,-6498,-11307,-6604,-11274,-6707,-11016,-6625],[82,-9844,-8165,-9863,-8063,-9913,-8073,-9894,-8174],[80,-9568,-8173,-9507,-8159,-9547,-7985,-9608,-7999],[76,-9745,-8349,-9689,-8345,-9702,-8171,-9758,-8175],[78,-9868,-8025,-9829,-8008,-9847,-7967,-9886,-7984],[57,-10097,-8049,-10074,-8094,-10017,-8067,-10039,-8021],[44,-9650,-8304,-9653,-8238,-9694,-8240,-9690,-8306],[51,-9665,-7857,-9527,-7799,-9559,-7725,-9697,-7782],[133,-10201,-7925,-10060,-7862,-10120,-7728,-10261,-7791],[45,-9514,-7806,-9425,-7767,-9461,-7686,-9550,-7726],[69,-9625,-8145,-9583,-8137,-9593,-8087,-9635,-8095],[75,-9834,-7935,-9762,-7904,-9787,-7846,-9859,-7877],[56,-9902,-8035,-9874,-8023,-9920,-7919,-9948,-7931],[73,-9647,-8411,-9654,-8305,-9690,-8308,-9683,-8414],[67,-9788,-8143,-9751,-8136,-9769,-8038,-9805,-8045],[71,-9671,-8128,-9640,-8122,-9659,-8020,-9691,-8026],[197,-9697,-9161,-8944,-9075,-9271,-8392,-9676,-8460,-9605,-8627,-9659,-8735,-9793,-8740],[42,-9878,-8354,-9821,-8341,-9840,-8257,-9898,-8270],[72,-10267,-7704,-10184,-7671,-10206,-7618,-10289,-7650],[46,-9638,-8397,-9598,-8395,-9605,-8240,-9644,-8241],[52,-10245,-7774,-10138,-7727,-10164,-7669,-10271,-7716],[106,-10188,-8228,-9953,-8132,-9983,-8059,-10219,-8156],[51,-9826,-8297,-9753,-8290,-9760,-8222,-9832,-8229],[43,-9888,-7980,-9830,-7956,-9861,-7883,-9919,-7907],[44,-9541,-8274,-9489,-8264,-9508,-8166,-9560,-8177],[63,-9837,-8153,-9789,-8144,-9807,-8049,-9854,-8058],[42,-10015,-8061,-9992,-8051,-10030,-7969,-10052,-7979],[71,-9708,-8156,-9669,-8148,-9695,-8019,-9734,-8027],[83,-9990,-8046,-9914,-8013,-9947,-7939,-10023,-7972],[54,-9745,-8146,-9714,-8140,-9736,-8026,-9768,-8032],[51,-9523,-7954,-9484,-7945,-9507,-7837,-9547,-7846],[58,-9808,-8432,-9825,-8348,-9880,-8359,-9863,-8443],[43,-9573,-8388,-9531,-8383,-9540,-8315,-9581,-8320],[48,-9897,-8268,-9840,-8254,-9860,-8170,-9917,-8183],[57,-9872,-8432,-9894,-8328,-9965,-8343,-9943,-8447],[66,-9822,-8223,-9765,-8220,-9768,-8150,-9825,-8153],[79,-9797,-8425,-9743,-8414,-9769,-8292,-9822,-8303],[42,-9641,-8089,-9598,-8079,-9617,-8003,-9659,-8014],[74,-9822,-8019,-9736,-8007,-9745,-7945,-9831,-7957],[61,-9518,-8386,-9440,-8373,-9459,-8260,-9537,-8273],[59,-9516,-8117,-9471,-8108,-9495,-7984,-9539,-7993],[61,-9724,-7994,-9690,-7986,-9730,-7815,-9765,-7823],[47,-9590,-8302,-9543,-8294,-9562,-8178,-9610,-8186],[85,-9443,-9201,-9390,-9201,-9390,-9157,-9444,-9158],[64,-9307,-9237,-9319,-9122,-9379,-9128,-9367,-9243],[58,-9387,-9328,-9386,-9250,-9435,-9250,-9435,-9328],[48,-9176,-9300,-9120,-9299,-9121,-9257,-9176,-9257],[77,-6092,-10455,-6007,-10448,-6011,-10394,-6097,-10400],[42,-6352,-9770,-6305,-9774,-6302,-9727,-6349,-9723],[81,-6389,-10042,-6341,-10041,-6343,-9970,-6392,-9972],[73,-6349,-9819,-6300,-9823,-6297,-9782,-6346,-9777],[80,-4909,-9914,-4822,-9911,-4824,-9854,-4912,-9857],[74,-6339,-9992,-6298,-9995,-6295,-9951,-6336,-9948],[47,-6278,-9873,-6237,-9874,-6235,-9819,-6276,-9818],[43,-6340,-9936,-6311,-9937,-6308,-9885,-6341,-9883,-6342,-9896,-6361,-9895,-6364,-9945,-6340,-9947],[58,-7192,-10372,-7115,-10350,-7154,-10211,-7231,-10233],[76,-6639,-10212,-6570,-10209,-6573,-10146,-6642,-10149],[41,-7452,-9857,-7353,-9827,-7367,-9782,-7466,-9812],[105,-9659,-8735,-9605,-8627,-9676,-8460,-9797,-8476,-9849,-8539,-9793,-8740],[46,-9957,-7514,-9871,-7477,-9921,-7363,-10007,-7399],[80,-8879,-8262,-8829,-8246,-8790,-8369,-8688,-8337,-8702,-8294,-8708,-8296,-8751,-8152,-8781,-8161,-8738,-8306,-8775,-8317,-8779,-8305,-8757,-8298,-8801,-8156,-8903,-8188],[45,-8683,-8517,-8645,-8507,-8672,-8411,-8709,-8421],[43,-7965,-8789,-7928,-8787,-7933,-8699,-7970,-8701],[47,-6617,-6224,-6579,-6212,-6592,-6169,-6630,-6181],[81,-7678,-9026,-7631,-9023,-7633,-8982,-7680,-8984],[53,-7079,-6428,-7010,-6407,-7047,-6291,-7115,-6312],[49,-7812,-8661,-7780,-8655,-7793,-8589,-7825,-8596],[83,-8182,-8207,-8148,-8196,-8178,-8103,-8211,-8113],[59,-7876,-9091,-7819,-9078,-7847,-8960,-7905,-8974],[80,-8719,-8672,-8665,-8657,-8696,-8543,-8750,-8557],[54,-8280,-8229,-8228,-8213,-8240,-8174,-8292,-8190],[64,-6893,-6332,-6862,-6318,-6880,-6279,-6910,-6293],[43,-9424,-7907,-9371,-7890,-9391,-7824,-9445,-7841],[74,-8871,-9004,-8832,-8985,-8972,-8709,-9010,-8728],[62,-9374,-6979,-9351,-6971,-9383,-6877,-9406,-6885],[55,-7106,-8764,-7070,-8762,-7073,-8698,-7119,-8709],[67,-6854,-6209,-6814,-6197,-6827,-6153,-6868,-6165],[50,-6823,-6293,-6773,-6278,-6795,-6209,-6844,-6224],[57,-7664,-6448,-7618,-6435,-7627,-6402,-7673,-6415],[65,-9117,-8699,-9006,-8643,-9018,-8619,-9130,-8674],[47,-7728,-6608,-7657,-6580,-7676,-6530,-7747,-6557],[67,-6474,-6279,-6428,-6265,-6471,-6127,-6516,-6141],[48,-7709,-8979,-7643,-8976,-7646,-8914,-7713,-8917],[63,-8127,-8839,-8100,-8818,-8149,-8756,-8176,-8777],[82,-8260,-8858,-8211,-8848,-8221,-8803,-8269,-8812],[74,-7970,-8663,-7913,-8652,-7931,-8560,-7988,-8571],[83,-7613,-6318,-7576,-6305,-7603,-6227,-7640,-6240],[78,-8316,-8064,-8285,-8054,-8302,-7999,-8333,-8009],[82,-8765,-8544,-8735,-8536,-8763,-8436,-8792,-8443],[72,-7714,-9073,-7680,-9071,-7683,-9013,-7718,-9016],[70,-9495,-7046,-9386,-7010,-9403,-6962,-9511,-6998],[67,-9491,-6981,-9426,-6959,-9441,-6916,-9506,-6938],[48,-7845,-8589,-7796,-8579,-7809,-8517,-7857,-8527],[49,-7652,-6331,-7613,-6318,-7640,-6240,-7679,-6253],[80,-7432,-6603,-7382,-6588,-7403,-6520,-7453,-6535],[72,-8220,-8214,-8186,-8203,-8200,-8158,-8234,-8169],[46,-9444,-8050,-9368,-8026,-9379,-7990,-9455,-8013],[77,-7170,-6427,-7094,-6404,-7127,-6299,-7202,-6323],[41,-8458,-8603,-8431,-8595,-8464,-8482,-8492,-8490],[47,-7712,-6446,-7683,-6436,-7714,-6337,-7744,-6347],[80,-9413,-6953,-9386,-6944,-9406,-6885,-9433,-6894],[79,-6752,-6264,-6696,-6247,-6716,-6184,-6771,-6200],[82,-8054,-8656,-8018,-8646,-8041,-8563,-8077,-8573],[51,-7752,-9075,-7714,-9073,-7718,-9016,-7755,-9018],[58,-9130,-8674,-9025,-8622,-9042,-8586,-9148,-8638],[49,-7313,-6509,-7273,-6497,-7302,-6406,-7341,-6418],[79,-8198,-8845,-8167,-8839,-8180,-8773,-8211,-8779],[84,-7064,-6260,-7027,-6249,-7045,-6190,-7082,-6202],[80,-7679,-6409,-7637,-6399,-7646,-6364,-7688,-6374],[82,-6428,-6265,-6382,-6250,-6425,-6111,-6472,-6125],[69,-8949,-9058,-8871,-9019,-8929,-8904,-9007,-8943],[40,-8292,-8875,-8262,-8869,-8289,-8736,-8319,-8742],[67,-7881,-8783,-7852,-8777,-7868,-8695,-7897,-8701],[48,-6943,-6225,-6904,-6213,-6927,-6136,-6966,-6148],[71,-7852,-8777,-7827,-8772,-7844,-8687,-7869,-8692],[73,-6906,-6289,-6876,-6275,-6904,-6216,-6934,-6230],[48,-7727,-6319,-7681,-6308,-7692,-6257,-7739,-6267],[55,-6935,-6454,-6906,-6445,-6960,-6271,-6989,-6280],[67,-7012,-6385,-6969,-6372,-7001,-6269,-7044,-6282],[57,-8273,-8073,-8244,-8064,-8262,-8004,-8291,-8013],[50,-7430,-8700,-7331,-8685,-7354,-8538,-7452,-8552],[59,-8025,-8774,-8e3,-8767,-8015,-8712,-8040,-8719],[46,-9148,-8638,-9031,-8580,-9051,-8539,-9168,-8598],[81,-7e3,-6243,-6946,-6227,-6985,-6103,-7039,-6120],[80,-9097,-8740,-8986,-8685,-9007,-8644,-9117,-8699],[43,-9369,-6911,-9312,-6891,-9355,-6762,-9413,-6781],[43,-9330,-8101,-9242,-8074,-9260,-8017,-9348,-8044],[43,-6749,-6064,-6764,-6070,-6720,-6181,-6684,-6167,-6698,-6130,-6690,-6127,-6718,-6055,-6726,-6058,-6733,-6039,-6756,-6048],[74,-7807,-8769,-7745,-8756,-7764,-8669,-7827,-8682],[44,-8841,-8391,-8806,-8381,-8838,-8272,-8873,-8283],[143,-7012,-8041,-6912,-8001,-7186,-7329,-7286,-7369],[61,-7341,-6418,-7219,-6371,-7231,-6339,-7354,-6386],[48,-625,9748,-590,9754,-604,9835,-640,9828],[179,11002,1935,10904,1928,11036,373,10996,347,11e3,291,11021,260,11090,264,11099,161,11157,166],[70,-8115,-9126,-8052,-9112,-8075,-9010,-8139,-9025],[66,-337,9732,-254,9751,-266,9807,-349,9788],[85,-279,9682,-154,9712,-165,9759,-290,9730],[75,-242,9753,-138,9777,-150,9824,-253,9800],[43,1086,8820,1262,8916,1217,8998,1040,8902],[48,-212,10249,-103,10277,-117,10329,-226,10302],[52,-226,10091,-150,10114,-171,10180,-247,10156],[62,616,10367,599,10436,577,10430,594,10361],[52,-125,9762,-68,9774,-77,9817,-134,9805],[54,-170,9881,-126,9891,-145,9972,-188,9963],[52,-305,9592,-265,9599,-277,9676,-322,9667],[40,-359,9582,-310,9590,-327,9675,-381,9664],[82,500,11079,458,11369,324,11350,367,11060],[58,-24,9753,-45,9831,-76,9823,-55,9745],[49,0,9709,36,9720,7,9818,-29,9808],[57,-306,9807,-336,9929,-390,9916,-360,9794],[72,-128,9625,-84,9632,-86,9663,-136,9656],[65,-257,10046,-205,10062,-213,10091,-238,10084,-255,10144,-281,10137],[59,-353,9680,-289,9694,-297,9732,-362,9718],[53,-358,10134,-268,10160,-285,10217,-375,10191],[60,948,10145,986,10163,927,10291,889,10274],[76,-82,10014,-28,10032,-44,10080,-98,10062],[51,698,10264,760,10284,791,10202,820,10212,771,10342,682,10314],[82,-105,9822,-49,9838,-59,9872,-115,9856],[69,-268,9961,-216,9975,-230,10028,-282,10014],[67,-9470,-9307,-9470,-9165,-9592,-9165,-9592,-9307],[80,-9556,-7441,-9575,-7395,-9659,-7430,-9640,-7476],[65,-9612,-7395,-9639,-7322,-9711,-7348,-9685,-7421],[97,-10294,-6676,-10343,-6507,-10470,-6544,-10421,-6713],[83,5222,-1855,5475,-1939,5521,-1801,5269,-1717],[104,5238,-441,5091,14,4677,-127,4717,-310,4708,-314,4724,-363,4706,-369,4715,-395,4685,-402,4720,-608],[215,8179,2436,7805,2305,7876,2106,8250,2237],[315,-851,-1030,-582,-1112,-579,-1135,-520,-1119,-534,-1045,-553,-1045,-560,-1001,-826,-939],[118,-743,-4176,-520,-4118,-521,-4083,-565,-4090,-588,-3866,-662,-3870,-644,-4040,-680,-4040,-700,-3665,-779,-3670],[70,-1396,5289,-818,5380,-852,5588,-1429,5497],[70,543,10934,988,10998,982,11062,1369,11114,1285,11810,981,11768,1030,11418,820,11390,808,11451,479,11411],[41,-5225,-9461,-5198,-9394,-5254,-9371,-5269,-9408,-5247,-9417,-5259,-9447],[73,439,-236,590,-232,585,4,433,0],[196,1458,8605,1824,8787,1845,8746,2134,8890,2113,8932,2269,9009,1887,9766,1518,9582,1581,9458,1391,9363,1485,9177,1233,9051],[86,-337,-7,-331,-75,-290,-72,-285,-145,-37,-126,-41,-77,-181,-88,-188,4],[175,-84,216,54,221,52,272,288,281,275,634,122,628,123,601,44,598,45,575,-57,571,-55,528,-95,527],[134,395,13,189,8,197,-298,402,-293],[105,-2908,-5028,-3066,-5296,-2615,-5560,-2533,-5439],[105,-483,-2530,-306,-2625,-215,-2459,-239,-2447,-205,-2391,-401,-2287,-426,-2327,-448,-2317,-469,-2353,-408,-2386],[245,-857,-1037,-897,-1152,-712,-1216,-709,-1197,-598,-1172,-588,-1125],[49,-404,-2071,-309,-2123,-268,-2050,-364,-1998],[315,1378,3590,1623,3679,1563,3841,1318,3752],[241,-310,3516,-385,3699,-514,3644,-569,3591,-597,3521,-593,3446,-550,3340,-347,3422],[140,-486,2811,-399,2596,-317,2627,-403,2845],[105,1707,333,1790,92,2007,166,1924,407],[175,-4080,-8622,-4090,-8266,-4676,-8127,-4828,-8441],[140,-2658,-4136,-2799,-4053,-2817,-4076,-2918,-4014,-2933,-4020,-2971,-4081,-2712,-4226],[140,-6360,-7994,-6355,-8099,-6004,-8084,-5331,-8272,-5342,-8308,-5269,-8329,-5278,-8360,-5168,-8391,-5119,-8215,-5975,-7977],[317,11426,1372,11302,1364,11464,-1006,11602,-997,11546,-168,11613,-163,11590,183,11694,190,11687,299,11588,292,11563,658,11475,652],[100,11140,174,11251,183,11106,1935,10995,1926],[35,-3874,-7529,-3874,-7518,-3629,-7511,-3593,-7443,-3667,-7400,-3718,-7426,-3897,-7416,-3880,-7388,-3906,-7373,-3915,-7388,-3924,-7383,-3939,-7415,-3961,-7429,-3995,-7498],[35,-3629,-7511,-3518,-7510,-3202,-7451,-3257,-7240,-3512,-7287,-3498,-7351,-3603,-7438,-3593,-7443],[53,-3826,-7795,-3793,-7792,-3801,-7701,-3838,-7706],[42,-3784,-7788,-3746,-7785,-3754,-7699,-3792,-7705],[80,-3728,-7809,-3695,-7804,-3704,-7703,-3740,-7709],[65,-3900,-7687,-3862,-7684,-3866,-7639,-3904,-7642],[48,-3866,-7586,-3841,-7585,-3827,-7520,-3869,-7522],[115,-4613,-7996,-4648,-8068,-4377,-8127,-4372,-8108,-4313,-8121,-4302,-8073,-4587,-8009],[65,-4264,-8225,-4248,-8157,-4648,-8068,-4676,-8127],[78,-4268,-8146,-4098,-8187,-4098,-8135,-4177,-8116,-4178,-8124,-4257,-8105],[63,-4020,-8379,-3970,-8378,-3984,-8259,-4032,-8265],[75,-3956,-8367,-3890,-8362,-3896,-8243,-3967,-8250],[283,6650,-1013,6534,-617,6157,-717,6159,-729,6060,-757,6057,-740,5968,-759,5973,-780,5905,-803,6018,-1208,6419,-1132,6403,-1085],[89,-518,8848,-498,8835,-389,8852,-375,8872,-391,8980,-408,8994,-410,9011,-523,8993,-534,8962],[245,-904,9326,-966,9367,-1187,9333,-1225,9269,-1168,8934,-1109,8893,-885,8934,-847,8990],[105,481,8944,298,8952,298,8903,496,8896],[105,496,8896,298,8903,296,8852,512,8844],[105,512,8844,296,8852,295,8796,509,8786],[105,509,8786,295,8796,294,8745,505,8737],[105,505,8737,294,8745,292,8692,502,8684],[105,502,8684,292,8692,291,8643,501,8635],[105,501,8635,291,8643,290,8591,516,8581],[105,516,8581,290,8591,289,8493,552,8485],[105,552,8485,289,8493,288,8442,567,8433],[105,567,8433,288,8442,285,8392,584,8384],[140,313,8292,220,8260,130,7831,446,7952],[118,-2074,-4068,-2205,-3989,-2284,-4123,-2122,-4216,-2174,-4304,-2028,-4392,-1930,-4227,-1883,-4252,-1745,-4023,-1809,-3988,-1758,-3893,-1918,-3807],[41,2922,-214,2933,-222,3024,-156,2938,-107],[107,-768,1980,-705,2003,-783,2232,-899,2188,-922,2157,-942,2011],[124,-3605,-7240,-3512,-7287,-3306,-7249,-3449,-7169,-3454,-7178,-3559,-7123,-3572,-7149,-3560,-7155],[72,-3835,-7006,-3951,-6943,-3924,-6898,-3993,-6864,-4118,-7096,-4050,-7133,-4024,-7087,-3916,-7148],[43,-3924,-6898,-3831,-6740,-3905,-6698,-4e3,-6859],[48,-4879,-7612,-5021,-7596,-5030,-7656,-4889,-7676],[80,-3058,-6499,-3018,-6496,-3093,-6287,-3127,-6299],[65,-3018,-6496,-2974,-6492,-3055,-6272,-3093,-6287],[53,-2974,-6492,-2925,-6489,-3007,-6257,-3055,-6272],[67,-2921,-6502,-2868,-6492,-2954,-6239,-3007,-6257],[69,-3200,-6217,-3169,-6315,-3093,-6287,-3133,-6191],[60,-3681,-5492,-3514,-5593,-3486,-5551,-3658,-5450],[83,-3667,-5445,-3493,-5548,-3466,-5498,-3646,-5404],[70,-3418,-5382,-3387,-5328,-3521,-5251,-3553,-5306],[91,-3387,-5328,-3329,-5238,-3320,-5199,-3341,-5139,-3419,-5089,-3521,-5251],[47,-3341,-5e3,-3307,-5022,-3268,-5031,-3207,-5009,-3157,-4928,-3260,-4865],[80,-3951,-5448,-3851,-5478,-3833,-5432,-3934,-5394],[58,-3898,-5301,-3863,-5314,-3865,-5320,-3782,-5350,-3766,-5304,-3883,-5257],[78,-3766,-5304,-3755,-5271,-3825,-5232,-3840,-5273],[81,-4010,-5312,-4028,-5363,-3927,-5397,-3910,-5346],[78,-3935,-5337,-3918,-5291,-3991,-5265,-4010,-5312],[74,-6253,-4657,-6167,-4852,-6085,-4817,-6170,-4621],[70,-6408,-4465,-6358,-4575,-6173,-4492,-6223,-4382],[77,-6463,-4966,-6426,-5053,-6309,-5004,-6346,-4917],[73,-8350,-5177,-8384,-5104,-8488,-5151,-8455,-5224],[114,11184,2821,11198,2665,11357,2679,11342,2835],[74,3364,-1433,3322,-1286,3072,-1382,3114,-1522]],parks:[[1340,-938,1352,-840,1320,-734,1064,-332,962,-284,910,-285,608,-423,445,-545,405,-626,394,-720,410,-817,602,-1235],[4595,-4558,4959,-4455,4979,-4527,5493,-4384,5471,-4305,5856,-4208,6120,-5148,4858,-5493],[-1931,-5883,-1536,-5554,-1820,-5250,-1845,-5272,-1762,-5366,-1883,-5478,-1869,-5493,-1957,-5575,-1973,-5560,-2093,-5672,-2181,-5579,-2199,-5594],[-2271,-5473,-2181,-5391,-2460,-5099,-2474,-5045,-2342,-4934,-2032,-5255,-1942,-5172,-2365,-4720,-2590,-5060,-2660,-5020,-2667,-5032],[1919,3785,1919,3850,1935,3881,2966,4284,3031,4248,3063,4201,3397,3311,3356,3266,2348,2906,2297,2899,2232,2940],[-1435,-2308,-1233,-1842,-1152,-1975,-1084,-2018],[-2610,-3691,-2179,-3556,-2398,-3876,-2481,-3748],[7402,-2679,7335,-2560,7573,-2455,7949,-2145,8176,-1914,8580,-1463,8760,-1206,8898,-959,9175,-385,9324,-456,9213,-748,9015,-1123,8707,-1554,8435,-1874,7870,-2408,7596,-2590],[5091,-4173,5265,-4126,5216,-4059,4912,-2923,4781,-2714,4777,-2958,5098,-4101],[1151,-5305,1250,-5249,859,-4663,755,-4378,782,-4278,859,-4234,1199,-3486,1412,-3060,2058,-2592,2532,-2353,3006,-2259,3495,-2262,3501,-2213,3124,-2156,2430,-2229,1768,-2422,1448,-2586,1153,-2794,951,-2976,795,-3201,645,-3584,587,-3854,571,-4191,635,-4600,685,-4744,819,-4967,1033,-5204],[-9738,-6623,-9701,-6517,-9601,-6566],[-9737,-6722,-9579,-6650,-9662,-6740,-9666,-6892],[-380,9016,-373,8987,-194,9006,-28,9489,-171,9526,-698,9436,-716,9387,-662,9376,-634,9420,-453,9451,-343,9374,-335,9317,-311,9302,-295,9200,-311,9175,-302,9128]],water:[[8293,3746,8306,3955,8281,4202,8402,4080,8565,4033,8783,4026,8827,4045,8873,4035,8968,3918,9487,2938,9738,2243,9771,2079,9813,1570,9816,1104,9853,1058,9831,925,9771,107,9454,188,9436,1184,9235,1953,8668,3030,8700,3052,8604,3198,8478,3457],[5132,-2434,5636,-2661,6146,-2836,6436,-2855,6764,-2830,7013,-2791,7402,-2679,7596,-2590,7870,-2408,8435,-1874,8862,-1350,9015,-1123,9213,-748,9418,-185,9454,188,9771,107,9740,-267,9678,-465,9451,-936,9108,-1582,9023,-1697,8989,-1702,8739,-1902,8037,-2555,7566,-2842,7427,-2899,6874,-3032,6294,-3057,6100,-3043,5869,-3004,5476,-2896,5076,-2671],[853,-5561,278,-4734,263,-4616,292,-4497,273,-3951,330,-3511,498,-3086,576,-2955,721,-2768,1141,-2399,1226,-2345,1818,-2109,2352,-1919,2614,-1843,2980,-1811,3568,-1936,4293,-2123,4472,-2192,4550,-2240,4852,-2328,5132,-2434,5076,-2671,4553,-2472,4085,-2343,3501,-2213,3124,-2156,2430,-2229,1768,-2422,1448,-2586,1153,-2794,951,-2976,795,-3201,645,-3584,587,-3854,571,-4191,635,-4600,685,-4744,819,-4967,1033,-5204,1215,-5352,1374,-5623,1206,-5692,1123,-5859,940,-5574],[-5154,-13102,-5065,-12851,-4788,-12377,-4651,-11810,-4605,-10897,-4577,-10607,-4363,-10240,-4247,-10103,-4130,-10014,-3772,-9900,-2981,-9850,-2682,-9817,-1966,-9855,-1326,-9914,-585,-9911,150,-9828,537,-9808,870,-9708,1058,-9735,1297,-9713,1715,-9612,1859,-9499,2207,-8917,2327,-8617,2370,-8460,2439,-7715,2427,-7489,2352,-7204,2239,-6887,1722,-6066,1374,-5623,1206,-5692,1123,-5859,1217,-6047,1799,-6915,1972,-7290,2092,-7710,2123,-7969,2070,-8396,1946,-8738,1808,-9011,1608,-9197,1338,-9364,978,-9377,708,-9445,497,-9442,-21,-9510,-461,-9540,-1394,-9560,-2512,-9492,-2768,-9493,-2917,-9514,-3682,-9559,-3895,-9606,-4101,-9676,-4469,-9885,-4785,-10368,-4882,-10675,-4928,-10893,-4911,-11758,-4968,-12057,-5104,-12420,-5296,-12688,-5459,-13074,-5504,-13306,-5516,-13459,-5464,-13674,-5414,-13632,-5249,-13579,-5092,-13566]],lights:[2253,2852,3122,3821,4358,6320,6629],zebra:[534,1446,2241,4973,5147,5759,6353,6560,7082]};function fl(i){let{n:t,len:e}=i,n=e/t,s=l=>(l%e+e)%e,r=(l,c)=>{let h=s(c)/n,d=Math.floor(h)%t,u=h-Math.floor(h);return l[d]+(l[(d+1)%t]-l[d])*u},a=i.hw.map(l=>Math.max(2,Math.floor((2*l-.7)/3.2))),o=[];for(let l of[...i.zebra||[],...(i.lights||[]).map(c=>c+5)].sort((c,h)=>c-h))l>40&&l<e-40&&(!o.length||l-o.at(-1)>60)&&o.push(l);return{crossings:o,lights:i.lights||[],isOpen:(l,c)=>i.open[c<0?0:1][Math.floor(s(l)/n)%t]==="1",m:i,n:t,len:e,ds:n,wrap:s,hw:l=>r(i.hw,l),curv:l=>r(i.curv,l),idx:l=>Math.floor(s(l)/n)%t,lanes:l=>a[Math.floor(s(l)/n)%t],laneX(l,c){let h=this.lanes(l),d=this.hw(l)-.35;return((Math.min(c,h-1)+.5)/h*2-1)*d},pose(l,c=0){let h=r(i.x,l),d=r(i.z,l),u=r(i.x,l+n)-r(i.x,l-n),p=r(i.z,l+n)-r(i.z,l-n),x=Math.hypot(u,p);return u/=x,p/=x,{x:h-p*c,z:d+u*c,fx:u,fz:p}},street(l){let c=Math.floor(s(l)/n),h=i.sec[0][1];for(let[d,u]of i.sec)d<=c&&(h=u);return h}}}var Ii={bicycle:{name:"Bicycle",w:.6,l:1.8,vmax:12,acc:3.4,brake:9,steer:4.4,resp:11,grip:7,hp:1.7,mass:.5,blurb:"Slips through anything. Breaks easily."},motorbike:{name:"Motorbike",w:.75,l:2,vmax:22,acc:5.5,brake:13,steer:6.4,resp:9,grip:9,hp:2.6,mass:.8,blurb:"Fast and nimble. Two or three knocks at most."},car:{name:"Car",w:1.8,l:4.3,vmax:21,acc:4.2,brake:12,steer:5.4,resp:6.5,grip:9,hp:4.5,mass:1,blurb:"Quick and forgiving. Needs a proper gap."},bus:{name:"Bus",w:2.5,l:10,vmax:16,acc:2.4,brake:8.5,steer:3.7,resp:3.6,grip:6.5,hp:6.5,mass:1.6,blurb:"Wide and slow to turn. Takes a beating."}},ka={moto:{w:.75,l:2,mass:.7,share:.52,sp:[.45,.72]},car:{w:1.8,l:4.3,mass:1,share:.22,sp:[.38,.6]},angkot:{w:1.7,l:3.9,mass:1,share:.13,sp:[.32,.52]},becak:{w:1.2,l:2.6,mass:.6,share:.07,sp:[.22,.3]},bus:{w:2.5,l:11,mass:1.5,share:.06,sp:[.32,.45]}},fs=235,R1=55,en=(i,t,e)=>Math.max(t,Math.min(e,i)),C1={pothole:{w:1.2,l:1.3},puddle:{w:3.4,l:11},cart:{w:1.15,l:1.9},wrong:{w:.75,l:2},ped:{w:.5,l:.5}},Mr={rush:{name:"Traffic rush",blurb:"Dodge traffic. Too many knocks end the run."},law:{name:"Obey the law",blurb:"Stop at red, keep to the limit, signal before changing lanes."},invincible:{name:"Invincible",blurb:"Crash all you like. Finish when you want."}},V5={red:[25,"Ran a red light"],speed:[8,"Over the limit"],signal:[8,"No signal"],ped:[25,"Give way to people crossing"],crash:[20,"Crash"]},ps={green:15,yellow:3,red:9},pl=27,yr=class{constructor(t,e,n=Math.random,s=12,r={}){this.mode=r.mode||"rush",this.law=this.mode==="law",this.plain=!!r.plain,this.r2=r.rng2||Math.random,this.hazards=[],this.wet=0,this.raining=!1,this.rainAt=22+this.r2()*40,this.rainEnd=0,this.clock0=r.clock??this.r2(),this.licence=100,this.signal=0,this.signalT=0,this.overT=0,this.limitGrace=0,this.waited=-1,this.faults=0,this.t=t,this.rng=n,this.key=e,this.spec=Ii[e],this.p={s,x:t.laneX(s,1),vx:0,v:0,w:this.spec.w,l:this.spec.l,hp:this.spec.hp},this.start=s,this.time=0,this.score=0,this.bonus=0,this.near=0,this.combo=0,this.comboT=0,this.inv=0,this.over=!1,this.events=[],this.cars=[],this.nextId=1,this.nextHz=s+this.spec.vmax*14,this.crossed=new Set,this.lane=t.lanes(s)>1?1:0,this.laneL=t.lanes(s),this.limit=this.limitAt(s);let a=this.targetCount();for(let o=0;o<a*3&&this.cars.length<a;o++)this.spawn(this.p.s+24+n()*(fs-24))}get dist(){return this.p.s-this.start}get level(){return this.dist/(this.spec.vmax*50)}get clock(){return(this.clock0+this.time/230)%1}get state(){return this.law?this.licence/100:this.p.hp/this.spec.hp}limitAt(t){return this.t.lanes(t)<=3?40:50}lightState(t){let e=(this.time+t*11)%pl;return e<ps.green?["green",ps.green-e]:e<ps.green+ps.yellow?["yellow",ps.green+ps.yellow-e]:["red",pl-e]}nextLight(t){let e=1e9,n=-1;return this.t.lights.forEach((s,r)=>{let a=this.t.wrap(s-t);a<e&&(e=a,n=r)}),{d:e,i:n}}targetCount(){let t=this.law?Math.min(3,1.7+.15*this.level):Math.min(5.4,3+.55*this.level);return Math.round(t*(fs+R1)/100*this.t.lanes(this.p.s+80))}bendLimit(t,e){return Math.sqrt(e/Math.max(1e-4,Math.abs(this.t.curv(t))))}overlapsAny(t,e,n,s,r,a=.25,o=null){for(let c of this.cars)if(c!==o&&Math.abs(c.s-t)<(c.l+s)/2+r&&Math.abs(c.x-e)<(c.w+n)/2+a)return!0;let l=this.p;return Math.abs(l.s-t)<(l.l+s)/2+r+3&&Math.abs(l.x-e)<(l.w+n)/2+a}spawn(t){let e=this.rng,n=e(),s="moto";for(let S in ka)if((n-=ka[S].share)<0){s=S;break}let r=this.t.lanes(t),a=ka[s];s==="bus"&&this.cars.some(S=>S.type==="bus"&&Math.abs(S.s-t)<45)&&(s="car");let o=ka[s],l=s==="becak"?0:Math.floor(s==="bus"||s==="angkot"?e()*Math.min(2,r):e()*r),c=s==="moto"?(e()-.5)*2.6:(e()-.5)*.3,h=this.t.hw(t)-o.w/2-.3,d=en(this.t.laneX(t,l)+c,-h,h);if(this.overlapsAny(t,d,o.w,o.l,5))return null;let u=o.sp[0]+e()*(o.sp[1]-o.sp[0])+l/r*.06,p=this.spec.vmax*u,x={id:this.nextId++,type:s,s:t,x:d,lane:l,off:c,v0:p,v:p*.9,vx:0,w:o.w,l:o.l,mass:o.mass,sig:0,sigT:0,think:1+e()*4,passed:t<this.p.s,hit:!1,tint:e()};return this.cars.push(x),x}step(t,e){if(this.over)return;let n=this.p.s+this.p.l/2;this.time+=t,this.plain||this.weather(t),this.drive(t,e),this.traffic(t),this.collide(t),this.populate(),!this.plain&&!this.over&&this.stepHazards(t),this.law&&!this.over&&this.police(t,n),(this.comboT-=t)<0&&(this.combo=0),this.score=Math.floor(this.dist)+this.bonus}drive(t,{steer:e=0,brake:n=!1,gas:s=!1}){let r=this.p,a=this.t,o=this.wet,l=o?{...this.spec,brake:this.spec.brake*(1-.3*o),resp:this.spec.resp*(1-.45*o),grip:this.spec.grip*(1-.15*o)}:this.spec,c=l.vmax*(this.law?1:Math.min(1.45,.8+.13*this.level));for(let p=0;p<=36;p+=6)c=Math.min(c,Math.sqrt(this.bendLimit(r.s+p,l.grip)**2+2*l.brake*.5*p));n?r.v=Math.max(0,r.v-l.brake*t):this.law&&!s&&r.v<=c?r.v=Math.max(0,r.v-1.3*t):r.v<c?r.v=Math.min(c,r.v+l.acc*(1.25-.6*r.v/l.vmax)*t):r.v=Math.max(c,r.v-l.brake*.6*t);let h=-a.curv(r.s)*r.v*r.v*.13*(1+o),d=e*l.steer*en(r.v/5,0,1)+h;r.vx+=(d-r.vx)*Math.min(1,l.resp*t),r.v<.3&&(r.vx*=.5),r.x+=r.vx*t,r.s+=r.v*t;let u=a.hw(r.s)-r.w/2-.1;this.scrape=!1,Math.abs(r.x)>u&&(r.x=Math.sign(r.x)*u,r.vx=0,r.v>l.vmax*.45&&(r.v-=l.brake*.55*t,this.scrape=!0)),this.inv=Math.max(0,this.inv-t)}traffic(t){let e=this.t,n=this.p,s=this.cars;for(let r of s){let a=Math.min(r.v0,this.bendLimit(r.s+8,5)),o=!1,l=f=>{let m=f.s-r.s-(f.l+r.l)/2;if(f.s<=r.s||m>26||Math.abs(f.x-r.x)>(f.w+r.w)/2+.15)return;let M=Math.max(0,f.v+(m-2.5)*.7);M<a&&(a=M,o=!0)};for(let f of s)f!==r&&l(f);l(n);let c=-99,h=99;for(let f of this.hazards){if(f.hit)continue;let m=f.s-r.s-(f.l+r.l)/2;if(f.type==="ped"&&f.walk&&m>-1&&m<22&&Math.abs(f.x-r.x)<r.w/2+1.4)a=Math.min(a,Math.max(0,m-2)*.7);else if((f.type==="cart"||f.type==="wrong")&&m>-r.l-2&&m<(f.type==="wrong"?34:24)){let M=(f.w+r.w)/2+.35;f.side<0?c=Math.max(c,f.x+M):h=Math.min(h,f.x-M)}}if(this.law){let f=this.nextLight(r.s+r.l/2);f.d<34&&this.lightState(f.i)[0]!=="green"&&f.d>r.v*r.v/18&&(a=Math.min(a,Math.max(0,f.d-1.2)*.7))}r.v+=en(a-r.v,-10*t,2.6*t),r.v<0&&(r.v=0),r.s+=r.v*t;let d=e.lanes(r.s);if(r.sig){if((r.sigT-=t)<=0){let f=en(r.lane+r.sig,0,d-1),m=e.laneX(r.s,f);f!==r.lane&&!this.overlapsAny(r.s,m,r.w,r.l,5,.2,r)&&(r.lane=f),r.sig=0,r.think=(2.5+this.rng()*6)/(1+.25*this.level)}}else if((r.think-=t*(o?3:1))<0&&r.type!=="becak"){let f=this.rng()<.5?-1:1,m=r.lane+f;m>=0&&m<d?(r.sig=f,r.sigT=r.type==="moto"?.7:1.1):r.think=1.5}let u=e.hw(r.s)-r.w/2-.25,p=en(en(e.laneX(r.s,r.lane)+r.off,c,Math.max(c,h)),-u,u),x=r.type==="moto"?1.9:1.35,S=en((p-r.x)*1.6,-x,x)*en(r.v/2,0,1);r.vx+=(S-r.vx)*Math.min(1,6*t),r.x+=r.vx*t,Math.abs(r.x)>u&&(r.x=Math.sign(r.x)*u)}for(let r=0;r<s.length;r++)for(let a=r+1;a<s.length;a++){let o=s[r],l=s[a],c=(o.l+l.l)/2+.3-Math.abs(o.s-l.s),h=(o.w+l.w)/2+.1-Math.abs(o.x-l.x);if(c>0&&h>0){let d=o.s<l.s?o:l;d.v=Math.max(0,d.v-9*t);let u=Math.min(h/2,.8*t)*(o.x<l.x?-1:1);o.x+=u,l.x-=u}}}collide(){let t=this.p;for(let n of this.cars){let s=n.s-t.s,r=n.x-t.x,a=(n.l+t.l)/2*.95-Math.abs(s),o=(n.w+t.w)/2*.92-Math.abs(r);if(a>0&&o>0){let l=t.v-n.v,c=o>.28&&s>0&&a<Math.max(.9,l*.12+.5),h=s<0&&a<1.2&&o>.28,d=0;if(h)n.s=t.s-(n.l+t.l)/2*.95,n.v=Math.min(n.v,t.v*.8);else if(c){t.s=n.s-(n.l+t.l)/2*.95-.02,d=(.35+Math.max(0,l)/11)*n.mass;let u=t.w>2?.6:.25;t.v=Math.max(0,Math.min(t.v,n.v*.7+t.v*u)),n.v+=Math.max(0,l)*.5*Math.min(1.5,this.spec.mass/n.mass)}else{let u=Math.sign(r)||1,p=n.mass/(n.mass+this.spec.mass);t.x-=u*o*p,n.x+=u*o*(1-p),t.vx=-u*1.6,d=.4*n.mass,t.v*=.86}if(d&&this.inv<=0&&(n.hit=!0,this.hurt(d,(t.x+n.x)/2,(t.s+n.s)/2),this.over))return;d&&(n.hit=!0)}if(!n.passed&&n.s<t.s){n.passed=!0;let l=Math.abs(r)-(n.w+t.w)/2;if(!n.hit&&!this.law&&l<.85&&t.v-n.v>1.5){this.near++,this.combo=Math.min(5,this.combo+1),this.comboT=4;let c=20*this.combo;this.bonus+=c,this.events.push({type:"near",pts:c,combo:this.combo,side:Math.sign(r)})}}}let e=this.t.hw(t.s)-t.w/2-.1;t.x=en(t.x,-e,e)}hurt(t,e,n,s=1.3,r="crash"){let a=this.p;this.inv=s,this.combo=0,this.mode==="rush"&&(a.hp=Math.max(0,a.hp-t)),this.events.push({type:r,power:t,x:e,s:n}),this.law?r==="crash"&&this.fine("crash"):a.hp<=.001&&this.end()}end(){this.over||(this.over=!0,this.events.push({type:"over"}))}fine(t){let[e,n]=V5[t];this.licence=Math.max(0,this.licence-e),this.faults++,this.events.push({type:"fine",pts:e,text:n}),this.licence||this.end()}reward(t,e){this.bonus+=t,this.near++,this.events.push({type:"good",pts:t,text:e})}weather(t){this.raining?this.time>this.rainEnd&&(this.raining=!1,this.rainAt=this.time+45+this.r2()*50):this.time>this.rainAt&&(this.raining=!0,this.rainEnd=this.time+32+this.r2()*20),this.wet=en(this.wet+(this.raining?.16:-.07)*t,0,1)}addHazard(t,e,n,s={}){this.hazards.push({id:this.nextId++,type:t,s:e,x:n,v:0,vx:0,w:C1[t].w,l:C1[t].l,mass:.6,side:Math.sign(n)||1,tint:this.r2(),hit:!1,passed:!1,...s})}spawnHazard(t){let e=this.r2,n=this.level,s=this.t.hw(t),r=["pothole","pothole","pothole"];n>.3&&!this.t.isOpen(t,-1)&&Math.abs(this.t.curv(t))<.01&&r.push("cart","cart"),n>.7&&r.push("wrong","wrong"),this.wet>.4&&r.push("puddle","puddle","puddle","puddle");let a=r[Math.floor(e()*r.length)],o=C1[a].w;if(a==="pothole")this.addHazard(a,t,(e()*2-1)*(s-1.2));else if(a==="puddle"){let l=e()<.7?-1:1;this.addHazard(a,t,l*(s-o/2))}else if(a==="cart")this.addHazard(a,t,-(s-o/2-.1));else{let l=e()<.65?-1:1;this.addHazard(a,t,l*(s-.65),{v:-this.spec.vmax*.28})}}stepHazards(t){let e=this.p,n=this.t,s=this.spec;for(;e.s+fs>this.nextHz;)this.spawnHazard(this.nextHz),this.nextHz+=s.vmax*(5.5+this.r2()*5)/(1+.12*this.level);if(this.level>.35)for(let r of n.crossings){let a=e.s+n.wrap(r-e.s),o=Math.round(a);if(a-e.s<fs-15&&a-e.s>60&&!this.crossed.has(o)&&(this.crossed.add(o),this.r2()<.75)){let l=this.r2()<.5?-1:1,c=this.r2()<.4?2:1;for(let h=0;h<c;h++)this.addHazard("ped",a+h*.9-.4,l*(n.hw(a)+.9+h*.3),{walk:!1})}}for(let r of this.hazards){if(r.type==="ped")!r.walk&&!r.done&&r.s-e.s<Math.max(this.law?34:20,e.v*3.6)&&(r.walk=!0,r.vx=-r.side*1.45),r.walk&&(r.x+=r.vx*t,Math.abs(r.x)>n.hw(r.s)+1.1&&Math.sign(r.x)===Math.sign(r.vx)&&(r.walk=!1,r.done=!0,r.vx=0));else if(r.type==="wrong"&&!r.hit){r.s+=r.v*t;let l=n.hw(r.s)-.65;r.x+=en(r.side*l-r.x,-2*t,2*t)}let a=r.s-e.s,o=r.x-e.x;if(!r.hit&&Math.abs(a)<(r.l+e.l)/2*.92&&Math.abs(o)<(r.w+e.w)/2*.88){let l=this.inv<=0;if(r.type==="puddle")e.v>s.vmax*.5&&(e.v-=s.brake*.55*t,(r.t=(r.t||0)-t)<0&&(r.t=.22,this.events.push({type:"splash",x:e.x,s:e.s})));else if(r.type==="pothole")r.hit=!0,e.v>3&&(e.v*=.8,e.vx+=(this.r2()<.5?-1:1)*1.3,l&&this.hurt(.25,r.x,r.s,.5,"bump"));else{r.hit=!0;let c=e.v-r.v;if(e.v*=r.type==="ped"?.55:e.w>2?.6:.35,r.type==="ped"&&(r.walk=!0,r.vx=(Math.sign(o)||1)*4.5),l&&this.hurt(r.type==="cart"?.7:r.type==="ped"?.5:.45+c/26,r.x,r.s),this.over)return}}if(!r.passed&&r.s<e.s-e.l/2){if(r.passed=!0,this.law&&r.type==="ped"&&!r.hit)r.walk&&Math.abs(r.x)<n.hw(r.s)&&Math.abs(o)<3.2&&e.v>1?this.fine("ped"):this.gaveWay&&(this.gaveWay=!1,this.reward(50,"Gave way"));else if(r.type==="wrong"&&!r.hit&&!this.law&&Math.abs(o)-(r.w+e.w)/2<.85){this.near++,this.combo=Math.min(5,this.combo+1),this.comboT=4;let l=20*this.combo;this.bonus+=l,this.events.push({type:"near",pts:l,combo:this.combo,side:Math.sign(o)})}}this.law&&r.type==="ped"&&r.walk&&a>0&&a<20&&e.v<1.5&&(this.gaveWay=!0)}this.hazards=this.hazards.filter(r=>r.s>e.s-30)}police(t,e){let n=this.p,s=this.t,r=this.limitAt(n.s);r!==this.limit&&(this.limitGrace=r<this.limit?4:0,this.limit=r),this.limitGrace-=t,n.v*3.6>r+4&&this.limitGrace<=0?(this.overT+=t)>1.2&&(this.overT=-2.5,this.fine("speed")):this.overT=Math.min(0,this.overT+t*2);let a=this.nextLight(e),o=a.i<0?"green":this.lightState(a.i)[0];o==="red"&&a.d<26&&n.v<.5&&(this.waited=a.i),n.s+n.l/2-e>=a.d&&n.v>.3&&(o==="red"?this.fine("red"):this.waited===a.i&&this.reward(50,"Stopped at red"),this.waited=-1);let l=s.lanes(n.s),c=2*(s.hw(n.s)-.35)/l,h=(n.x+s.hw(n.s)-.35)/c;if(l!==this.laneL)this.laneL=l,this.lane=en(Math.floor(h),0,l-1);else if(h>this.lane+1.2||h<this.lane-.2){let d=h>this.lane?1:-1;this.lane=en(Math.floor(h),0,l-1),this.signal===d&&this.signalT>.5?(this.time-(this.lastSig||-9)>8&&(this.lastSig=this.time,this.reward(10,"Good signal")),this.signalT=0,this.signal=0):Math.abs(s.curv(n.s))<.02&&this.fine("signal")}this.signal&&(this.signalT+=t)}setSignal(t){this.signal=this.signal===t?0:t,this.signalT=0}populate(){let t=this.p;if(this.cars=this.cars.filter(e=>e.s>t.s-R1&&e.s<t.s+fs+30),this.cars.length<this.targetCount()){let e=t.v<this.spec.vmax*.4&&this.rng()<.5;this.spawn(e?t.s-R1+4:t.s+fs-this.rng()*12)}}};var te=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.uv=[]}tri(t,e,n,s,r){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(...l)||1;l=l.map(d=>d/c);let h=H5(s);for(let d of[t,e,n])this.pos.push(...d),this.nor.push(...l),this.col.push(h.r,h.g,h.b);return r?this.uv.push(...r):this.uv.push(0,0,0,0,0,0),this}quad(t,e,n,s,r,a){return this.tri(t,e,n,r,a&&[a[0],a[1],a[2],a[1],a[2],a[3]]),this.tri(t,n,s,r,a&&[a[0],a[1],a[2],a[3],a[0],a[3]]),this}box(t,e,n,s,r,a,o,{tw:l=t,tl:c=n,tz:h=0,top:d=o,rx:u=0}={}){let p=t/2,x=n/2,S=l/2,f=c/2,m=Math.cos(u),M=Math.sin(u),E=(w,g,_)=>[s+w,r+g*m-_*M,a+g*M+_*m],b=[E(-p,0,x),E(p,0,x),E(p,0,-x),E(-p,0,-x)],R=[E(-S,e,f+h),E(S,e,f+h),E(S,e,-f+h),E(-S,e,-f+h)];for(let w=0;w<4;w++){let g=(w+1)%4;this.quad(b[w],b[g],R[g],R[w],o)}return this.quad(R[0],R[1],R[2],R[3],d),this.quad(b[3],b[2],b[1],b[0],o),this}wheel(t,e,n,s,r,a=1908513,o=10133667,l=10){for(let c=0;c<l;c++){let h=c/l*Math.PI*2,d=(c+1)/l*Math.PI*2,u=[Math.sin(h)*t,Math.cos(h)*t],p=[Math.sin(d)*t,Math.cos(d)*t],x=e/2;this.quad([n+x,s+u[1],r+u[0]],[n+x,s+p[1],r+p[0]],[n-x,s+p[1],r+p[0]],[n-x,s+u[1],r+u[0]],a);for(let S of[1,-1]){let f=n+x*S,m=.55,M=[f,s+u[1],r+u[0]],E=[f,s+p[1],r+p[0]],b=[f,s,r],R=[f+.005*S,s+u[1]*m,r+u[0]*m],w=[f+.005*S,s+p[1]*m,r+p[0]*m];S<0?(this.tri(b,M,E,a),this.tri(b,R,w,o)):(this.tri(b,E,M,a),this.tri(b,w,R,o))}}return this}blob(t,e,n,s,r,a=1){let o=new js(t,0).attributes.position;for(let l=0;l<o.count;l+=3)this.tri(...[0,1,2].map(c=>[e+o.getX(l+c),n+o.getY(l+c)*a,s+o.getZ(l+c)]),r);return this}cyl(t,e,n,s,r,a,o=8,l=t){let c=(h,d,u)=>{let p=h/o*Math.PI*2;return[n+Math.sin(p)*d,u,r+Math.cos(p)*d]};for(let h=0;h<o;h++)this.quad(c(h,t,s),c(h+1,t,s),c(h+1,l,s+e),c(h,l,s+e),a),this.tri([n,s+e,r],c(h,l,s+e),c(h+1,l,s+e),a);return this}disc(t,e,n,s,r=11,a=0){let o=l=>{let c=l/r*Math.PI*2,h=1-a*(l*7%r%3)/2;return[Math.sin(c)*t*h,n,Math.cos(c)*e*h]};for(let l=0;l<r;l++)this.tri([0,n,0],o(l),o((l+1)%r),s);return this}ball(t,e,n,s,r){let l=(c,h)=>{let d=c/8*Math.PI*2,u=(h/5-.5)*Math.PI,p=Math.cos(u)*t;return[e+Math.cos(d)*p,n+Math.sin(u)*t,s-Math.sin(d)*p]};for(let c=0;c<8;c++)for(let h=0;h<5;h++)h&&this.tri(l(c,h),l(c+1,h),l(c+1,h+1),r),h<4&&this.tri(l(c,h),l(c+1,h+1),l(c,h+1),r),h||this.tri(l(c,0),l(c+1,1),l(c,1),r);return this}shadow(t,e){return this.quadFlat(t,e,.035,3422010)}quadFlat(t,e,n,s){let r=t/2,a=e/2;return this.quad([-r,n,a],[r,n,a],[r,n,-a],[-r,n,-a],s),this}get empty(){return!this.pos.length}geometry(t=!1){let e=new Ae;return e.setAttribute("position",new Qt(this.pos,3)),e.setAttribute("normal",new Qt(this.nor,3)),e.setAttribute("color",new Qt(this.col,3)),t&&e.setAttribute("uv",new Qt(this.uv,2)),e.computeBoundingSphere(),e}},ml=new Map;function H5(i){if(i?.isColor)return i;let t=ml.get(i);return t||ml.set(i,t=new Ct(i)),t}function I1(i,{seat:t,z:e,lean:n=.18,shirt:s,pants:r=2831426,head:a,hat:o=!1,reach:l=.5,foot:c=.3}){i.box(.42,.56,.26,0,t,e,s,{tw:.46,tl:.24,tz:-n});let h=e-n-.03,d=t+.6;i.box(.12,.1,.12,0,d-.05,h,10119752).ball(o?.15:.19,0,d+.16,h,a),o?i.box(.62,.16,.62,0,d+.2,h,14268534,{tw:.05,tl:.05}):i.box(.26,.11,.05,0,d+.11,h-.17,2106924);for(let u of[-1,1])i.box(.11,.12,l,u*.27,t+.3,e-n*.6-l/2,s,{rx:.22}),i.box(.16,.16,.46,u*.15,t-.07,e-.22,r),i.box(.14,t-c,.16,u*.17,c,e-.4,r),i.box(.13,.09,.28,u*.17,c-.06,e-.44,2367775)}var nn=(i,t)=>i[Math.floor(t*i.length)%i.length],W5=[15921902,2764081,11449528,11022891,2377582,8219221],jn={bicycle(i,t){let e=new te().shadow(.7,1.8),n=t?16763176:3832767;return e.wheel(.34,.05,0,.34,-.56,2237738,13159632,12).wheel(.34,.05,0,.34,.56,2237738,13159632,12),e.box(.06,.06,.62,0,.72,-.12,n).box(.06,.5,.07,0,.36,.16,n,{tz:.08}).box(.06,.06,.5,0,.34,.36,n).box(.06,.6,.06,0,.36,-.52,n,{tz:.12}),e.box(.56,.05,.06,0,.98,-.42,2829873).box(.2,.08,.28,0,.84,.24,2829873).box(.12,.08,.03,0,.62,.72,14692382),I1(e,{seat:.92,z:.2,lean:.26,shirt:15224890,pants:2964050,head:16118762,foot:.34}),e},motorbike(i,t){let e=new te().shadow(.85,2),n=t?14235435:nn([2040614,11872804,15329764,2314378,3817284,9051947],i),s=!t&&i*7%1<.4,r=t?2056104:s?2073162:nn([5857642,13218442,8010578,3037800,12172477],i*3%1);e.wheel(.28,.13,0,.28,-.7).wheel(.28,.15,0,.28,.68),e.box(.34,.3,.95,0,.36,.42,n,{tw:.28,tl:.9}).box(.3,.1,.8,0,.68,.34,1776927),e.box(.4,.62,.12,0,.34,-.42,n,{tz:.12}).box(.3,.1,.5,0,.3,-.12,2764080),e.box(.12,.5,.1,0,.4,-.62,7633277,{tz:.16}).box(.62,.06,.07,0,1,-.46,2106150).box(.24,.2,.16,0,.86,-.52,n),e.box(.18,.1,.03,0,.92,-.61,16774351).box(.24,.1,.04,0,.58,.9,16726824).box(.22,.15,.02,0,.38,.93,15856110);for(let a of[-1,1])e.box(.12,.09,.02,a*.36,1.12,-.42,2106150);return I1(e,{seat:.78,z:.3,lean:.1,shirt:r,pants:3159099,head:t?16763176:s?1804862:nn([2435115,15263972,10891050],i*5%1),reach:.6,foot:.4}),!t&&i*13%1<.3?e.box(.4,.54,.24,0,.78,.66,nn([12090004,8164264,14272418],i*11%1)).ball(.18,0,1.48,.62,15132386):s&&i*17%1<.6&&e.box(.5,.46,.44,0,.8,.74,2073162,{top:1804862}),e},car(i,t){let e=new te().shadow(2,4.5),n=t?16763176:nn(W5,i),s=2569278,r=!t&&i*7%1<.6;for(let a of[-.86,.86])for(let o of[-1.35,1.32])e.wheel(.32,.22,a,.32,o);e.box(1.78,.5,4.25,0,.3,0,n,{tw:1.72,tl:4.05}),r?(e.box(1.66,.62,3.15,0,.8,.42,s,{tw:1.42,tl:2.5,tz:.16}).box(1.44,.09,2.52,0,1.42,.58,n),e.box(1.6,.1,.06,0,.82,2.04,n)):e.box(1.62,.52,2.35,0,.8,.3,s,{tw:1.3,tl:1.45,tz:.06}).box(1.32,.08,1.48,0,1.32,.36,n),e.box(1.76,.16,.1,0,.34,2.1,3356732).box(1.76,.16,.1,0,.34,-2.1,3356732);for(let a of[-1,1])e.box(.34,.17,.05,a*.66,.58,2.09,15019295).box(.36,.15,.05,a*.64,.56,-2.09,16774351).box(.16,.12,.1,a*.94,.86,-.75,n);return e.box(.5,.14,.03,0,.56,2.09,15856110),e},angkot(i){let t=new te().shadow(1.9,4.1),e=nn([3116891,14857003,3831989,13062191],i),n=2437691;for(let s of[-.79,.79])for(let r of[-1.3,1.2])t.wheel(.29,.2,s,.29,r);t.box(1.64,.72,3.85,0,.28,0,e,{tw:1.6,tl:3.75}).box(1.58,.56,3.5,0,1,.12,n,{tw:1.42,tl:3.1,tz:.06}).box(1.44,.1,3.14,0,1.56,.18,e),t.box(1.62,.12,3.86,0,.62,0,16052710);for(let s of[-.5,.55,1.68])t.box(1.56,.52,.1,0,1,s,e,{tw:1.45});t.box(.9,.2,.1,0,1.62,-1.1,16052710);for(let s of[-1,1])t.box(.2,.3,.04,s*.66,.62,1.92,15019295).box(.24,.2,.04,s*.6,.6,-1.92,16774351);return t.box(.5,.14,.03,0,.42,1.94,2237994),t},bus(i,t){let e=t?10:11,n=new te().shadow(2.7,e+.2),s=t||i<.5?13183527:nn([2908835,15329247,3115627],i*5%1),r=2042676;for(let a of[-1.14,1.14])for(let o of[-e*.29,e*.27])n.wheel(.48,.3,a,.48,o);n.box(2.48,1.02,e,0,.36,0,s).box(2.4,.95,e-.1,0,1.38,0,r).box(2.48,.62,e,0,2.33,0,s,{tw:2.3,tl:e-.3}).box(2.5,.12,e+.02,0,1.2,0,16184298);for(let a=-e/2+2;a<e/2-.4;a+=1.55)n.box(2.46,.95,.12,0,1.38,a,s);n.box(1.5,.5,3.2,0,2.92,e*.1,14671317).box(1.7,.3,.06,0,2.42,-e/2-.02,1119255).box(1.2,.14,.05,0,2.5,-e/2-.05,16758062),n.box(1.3,.26,.05,0,2.44,e/2,1119255).box(.8,.13,.05,0,2.5,e/2+.03,16758062).box(1.5,.5,.04,0,.62,e/2,3356732);for(let a of[-1,1])n.box(.22,.5,.05,a*1.06,.72,e/2,15019295).box(.4,.22,.05,a*.92,.6,-e/2,16774351).box(.12,.42,.2,a*1.38,1.75,-e/2-.1,2237994);return n},becak(i){let t=new te().shadow(1.3,2.6),e=nn([14172975,2978472,3119714],i),n=nn([15778363,15328468,14708794],i*3%1);for(let s of[-.52,.52])t.wheel(.36,.06,s,.36,-.72,2237738,13159632,12);t.wheel(.36,.06,0,.36,.92,2237738,13159632,12),t.box(.92,.42,.95,0,.42,-.62,e).box(.92,.62,.12,0,.84,-.16,e).box(1,.1,1,0,1.72,-.55,n,{tw:.8,tl:.8});for(let s of[-1,1])t.box(.05,.9,.05,s*.44,.84,-.14,2764080).box(.05,.9,.05,s*.44,.84,-.98,2764080).box(.06,.28,.8,s*.46,.82,-.6,n);return t.box(.07,.07,1,0,.5,.4,2764080).box(.18,.08,.26,0,.92,.66,2764080),I1(t,{seat:.98,z:.62,lean:.12,shirt:nn([15722970,5008266,9062971],i*5%1),pants:3947062,head:10119752,hat:!0,reach:.55,foot:.4}),t}};jn.moto=jn.motorbike;jn.pothole=()=>new te().disc(.86,.92,.02,6974571,11,.25).disc(.66,.72,.026,2303271,11,.3).disc(.34,.36,.03,1382170,9,.2);jn.puddle=()=>new te().disc(1.9,6,.02,7309977,13,.16).disc(1.5,5,.026,9020851,13,.22);jn.cart=i=>{let t=new te().shadow(1.3,2),e=nn([2984543,13123631,2977443],i),n=nn([15778363,14700602,4168400],i*3%1);for(let s of[-.55,.55])t.wheel(.3,.07,s,.3,.3,2237738,13159632);return t.box(1.05,.62,1.75,0,.38,0,e).box(1,.5,1.1,0,1,-.25,12571608).box(1.1,.07,1.8,0,1.5,0,16052710).box(.5,.22,.4,0,1,.6,10133409).cyl(.035,1.2,0,1.5,0,5593950,5).cyl(1.35,.5,0,2.55,0,n,8,.05).box(.8,.3,.03,0,.55,.9,16052710),gl(t,-1.05,0,15722970,!1,0),t};jn.ped=(i,t)=>gl(new te().shadow(.6,.6),0,0,nn([14700602,3112872,15778363,9067168,4168290],i),!0,t);function gl(i,t,e,n,s,r){for(let a of[-1,1]){let o=r*a*.24;i.box(.16,.8,.17,t+a*.11,0,e+o,3028548,{tz:-o})}return i.box(.42,.58,.25,t,.8,e,n,{tw:.46}).box(.12,.1,.12,t,1.38,e,10119752).ball(.16,t,1.6,e,2760988).box(.2,.2,.05,t,1.48,e-.14,10119752).box(.11,.55,.12,t-.29,.82,e,n),s?i.box(.11,.6,.12,t+.29,1.28,e,n).box(.12,.14,.13,t+.29,1.88,e,10119752):i.box(.11,.55,.12,t+.29,.82,e,n),i}var Sr=[{name:"Hotel Majapahit",s:120,side:-1,back:5,w:58,d:26},{name:"Grahadi",s:693,side:-1,back:20,w:46,d:22},{name:"Balai Pemuda",s:885,side:-1,back:7,w:32,d:22},{name:"Monkasel",s:2356,side:1,back:7,w:78,d:14},{name:"Bambu Runcing",s:3243,side:1,back:2,w:14,d:13},{name:"Tunjungan Plaza",s:5196,side:-1,back:9,w:92,d:46}];function yl(i,t){let e=i.hw(t.s)+3.4+t.back,n=i.pose(t.s,t.side*e),s=-n.fz,r=n.fx,a=-t.side*s,o=-t.side*r;return{x:n.x,z:n.z,yaw:Math.atan2(a,o),zx:a,zz:o,at:(l,c)=>[n.x+o*l+a*c,n.z-a*l+o*c]}}var fi=16250090,pi=11553332,Ml=3951184,xl=7315541,Ga=(i,t,e,n,s,r,a,o=pi)=>i.box(t,e,n,s,r,a,o,{tw:Math.max(.3,t-n*.9),tl:.3}),ms=(i,t,e,n,s,r,a,o,l=Ml)=>{for(let c=0;c<t;c++)i.box(a,o,.12,n+(c+.5)*e/t-e/2,s,r,l)},_l=(i,t,e,n,s,r,a,o=.28)=>{for(let l=0;l<t;l++)i.cyl(o,a,n-e/2+l*e/(t-1),s,r,fi)},vl=(i,t,e,n,s=7)=>{i.cyl(.09,s,t,e,n,14277850,6).box(2.4,.75,.05,t+1.25,e+s-.8,n,14164778).box(2.4,.75,.05,t+1.25,e+s-1.55,n,16777215)},X5={"Hotel Majapahit"(i){i.box(58,8.4,13,0,0,-8,fi),Ga(i,60,4,15,0,8.4,-8),ms(i,13,40,0,.3,-1.45,1.9,3.1),ms(i,13,40,0,4.7,-1.45,1.7,2.5),i.box(42,.3,2.2,0,4.1,-.9,15130573),_l(i,14,41,0,0,-.1,4.1,.2);for(let t of[-1,1])i.box(9,11.6,9,t*25,0,-5,16513521),ms(i,3,7.6,t*25,1,-.46,1.5,3),ms(i,3,7.6,t*25,6,-.46,1.3,2.8),Ga(i,10,3.6,10,t*25,11.6,-5);vl(i,25,15,-5),i.box(12,.4,4.4,0,3.7,1.4,pi).box(.3,3.7,.3,-5.6,0,3.2,fi).box(.3,3.7,.3,5.6,0,3.2,fi)},Grahadi(i){i.box(46,.12,18,0,.05,9.5,xl).box(5,.14,18,0,.08,9.5,13352870),i.box(44,7,14,0,0,-9,fi),Ga(i,46,4.6,16,0,7,-9),ms(i,12,42,0,.8,-1.95,1.6,4,5139036),i.box(18,.6,6,0,0,.8,14933195).box(18,1.1,6,0,7,.8,fi),_l(i,7,16.6,0,.6,3.3,6.4,.42),i.tri([-9,8.1,3.8],[9,8.1,3.8],[0,11.4,3.8],fi).tri([-9,8.1,3.8],[0,11.4,3.8],[0,11.4,-5],pi),i.tri([9,8.1,3.8],[0,11.4,-5],[0,11.4,3.8],pi),i.tri([-9,8.1,3.8],[0,11.4,-5],[-9,8.1,-5],pi).tri([9,8.1,3.8],[9,8.1,-5],[0,11.4,-5],pi),vl(i,0,.1,15,9)},"Balai Pemuda"(i){i.box(26,7,15,3,0,-9,fi),Ga(i,28,5.4,17,3,7,-9),ms(i,7,24,3,.6,-1.45,1.9,4.4),i.cyl(4.2,12,-11,0,-4.5,16513521,10).cyl(4.7,.6,-11,12,-4.5,14933195,10).cyl(4.4,2.6,-11,12.6,-4.5,pi,10,3.2).cyl(3.2,2.2,-11,15.2,-4.5,pi,10,.3).cyl(.08,2.4,-11,17.2,-4.5,14277850,5);for(let t=0;t<5;t++){let e=(t/4-.5)*2.2;i.box(1.1,2.6,.5,-11+Math.sin(e)*4.05,7.6,-4.5+Math.cos(e)*4.05,Ml)}},Monkasel(i){i.box(80,.12,15,0,.04,-7,xl);let t=74,e=12,n=16,s=(r,a)=>{let o=r/n*2-1,l=3.1*Math.pow(Math.max(.02,1-Math.pow(Math.abs(o),2.6)),.55),c=a/e*Math.PI*2;return[o*t/2,4.6+Math.cos(c)*l,-7+Math.sin(c)*l*.95]};for(let r=0;r<n;r++)for(let a=0;a<e;a++){let o=Math.cos((a+.5)/e*Math.PI*2)>-.1;i.quad(s(r,a),s(r,a+1),s(r+1,a+1),s(r+1,a),o?2896694:4029018)}i.box(52,.5,2.4,0,7.4,-7,3818054).box(11,4.2,2.3,4,7.6,-7,2896694,{tw:8,tl:1.8}).cyl(.16,4.4,5,11.6,-7,7042425,6).cyl(.12,3.2,3,11.6,-7,7042425,6).box(1.6,2.6,3.4,-t/2+3,4.6,-7,2896694);for(let r=-28;r<=28;r+=8)i.box(1.3,2.4,5,r,0,-7,13157042);i.box(3.2,1.2,.1,4,9,-5.8,16052970)},"Bambu Runcing"(i){i.box(14,.4,13,0,0,-6,13352870).cyl(4.6,1,0,.4,-6,12168597,10),[[0,0,19],[-1.8,.8,15.5],[1.8,.8,16.5],[-1,-1.6,13],[1.2,-1.6,14]].forEach(([t,e,n],s)=>{for(let r=0;r<n-2;r+=2.4)i.cyl(.72,2.3,t,1.4+r,-6+e,s%2?14270569:13348949,8).cyl(.8,.16,t,3.6+r,-6+e,10125880,8);i.cyl(.72,3.4,t,1.4+Math.ceil((n-2)/2.4)*2.4,-6+e,15325327,8,.06)})},"Tunjungan Plaza"(i){i.box(92,21,34,0,0,-18,14999766).box(70,15,.6,-6,4.5,-.8,8365749).box(92,1.4,35,0,21,-18,16250090).box(26,4.4,7,-6,0,2,14275524).box(27,.5,8,-6,4.4,2,12140591);for(let t=0;t<9;t++)i.box(.35,15,.4,-40+t*8.5,4.5,-.3,16250090);for(let t=8;t<19;t+=3.7)i.box(70,.25,.4,-6,t,-.3,16250090);for(let[t,e,n,s]of[[-28,92,19,12111316],[2,128,21,14212310],[31,74,18,11124937]]){i.box(n,e,17,t,22.4,-26,s);for(let r=25;r<e+19;r+=4.2)i.box(n+.16,1.7,17.16,t,r,-26,6127502);i.box(n*.5,5,8,t,22.4+e,-26,14999766)}}},Sl=i=>{let t=new te;return X5[i.name](t),t.geometry()};var bl=i=>()=>(i=i*16807%2147483647)/2147483647;function gs(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new qs(s);return r.colorSpace=Ge,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Qi),r}var q5=()=>gs(128,128,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e),i.fillStyle="#d6d3cb",i.fillRect(0,e-12,t,12),i.fillStyle="#e9e6de",i.fillRect(22,26,84,74),i.fillStyle="#4c6472",i.fillRect(28,32,72,62),i.fillStyle="#6d8896",i.beginPath(),i.moveTo(28,32),i.lineTo(74,32),i.lineTo(28,80),i.fill(),i.fillStyle="#e9e6de",i.fillRect(62,32,5,62),i.fillStyle="#b9b5aa",i.fillRect(18,100,92,5)}),Y5=()=>gs(768,192,(i,t,e)=>{[["#c0392b","#7f8a90",1],["#1f6f8b","#3c4a52",0],["#e0a526","#8b7a66",1],["#2f8f5b","#3b464c",0]].forEach(([s,r,a],o)=>{let l=o*t/4,c=t/4;i.fillStyle="#ddd8cc",i.fillRect(l,0,c,e),i.fillStyle=s,i.fillRect(l+6,10,c-12,42),i.fillStyle="rgba(255,255,255,.9)";for(let h=0,d=l+22;h<5;h++){let u=12+(o*7+h*11)%16;i.fillRect(d,23,u,16),d+=u+6}if(i.fillStyle=r,i.fillRect(l+14,66,c-28,e-70),a){i.fillStyle="rgba(0,0,0,.18)";for(let h=72;h<e;h+=11)i.fillRect(l+14,h,c-28,4)}else i.fillStyle="#93a9b3",i.fillRect(l+22,74,c*.42,e-96),i.fillStyle="#d9c9a0",i.fillRect(l+c*.6,74,c*.26,e-78)})}),Z5=()=>gs(256,256,(i,t)=>{i.fillStyle="#000",i.fillRect(0,0,t,t);for(let e=0;e<16;e++)(e*7+3)%5<2&&(i.fillStyle=["#ffcf87","#ffe2ae","#cfe4ff"][e%3],i.fillRect(e%4*64+14,(e>>2)*64+16,36,31))}),J5=()=>gs(768,192,(i,t,e)=>{i.fillStyle="#000",i.fillRect(0,0,t,e),["#c0392b","#1f8fb0","#e0a526","#36a86c"].forEach((n,s)=>{let r=s*t/4;i.fillStyle=n,i.fillRect(r+6,10,t/4-12,42),i.fillStyle="#fff";for(let a=0,o=r+22;a<5;a++){let l=12+(s*7+a*11)%16;i.fillRect(o,23,l,16),o+=l+6}s%2&&(i.fillStyle="#e8b878",i.fillRect(r+22,74,t/4*.42,e-96))})}),br=()=>gs(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.35,"#8a8a8a"),t.addColorStop(1,"#000"),i.fillStyle=t,i.fillRect(0,0,64,64)},!1),wl=[15985368,15260866,16184558,14279391,15322548,14472904,15785904,13622242,15122350],$5=[11455446,13031130,10467782,14212310],Tl=[11884346,10701363,12610632,9390650];function El(i,t){let e=t.m,n=new Un({vertexColors:!0}),s=[],r=new Un({vertexColors:!0,map:q5(),emissiveMap:Z5(),emissive:0}),a=new Un({vertexColors:!0,map:Y5(),emissiveMap:J5(),emissive:0});r.emissiveMap.repeat.set(.25,.25);let o=n.clone(),l=new Pe({color:16643024}),c=new Pe({map:br(),color:16762745,transparent:!0,opacity:0,blending:$n,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),h=[],d=Sr.map(_=>({l:_,q:yl(t,_)})),u=_=>d.some(({l:C,q:T})=>{let L=(F,I)=>{let N=F-T.x,G=I-T.z,z=N*T.zx+G*T.zz,U=N*T.zz-G*T.zx;return Math.abs(U)<C.w/2+2&&z<C.back&&z>-C.d-2};for(let F=1;F<_.length;F+=2){let I=F+2<_.length?F+2:1;for(let N=0;N<6;N++)if(L((_[F]+(_[I]-_[F])*N/6)/10,(_[F+1]+(_[I+1]-_[F+1])*N/6)/10))return!0}return!1}),p=new Pe({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),x=(_,C,T)=>{if(_.empty)return;let L=new re(_.geometry(T),C);L.matrixAutoUpdate=!1,i.add(L),s.push(L)},S=(_,C,T,L)=>{let F=[];for(let N=0;N<C.length;N+=2)F.push(new kt(C[N]/10,C[N+1]/10));let I=F.map(N=>[N.x,T,N.y]);for(let[N,G,z]of rs.triangulateShape(F,[])){let U=F[N],q=F[G],B=F[z];(q.x-U.x)*(B.y-U.y)-(q.y-U.y)*(B.x-U.x)>0?_.tri(I[N],I[z],I[G],L):_.tri(I[N],I[G],I[z],L)}},f=new re(new Dn(5e3,5e3).rotateX(-Math.PI/2),new Un({color:12105632}));f.position.y=-.24,i.add(f);let m=new te;for(let _ of e.parks)S(m,_,-.19,8366428);for(let _ of e.water)S(m,_,-.16,7312022);x(m,n);let M=new Map,E=(_,C)=>{let T=Math.floor(_/110)+","+Math.floor(C/110),L=M.get(T);return L||M.set(T,L={plain:new te,wall:new te,shop:new te}),L};for(let _ of e.streets){let C=_[0]/20;for(let T=1;T+3<_.length;T+=2){let[L,F,I,N]=[_[T],_[T+1],_[T+2],_[T+3]].map(it=>it/10),G=Math.hypot(I-L,N-F)||1,z=(I-L)/G,U=(N-F)/G,q=C*.35,B=[L-z*q,F-U*q],W=[I+z*q,N+U*q],nt=(it,gt)=>[it[0]-U*C*gt,-.1,it[1]+z*C*gt];E(L,F).plain.quad(nt(B,-1),nt(B,1),nt(W,1),nt(W,-1),5987678)}}let b=bl(99),R=(_,C,T)=>{let L=(_+e.n)%e.n,F=L*t.ds,I=t.pose(F,C);return[I.x,T,I.z]},w=55;for(let _=0;_<e.n;_+=w){let C=new te,T=new te,L=new te,F=new te,I=new te,N=Math.min(e.n,_+w);for(let z=_;z<N;z++){let U=(z+1)%e.n,q=e.hw[z],B=e.hw[U],W=[4935249,4803663,5066835][z*7%3];C.quad(R(z,-q,0),R(z,q,0),R(U,B,0),R(U,-B,0),W);for(let gt of[-1,1]){let Z=gt<0?e.sl:e.sr,rt=e.open[gt<0?0:1][z]==="1",lt=Z[z],wt=Z[U],at=(Gt,Pt,ie,Jt,he,$t,qe)=>gt>0?C.quad(R(z,Gt,he),R(z,Pt,$t),R(U,Jt,$t),R(U,ie,he),qe):C.quad(R(z,-Pt,$t),R(z,-Gt,he),R(U,-ie,he),R(U,-Jt,$t),qe);if(rt){at(q,q+lt,B,B+wt,0,-.06,5593178);continue}let Ut=z%2?16052970:2829615,ee=Math.min(.3,lt*.4),At=Math.min(.3,wt*.4);if(at(q,q+.02,B,B+.02,0,.17,Ut),at(q+.02,q+ee,B+.02,B+At,.17,.17,Ut),at(q+ee,q+lt,B+At,B+wt,.17,.17,lt<1.5?9411181:z%2?12822676:12427660),at(q+lt,q+lt+.02,B+wt,B+wt+.02,.17,-.24,10721413),!Sr.some(Gt=>Gt.side===gt&&Math.abs(z*t.ds-Gt.s)<Gt.w/2+14+(z*t.ds<Gt.s?22:0))&&lt>2.7&&z%5===(gt>0?0:2)&&b()<.82){let[Gt,,Pt]=R(z,gt*(q+lt-.9),0),ie=2.6+b()*1.2,Jt=b(),he=Jt<.1?15311796:Jt<.17?15649618:[6131525,5210688,7182924][Math.floor(b()*3)];T.box(.26,ie,.26,Gt,.15,Pt,8020552,{tw:.18,tl:.18}).blob(1.5+b()*.5,Gt,ie+1,Pt,he,.85).blob(1.1,Gt+.8-b(),ie+1.9,Pt+.7-b(),he,.8)}else if(lt>2.2&&z%14===(gt>0?7:0)){let[Gt,,Pt]=R(z,gt*(q+.7),0),[ie,,Jt]=R(z,gt*(q-.8),0);T.box(.14,7,.14,Gt,.15,Pt,5925734).quad([Gt,7.1,Pt],[ie,7.35,Jt],[ie,7.45,Jt],[Gt,7.25,Pt],5925734).quad([Gt,7.25,Pt],[ie,7.45,Jt],[ie,7.35,Jt],[Gt,7.1,Pt],5925734),L.box(.5,.12,.5,ie,7.3,Jt,16777215);let[he,,$t]=R(z,gt*(q-2.4),0);F.quad([he-6,.03,$t+6],[he+6,.03,$t+6],[he+6,.03,$t-6],[he-6,.03,$t-6],16777215,[0,0,1,1])}}let nt=t.lanes(z*t.ds+.01),it=(gt,Z,rt)=>I.quad(R(z,gt-.07,.012),R(z,gt+.07,.012),R(U,Z+.07,.012),R(U,Z-.07,.012),rt);for(let gt of[-1,1])it(gt*(q-.28),gt*(B-.28),15263452);if(z%3===0&&t.lanes(U*t.ds+.01)===nt)for(let gt=1;gt<nt;gt++){let Z=gt/nt*2-1;it(Z*(q-.35),Z*(B-.35),15263452)}}x(C,o),x(T,n),x(L,l),x(I,p);let G=s.length;x(F,c,!0),s.length>G&&(h.push(s.at(-1)),s.at(-1).renderOrder=2)}{let _=new te;for(let C of t.crossings){let T=Math.floor(t.hw(C)*2/1.1);for(let L=0;L<T;L++){let F=-t.hw(C)+.55+L*1.1,I=(N,G)=>{let z=t.pose(C+N,F+G);return[z.x,.014,z.z]};_.quad(I(-1.7,-.28),I(-1.7,.28),I(1.7,.28),I(1.7,-.28),15855590)}}x(_,p)}for(let{l:_,q:C}of d){let T=new re(Sl(_),n);T.position.set(C.x,0,C.z),T.rotation.y=C.yaw,i.add(T),s.push(T),T.userData.c=new k(C.x,0,C.z),T.userData.r=_.w}{let _=new te,C=-99;for(let T=0;T<e.n;T++){let L=e.curv[T];if(Math.abs(L)<.022||T*t.ds-C<6)continue;C=T*t.ds;let F=L>0?-1:1,I=t.pose(C,F*(e.hw[T]+.9)),N=t.pose(C-16,0),G=N.x-I.x,z=N.z-I.z,U=Math.hypot(G,z);G/=U,z/=U;let q=z,B=-G,W=(gt,Z,rt)=>[I.x+q*gt+G*rt,Z,I.z+B*gt+z*rt],nt=-F;_.box(.12,1.2,.12,I.x,0,I.z,8226692),_.quad(W(-.8,1,.1),W(.8,1,.1),W(.8,2.5,.1),W(-.8,2.5,.1),16763176),_.quad(W(.8,1,.06),W(-.8,1,.06),W(-.8,2.5,.06),W(.8,2.5,.06),6055010);let it=(gt,Z,rt,lt)=>nt>0?_.quad(gt,Z,rt,lt,1776927):_.quad(Z,gt,lt,rt,1776927);it(W(-.45*nt,1.1,.14),W(-.05*nt,1.1,.14),W(.5*nt,1.75,.14),W(.1*nt,1.75,.14)),it(W(.1*nt,1.75,.14),W(.5*nt,1.75,.14),W(-.05*nt,2.4,.14),W(-.45*nt,2.4,.14))}x(_,n)}for(let _ of e.bld){if(u(_))continue;let C=_[0]/10,T=[],L=0,F=0;for(let W=1;W<_.length;W+=2)T.push([_[W]/10,_[W+1]/10]),L+=_[W]/10,F+=_[W+1]/10;L/=T.length,F/=T.length;let I=E(L,F),N=bl(Math.abs(Math.round(L*31+F*17))+7),G=C>24?$5[Math.floor(N()*4)]:wl[Math.floor(N()*wl.length)],z=Math.floor(N()*4)/4,U=Math.min(3.6,C),q=Math.max(1,Math.round((C-U)/3.4));T.forEach((W,nt)=>{let it=T[(nt+1)%T.length],gt=Math.hypot(it[0]-W[0],it[1]-W[1]),Z=Math.max(1,Math.round(gt/3.4));I.shop.quad([it[0],-.24,it[1]],[W[0],-.24,W[1]],[W[0],U,W[1]],[it[0],U,it[1]],G,[z,0,z+Math.max(.25,Math.round(gt/4)/4),1]),C>U+.5&&I.wall.quad([it[0],U,it[1]],[W[0],U,W[1]],[W[0],C,W[1]],[it[0],C,it[1]],G,[0,0,Z,q])});let B=C<10&&N()<.7;if(B&&T.length===4){let W=[L,C+1.8+N(),F],nt=Tl[Math.floor(N()*4)];T.forEach((it,gt)=>{let Z=T[(gt+1)%4];I.plain.tri([Z[0],C,Z[1]],[it[0],C,it[1]],W,nt)})}else{let W=I.plain,nt=T.map(gt=>new kt(...gt)),it=B?Tl[Math.floor(N()*4)]:11118495;for(let[gt,Z,rt]of rs.triangulateShape(nt,[])){let lt=T[gt],wt=T[Z],at=T[rt],Ut=(wt[0]-lt[0])*(at[1]-lt[1])-(wt[1]-lt[1])*(at[0]-lt[0]),ee=At=>[At[0],C,At[1]];Ut>0?W.tri(ee(lt),ee(at),ee(wt),it):W.tri(ee(lt),ee(wt),ee(at),it)}C>12&&W.box(3,1.8,3,L,C,F,13223611)}}for(let _ of M.values())x(_.plain,n),x(_.wall,r,!0),x(_.shop,a,!0);for(let[_,C]of e.sec){let T=_*t.ds+34,L=t.pose(T),F=t.hw(T)+.5,I=new te;for(let U of[-1,1])I.box(.22,6.9,.22,U*F,0,0,8226692);I.box(F*2,.2,.2,0,6.7,0,8226692);let N=new yn;N.add(new re(I.geometry(),n));let G=gs(1024,224,(U,q,B)=>{U.fillStyle="#0b6b4a",U.fillRect(0,0,q,B),U.strokeStyle="#fff",U.lineWidth=10,U.strokeRect(14,14,q-28,B-28),U.fillStyle="#fff",U.textAlign="center",U.textBaseline="middle";let W=118;do U.font=`700 ${W}px system-ui,sans-serif`;while(U.measureText(C).width>q-110&&(W-=4));U.fillText(C,q/2,B/2+6)},!1),z=new re(new Dn(6.4,1.4),new Pe({map:G}));z.position.set(0,6.5,.16),N.add(z),N.position.set(L.x,0,L.z),N.rotation.y=Math.atan2(-L.fx,-L.fz),i.add(N),s.push(N),N.userData.c=new k(L.x,0,L.z)}let g=new k;return{plain:n,roadM:o,markM:p,wallM:r,shopM:a,bulbM:l,poolM:c,pools:h,cull(_){for(let C of s){let T=C.userData.c||C.geometry.boundingSphere.center,L=C.userData.c?C.userData.r||12:C.geometry.boundingSphere.radius;C.visible=g.copy(T).sub(_).length()-L<300}}}}var wr=i=>new Ct(i),Va=(i,t,e,n,s,r,a,o)=>({haze:wr(i),high:wr(t),sky:wr(e),ground:wr(n),hemi:s,sun:wr(r),sunI:a,night:o}),P1=Va(14673628,7319766,15398143,11573884,2.1,16773330,2.2,0),L1=Va(15774857,7174568,16768196,9071196,1.55,16751189,2.3,.4),Al=Va(2240842,660520,10335456,4868696,1.15,9414360,.45,1),D1=[[0,P1],[.34,P1],[.44,L1],[.5,L1],[.6,Al],[.86,Al],[.93,L1],[1,P1]];function Rl(i,t,e,n){let s=Va(0,0,0,0,0,0,0,0),r=i.userData.sky,a=r.geometry.attributes.position,o=r.geometry.attributes.color,l=new Ct,c=new Ct,h=new Ct,d=420,u=Array.from({length:d},()=>[Math.random()*26-13,Math.random()*14,Math.random()*30-18,.8+Math.random()*.5]),p=new Ae;p.setAttribute("position",new Ke(new Float32Array(d*6),3));let x=new is({color:14017514,transparent:!0,opacity:0,fog:!1}),S=new Ws(p,x);S.frustumCulled=!1,S.visible=!1,i.add(S);let f=0;return{now:s,update(m,M,E,b,R,w,g,_){if(_||f++%4===0){let C=0;for(;D1[C+1][0]<M;)C++;let[T,L]=D1[C],[F,I]=D1[C+1],N=(M-T)/(F-T),G=N*N*(3-2*N);for(let B of["haze","high","sky","ground","sun"])s[B].copy(L[B]).lerp(I[B],G);for(let B of["hemi","sunI","night"])s[B]=L[B]+(I[B]-L[B])*G;let z=E*.85,U=1-s.night*.72;s.haze.lerp(c.setRGB(.34*U,.4*U,.43*U),z),s.high.lerp(c.setRGB(.17*U,.22*U,.26*U),z),s.sunI*=1-z*.75,s.hemi*=1-z*.2;let q=Math.max(s.night,z*.45);i.background.copy(s.haze),i.fog.color.copy(s.haze),i.fog.near=90-z*45,i.fog.far=290-z*85,e.color.copy(s.sky),e.groundColor.copy(s.ground),e.intensity=s.hemi,n.color.copy(s.sun),n.intensity=s.sunI,s.glow=q;for(let B=0;B<a.count;B++)l.copy(s.haze).lerp(s.high,Math.min(1,Math.max(0,a.getY(B)/320*1.9-.08))),o.setXYZ(B,l.r,l.g,l.b);o.needsUpdate=!0,t.roadM.color.setScalar(1).lerp(h.setRGB(.56,.62,.68),E),t.markM.color.setScalar(1-s.night*.45),t.wallM.emissive.setScalar(q*.85),t.shopM.emissive.setScalar(q*.9),t.bulbM.color.setRGB(1,.93,.78).multiplyScalar(.75+q*.25),t.poolM.opacity=q*.5;for(let B of t.pools)B.material.visible=q>.03}if(S.visible=E>.25,x.opacity=Math.max(0,b?E:E-.5)*.5,S.visible){let C=p.attributes.position.array,T=Math.cos(w),L=Math.sin(w),F=g*.035;u.forEach((I,N)=>{I[1]-=26*m*I[3],I[1]<0&&(I[1]+=14);let G=I[0],z=I[1]-6,U=I[2],q=(W,nt)=>R.x+T*W+L*nt,B=(W,nt)=>R.z-L*W+T*nt;C[N*6]=q(G,U),C[N*6+1]=R.y+z,C[N*6+2]=B(G,U),C[N*6+3]=q(G,U-F),C[N*6+4]=R.y+z+.75,C[N*6+5]=B(G,U-F)}),p.attributes.position.needsUpdate=!0}}}}function Cl(i){let e=new Hs(new Dn(1,1),new Pe({map:br(),transparent:!0,blending:$n,depthWrite:!1,fog:!1}),220);e.frustumCulled=!1,e.renderOrder=3,e.setColorAt(0,new Ct(1,1,1)),i.add(e);let n=new Ie,s=new Ct,r=0;return{begin(){r=0},add(a,o,l,c,h,d,u){r>=220||(n.position.set(o,l,c).applyEuler(a.rotation).add(a.position),n.rotation.copy(a.rotation),n.scale.setScalar(h),n.updateMatrix(),e.setMatrixAt(r,n.matrix),e.setColorAt(r++,s.set(d).multiplyScalar(u)))},end(){e.count=r,e.visible=r>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}}var K5={motorbike:[62,"sawtooth",.05],car:[46,"sawtooth",.045],bus:[30,"square",.05],bicycle:null},Ha=class{constructor(t){this.muted=t,this.tick=0,this.honkT=5}start(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t,n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=Math.random()*2-1;this.noise=n,this.out=e.createGain(),this.out.gain.value=this.muted?0:.8;let r=e.createDynamicsCompressor();this.out.connect(r),r.connect(e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.eg=e.createGain(),this.eg.gain.value=0,this.o1=e.createOscillator(),this.o2=e.createOscillator(),this.o2.type="triangle",this.o1.connect(this.lp),this.o2.connect(this.lp),this.lp.connect(this.eg),this.eg.connect(this.out),this.o1.start(),this.o2.start();let a=(o,l,c)=>{let h=e.createBufferSource(),d=e.createBiquadFilter(),u=e.createGain();return h.buffer=n,h.loop=!0,d.type=o,d.frequency.value=l,d.Q.value=c,u.gain.value=0,h.connect(d),d.connect(u),u.connect(this.out),h.start(),u};this.wind=a("bandpass",420,.5),this.street=a("lowpass",190,.4),this.rain=a("highpass",2400,.3),this.skid=a("bandpass",1300,3)}this.ctx.resume()}setMuted(t){this.muted=t,this.ctx&&this.out.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.03)}quiet(){if(this.ctx)for(let t of[this.eg,this.wind,this.street,this.rain,this.skid])t.gain.setTargetAtTime(0,this.ctx.currentTime,.06)}update(t,{key:e,v:n,vmax:s,wet:r,brake:a,scrape:o,near:l}){if(!this.ctx)return;let c=this.ctx.currentTime,h=(p,x,S=.06)=>p.setTargetAtTime(x,c,S),d=K5[e],u=Math.min(1.4,n/s);if(d){let p=Math.min(3.999,u*4),x=d[0]*(.95+p%1*.75+Math.floor(p)*.22);this.o1.type=d[1],h(this.o1.frequency,x),h(this.o2.frequency,x*2.01),h(this.lp.frequency,260+u*900),h(this.eg.gain,d[2]*(a?.55:1)*(.7+u*.6))}else h(this.eg.gain,0),(this.tick-=t*n)<0&&(this.tick=1.5,this.blip(2100,.018,.02,"square"));if(h(this.wind.gain,u*u*.09),h(this.street.gain,.16),h(this.rain.gain,r*.11,.4),h(this.skid.gain,o?.12:a&&n>6?.035:0),(this.honkT-=t)<0&&(this.honkT=3.5+Math.random()*7,l.length)){let p=l[Math.floor(Math.random()*l.length)];this.honk(p.type,p.pan,p.d)}}env(t,e,n,s=0){let r=this.ctx.currentTime+s;return t.gain.setValueAtTime(1e-4,r),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),r+.008),t.gain.exponentialRampToValueAtTime(1e-4,r+n),r}blip(t,e,n,s="sine",r=0,a=t,o=0){if(!this.ctx)return;let l=this.ctx.createOscillator(),c=this.ctx.createGain(),h=c;l.type=s;let d=this.env(c,e,n,r);l.frequency.setValueAtTime(t,d),l.frequency.exponentialRampToValueAtTime(a,d+n),this.ctx.createStereoPanner&&(h=this.ctx.createStereoPanner(),h.pan.value=o,c.connect(h)),l.connect(c),h.connect(this.out),l.start(d),l.stop(d+n+.02)}hiss(t,e,n,s="lowpass"){if(!this.ctx)return;let r=this.ctx.createBufferSource(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();r.buffer=this.noise,a.type=s,a.frequency.value=t;let l=this.env(o,e,n);r.connect(a),a.connect(o),o.connect(this.out),r.start(l,Math.random()),r.stop(l+n+.02)}honk(t,e,n){let s=.07*Math.max(.25,1-n/60),r={moto:520,car:400,angkot:360,bus:210,becak:1500}[t]||420;if(t==="becak"){this.blip(r,s,.3,"sine",0,r,e),this.blip(r,s,.3,"sine",.18,r,e);return}for(let a of[0,.17])this.blip(r,s,.13,"square",a,r,e),this.blip(r*1.25,s*.7,.13,"square",a,r*1.25,e)}crash(t){this.hiss(900+t*500,.5+t*.3,.35+t*.2),this.blip(120,.4,.25,"triangle",0,45),this.hiss(4200,.12,.5,"highpass")}bump(){this.blip(95,.5,.14,"triangle",0,50),this.hiss(500,.25,.1)}splash(){this.hiss(1500,.16,.3,"highpass")}near(t){this.hiss(1100,.12,.22,"bandpass"),this.blip(620+t*90,.07,.16,"sine")}good(){this.blip(660,.09,.12),this.blip(880,.09,.2,"sine",.1)}fine(){this.blip(300,.1,.16,"square"),this.blip(220,.1,.28,"square",.17)}over(){[392,330,262].forEach((t,e)=>this.blip(t,.13,.35,"triangle",.25+e*.2))}click(){this.blip(700,.05,.05,"triangle")}};var Ot=i=>document.querySelector(i),Re=fl(dl),mi={get(i,t){try{return JSON.parse(localStorage.getItem("sbyrush."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("sbyrush."+i,JSON.stringify(t))}catch{}}},Ya=new Fa({canvas:Ot("#view"),antialias:!0,powerPreference:"high-performance"}),V1=14673628,_e=new Fs;_e.background=new Ct(V1);_e.fog=new Us(V1,90,290);var Xe=new Ve(60,1,.5,340),Ul=new ir(15398143,11573884,2.1);_e.add(Ul);var H1=new ar(16773330,2.2);H1.position.set(-60,90,35);_e.add(H1);{let i=new tr(320,16,10),t=i.attributes.position,e=[],n=new Ct(V1),s=new Ct(7319766),r=new Ct;for(let o=0;o<t.count;o++)r.copy(n).lerp(s,Math.min(1,Math.max(0,t.getY(o)/320*1.9-.08))),e.push(r.r,r.g,r.b);i.setAttribute("color",new Qt(e,3));let a=new re(i,new Pe({vertexColors:!0,side:Le,fog:!1,depthWrite:!1}));a.renderOrder=-1,a.frustumCulled=!1,_e.add(a),_e.userData.sky=a}var Ui=El(_e,Re),Il=Rl(_e,Ui,Ul,H1),Wa=Cl(_e),Me=new Ha(mi.get("muted",!1)),N1=new Map,Ja=(i,t,e)=>{let n=e?"p":Math.floor(t*12),s=i+n;return N1.has(s)||N1.set(s,jn[i](e?0:(n+.5)/12,e).geometry()),N1.get(s)},U1={},W1=new Pe({color:16753183}),X1=i=>{var t;return U1[t=i.type+i.l]??(U1[t]=(()=>{let e=new te,n=i.type==="moto"?.72:i.type==="bus"?1.35:.82;for(let s of[-1,1])e.box(.2,.16,.08,i.w/2-.05,n,s*i.l/2,16777215);return e.geometry()})())},Pi=new Map;function q1(i,t,e,n,s,r){let a=Re.pose(t,e);i.position.set(a.x,0,a.z),i.rotation.set(0,Math.atan2(-a.fx,-a.fz)-Math.atan2(n,Math.max(4,s))*.8,-n*r,"YXZ")}function Q5(){let i=new Set;for(let t of mt.cars){i.add(t.id);let e=Pi.get(t.id);if(!e){e=new re(Ja(t.type,t.tint,!1),Ui.plain);let s=new re(X1(t),W1);s.visible=!1,e.add(s),_e.add(e),Pi.set(t.id,e)}q1(e,t.s,t.x,t.vx,t.v,t.type==="moto"?.09:0);let n=e.children[0];n.visible=!!t.sig&&mt.time*5%1<.55,n.scale.x=t.sig||1}for(let[t,e]of Pi)i.has(t)||(_e.remove(e),Pi.delete(t))}var dn=new re(Ja("car",0,!0),Ui.plain);_e.add(dn);W1.side=un;var Cr=new re(X1({type:"moto",w:.75,l:2}),W1);Cr.visible=!1;dn.add(Cr);var B1=(()=>{let i=new Ae;i.setAttribute("position",new Qt([-.7,.05,0,.7,.05,0,4.2,.05,-19,-4.2,.05,-19],3)),i.setAttribute("uv",new Qt([.2,.5,.8,.5,1,0,0,0],2)),i.setIndex([0,1,2,0,2,3]);let t=new re(i,new Pe({map:br(),color:16771517,transparent:!0,opacity:0,blending:$n,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return t.renderOrder=2,dn.add(t),t})(),Li=new Map,j5=new Un({vertexColors:!0,transparent:!0,opacity:.8}),F1={},Pl=(i,t)=>{var e;return F1[e=Math.floor(i*5)+"."+t]??(F1[e]=jn.ped((Math.floor(i*5)+.5)/5,t).geometry())};function tf(i){let t=new Set;for(let e of mt.hazards){t.add(e.id);let n=Li.get(e.id);n||(n=new re(e.type==="ped"?Pl(e.tint,0):Ja(e.type==="wrong"?"moto":e.type,e.tint,!1),e.type==="puddle"?j5:Ui.plain),n.userData.t=0,_e.add(n),Li.set(e.id,n)),q1(n,e.s,e.x,0,9,0),e.type==="wrong"&&(n.rotation.y+=Math.PI),e.type==="ped"?(n.geometry=Pl(e.tint,e.walk?mt.time*(e.hit?5:2.6)%1<.5?1:-1:0),n.rotation.y+=e.walk?-Math.sign(e.vx)*Math.PI/2:e.side*Math.PI/2*(e.done?-1:1)):e.hit&&(e.type==="cart"||e.type==="wrong")&&(n.userData.t=Math.min(1,n.userData.t+i*3),n.rotation.z=-e.side*1.35*n.userData.t,n.position.y=.25*n.userData.t)}for(let[e,n]of Li)t.has(e)||(_e.remove(n),Li.delete(e))}var ef=new Js(.2,14),Fl={red:16724772,yellow:16757792,green:3530874},nf=Re.lights.map((i,t)=>{let e=new yn,n=Re.hw(i+8),s=Re.pose(i+8),r=new te,a={};r.box(.2,6.6,.2,-n-.5,0,0,5134936).box(n+.9,.16,.16,-n/2-.1,6.3,0,5134936);let o=[[-n-.5,2.6],[.2,4.9]];for(let[u,p]of o)r.box(.66,1.75,.3,u,p,.12,1711391);e.add(new re(r.geometry(),Ui.plain)),["red","yellow","green"].forEach((u,p)=>{a[u]=o.map(([x,S])=>{let f=new re(ef,new Pe({color:Fl[u]}));return f.position.set(x,S+1.42-p*.53,.29),e.add(f),f})}),e.position.set(s.x,0,s.z),e.rotation.y=Math.atan2(-s.fx,-s.fz);let l=new te,c=Re.hw(i)-.3,h=(u,p)=>{let x=Re.pose(i+u,p);return[x.x,.016,x.z]};l.quad(h(0,-c),h(0,c),h(.45,c),h(.45,-c),16777215);let d=new re(l.geometry(),Ui.markM);return _e.add(e,d),{g:e,line:d,lamps:a,i:t,s:i}});function sf(){for(let i of nf){let t=Re.wrap(i.s-mt.p.s+40);if(i.g.visible=i.line.visible=mt.law&&t<300,i.g.visible){let e=mt.lightState(i.i)[0];for(let n in i.lamps)for(let s of i.lamps[n])s.material.color.set(Fl[n]).multiplyScalar(n===e?1:.13)}}}var Ol=Array.from({length:16},()=>{let i=new re(new ai(.16,.16,.16),new Pe({color:16763176}));return i.visible=!1,_e.add(i),{o:i,v:new k,t:0}});function Ll(i,t,e){let n=Re.pose(i,t);for(let s of Ol)s.o.position.set(n.x,.8,n.z),s.v.set((Math.random()-.5)*7+n.fx*mt.p.v*.6,2+Math.random()*4,(Math.random()-.5)*7+n.fz*mt.p.v*.6),s.t=.7,s.o.visible=!0,s.o.material.color.set(e||(Math.random()<.5?16763176:16052970))}var sn="menu",Ne=mi.get("vehicle","motorbike"),rn=mi.get("mode","rush"),mt,Di=0,Er=0,Ar=0,Dl=0,z1=0;Ii[Ne]||(Ne="motorbike");Mr[rn]||(rn="rush");var k1=()=>rn==="rush"?Ne:rn+":"+Ne,_s=mi.get("best",{}),De={left:!1,right:!1,brake:!1,gas:!1},rf={bicycle:[6.8,3.5],motorbike:[7.4,3.7],car:[10.2,5],bus:[15.5,7.6]},af={rush:12,invincible:12,law:2050};function $a(){mt=new yr(Re,Ne,Math.random,af[rn],{mode:rn,clock:[.04,.36,.56,.04][Math.floor(Math.random()*4)]+Math.random()*.06}),document.body.dataset.rules=rn,Cr.geometry=X1({type:{motorbike:"moto",bicycle:"moto",car:"car",bus:"bus"}[Ne],w:mt.p.w,l:mt.p.l}),B1.position.z=-mt.p.l/2;for(let i of Li.values())_e.remove(i);Li.clear(),Za=!0,dn.geometry=Ja(Ne,0,!0),dn.visible=!0,Er=mt.p.x,Ar=0;for(let i of Pi.values())_e.remove(i);Pi.clear()}function vs(i){sn=i,document.body.dataset.mode=i,i!=="play"&&(Me.quiet(),De.left=De.right=De.brake=De.gas=!1,document.querySelectorAll(".pad").forEach(t=>t.classList.remove("on")))}var Za=!0;function Ka(){Me.start(),$a(),vs("play"),J1(!0),xs("")}function Y1(){$a(),vs("menu"),Z1()}function Bl(){let i=k1(),t=_s[i]||0,e=mt.score>t;e&&(_s[i]=mt.score,mi.set("best",_s)),Ot("#end-title").textContent=e&&t?"New best score":mt.over?mt.law?"Licence revoked":"Too much damage":"Drive finished",Ot("#end-score").textContent=mt.score.toLocaleString("en"),Ot("#end-near-l").textContent=mt.law?"Good moves":"Close passes",Ot("#end-dist").textContent=(mt.dist/1e3).toFixed(2)+" km",Ot("#end-near").textContent=mt.near,Ot("#end-best").textContent=(_s[i]||0).toLocaleString("en"),Ot("#end-where").textContent=`Stopped on ${Re.street(mt.p.s)} by ${Ii[Ne].name.toLowerCase()}`+(mt.law?`, ${mt.faults} ${mt.faults===1?"offence":"offences"}`:""),vs("end"),Ot("#again").focus({preventScroll:!0})}var of=i=>`<i style="transform:scaleX(${i})"></i>`;function Z1(){Ot("#pick").innerHTML=Object.entries(Ii).map(([t,e])=>`<button role="radio" aria-checked="${t===Ne}" data-k="${t}">${e.name}</button>`).join(""),Ot("#rules").innerHTML=Object.entries(Mr).map(([t,e])=>`<button role="radio" aria-checked="${t===rn}" data-r="${t}">${e.name}</button>`).join("");let i=Ii[Ne];Ot("#blurb").textContent=Mr[rn].blurb,Ot("#stats").innerHTML=[["Speed",i.vmax/23],["Handling",i.steer*i.resp/58*.85+.1],["Strength",i.hp/6.8]].map(([t,e])=>`<dt>${t}</dt><dd>${of(Math.min(1,e).toFixed(2))}</dd>`).join(""),Ot("#best").textContent=_s[k1()]?`Best score ${_s[k1()].toLocaleString("en")}`:"No score yet"}Ot("#pick").onclick=i=>{let t=i.target.dataset.k;t&&(Ne=t,mi.set("vehicle",t),$a(),Z1(),Ot(`[data-k=${t}]`).focus({preventScroll:!0}))};Ot("#rules").onclick=i=>{let t=i.target.dataset.r;t&&(rn=t,mi.set("mode",t),Me.click(),$a(),Z1(),Ot(`[data-r=${t}]`).focus({preventScroll:!0}))};Ot("#rules").onkeydown=i=>{let t={ArrowRight:1,ArrowLeft:-1}[i.key];if(t){let e=Object.keys(Mr),n=e[(e.indexOf(rn)+t+3)%3];Ot(`[data-r=${n}]`).click()}};function zl(i){Me.setMuted(i),mi.set("muted",i),document.querySelectorAll(".mute").forEach(t=>{t.setAttribute("aria-pressed",i),t.classList.toggle("off",i)}),Ot("#sound-row").textContent=i?"Turn sound on":"Turn sound off"}document.querySelectorAll(".mute").forEach(i=>i.onclick=()=>{Me.start(),zl(!Me.muted)});Ot("#finish").onclick=Bl;for(let[i,t]of[["#sig-l",-1],["#sig-r",1]])Ot(i).onpointerdown=e=>{e.preventDefault(),sn==="play"&&(mt.setSignal(t),Me.click())};Ot("#pick").onkeydown=i=>{let t={ArrowRight:1,ArrowLeft:-1}[i.key];if(t){i.stopPropagation();let e=Object.keys(Ii),n=e[(e.indexOf(Ne)+t+4)%4];Ot(`[data-k=${n}]`).click()}};Ot("#play").onclick=Ka;Ot("#again").onclick=Ka;Ot("#restart").onclick=Ka;document.querySelectorAll(".to-menu").forEach(i=>i.onclick=Y1);Ot("#pause").onclick=()=>sn==="play"&&!mt.over&&vs("pause");Ot("#resume").onclick=()=>{G1=performance.now(),Me.start(),vs("play")};document.addEventListener("visibilitychange",()=>{document.hidden&&sn==="play"&&!mt.over&&vs("pause"),document.hidden&&Me.ctx?.suspend()});document.querySelectorAll(".pad").forEach(i=>{let t=i.dataset.k,e=n=>{De[t]=n,i.classList.toggle("on",n)};i.onpointerdown=n=>{n.preventDefault();try{i.setPointerCapture(n.pointerId)}catch{}e(!0)},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>e(!1)});addEventListener("contextmenu",i=>i.preventDefault());var kl={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowDown:"brake",s:"brake"," ":"brake",ArrowUp:"gas",w:"gas"};addEventListener("keydown",i=>{if(sn==="play"){let t=kl[i.key];t&&(De[t]=!0,i.preventDefault()),mt.law&&!i.repeat&&(i.key==="q"||i.key==="e")&&mt.setSignal(i.key==="q"?-1:1)}(i.key==="Escape"||i.key==="p")&&!i.repeat&&(sn==="play"?Ot("#pause").click():sn==="pause"&&Ot("#resume").click())});addEventListener("keyup",i=>{let t=kl[i.key];t&&(De[t]=!1)});addEventListener("blur",()=>{De.left=De.right=De.brake=De.gas=!1});var Ni={},Rr=(i,t)=>{Ni[i]!==t&&(Ni[i]=t,Ot(i).textContent=t)};function J1(i){i&&(Ni={}),Rr("#score",mt.score.toLocaleString("en")),Rr("#speed",Math.round(mt.p.v*3.6)+" km/h"),Rr("#street",Re.street(mt.p.s));let t=Math.max(0,mt.state);lf(),Ni.h!==t&&(Ni.h=t,Ot("#hp i").style.transform=`scaleX(${t})`,Ot("#hp").classList.toggle("low",t<.35),Ot("#hp").setAttribute("aria-valuenow",Math.round(t*100)))}function lf(){let i="",t="";if(mt.law){Rr("#limit",String(mt.limit)),Ot("#limit").classList.toggle("over",mt.p.v*3.6>mt.limit+4);let e=mt.time*3%1<.6;Ot("#sig-l").classList.toggle("on",mt.signal<0&&e),Ot("#sig-r").classList.toggle("on",mt.signal>0&&e);let n=mt.nextLight(mt.p.s+mt.p.l/2);if(n.d<120){let[s,r]=mt.lightState(n.i);i=`${{red:"Red",yellow:"Yellow",green:"Green"}[s]} light, ${Math.round(n.d)} m, ${Math.ceil(r)} s`,t=s}}if(!i)for(let e of Sr)Re.wrap(e.s-mt.p.s+25)<95&&(i=`${e.name} on the ${e.side<0?"left":"right"}`);Rr("#notice",i),Ni.nc!==i+t&&(Ni.nc=i+t,Ot("#notice").className="hud keep "+(i?"show ":"")+t)}var Nl;function xs(i,t){let e=Ot("#toast");e.textContent=i,e.className=i?t?"bad":"show":"",clearTimeout(Nl),i&&(Nl=setTimeout(()=>e.className="",t?1300:900))}function $1(){let i=innerWidth,t=innerHeight;Ya.setPixelRatio(Xa),Ya.setSize(i,t,!1),Xe.aspect=i/t,Xe.fov=i<t?66:50,Xe.updateProjectionMatrix()}var Xa=Math.min(devicePixelRatio||1,2),Tr=0;addEventListener("resize",$1);$1();var cf=new k;function Gl(i){let t=mt.p;Q5(),tf(i),sf(),q1(dn,t.s,t.x,t.vx,t.v,t.w<1?.075:.012),Cr.visible=mt.law&&!!mt.signal&&mt.time*5%1<.55,Cr.scale.x=mt.signal||1,dn.visible=mt.over||mt.inv<=0||mt.time*9%1<.62,mt.over&&(z1+=i,t.w<1&&!mt.law&&(dn.rotation.z=Math.min(1.35,z1*4)));for(let n of Ol)n.t>0&&(n.t-=i,n.v.y-=14*i,n.o.position.addScaledVector(n.v,i),n.o.rotation.x+=9*i,n.o.position.y<.08&&(n.o.position.y=.08,n.v.multiplyScalar(.5)),n.o.visible=n.t>0);if(sn==="menu"){Dl+=i;let n=Re.pose(t.s,t.x),s=Math.atan2(-n.fx,-n.fz)+.65+Math.sin(Dl*.25)*.45,r={bicycle:4.6,motorbike:4.8,car:8,bus:15}[Ne]*(Xe.aspect<1?1.12:1);Xe.position.set(n.x+Math.sin(s)*r,r*.27+.7,n.z+Math.cos(s)*r),Xe.lookAt(n.x,Xe.aspect<1?-r*.2:.8,n.z)}else{let[n,s]=rf[Ne];Er+=(t.x-Er)*Math.min(1,7*i),Ar+=(t.v-Ar)*Math.min(1,3*i);let r=n+Ar*.06,a=Re.pose(t.s-r,Er*.9),o=Re.pose(t.s+9+Ar*.25,Er*.8);Di=Math.max(0,Di-i*2.2),Xe.position.set(a.x+(Math.random()-.5)*Di*.5,s+(Math.random()-.5)*Di*.4,a.z),Xe.lookAt(cf.set(o.x,.6,o.z))}Il.update(i,mt.clock,mt.wet,mt.raining,Xe.position,Math.atan2(Xe.position.x-dn.position.x,Xe.position.z-dn.position.z),t.v,Za),Za=!1;let e=Il.now.glow;if(B1.material.opacity=e*.55,B1.visible=e>.05,Wa.begin(),e>.05){let n=(s,r,a,o)=>{let l=r<1.3?[0]:[-r/2+.25,r/2-.25];for(let c of l)Wa.add(s,c,a,o/2+.12,r<1?.8:1.1,16722456,e)};for(let s of mt.cars){let r=Pi.get(s.id);r&&s.s>t.s-12&&n(r,s.w,s.type==="moto"?.62:s.type==="bus"?1:.68,s.l)}dn.visible&&n(dn,t.w,t.w<1?.64:t.w>2?1:.68,t.l);for(let s of mt.hazards)if(s.type==="wrong"&&!s.hit){let r=Li.get(s.id);if(r){let a=r.rotation.y;r.rotation.y-=Math.PI,Wa.add(r,0,.95,1.1,2.2,16773580,e),r.rotation.y=a}}}Wa.end(),_e.userData.sky.position.copy(Xe.position),Ui.cull(Xe.position),Ya.render(_e,Xe)}function Vl(i){mt.step(i,{steer:(De.right?1:0)-(De.left?1:0),brake:De.brake,gas:De.gas});for(let t of mt.events.splice(0)){if(t.type==="near"&&Me.near(t.combo),t.type==="near"&&xs(t.combo>1?`Close! +${t.pts}  \xD7${t.combo}`:`Close! +${t.pts}`),t.type==="good"&&(Me.good(),xs(`${t.text} +${t.pts}`)),t.type==="fine"&&(Me.fine(),xs(`${t.text}, licence -${t.pts}`,!0)),t.type==="bump"&&(Me.bump(),Di=Math.min(1,Di+.35),xs("Pothole",!0)),t.type==="splash"&&(Me.splash(),Ll(t.s,t.x,12178398)),t.type==="crash"){Me.crash(t.power),Di=Math.min(1,.35+t.power*.4),Ll(t.s,t.x),mt.law||xs("Crash",!0);try{navigator.vibrate?.(t.power>.8?120:50)}catch{}}t.type==="over"&&(z1=0,Me.quiet(),Me.over(),setTimeout(()=>mt.over&&sn==="play"&&Bl(),900))}}var G1=performance.now(),O1=0;function Hl(i){requestAnimationFrame(Hl);let t=(i-G1)/1e3;G1=i;let e=Math.min(.1,t);if(!(sn==="pause"||sn==="end")){if(sn==="play"){for(O1+=e;O1>=1/60;)Vl(1/60),O1-=1/60;J1(),mt.over||Me.update(e,{key:Ne,v:mt.p.v,vmax:mt.spec.vmax,wet:mt.wet,brake:De.brake,scrape:mt.scrape,near:mt.cars.filter(n=>Math.abs(n.s-mt.p.s)<45).map(n=>({type:n.type,d:Math.abs(n.s-mt.p.s),pan:Math.max(-1,Math.min(1,(n.x-mt.p.x)/6))}))}),Tr=t>.024&&t<.2?Tr+1:Math.max(0,Tr-.5),Tr>50&&Xa>1&&(Xa=Math.max(1,Xa-.35),Tr=0,$1())}Gl(e)}}zl(Me.muted);Y1();requestAnimationFrame(Hl);var hf=matchMedia("(display-mode: standalone)").matches||navigator.standalone;"serviceWorker"in navigator&&isSecureContext&&navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{Ot("#offline").textContent="Ready to play offline",!hf&&/iPhone|iPad/.test(navigator.userAgent)&&(Ot("#offline").textContent+=". To install: Share, then Add to Home Screen")}).catch(()=>{});var qa;addEventListener("beforeinstallprompt",i=>{i.preventDefault(),qa=i,Ot("#install").hidden=!1});Ot("#install").onclick=async()=>{qa?.prompt(),await qa?.userChoice,qa=null,Ot("#install").hidden=!0};addEventListener("appinstalled",()=>Ot("#install").hidden=!0);Ot("#loading").remove();window.game={get sim(){return mt},get mode(){return sn},input:De,renderer:Ya,tick:Vl,draw:Gl,start:Ka,hud:J1,track:Re,setKey(i,t){Ne=i,t&&(rn=t),Y1()},jump(i,t){mt=new yr(Re,Ne,Math.random,i,{mode:rn,...t}),Za=!0},get snd(){return Me},scene:_e};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
