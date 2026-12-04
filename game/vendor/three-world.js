var jh=0,$l=1,Jh=2;var Ur=0,Fr=1,eu=2,qs=3,Gi=0,dn=1,jn=2,us=0,Ys=1,Ql=2,jl=3,Jl=4,Jn=5;var pn=100,tu=101,nu=102,iu=103,su=104,ei=200,Dn=201,ru=202,au=203,Gn=204,bi=205,ou=206,lu=207,cu=208,hu=209,uu=210,fu=211,du=212,pu=213,mu=214,Pa=0,La=1,Da=2,zs=3,Na=4,Ua=5,Fa=6,Oa=7,lo=0,gu=1,xu=2,ti=0,ec=1,tc=2,nc=3,ic=4,sc=5,rc=6,ac=7;var oc=300,fs=301,Zs=302,co=303,ho=304,Ba=1e3,Cn=1001,za=1002,gt=1003,_u=1004;var Or=1005;var Nt=1006,uo=1007;var Vn=1008;var Bt=1009,lc=1010,cc=1011,Ks=1012,fo=1013,bn=1014,Nn=1015,Hn=1016,po=1017,mo=1018,ds=1020,hc=35902,uc=35899,fc=1021,dc=1022,wn=1023,mi=1026,wi=1027,ps=1028,go=1029,Vi=1030,xo=1031;var _o=1033,Br=33776,zr=33777,kr=33778,Gr=33779,yo=35840,vo=35841,Mo=35842,So=35843,bo=36196,wo=37492,Ao=37496,Eo=37488,To=37489,Vr=37490,Co=37491,Ro=37808,Io=37809,Po=37810,Lo=37811,Do=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Go=37820,Vo=37821,Ho=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,Hr=36285,Zo=36286;var yr=2300,ka=2301,Ra=2302,Gl=2303,Vl=2400,Hl=2401,Wl=2402;var yu=3200;var Ko=0,vu=1,Yt="",vn="srgb",gi="srgb-linear",vr="linear",mt="srgb";var Ia=7680;var Mu=519,Su=512,bu=513,wu=514,pc=515,Au=516,Eu=517,mc=518,gc=519,Tu=35044;var xc="300 es",Rn=2e3,ks=2001;function bd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cu(){let n=Mr("canvas");return n.style.display="block",n}var Ah={},Gs=null;function _c(...n){let e="THREE."+n.shift();Gs?Gs("log",e,...n):console.log(e,...n)}function Ru(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Ru(n);let e="THREE."+n.shift();if(Gs)Gs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Ru(n);let e="THREE."+n.shift();if(Gs)Gs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _r(...n){let e=n.join(" ");e in Ah||(Ah[e]=!0,Ze(...n))}function Iu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Pu={[Pa]:Pa,[Da]:Fa,[Na]:Na,[zs]:Ua,[La]:La,[Fa]:Da,[Oa]:Oa,[Ua]:zs},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,Ga=180/Math.PI;function Wr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Ad(n,e){return(n%e+e)%e}function vl(n,e,t){return(1-t)*n+t*e}function Lu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(n,e){if(e.constructor===Float32Array)return n;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Td(n,e){if(e.constructor===Float32Array)return n;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var wc=class wc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var $e=wc,Mt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],x=r[a+1],y=r[a+2],S=r[a+3];if(h!==S||l!==d||c!==x||u!==y){let m=l*d+c*x+u*y+h*S;m<0&&(d=-d,x=-x,y=-y,S=-S,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b,l=l*g+d*o,c=c*g+x*o,u=u*g+y*o,h=h*g+S*o}else{l=l*g+d*o,c=c*g+x*o,u=u*g+y*o,h=h*g+S*o;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],x=r[a+2],y=r[a+3];return e[t]=o*y+u*h+l*x-c*d,e[t+1]=l*y+u*d+c*h-o*x,e[t+2]=c*y+u*x+o*d-l*h,e[t+3]=u*y-o*h-l*d-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*x*y,this._y=c*x*h-d*u*y,this._z=c*u*y+d*x*h,this._w=c*u*h-d*x*y;break;case"YXZ":this._x=d*u*h+c*x*y,this._y=c*x*h-d*u*y,this._z=c*u*y-d*x*h,this._w=c*u*h+d*x*y;break;case"ZXY":this._x=d*u*h-c*x*y,this._y=c*x*h+d*u*y,this._z=c*u*y+d*x*h,this._w=c*u*h-d*x*y;break;case"ZYX":this._x=d*u*h-c*x*y,this._y=c*x*h+d*u*y,this._z=c*u*y-d*x*h,this._w=c*u*h+d*x*y;break;case"YZX":this._x=d*u*h+c*x*y,this._y=c*x*h+d*u*y,this._z=c*u*y-d*x*h,this._w=c*u*h-d*x*y;break;case"XZY":this._x=d*u*h-c*x*y,this._y=c*x*h-d*u*y,this._z=c*u*y+d*x*h,this._w=c*u*h+d*x*y;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(i>o&&i>h){let x=2*Math.sqrt(1+i-o-h);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>h){let x=2*Math.sqrt(1+o-i-h);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+h-i-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ac=class Ac{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ac.prototype.isVector3=!0;var V=Ac,Ml=new V,Eh=new Mt,Ec=class Ec{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],x=i[5],y=i[8],S=s[0],m=s[3],g=s[6],M=s[1],b=s[4],v=s[7],w=s[2],p=s[5],f=s[8];return r[0]=a*S+o*M+l*w,r[3]=a*m+o*b+l*p,r[6]=a*g+o*v+l*f,r[1]=c*S+u*M+h*w,r[4]=c*m+u*b+h*p,r[7]=c*g+u*v+h*f,r[2]=d*S+x*M+y*w,r[5]=d*m+x*b+y*p,r[8]=d*g+x*v+y*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,x=c*r-a*l,y=t*h+i*d+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=h*S,e[1]=(s*c-u*i)*S,e[2]=(o*i-s*a)*S,e[3]=d*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=x*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ec.prototype.isMatrix3=!0;var Qe=Ec,Sl=new Qe,Th=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yt?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gi]:{primaries:e,whitePoint:i,transfer:vr,toXYZ:Th,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Th,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var nt=Cd();function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ws,Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=Mr("canvas")),ws.width=e.width,ws.height=e.height;let s=ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pi(t[i]/255)*255):t[i]=pi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rd=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bl(s[a].image)):r.push(bl(s[a]))}else r=bl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Va.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Id=0,wl=new V,hn=class n extends $n{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Cn,s=Cn,r=Nt,a=Vn,o=wn,l=Bt,c=n.DEFAULT_ANISOTROPY,u=Yt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Wr(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ba:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ba:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=oc;hn.DEFAULT_ANISOTROPY=1;var Tc=class Tc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],x=l[5],y=l[9],S=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(y+m)<.1&&Math.abs(c+x+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(x+1)/2,w=(g+1)/2,p=(u+d)/4,f=(h+S)/4,_=(y+m)/4;return b>v&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=p/i,r=f/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=p/s,r=_/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=f/r,s=_/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-y)*(m-y)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-y)/M,this.y=(h-S)/M,this.z=(d-u)/M,this.w=Math.acos((c+x+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tc.prototype.isVector4=!0;var St=Tc,Ha=class extends $n{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ha{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sr=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var oo=class oo{constructor(e,t,i,s,r,a,o,l,c,u,h,d,x,y,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,x,y,S,m)}set(e,t,i,s,r,a,o,l,c,u,h,d,x,y,S,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=x,g[7]=y,g[11]=S,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,x=a*h,y=o*u,S=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=x+y*c,t[5]=d-S*c,t[9]=-o*l,t[2]=S-d*c,t[6]=y+x*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,x=l*h,y=c*u,S=c*h;t[0]=d+S*o,t[4]=y*o-x,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=x*o-y,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,x=l*h,y=c*u,S=c*h;t[0]=d-S*o,t[4]=-a*h,t[8]=y+x*o,t[1]=x+y*o,t[5]=a*u,t[9]=S-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,x=a*h,y=o*u,S=o*h;t[0]=l*u,t[4]=y*c-x,t[8]=d*c+S,t[1]=l*h,t[5]=S*c+d,t[9]=x*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,x=a*c,y=o*l,S=o*c;t[0]=l*u,t[4]=S-d*h,t[8]=y*h+x,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=x*h+y,t[10]=d-S*h}else if(e.order==="XZY"){let d=a*l,x=a*c,y=o*l,S=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+S,t[5]=a*u,t[9]=x*h-y,t[2]=y*h-x,t[6]=o*u,t[10]=S*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Ld)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Pi.crossVectors(i,_n),Pi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Pi.crossVectors(i,_n)),Pi.normalize(),aa.crossVectors(_n,Pi),s[0]=Pi.x,s[4]=aa.x,s[8]=_n.x,s[1]=Pi.y,s[5]=aa.y,s[9]=_n.y,s[2]=Pi.z,s[6]=aa.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],x=i[13],y=i[2],S=i[6],m=i[10],g=i[14],M=i[3],b=i[7],v=i[11],w=i[15],p=s[0],f=s[4],_=s[8],A=s[12],E=s[1],T=s[5],I=s[9],U=s[13],P=s[2],N=s[6],L=s[10],O=s[14],H=s[3],F=s[7],Y=s[11],$=s[15];return r[0]=a*p+o*E+l*P+c*H,r[4]=a*f+o*T+l*N+c*F,r[8]=a*_+o*I+l*L+c*Y,r[12]=a*A+o*U+l*O+c*$,r[1]=u*p+h*E+d*P+x*H,r[5]=u*f+h*T+d*N+x*F,r[9]=u*_+h*I+d*L+x*Y,r[13]=u*A+h*U+d*O+x*$,r[2]=y*p+S*E+m*P+g*H,r[6]=y*f+S*T+m*N+g*F,r[10]=y*_+S*I+m*L+g*Y,r[14]=y*A+S*U+m*O+g*$,r[3]=M*p+b*E+v*P+w*H,r[7]=M*f+b*T+v*N+w*F,r[11]=M*_+b*I+v*L+w*Y,r[15]=M*A+b*U+v*O+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],x=e[14],y=e[3],S=e[7],m=e[11],g=e[15],M=l*x-c*d,b=o*x-c*h,v=o*d-l*h,w=a*x-c*u,p=a*d-l*u,f=a*h-o*u;return t*(S*M-m*b+g*v)-i*(y*M-m*w+g*p)+s*(y*b-S*w+g*f)-r*(y*v-S*p+m*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],x=e[11],y=e[12],S=e[13],m=e[14],g=e[15],M=t*o-i*a,b=t*l-s*a,v=t*c-r*a,w=i*l-s*o,p=i*c-r*o,f=s*c-r*l,_=u*S-h*y,A=u*m-d*y,E=u*g-x*y,T=h*m-d*S,I=h*g-x*S,U=d*g-x*m,P=M*U-b*I+v*T+w*E-p*A+f*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return e[0]=(o*U-l*I+c*T)*N,e[1]=(s*I-i*U-r*T)*N,e[2]=(S*f-m*p+g*w)*N,e[3]=(d*p-h*f-x*w)*N,e[4]=(l*E-a*U-c*A)*N,e[5]=(t*U-s*E+r*A)*N,e[6]=(m*v-y*f-g*b)*N,e[7]=(u*f-d*v+x*b)*N,e[8]=(a*I-o*E+c*_)*N,e[9]=(i*E-t*I-r*_)*N,e[10]=(y*p-S*v+g*M)*N,e[11]=(h*v-u*p-x*M)*N,e[12]=(o*A-a*T-l*_)*N,e[13]=(t*T-i*A+s*_)*N,e[14]=(S*b-y*w-m*M)*N,e[15]=(u*w-h*b+d*M)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,x=r*u,y=r*h,S=a*u,m=a*h,g=o*h,M=l*c,b=l*u,v=l*h,w=i.x,p=i.y,f=i.z;return s[0]=(1-(S+g))*w,s[1]=(x+v)*w,s[2]=(y-b)*w,s[3]=0,s[4]=(x-v)*p,s[5]=(1-(d+g))*p,s[6]=(m+M)*p,s[7]=0,s[8]=(y+b)*f,s[9]=(m-M)*f,s[10]=(1-(d+S))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,u=1/o,h=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Rn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),x=(i+s)/(i-s),y,S;if(l)y=r/(a-r),S=a*r/(a-r);else if(o===Rn)y=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ks)y=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Rn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),x=-(i+s)/(i-s),y,S;if(l)y=1/(a-r),S=a/(a-r);else if(o===Rn)y=-2/(a-r),S=-(a+r)/(a-r);else if(o===ks)y=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};oo.prototype.isMatrix4=!0;var ut=oo,As=new V,Fn=new ut,Pd=new V(0,0,0),Ld=new V(1,1,1),Pi=new V,aa=new V,_n=new V,Rh=new ut,Ih=new Mt,fn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dd=0,Ph=new V,Es=new Mt,ci=new ut,oa=new V,fr=new V,Nd=new V,Ud=new Mt,Lh=new V(1,0,0),Dh=new V(0,1,0),Nh=new V(0,0,1),Uh={type:"added"},Fd={type:"removed"},Ts={type:"childadded",child:null},Al={type:"childremoved",child:null},bt=class n extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new fn,i=new Mt,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oa.copy(e):oa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(fr,oa,this.up):ci.lookAt(oa,fr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ci),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),x=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),x.length>0&&(i.animations=x),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bt.DEFAULT_UP=new V(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Od={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),g=this._getHandJoint(c,S);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),x=.02,y=.005;c.inputState.pinching&&d>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},la={h:0,s:0,l:0};function El(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Ad(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=El(a,r,e+1/3),this.g=El(a,r,e),this.b=El(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=Du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return nt.workingToColorSpace(rn.copy(this),e),Math.round(ct(rn.r*255,0,255))*65536+Math.round(ct(rn.g*255,0,255))*256+Math.round(ct(rn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=vn){nt.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(la);let i=vl(Li.h,la.h,t),s=vl(Li.s,la.s,t),r=vl(Li.l,la.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ne;Ne.NAMES=Du;var xi=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new V,hi=new V,Tl=new V,ui=new V,Cs=new V,Rs=new V,Fh=new V,Cl=new V,Rl=new V,Il=new V,Pl=new St,Ll=new St,Dl=new St,Fi=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),hi.subVectors(i,t),Tl.subVectors(e,t);let a=On.dot(On),o=On.dot(hi),l=On.dot(Tl),c=hi.dot(hi),u=hi.dot(Tl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,x=(c*l-o*u)*d,y=(a*u-o*l)*d;return r.set(1-x-y,y,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,i),Dl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Dl,r.z),a}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),hi.subVectors(e,t),On.cross(hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,i),Rs.subVectors(r,i),Cl.subVectors(e,i);let l=Cs.dot(Cl),c=Rs.dot(Cl);if(l<=0&&c<=0)return t.copy(i);Rl.subVectors(e,s);let u=Cs.dot(Rl),h=Rs.dot(Rl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Cs,a);Il.subVectors(e,r);let x=Cs.dot(Il),y=Rs.dot(Il);if(y>=0&&x<=y)return t.copy(r);let S=x*c-l*y;if(S<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(Rs,o);let m=u*y-x*h;if(m<=0&&h-u>=0&&x-y>=0)return Fh.subVectors(r,s),o=(h-u)/(h-u+(x-y)),t.copy(s).addScaledVector(Fh,o);let g=1/(m+S+d);return a=S*g,o=d*g,t.copy(i).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),ha.subVectors(this.max,dr),Is.subVectors(e.a,dr),Ps.subVectors(e.b,dr),Ls.subVectors(e.c,dr),Di.subVectors(Ps,Is),Ni.subVectors(Ls,Ps),ji.subVectors(Is,Ls);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ji.z,ji.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ji.z,0,-ji.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ji.y,ji.x,0];return!Nl(t,Is,Ps,Ls,ha)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,Is,Ps,Ls,ha))?!1:(ua.crossVectors(Di,Ni),t=[ua.x,ua.y,ua.z],Nl(t,Is,Ps,Ls,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new V,new V,new V,new V,new V,new V,new V,new V],Bn=new V,ca=new In,Is=new V,Ps=new V,Ls=new V,Di=new V,Ni=new V,ji=new V,dr=new V,ha=new V,ua=new V,Ji=new V;function Nl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ji.fromArray(n,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=i.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Dt=new V,fa=new $e,Bd=0,jt=class extends $n{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Td(e,this.array)}};var wr=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ns=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ye=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},zd=new In,pr=new V,Ul=new V,_i=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):zd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Ul)),this.expandByPoint(pr.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kd=0,Tn=new ut,Fl=new bt,Ds=new V,yn=new In,mr=new In,qt=new V,xt=class n extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bd(e)?ns:wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(yn.min,mr.min),yn.expandByPoint(qt),qt.addVectors(yn.max,mr.max),yn.expandByPoint(qt)):(yn.expandByPoint(mr.min),yn.expandByPoint(mr.max))}yn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qt.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),qt.add(Ds)),s=Math.max(s,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new V,l[A]=new V;let u=new V,h=new V,d=new V,x=new $e,y=new $e,S=new $e,m=new V,g=new V;function M(A,E,T){c[A]=c[E]=c[T]=1,u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,T),x.fromBufferAttribute(r,A),y.fromBufferAttribute(r,E),S.fromBufferAttribute(r,T),h.sub(u),d.sub(u),y.sub(x),S.sub(x);let I=1/(y.x*S.y-S.x*y.y);isFinite(I)&&(m.copy(h).multiplyScalar(S.y).addScaledVector(d,-y.y).multiplyScalar(I),g.copy(d).multiplyScalar(y.x).addScaledVector(h,-S.x).multiplyScalar(I),o[A].add(m),o[E].add(m),o[T].add(m),l[A].add(g),l[E].add(g),l[T].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,E=b.length;A<E;++A){let T=b[A],I=T.start,U=T.count;for(let P=I,N=I+U;P<N;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new V,w=new V,p=new V,f=new V;function _(A){p.fromBufferAttribute(s,A),f.copy(p);let E=o[A];v.copy(E),v.sub(p.multiplyScalar(p.dot(E))).normalize(),w.crossVectors(f,E);let I=w.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,E=i.count;A<E;++A)c[A]&&_(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,x=i.count;d<x;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,x=e.count;d<x;d+=3){let y=e.getX(d+0),S=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),x=0,y=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?x=l[S]*o.data.stride+o.offset:x=l[S]*u;for(let g=0;g<u;g++)d[y++]=c[x++]}return new jt(d,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],x=e(d,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let x=c[h];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,x=h.length;d<x;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ol=new V,Gd=new V,Vd=new Qe,zn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ol.subVectors(i,t).cross(Gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ol),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vd.getNormalMatrix(e),s=this.coplanarPoint(Ol).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hd=0,yi=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Ys,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gn,this.blendDst=bi,this.blendEquation=pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var di=new V,Bl=new V,da=new V,pa=new V,Ar=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bl.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(Bl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(da),o=pa.dot(this.direction),l=-pa.dot(da),c=pa.lengthSq(),u=Math.abs(1-a*a),h,d,x,y;if(u>0)if(h=a*l-o,d=a*o-l,y=r*u,h>=0)if(d>=-y)if(d<=y){let S=1/u;h*=S,d*=S,x=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),x=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),x=-h*h+d*(d+2*l)+c;else d<=-y?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),x=-h*h+d*(d+2*l)+c):d<=y?(h=0,d=Math.min(Math.max(-r,-l),r),x=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),x=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),x=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bl).addScaledVector(da,d),x}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,x=e.z-a.z,y=t.x-a.x,S=t.y-a.y,m=t.z-a.z,g=i.x-a.x,M=i.y-a.y,b=i.z-a.z,v=Math.abs(l),w=Math.abs(c),p=Math.abs(u),f,_,A,E,T,I,U,P,N,L,O,H;if(v>=w&&v>=p?(A=l,I=h,N=y,H=g,l>=0?(f=c,_=u,E=d,T=x,U=S,P=m,L=M,O=b):(f=u,_=c,E=x,T=d,U=m,P=S,L=b,O=M)):w>=p?(A=c,I=d,N=S,H=M,c>=0?(f=u,_=l,E=x,T=h,U=m,P=y,L=b,O=g):(f=l,_=u,E=h,T=x,U=y,P=m,L=g,O=b)):(A=u,I=x,N=m,H=b,u>=0?(f=l,_=c,E=h,T=d,U=y,P=S,L=g,O=M):(f=c,_=l,E=d,T=h,U=S,P=y,L=M,O=g)),A===0)return null;let F=f/A,Y=_/A,$=1/A,ue=E-F*I,he=T-Y*I,W=U-F*N,ee=P-Y*N,ye=L-F*H,Ue=O-Y*H,pe=ye*ee-Ue*W,Ve=ue*Ue-he*ye,pt=W*he-ee*ue;if(s){if(pe<0||Ve<0||pt<0)return null}else if((pe<0||Ve<0||pt<0)&&(pe>0||Ve>0||pt>0))return null;let z=pe+Ve+pt;if(z===0)return null;let X=$*(pe*I+Ve*N+pt*H);return(z>0?X<0:X>0)?null:this.at(X/z,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oh=new ut,es=new Ar,ma=new _i,Bh=new V,ga=new V,xa=new V,_a=new V,zl=new V,ya=new V,zh=new V,va=new V,lt=class extends bt{constructor(e=new xt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(zl.fromBufferAttribute(h,e),a?ya.addScaledVector(zl,u):ya.addScaledVector(zl.sub(t),u))}t.add(ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(ma.containsPoint(es.origin)===!1&&(es.intersectSphere(ma,Bh)===null||es.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),es.copy(e.ray).applyMatrix4(Oh),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=d.length;y<S;y++){let m=d[y],g=a[m.materialIndex],M=Math.max(m.start,x.start),b=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let v=M,w=b;v<w;v+=3){let p=o.getX(v),f=o.getX(v+1),_=o.getX(v+2);s=Ma(this,g,e,i,c,u,h,p,f,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let m=y,g=S;m<g;m+=3){let M=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=Ma(this,a,e,i,c,u,h,M,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,S=d.length;y<S;y++){let m=d[y],g=a[m.materialIndex],M=Math.max(m.start,x.start),b=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let v=M,w=b;v<w;v+=3){let p=v,f=v+1,_=v+2;s=Ma(this,g,e,i,c,u,h,p,f,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),S=Math.min(l.count,x.start+x.count);for(let m=y,g=S;m<g;m+=3){let M=m,b=m+1,v=m+2;s=Ma(this,a,e,i,c,u,h,M,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wd(n,e,t,i,s,r,a,o){let l;if(e.side===dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:n}}function Ma(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ga),n.getVertexPosition(l,xa),n.getVertexPosition(c,_a);let u=Wd(n,e,t,i,ga,xa,_a,zh);if(u){let h=new V;Fi.getBarycoord(zh,ga,xa,_a,h),s&&(u.uv=Fi.getInterpolatedAttribute(s,o,l,c,h,new $e)),r&&(u.uv1=Fi.getInterpolatedAttribute(r,o,l,c,h,new $e)),a&&(u.normal=Fi.getInterpolatedAttribute(a,o,l,c,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Fi.getNormal(ga,xa,_a,d.normal),u.face=d,u.barycoord=h}return u}var Qn=class extends hn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=gt,u=gt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new ut,kh=new ut,Sa=[],Gh=new In,Xd=new ut,gr=new lt,xr=new _i,Pn=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ns),Gh.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Gh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ns),xr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),kh.multiplyMatrices(i,Ns),gr.matrixWorld=kh,gr.raycast(e,Sa);for(let a=0,o=Sa.length;a<o;a++){let l=Sa[a];l.instanceId=r,l.object=this,t.push(l)}Sa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,ps,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new _i,qd=new $e(.5,.5),ba=new V,Oi=class{constructor(e=new zn,t=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],x=r[7],y=r[8],S=r[9],m=r[10],g=r[11],M=r[12],b=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,x-u,g-y,w-M).normalize(),s[1].setComponents(c+a,x+u,g+y,w+M).normalize(),s[2].setComponents(c+o,x+h,g+S,w+b).normalize(),s[3].setComponents(c-o,x-h,g-S,w-b).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,x-d,g-m,w-v).normalize();else if(s[4].setComponents(c-l,x-d,g-m,w-v).normalize(),t===Rn)s[5].setComponents(c+l,x+d,g+m,w+v).normalize();else if(t===ks)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=qd.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vh=new ut,Xa=class n{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Oi),i[s].setFromProjectionMatrix(Vh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var qa=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hh=new ut,Xl=new Ar,wa=new _i,Aa=new V,is=class extends bt{constructor(e=new xt,t=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;Hh.copy(s).invert(),Xl.copy(e.ray).applyMatrix4(Hh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let y=d,S=x;y<S;y++){let m=c.getX(y);Aa.fromBufferAttribute(h,m),Wh(Aa,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let y=d,S=x;y<S;y++)Aa.fromBufferAttribute(h,y),Wh(Aa,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wh(n,e,t,i,s,r,a){let o=Xl.distanceSqToPoint(n);if(o<t){let l=new V;Xl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends hn{constructor(e=[],t=fs,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ln=class extends hn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends hn{constructor(e,t,i=bn,s,r,a,o=gt,l=gt,c,u=mi,h=1){if(u!==mi&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cr=class extends kn{constructor(e,t=bn,i=fs,s,r,a=gt,o=gt,l,c=mi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rr=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vi=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,x=0;y("z","y","x",-1,-1,i,t,e,a,r,0),y("z","y","x",1,-1,i,t,-e,a,r,1),y("x","z","y",1,1,e,i,t,s,a,2),y("x","z","y",1,-1,e,i,-t,s,a,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function y(S,m,g,M,b,v,w,p,f,_,A){let E=v/f,T=w/_,I=v/2,U=w/2,P=p/2,N=f+1,L=_+1,O=0,H=0,F=new V;for(let Y=0;Y<L;Y++){let $=Y*T-U;for(let ue=0;ue<N;ue++){let he=ue*E-I;F[S]=he*M,F[m]=$*b,F[g]=P,c.push(F.x,F.y,F.z),F[S]=0,F[m]=0,F[g]=p>0?1:-1,u.push(F.x,F.y,F.z),h.push(ue/f),h.push(1-Y/_),O+=1}}for(let Y=0;Y<_;Y++)for(let $=0;$<f;$++){let ue=d+$+N*Y,he=d+$+N*(Y+1),W=d+($+1)+N*(Y+1),ee=d+($+1)+N*Y;l.push(ue,he,ee),l.push(he,W,ee),H+=6}o.addGroup(x,H,A),x+=H,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],x=[],y=0,S=[],m=i/2,g=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(x,2));function M(){let v=new V,w=new V,p=0,f=(t-e)/i;for(let _=0;_<=r;_++){let A=[],E=_/r,T=E*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,P=U*l+o,N=Math.sin(P),L=Math.cos(P);w.x=T*N,w.y=-E*i+m,w.z=T*L,h.push(w.x,w.y,w.z),v.set(N,f,L).normalize(),d.push(v.x,v.y,v.z),x.push(U,1-E),A.push(y++)}S.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let E=S[A][_],T=S[A+1][_],I=S[A+1][_+1],U=S[A][_+1];(e>0||A!==0)&&(u.push(E,T,U),p+=3),(t>0||A!==r-1)&&(u.push(T,I,U),p+=3)}c.addGroup(g,p,0),g+=p}function b(v){let w=y,p=new $e,f=new V,_=0,A=v===!0?e:t,E=v===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*E,0),d.push(0,E,0),x.push(.5,.5),y++;let T=y;for(let I=0;I<=s;I++){let P=I/s*l+o,N=Math.cos(P),L=Math.sin(P);f.x=A*L,f.y=m*E,f.z=A*N,h.push(f.x,f.y,f.z),d.push(0,E,0),p.x=N*.5+.5,p.y=L*.5*E+.5,x.push(p.x,p.y),y++}for(let I=0;I<s;I++){let U=w+I,P=T+I;v===!0?u.push(P,P+1,U):u.push(P+1,P,U),_+=3}c.addGroup(g,_,v===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ss=class n extends Mi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ir=class n extends xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new V,v=new V,w=new V;for(let p=0;p<t.length;p+=3)x(t[p+0],b),x(t[p+1],v),x(t[p+2],w),l(b,v,w,M)}function l(M,b,v,w){let p=w+1,f=[];for(let _=0;_<=p;_++){f[_]=[];let A=M.clone().lerp(v,_/p),E=b.clone().lerp(v,_/p),T=p-_;for(let I=0;I<=T;I++)I===0&&_===p?f[_][I]=A:f[_][I]=A.clone().lerp(E,I/T)}for(let _=0;_<p;_++)for(let A=0;A<2*(p-_)-1;A++){let E=Math.floor(A/2);A%2===0?(d(f[_][E+1]),d(f[_+1][E]),d(f[_][E])):(d(f[_][E+1]),d(f[_+1][E+1]),d(f[_+1][E]))}}function c(M){let b=new V;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){let M=new V;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;a.push(v,1-w)}y(),h()}function h(){for(let M=0;M<a.length;M+=6){let b=a[M+0],v=a[M+2],w=a[M+4],p=Math.max(b,v,w),f=Math.min(b,v,w);p>.9&&f<.1&&(b<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function x(M,b){let v=M*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function y(){let M=new V,b=new V,v=new V,w=new V,p=new $e,f=new $e,_=new $e;for(let A=0,E=0;A<r.length;A+=9,E+=6){M.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),p.set(a[E+0],a[E+1]),f.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),w.copy(M).add(b).add(v).divideScalar(3);let T=m(w);S(p,E+0,M,T),S(f,E+2,b,T),S(_,E+4,v,T)}}function S(M,b,v,w){w<0&&M.x===1&&(a[b]=M.x-1),v.x===0&&v.z===0&&(a[b]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var rs=class n extends Ir{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Pr=class n extends Ir{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mn=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,x=[],y=[],S=[],m=[];for(let g=0;g<u;g++){let M=g*d-a;for(let b=0;b<c;b++){let v=b*h-r;y.push(v,-M,0),S.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let b=M+c*g,v=M+c*(g+1),w=M+1+c*(g+1),p=M+1+c*g;x.push(b,v,p),x.push(v,w,p)}this.setIndex(x),this.setAttribute("position",new Ye(y,3)),this.setAttribute("normal",new Ye(S,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Lr=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new V,d=new V,x=[],y=[],S=[],m=[];for(let g=0;g<=i;g++){let M=[],b=g/i,v=a+b*o,w=e*Math.cos(v),p=Math.sqrt(e*e-w*w),f=0;g===0&&a===0?f=.5/t:g===i&&l===Math.PI&&(f=-.5/t);for(let _=0;_<=t;_++){let A=_/t,E=s+A*r;h.x=-p*Math.cos(E),h.y=w,h.z=p*Math.sin(E),y.push(h.x,h.y,h.z),d.copy(h).normalize(),S.push(d.x,d.y,d.z),m.push(A+f,1-b),M.push(c++)}u.push(M)}for(let g=0;g<i;g++)for(let M=0;M<t;M++){let b=u[g][M+1],v=u[g][M],w=u[g+1][M],p=u[g+1][M+1];(g!==0||a>0)&&x.push(b,v,p),(g!==i-1||l<Math.PI)&&x.push(v,w,p)}this.setIndex(x),this.setAttribute("position",new Ye(y,3)),this.setAttribute("normal",new Ye(S,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var as=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new V,x=new V,y=new V;for(let S=0;S<=i;S++){let m=a+S/i*o;for(let g=0;g<=s;g++){let M=g/s*r;x.x=(e+t*Math.cos(m))*Math.cos(M),x.y=(e+t*Math.cos(m))*Math.sin(M),x.z=t*Math.sin(m),c.push(x.x,x.y,x.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),y.subVectors(x,d).normalize(),u.push(y.x,y.y,y.z),h.push(g/s),h.push(S/i)}}for(let S=1;S<=i;S++)for(let m=1;m<=s;m++){let g=(s+1)*S+m-1,M=(s+1)*(S-1)+m-1,b=(s+1)*(S-1)+m,v=(s+1)*S+m;l.push(g,M,v),l.push(M,b,v)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Xh(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Xh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=ms(n[t]);for(let s in i)e[s]=i[s]}return e}function Xh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Yd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Nu={clone:ms,merge:an},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new St().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ya=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ut=class extends yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Za=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ea(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Bi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:r=e,o=2*t-i;break;case Wl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:a=e,l=2*i-t;break;case Wl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,x=this._weightNext,y=(i-t)/(s-t),S=y*y,m=S*y,g=-d*m+2*d*S-d*y,M=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*y+1,b=(-1-x)*m+(1.5+x)*S+.5*y,v=x*m-x*S;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+M*a[c+w]+b*a[l+w]+v*a[h+w];return r}},Qa=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ja=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends Bi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let y=(i-t)/(s-t),S=1-y;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*y;return r}let d=o*2,x=e-1;for(let y=0;y!==o;++y){let S=a[c+y],m=a[l+y],g=x*d+y*2,M=h[g],b=h[g+1],v=e*d+y*2,w=u[v],p=u[v+1],f=Qd(i,t,M,w,s);r[y]=Uu(f,S,b,p,m)}return r}};function Uu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function $d(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Qd(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Uu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$d(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ea(e.settings)&&(i.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break;case Gl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ea(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ea(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,x=h+i;for(let y=0;y!==i;++y){let S=t[h+y];if(S!==t[d+y]||S!==t[x+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let x=0;x!==i;++x)t[d+x]=t[h+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Yh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ka;var zi=class extends Sn{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=yr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};eo.prototype.ValueTypeName="color";var to=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};to.prototype.ValueTypeName="number";var no=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Mt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Dr=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Sn{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=yr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};io.prototype.ValueTypeName="vector";var so=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let x=c[h],y=c[h+1];if(x.global&&(x.lastIndex=0),x.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new so,ro=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},os=class extends Ws{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kl=new ut,Zh=new V,Kh=new V,Nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Bt,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ta=new V,Ca=new Mt,Kn=new V,Si=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Ca,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ca,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ta,Ca,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ca,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ui=new V,$h=new $e,Qh=new $e,xn=class extends Si{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Qh),t.subVectors(Qh,$h)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ql=class extends Nr{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},ls=class extends Ws{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ql}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends Si{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends Nr{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Yl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fs=-90,Os=1,Xs=class extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Fs,Os,e,t);s.layers=this.layers,this.add(s);let r=new xn(Fs,Os,e,t);r.layers=this.layers,this.add(r);let a=new xn(Fs,Os,e,t);a.layers=this.layers,this.add(a);let o=new xn(Fs,Os,e,t);o.layers=this.layers,this.add(o);let l=new xn(Fs,Os,e,t);l.layers=this.layers,this.add(l);let c=new xn(Fs,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,x),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},ao=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",jd=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",Jd="[^"+Mc.replace("\\.","")+"]",ep=/((?:WC+[\/:])*)/.source.replace("WC",Sc),tp=/(WCOD+)?/.source.replace("WCOD",Jd),np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),sp=new RegExp("^"+ep+tp+np+ip+"$"),rp=["material","materials","bones","map"],Zl=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Zl;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w2=new Float32Array(1);var wt=class n{constructor(e){this.value=e}clone(){return new n(this.value.clone===void 0?this.value:this.value.clone())}};var Cc=class Cc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Cc.prototype.isMatrix2=!0;var Kl=Cc;function bc(n,e,t,i){let s=ap(i);switch(t){case fc:return n*e;case ps:return n*e/s.components*s.byteLength;case go:return n*e/s.components*s.byteLength;case Vi:return n*e*2/s.components*s.byteLength;case xo:return n*e*2/s.components*s.byteLength;case dc:return n*e*3/s.components*s.byteLength;case wn:return n*e*4/s.components*s.byteLength;case _o:return n*e*4/s.components*s.byteLength;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kr:case Gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vo:case So:return Math.max(n,16)*Math.max(e,8)/4;case yo:case Mo:return Math.max(n,8)*Math.max(e,8)/2;case bo:case wo:case Eo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Vr:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ho:case Wo:case Xo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qo:case Yo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hr:case Zo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ap(n){switch(n){case Bt:case lc:return{byteLength:1,components:1};case Ks:case cc:case Hn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case bn:case fo:case Nn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function cp(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((x,y)=>x.start-y.start);let d=0;for(let x=1;x<h.length;x++){let y=h[d],S=h[x];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++d,h[d]=S)}h.length=d+1;for(let x=0,y=h.length;x<y;x++){let S=h[x];n.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Np=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,o0=`uniform sampler2D dfgLUT;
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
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
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform float backgroundBlurriness;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Tm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Pm=`#define PHONG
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define TOON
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
}`,Fm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:fp,alphamap_pars_fragment:dp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:xp,batching_pars_vertex:_p,batching_vertex:yp,begin_vertex:vp,beginnormal_vertex:Mp,bsdfs:Sp,iridescence_fragment:bp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Ip,color_pars_vertex:Pp,color_vertex:Lp,common:Dp,defaultnormal_vertex:Np,displacementmap_pars_vertex:Up,displacementmap_vertex:Fp,emissivemap_fragment:Op,emissivemap_pars_fragment:Bp,colorspace_fragment:zp,colorspace_pars_fragment:kp,envmap_fragment:Gp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Hp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:t0,envmap_vertex:Xp,fog_vertex:qp,fog_pars_vertex:Yp,fog_fragment:Zp,fog_pars_fragment:Kp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Qp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Jp,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:a0,lights_physical_pars_fragment:o0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:x0,map_particle_fragment:_0,map_particle_pars_fragment:y0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:w0,morphtarget_pars_vertex:A0,morphtarget_vertex:E0,normal_fragment_begin:T0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:k0,dithering_fragment:G0,dithering_pars_fragment:V0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:K0,skinning_pars_vertex:$0,skinning_vertex:Q0,skinnormal_vertex:j0,specularmap_fragment:J0,specularmap_pars_fragment:em,tonemapping_fragment:tm,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:fm,cube_vert:dm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distance_vert:xm,distance_frag:_m,equirect_vert:ym,equirect_frag:vm,linedashed_vert:Mm,linedashed_frag:Sm,meshbasic_vert:bm,meshbasic_frag:wm,meshlambert_vert:Am,meshlambert_frag:Em,meshmatcap_vert:Tm,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Im,meshphong_vert:Pm,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Nm,meshtoon_vert:Um,meshtoon_frag:Fm,points_vert:Om,points_frag:Bm,shadow_vert:zm,shadow_frag:km,sprite_vert:Gm,sprite_frag:Vm},Ie={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ii={basic:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:an([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:an([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ne(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:an([Ie.points,Ie.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:an([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:an([Ie.common,Ie.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:an([Ie.sprite,Ie.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:an([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:an([Ie.lights,Ie.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ii.physical={uniforms:an([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var $o={r:0,b:0,g:0},Hm=new ut,af=new Qe;af.set(-1,0,0,0,1,0,0,0,1);function Wm(n,e,t,i,s,r){let a=new Ne(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function x(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let v=M.backgroundBlurriness>0;b=e.get(b,v)}return b}function y(M){let b=!1,v=x(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(M,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new lt(new vi(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:ms(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,p,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(af),c.material.toneMapped=nt.getTransfer(v.colorSpace)!==mt,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new lt(new Mn(2,2),new Pt({name:"BackgroundMaterial",uniforms:ms(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=nt.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB($o,vc(n)),t.buffers.color.setClear($o.r,$o.g,$o.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:y,addToRenderList:S,dispose:g}}function Xm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(T,I,U,P,N){let L=!1,O=h(T,P,U,I);r!==O&&(r=O,c(r.object)),L=x(T,P,U,N),L&&y(T,P,U,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(T,I,U,P),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,I,U,P){let N=P.wireframe===!0,L=i[I.id];L===void 0&&(L={},i[I.id]=L);let O=T.isInstancedMesh===!0?T.id:0,H=L[O];H===void 0&&(H={},L[O]=H);let F=H[U.id];F===void 0&&(F={},H[U.id]=F);let Y=F[N];return Y===void 0&&(Y=d(l()),F[N]=Y),Y}function d(T){let I=[],U=[],P=[];for(let N=0;N<t;N++)I[N]=0,U[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:P,object:T,attributes:{},index:null}}function x(T,I,U,P){let N=r.attributes,L=I.attributes,O=0,H=U.getAttributes();for(let F in H)if(H[F].location>=0){let $=N[F],ue=L[F];if(ue===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor)),$===void 0||$.attribute!==ue||ue&&$.data!==ue.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function y(T,I,U,P){let N={},L=I.attributes,O=0,H=U.getAttributes();for(let F in H)if(H[F].location>=0){let $=L[F];$===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&($=T.instanceColor));let ue={};ue.attribute=$,$&&$.data&&(ue.data=$.data),N[F]=ue,O++}r.attributes=N,r.attributesNum=O,r.index=P}function S(){let T=r.newAttributes;for(let I=0,U=T.length;I<U;I++)T[I]=0}function m(T){g(T,0)}function g(T,I){let U=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;U[T]=1,P[T]===0&&(n.enableVertexAttribArray(T),P[T]=1),N[T]!==I&&(n.vertexAttribDivisor(T,I),N[T]=I)}function M(){let T=r.newAttributes,I=r.enabledAttributes;for(let U=0,P=I.length;U<P;U++)I[U]!==T[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function b(T,I,U,P,N,L,O){O===!0?n.vertexAttribIPointer(T,I,U,N,L):n.vertexAttribPointer(T,I,U,P,N,L)}function v(T,I,U,P){S();let N=P.attributes,L=U.getAttributes(),O=I.defaultAttributeValues;for(let H in L){let F=L[H];if(F.location>=0){let Y=N[H];if(Y===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Y!==void 0){let $=Y.normalized,ue=Y.itemSize,he=e.get(Y);if(he===void 0)continue;let W=he.buffer,ee=he.type,ye=he.bytesPerElement,Ue=ee===n.INT||ee===n.UNSIGNED_INT||Y.gpuType===fo;if(Y.isInterleavedBufferAttribute){let pe=Y.data,Ve=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,pt=Y.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let z=0;z<F.locationSize;z++)g(F.location+z,pe.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let z=0;z<F.locationSize;z++)m(F.location+z);n.bindBuffer(n.ARRAY_BUFFER,W);for(let z=0;z<F.locationSize;z++)b(F.location+z,ue/F.locationSize,ee,$,Ve*ye,(pt+ue/F.locationSize*z)*ye,Ue)}else{if(Y.isInstancedBufferAttribute){for(let pe=0;pe<F.locationSize;pe++)g(F.location+pe,Y.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pe=0;pe<F.locationSize;pe++)m(F.location+pe);n.bindBuffer(n.ARRAY_BUFFER,W);for(let pe=0;pe<F.locationSize;pe++)b(F.location+pe,ue/F.locationSize,ee,$,ue*ye,ue/F.locationSize*pe*ye,Ue)}}else if(O!==void 0){let $=O[H];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(F.location,$);break;case 3:n.vertexAttrib3fv(F.location,$);break;case 4:n.vertexAttrib4fv(F.location,$);break;default:n.vertexAttrib1fv(F.location,$)}}}}M()}function w(){A();for(let T in i){let I=i[T];for(let U in I){let P=I[U];for(let N in P){let L=P[N];for(let O in L)u(L[O].object),delete L[O];delete P[N]}}delete i[T]}}function p(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let U in I){let P=I[U];for(let N in P){let L=P[N];for(let O in L)u(L[O].object),delete L[O];delete P[N]}}delete i[T.id]}function f(T){for(let I in i){let U=i[I];for(let P in U){let N=U[P];if(N[T.id]===void 0)continue;let L=N[T.id];for(let O in L)u(L[O].object),delete L[O];delete N[T.id]}}}function _(T){for(let I in i){let U=i[I],P=T.isInstancedMesh===!0?T.id:0,N=U[P];if(N!==void 0){for(let L in N){let O=N[L];for(let H in O)u(O[H].object),delete O[H];delete N[L]}delete U[P],Object.keys(U).length===0&&delete i[I]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:p,releaseStatesOfObject:_,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:m,disableUnusedAttributes:M}}function qm(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let x=0;x<u;x++)d+=c[x];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==wn&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let _=f===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Bt&&f!==Nn&&!_&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),p=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:x,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:w,samples:p}}function Zm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new zn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let x=h.length!==0||d||i!==0||s;return s=d,i=h.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,x){let y=h.clippingPlanes,S=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||y===null||y.length===0||r&&!m)r?u(null):c();else{let M=r?0:i,b=M*4,v=g.clippingState||null;l.value=v,v=u(y,d,b,x);for(let w=0;w!==b;++w)v[w]=t[w];g.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,x,y){let S=h!==null?h.length:0,m=null;if(S!==0){if(m=l.value,y!==!0||m===null){let g=x+S*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,v=x;b!==S;++b,v+=4)a.copy(h[b]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Yr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:us});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=Nt),new Xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ou=256,Km=3,$m=20,of=256,lf=16,Qm=3,jm=new V,Jm=new Ne,jo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new lt(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=jm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Jm));let m=new Xs(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=x,l.autoClearStencil=y,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ou,Lu(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===Zs?this._setSize(e.image.length===0?Ou:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Bu(e,!1,!1),i=Math.log2(e)-Km;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=t1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Qm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Bu(n,e,t){return new Yr(n,{minFilter:Vn,generateMipmaps:e,type:Hn,colorSpace:gi,depthBuffer:t})}function Zr(n,e,t){return new Pt({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:dn,blending:us,depthTest:!1,depthWrite:!1})}function e1(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function t1(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function n1(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$m}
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
	`)}function zu(){return Zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ku(){return Zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,x=!1){return d==null?null:x?a(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===co||x===ho)if(e.has(d)){let y=e.get(d).texture;return o(y,d.mapping)}else{let y=d.image;if(y&&y.height>0){let S=new Yr(y.height);return S.fromEquirectangularTexture(n,d),e.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,y=x===co||x===ho,S=x===fs||x===Zs;if(y||S){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new jo(n)),m=y?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return y&&M&&M.height>0||S&&M&&l(M)?(i===null&&(i=new jo(n)),m=y?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,x){return x===co?d.mapping=fs:x===ho&&(d.mapping=Zs),d}function l(d){let x=0,y=6;for(let S=0;S<y;S++)d[S]!==void 0&&x++;return x===y}function c(d){let x=d.target;x.removeEventListener("dispose",c);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function u(d){let x=d.target;x.removeEventListener("dispose",u);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function s1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&_r("WebGLRenderer: "+i+" extension not supported."),s}}}function r1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let S=r.get(y);S&&(e.remove(S),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(y){let S=y.attributes;for(let m in S)e.update(S[m],n.ARRAY_BUFFER)}function h(y){let S=y.index,m=y.attributes.position,g=0;if(m===void 0)return;let M=S!==null?S.array.length:m.array.length/3-1,b=m.count>=65535?ns:wr,v=new b(Math.ceil(M/3)*6,1),w=v.array;if(S!==null){let f=S.array;g=S.version;for(let _=0,A=0;_<M;_+=3){let E=f[_+0],T=f[_+1],I=f[_+2];w[A++]=E,w[A++]=T,w[A++]=T,w[A++]=I,w[A++]=I,w[A++]=E}}else{g=m.version;for(let f=0,_=0;f<M;f+=3){let A=f+0,E=f+1,T=f+2;w[_++]=A,w[_++]=E,w[_++]=E,w[_++]=T,w[_++]=T,w[_++]=A}}v.version=g;let p=r.get(y);p&&e.remove(p),r.set(y,v)}function d(y){let S=r.get(y);if(S){let m=y.index;m!==null&&S.version<m.version&&h(y)}else h(y);return r.get(y)}function x(){for(let y in s){let S=s[y].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:d,dispose:x}}function a1(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,h*a,x),t.update(d,i,x))}function u(h,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,x);let S=0;for(let m=0;m<x;m++)S+=d[m];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function o1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function l1(n,e,t){let i=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let A=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;x===!0&&(b=1),y===!0&&(b=2),S===!0&&(b=3);let v=o.attributes.position.count*b,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let p=new Float32Array(v*w*4*h),f=new Sr(p,v,w,h);f.type=Nn,f.needsUpdate=!0;let _=b*4;for(let E=0;E<h;E++){let T=m[E],I=g[E],U=M[E],P=v*w*4*E;for(let N=0;N<T.count;N++){let L=N*_;x===!0&&(s.fromBufferAttribute(T,N),p[P+L+0]=s.x,p[P+L+1]=s.y,p[P+L+2]=s.z,p[P+L+3]=0),y===!0&&(s.fromBufferAttribute(I,N),p[P+L+4]=s.x,p[P+L+5]=s.y,p[P+L+6]=s.z,p[P+L+7]=0),S===!0&&(s.fromBufferAttribute(U,N),p[P+L+8]=s.x,p[P+L+9]=s.y,p[P+L+10]=s.z,p[P+L+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:f,size:new $e(v,w)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let S=0;S<c.length;S++)x+=c[S];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function c1(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var h1={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function u1(n,e,t,i,s,r){let a=new un(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new xt;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new lt(u,h),x=new cs(-1,1,1,-1,0,1),y=null,S=null,m=!1,g,M=null,b=[],v=!1;this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let f=0;f<b.length;f++){let _=b[f];_.setSize&&_.setSize(w,p)}},this.setEffects=function(w){b=w,v=b.length>0&&b[0].isRenderPass===!0;let p=a.width,f=a.height;b.length>0&&o===null&&(o=new un(p,f,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new un(p,f,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&b.some(A=>A.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new kn(p,f),r===!0&&(c.format=wi,c.type=ds)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let A=0;A<b.length;A++){let E=b[A];E.setSize&&E.setSize(p,f),_&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,p){if(m||w.toneMapping===ti&&b.length===0)return!1;if(M=p,p!==null){let f=p.width,_=p.height;(a.width!==f||a.height!==_)&&this.setSize(f,_)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=ti,!0},this.hasRenderPass=function(){return v},this.end=function(w,p){w.toneMapping=g,m=!0;let f=a,_=o;for(let A=0;A<b.length;A++){let E=b[A];E.enabled!==!1&&(E.render(w,_,f,p),E.needsSwap!==!1&&(f=_,_=_===o?l:o))}if(y!==w.outputColorSpace||S!==w.toneMapping){y=w.outputColorSpace,S=w.toneMapping,h.defines={},nt.getTransfer(y)===mt&&(h.defines.SRGB_TRANSFER="");let A=h1[S];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=f.texture,w.setRenderTarget(M),w.render(d,x),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var cf=new hn,hf=new kn(1,1),uf=new Cr(1),ff=new Sr,df=new Wa,pf=new Tr,Gu=[],Vu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jo(n,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function g1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Xu.set(i),n.uniformMatrix2fv(this.addr,!1,Xu),kt(t,i)}}function x1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Wu.set(i),n.uniformMatrix3fv(this.addr,!1,Wu),kt(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Hu.set(i),n.uniformMatrix4fv(this.addr,!1,Hu),kt(t,i)}}function y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function b1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function el(n){return n.version===0&&(n.compareFunction=gc,n.needsUpdate=!0),n}function T1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=el(hf):r=cf,t.setTexture2D(e||r,s)}function C1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||df,s)}function R1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=el(uf):r=pf,t.setTextureCube(e||r,s)}function I1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ff,s)}function P1(n){switch(n){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return w1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return I1}}function L1(n,e){n.uniform1fv(this.addr,e)}function D1(n,e){let t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function N1(n,e){let t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function U1(n,e){let t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function F1(n,e){let t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O1(n,e){let t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B1(n,e){let t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z1(n,e){n.uniform1iv(this.addr,e)}function k1(n,e){n.uniform2iv(this.addr,e)}function G1(n,e){n.uniform3iv(this.addr,e)}function V1(n,e){n.uniform4iv(this.addr,e)}function H1(n,e){n.uniform1uiv(this.addr,e)}function W1(n,e){n.uniform2uiv(this.addr,e)}function X1(n,e){n.uniform3uiv(this.addr,e)}function q1(n,e){n.uniform4uiv(this.addr,e)}function Y1(n,e,t){let i=this.cache,s=e.length,r=Jo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=el(hf):a=cf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Z1(n,e,t){let i=this.cache,s=e.length,r=Jo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||df,r[a])}function K1(n,e,t){let i=this.cache,s=e.length,r=Jo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=el(uf):a=pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $1(n,e,t){let i=this.cache,s=e.length,r=Jo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ff,r[a])}function Q1(n){switch(n){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return k1;case 35668:case 35672:return G1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return $1}}var Pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=P1(t.type)}},Lc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q1(t.type)}},Dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function qu(n,e){n.seq.push(e),n.map[e.id]=e}function j1(n,e,t){let i=n.name,s=i.length;for(Rc.lastIndex=0;;){let r=Rc.exec(i),a=Rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qu(t,c===void 0?new Pc(o,n,e):new Lc(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Dc(o),qu(t,h)),t=h}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Yu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var J1=37297,eg=0;function tg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Zu=new Qe;function ng(n){nt._getMatrix(Zu,nt.workingColorSpace,n);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case vr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ku(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tg(n.getShaderSource(e),o)}else return r}function ig(n,e){let t=ng(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sg={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[ac]:"Neutral",[sc]:"Custom"};function rg(n,e){let t=sg[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qo=new V;function ag(){nt.getLuminanceCoefficients(Qo);let n=Qo.x.toFixed(4),e=Qo.y.toFixed(4),t=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function lg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function qr(n){return n!==""}function $u(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(n){return n.replace(hg,ug)}function ug(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nc(t)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(n){return n.replace(fg,dg)}function dg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var pg={[Fr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function mg(n){return pg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gg={[Zs]:"ENVMAP_MODE_REFRACTION"};function xg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _g={[lo]:"ENVMAP_BLENDING_MULTIPLY",[gu]:"ENVMAP_BLENDING_MIX",[xu]:"ENVMAP_BLENDING_ADD"};function yg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_g[n.combine]||"ENVMAP_BLENDING_NONE"}function vg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=xg(t),h=yg(t),d=og(t),x=lg(r),y=s.createProgram(),S,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(S=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?it.tonemapping_pars_fragment:"",t.toneMapping!==ti?rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ig("linearToOutputTexel",t.outputColorSpace),ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=Nc(a),a=$u(a,t),a=Qu(a,t),o=Nc(o),o=$u(o,t),o=Qu(o,t),a=ju(a),o=ju(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+S+a,b=g+m+o,v=Yu(s,s.VERTEX_SHADER,M),w=Yu(s,s.FRAGMENT_SHADER,b);s.attachShader(y,v),s.attachShader(y,w),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function p(E){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(y)||"",I=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(w)||"",P=T.trim(),N=I.trim(),L=U.trim(),O=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,v,w);else{let F=Ku(s,v,"vertex"),Y=Ku(s,w,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+F+`
`+Y)}else P!==""?Ze("WebGLProgram: Program Info Log:",P):(N===""||L==="")&&(H=!1);H&&(E.diagnostics={runnable:O,programLog:P,vertexShader:{log:N,prefix:S},fragmentShader:{log:L,prefix:m}})}s.deleteShader(v),s.deleteShader(w),f=new $s(s,y),_=cg(s,y)}let f;this.getUniforms=function(){return f===void 0&&p(this),f};let _;this.getAttributes=function(){return _===void 0&&p(this),_};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(y,J1)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=w,this}var Mg=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fc(e),t.set(e,i)),i}},Fc=class{constructor(e){this.id=Mg++,this.code=e,this.usedTimes=0}};function Sg(n){return n===Vi||n===Vr||n===Hr}function bg(n,e,t,i,s,r){let a=new br,o=new Uc,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return l.add(f),f===0?"uv":`uv${f}`}function y(f,_,A,E,T,I){let U=E.fog,P=T.geometry,N=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,L=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=e.get(f.envMap||N,L),H=d[f.type],F=i.precision;f.precision!==null&&(F=i.getMaxPrecision(f.precision),F!==f.precision&&Ze("WebGLProgram.getParameters:",f.precision,"not supported, using",F,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=Y!==void 0?Y.length:0,ue=0;P.morphAttributes.position!==void 0&&(ue=1),P.morphAttributes.normal!==void 0&&(ue=2),P.morphAttributes.color!==void 0&&(ue=3);let he,W,ee,ye;if(H){let Re=ii[H];he=Re.vertexShader,W=Re.fragmentShader}else{he=f.vertexShader,W=f.fragmentShader;let Re=o.getVertexShaderStage(f),_t=o.getFragmentShaderStage(f);o.update(f,Re,_t),ee=Re.id,ye=_t.id}let Ue=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Ve=T.isInstancedMesh===!0,pt=T.isBatchedMesh===!0,z=!!f.map,X=!!f.matcap,re=!!O,j=re&&O.isPMREMTexture===!0,ne=!!f.aoMap,le=!!f.lightMap,me=!!f.bumpMap&&f.wireframe===!1,ce=!!f.normalMap,Pe=!!f.displacementMap,Ce=!!f.emissiveMap,De=!!f.metalnessMap,xe=!!f.roughnessMap,We=f.anisotropy>0,k=f.clearcoat>0,Oe=f.diffuseRoughness>0,Te=f.dispersion>0,ht=f.retroreflectivity>0,_e=f.iridescence>0,Tt=f.sheen>0,ke=f.transmission>0,Xe=We&&!!f.anisotropyMap,D=k&&!!f.clearcoatMap,C=k&&!!f.clearcoatNormalMap,Z=k&&!!f.clearcoatRoughnessMap,fe=Oe&&!!f.diffuseRoughnessMap,oe=_e&&!!f.iridescenceMap,ve=_e&&!!f.iridescenceThicknessMap,Ae=Tt&&!!f.sheenColorMap,te=Tt&&!!f.sheenRoughnessMap,se=!!f.specularMap,Se=!!f.specularColorMap,B=!!f.specularIntensityMap,ae=ke&&!!f.transmissionMap,J=ke&&!!f.thicknessMap,be=!!f.gradientMap,ge=!!f.alphaMap,Me=f.alphaTest>0,He=!!f.alphaHash,tt=!!f.extensions,de=ti;f.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(de=n.toneMapping);let qe=j?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,et={shaderID:H,shaderType:f.type,shaderName:f.name,vertexShader:he,fragmentShader:W,defines:f.defines,customVertexShaderID:ee,customFragmentShaderID:ye,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:F,batching:pt,batchingColor:pt&&T._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&T.instanceColor!==null,instancingMorph:Ve&&T.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:z,matcap:X,envMap:re,envMapMode:re&&O.mapping,envMapPMREM:j,envMapMaxLod:j?qe.length-1:null,envMapSize:j?qe[0].width:null,aoMap:ne,lightMap:le,bumpMap:me,normalMap:ce,displacementMap:Pe,emissiveMap:Ce,normalMapObjectSpace:ce&&f.normalMapType===vu,normalMapTangentSpace:ce&&f.normalMapType===Ko,packedNormalMap:ce&&f.normalMapType===Ko&&Sg(f.normalMap.format),metalnessMap:De,roughnessMap:xe,anisotropy:We,anisotropyMap:Xe,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:Z,diffuseRoughness:Oe,diffuseRoughnessMap:fe,dispersion:Te,retroreflection:ht,iridescence:_e,iridescenceMap:oe,iridescenceThicknessMap:ve,sheen:Tt,sheenColorMap:Ae,sheenRoughnessMap:te,specularMap:se,specularColorMap:Se,specularIntensityMap:B,transmission:ke,transmissionMap:ae,thicknessMap:J,gradientMap:be,opaque:f.transparent===!1&&f.blending===Ys&&f.alphaToCoverage===!1,alphaMap:ge,alphaTest:Me,alphaHash:He,combine:f.combine,mapUv:z&&x(f.map.channel),aoMapUv:ne&&x(f.aoMap.channel),lightMapUv:le&&x(f.lightMap.channel),bumpMapUv:me&&x(f.bumpMap.channel),normalMapUv:ce&&x(f.normalMap.channel),displacementMapUv:Pe&&x(f.displacementMap.channel),emissiveMapUv:Ce&&x(f.emissiveMap.channel),metalnessMapUv:De&&x(f.metalnessMap.channel),roughnessMapUv:xe&&x(f.roughnessMap.channel),anisotropyMapUv:Xe&&x(f.anisotropyMap.channel),clearcoatMapUv:D&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:te&&x(f.sheenRoughnessMap.channel),specularMapUv:se&&x(f.specularMap.channel),specularColorMapUv:Se&&x(f.specularColorMap.channel),specularIntensityMapUv:B&&x(f.specularIntensityMap.channel),transmissionMapUv:ae&&x(f.transmissionMap.channel),thicknessMapUv:J&&x(f.thicknessMap.channel),alphaMapUv:ge&&x(f.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ce||We),vertexNormals:!!P.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(z||ge),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||P.attributes.normal===void 0&&ce===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ue,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:I.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:z&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===mt,decodeVideoTextureEmissive:Ce&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===mt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===jn,flipSided:f.side===dn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:tt&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&f.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function S(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let A in f.defines)_.push(A),_.push(f.defines[A]);return f.isRawShaderMaterial===!1&&(m(_,f),g(_,f),_.push(n.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()}function m(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapPMREM),f.push(_.envMapMaxLod),f.push(_.envMapSize),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.diffuseRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.numSunLights),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numSunLightShadows),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbes),f.push(_.numLightProbeGrids),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}function g(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let _=d[f.type],A;if(_){let E=ii[_];A=Nu.clone(E.uniforms)}else A=f.uniforms;return A}function b(f,_){let A=u.get(_);return A!==void 0?++A.usedTimes:(A=new vg(n,_,f,s),c.push(A),u.set(_,A)),A}function v(f){if(--f.usedTimes===0){let _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function w(f){o.remove(f)}function p(){o.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:M,acquireProgram:b,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:p}}function wg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ag(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ef(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function o(d,x,y,S,m,g){let M=n[e];return M===void 0?(M={id:d.id,object:d,geometry:x,material:y,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:g},n[e]=M):(M.id=d.id,M.object=d,M.geometry=x,M.material=y,M.materialVariant=a(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,x,y,S,m,g,M){M.reversedDepth===!0&&(m=-m);let b=o(d,x,y,S,m,g);y.transmission>0?i.push(b):y.transparent===!0?s.push(b):t.push(b)}function c(d,x,y,S,m,g){let M=o(d,x,y,S,m,g);y.transmission>0?i.unshift(M):y.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,x){t.length>1&&t.sort(d||Ag),i.length>1&&i.sort(x||ef),s.length>1&&s.sort(x||ef)}function h(){for(let d=e,x=n.length;d<x;d++){let y=n[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Eg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new tf,n.set(i,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Tg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ne};break;case"SpotLight":t={position:new V,direction:new V,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Cg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Rg=0;function Ig(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Pg(n){let e=new Tg,t=Cg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new ut,a=new ut;function o(c){let u=0,h=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let x=0,y=0,S=0,m=0,g=0,M=0,b=0,v=0,w=0,p=0,f=0,_=0,A=0,E=0;c.sort(Ig);for(let I=0,U=c.length;I<U;I++){let P=c[I],N=P.color,L=P.intensity,O=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vi?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=N.r*L,h+=N.g*L,d+=N.b*L;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],L);E++}else if(P.isSunLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,$=t.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[y]=$,i.sunShadowMap[y]=H;let ue=Y.getViewportCount();for(let he=0;he<ue;he++)i.sunShadowMatrix[S+he]=Y.getMatrix(he),i.sunShadowCascade[S+he]=Y._cascadeData[he];S+=ue,y++}i.sun[x]=F,x++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,$=t.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=F,m++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(N).multiplyScalar(L),F.distance=O,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[M]=F;let Y=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,Y.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[M]=Y.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.spotShadow[M]=$,i.spotShadowMap[M]=H,f++}M++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(N).multiplyScalar(L),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=F,b++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let Y=P.shadow,$=t.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,p++}i.point[g]=F,g++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(L),F.groundColor.copy(P.groundColor).multiplyScalar(L),i.hemi[v]=F,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let T=i.hash;(T.sunLength!==x||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==M||T.rectAreaLength!==b||T.hemiLength!==v||T.numSunShadows!==y||T.numDirectionalShadows!==w||T.numPointShadows!==p||T.numSpotShadows!==f||T.numSpotMaps!==_||T.numLightProbes!==E)&&(i.sun.length=x,i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=g,i.hemi.length=v,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=p,i.pointShadowMap.length=p,i.pointShadowMatrix.length=p,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+_-A,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,T.sunLength=x,T.directionalLength=m,T.pointLength=g,T.spotLength=M,T.rectAreaLength=b,T.hemiLength=v,T.numSunShadows=y,T.numDirectionalShadows=w,T.numPointShadows=p,T.numSpotShadows=f,T.numSpotMaps=_,T.numLightProbes=E,i.version=Rg++)}function l(c,u){let h=0,d=0,x=0,y=0,S=0,m=0,g=u.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let v=c[M];if(v.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(v.isSpotLight){let w=i.spot[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),y++}else if(v.isRectAreaLight){let w=i.rectArea[S];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(v.isPointLight){let w=i.point[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),x++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function nf(n){let e=new Pg(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nf(n),e.set(s,[o])):r>=a.length?(o=new nf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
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
}`,Ug=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Fg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],sf=new ut,Xr=new V,Ic=new V;function Og(n,e,t){let i=new Oi,s=new $e,r=new $e,a=new St,o=new Za,l=new Ka,c={},u=t.maxTextureSize,h={[Gi]:dn,[dn]:Gi,[jn]:jn},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Dg,fragmentShader:Ng}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let y=new xt;y.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new lt(y,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let g=this.type;this.render=function(p,f,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||p.length===0)return;this.type===eu&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(us),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=g!==this.type;U&&f.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=p.length;P<N;P++){let L=p[P],O=L.shadow;if(O===void 0){Ze("WebGLShadowMap:",L,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();s.multiply(H),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,O.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=F,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===qs){if(L.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new un(s.x,s.y,{format:Vi,type:Hn,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),O.map.texture.name=L.name+".shadowMap",O.map.depthTexture=new kn(s.x,s.y,Nn),O.map.depthTexture.name=L.name+".shadowMapDepth",O.map.depthTexture.format=mi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=gt,O.map.depthTexture.magFilter=gt}else L.isPointLight?(O.map=new Yr(s.x),O.map.depthTexture=new Cr(s.x,bn)):(O.map=new un(s.x,s.y),O.map.depthTexture=new kn(s.x,s.y,bn)),O.map.depthTexture.name=L.name+".shadowMap",O.map.depthTexture.format=mi,this.type===Fr?(O.map.depthTexture.compareFunction=F?mc:pc,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=gt,O.map.depthTexture.magFilter=gt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Y=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();L.isPointLight!==!0&&O.updateMatrices(L,_);let $=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let ue=0;ue<Y;ue++){let he=O.getCamera(ue);if(L.isPointLight){let W=O.camera,ee=O.matrix,ye=L.distance||W.far;ye!==W.far&&(W.far=ye,W.updateProjectionMatrix()),Xr.setFromMatrixPosition(L.matrixWorld),W.position.copy(Xr),Ic.copy(W.position),Ic.add(Ug[ue]),W.up.copy(Fg[ue]),W.lookAt(Ic),W.updateMatrixWorld(),ee.makeTranslation(-Xr.x,-Xr.y,-Xr.z),sf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),O._frustum.setFromProjectionMatrix(sf,W.coordinateSystem,W.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(O.map),n.clear());let W=O.getViewport(ue);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(a)}i=O.getFrustum(ue),v(f,_,he,L,$,this.type)}O.isPointLightShadow!==!0&&this.type===qs&&M(O,_),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,E,T)};function M(p,f){let _=e.update(S);d.defines.VSM_SAMPLES!==p.blurSamples&&(d.defines.VSM_SAMPLES=p.blurSamples,x.defines.VSM_SAMPLES=p.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),p.mapPass===null?p.mapPass=new un(s.x,s.y,{format:Vi,type:Hn}):(p.mapPass.width!==p.map.width||p.mapPass.height!==p.map.height)&&p.mapPass.setSize(p.map.width,p.map.height),d.uniforms.shadow_pass.value=p.map.depthTexture,d.uniforms.resolution.value.set(p.map.width,p.map.height),d.uniforms.radius.value=p.radius,n.setRenderTarget(p.mapPass),n.clear(),n.renderBufferDirect(f,null,_,d,S,null),x.uniforms.shadow_pass.value=p.mapPass.texture,x.uniforms.resolution.value.set(p.map.width,p.map.height),x.uniforms.radius.value=p.radius,n.setRenderTarget(p.map),n.clear(),n.renderBufferDirect(f,null,_,x,S,null)}function b(p,f,_,A){let E=null,T=_.isPointLight===!0?p.customDistanceMaterial:p.customDepthMaterial;if(T!==void 0)E=T;else if(E=_.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let I=E.uuid,U=f.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let N=P[U];N===void 0&&(N=E.clone(),P[U]=N,f.addEventListener("dispose",w)),E=N}if(E.visible=f.visible,E.wireframe=f.wireframe,A===qs?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:h[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=n.properties.get(E);I.light=_}return E}function v(p,f,_,A,E,T){if(p.visible===!1)return;if(p.layers.test(E)&&(p.isMesh||p.isLine||p.isPoints)&&(p.castShadow||p.receiveShadow&&T===qs)&&(!p.frustumCulled||p.intersectsFrustum(i))){p.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,p.matrixWorld);let P=e.update(p),N=p.material;if(Array.isArray(N)){let L=P.groups;for(let O=0,H=L.length;O<H;O++){let F=L[O],Y=N[F.materialIndex];if(Y&&Y.visible){let $=b(p,Y,A,T);p.onBeforeShadow(n,p,f,_,P,$,F),n.renderBufferDirect(_,null,P,$,p,F),p.onAfterShadow(n,p,f,_,P,$,F)}}}else if(N.visible){let L=b(p,N,A,T);p.onBeforeShadow(n,p,f,_,P,L,null),n.renderBufferDirect(_,null,P,L,p,null),p.onAfterShadow(n,p,f,_,P,L,null)}}let U=p.children;for(let P=0,N=U.length;P<N;P++)v(U[P],f,_,A,E,T)}function w(p){p.target.removeEventListener("dispose",w);for(let _ in c){let A=c[_],E=p.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Bg(n,e){function t(){let B=!1,ae=new St,J=null,be=new St(0,0,0,0);return{setMask:function(ge){J!==ge&&!B&&(n.colorMask(ge,ge,ge,ge),J=ge)},setLocked:function(ge){B=ge},setClear:function(ge,Me,He,tt,de){de===!0&&(ge*=tt,Me*=tt,He*=tt),ae.set(ge,Me,He,tt),be.equals(ae)===!1&&(n.clearColor(ge,Me,He,tt),be.copy(ae))},reset:function(){B=!1,J=null,be.set(-1,0,0,0)}}}function i(){let B=!1,ae=!1,J=null,be=null,ge=null;return{setReversed:function(Me){if(ae!==Me){let He=e.get("EXT_clip_control");Me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ae=Me;let tt=ge;ge=null,this.setClear(tt)}},getReversed:function(){return ae},setTest:function(Me){Me?pe(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(Me){J!==Me&&!B&&(n.depthMask(Me),J=Me)},setFunc:function(Me){if(ae&&(Me=Pu[Me]),be!==Me){switch(Me){case Pa:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case Na:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Me}},setLocked:function(Me){B=Me},setClear:function(Me){ge!==Me&&(ge=Me,ae&&(Me=1-Me),n.clearDepth(Me))},reset:function(){B=!1,J=null,be=null,ge=null,ae=!1}}}function s(){let B=!1,ae=null,J=null,be=null,ge=null,Me=null,He=null,tt=null,de=null;return{setTest:function(qe){B||(qe?pe(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(qe){ae!==qe&&!B&&(n.stencilMask(qe),ae=qe)},setFunc:function(qe,et,Re){(J!==qe||be!==et||ge!==Re)&&(n.stencilFunc(qe,et,Re),J=qe,be=et,ge=Re)},setOp:function(qe,et,Re){(Me!==qe||He!==et||tt!==Re)&&(n.stencilOp(qe,et,Re),Me=qe,He=et,tt=Re)},setLocked:function(qe){B=qe},setClear:function(qe){de!==qe&&(n.clearStencil(qe),de=qe)},reset:function(){B=!1,ae=null,J=null,be=null,ge=null,Me=null,He=null,tt=null,de=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},x=new WeakMap,y=[],S=null,m=!1,g=null,M=null,b=null,v=null,w=null,p=null,f=null,_=new Ne(0,0,0),A=0,E=!1,T=null,I=null,U=null,P=null,N=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=H>=2);let Y=null,$={},ue=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),W=new St().fromArray(ue),ee=new St().fromArray(he);function ye(B,ae,J,be){let ge=new Uint8Array(4),Me=n.createTexture();n.bindTexture(B,Me),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<J;He++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ae+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return Me}let Ue={};Ue[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),a.setFunc(zs),me(!1),ce($l),pe(n.CULL_FACE),ne(us);function pe(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function Ve(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function pt(B,ae){return d[B]!==ae?(n.bindFramebuffer(B,ae),d[B]=ae,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ae),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function z(B,ae){let J=y,be=!1;if(B){J=x.get(ae),J===void 0&&(J=[],x.set(ae,J));let ge=B.textures;if(J.length!==ge.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,He=ge.length;Me<He;Me++)J[Me]=n.COLOR_ATTACHMENT0+Me;J.length=ge.length,be=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,be=!0);be&&n.drawBuffers(J)}function X(B){return S!==B?(n.useProgram(B),S=B,!0):!1}let re={[pn]:n.FUNC_ADD,[tu]:n.FUNC_SUBTRACT,[nu]:n.FUNC_REVERSE_SUBTRACT};re[iu]=n.MIN,re[su]=n.MAX;let j={[ei]:n.ZERO,[Dn]:n.ONE,[ru]:n.SRC_COLOR,[Gn]:n.SRC_ALPHA,[uu]:n.SRC_ALPHA_SATURATE,[cu]:n.DST_COLOR,[ou]:n.DST_ALPHA,[au]:n.ONE_MINUS_SRC_COLOR,[bi]:n.ONE_MINUS_SRC_ALPHA,[hu]:n.ONE_MINUS_DST_COLOR,[lu]:n.ONE_MINUS_DST_ALPHA,[fu]:n.CONSTANT_COLOR,[du]:n.ONE_MINUS_CONSTANT_COLOR,[pu]:n.CONSTANT_ALPHA,[mu]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(B,ae,J,be,ge,Me,He,tt,de,qe){if(B===us){m===!0&&(Ve(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),B!==Jn){if(B!==g||qe!==E){if((M!==pn||w!==pn)&&(n.blendEquation(n.FUNC_ADD),M=pn,w=pn),qe)switch(B){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.ONE,n.ONE);break;case jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",B);break}else switch(B){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jl:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",B);break}b=null,v=null,p=null,f=null,_.set(0,0,0),A=0,g=B,E=qe}return}ge=ge||ae,Me=Me||J,He=He||be,(ae!==M||ge!==w)&&(n.blendEquationSeparate(re[ae],re[ge]),M=ae,w=ge),(J!==b||be!==v||Me!==p||He!==f)&&(n.blendFuncSeparate(j[J],j[be],j[Me],j[He]),b=J,v=be,p=Me,f=He),(tt.equals(_)===!1||de!==A)&&(n.blendColor(tt.r,tt.g,tt.b,de),_.copy(tt),A=de),g=B,E=!1}function le(B,ae){B.side===jn?Ve(n.CULL_FACE):pe(n.CULL_FACE);let J=B.side===dn;ae&&(J=!J),me(J),B.blending===Ys&&B.transparent===!1?ne(us):ne(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let be=B.stencilWrite;o.setTest(be),be&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(B){T!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),T=B)}function ce(B){B!==jh?(pe(n.CULL_FACE),B!==I&&(B===$l?n.cullFace(n.BACK):B===Jh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),I=B}function Pe(B){B!==U&&(O&&n.lineWidth(B),U=B)}function Ce(B,ae,J){B?(pe(n.POLYGON_OFFSET_FILL),(P!==ae||N!==J)&&(P=ae,N=J,a.getReversed()&&(ae=-ae,J=-J),n.polygonOffset(ae,J))):Ve(n.POLYGON_OFFSET_FILL)}function De(B){B?pe(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function xe(B){B===void 0&&(B=n.TEXTURE0+L-1),Y!==B&&(n.activeTexture(B),Y=B)}function We(B,ae,J){J===void 0&&(Y===null?J=n.TEXTURE0+L-1:J=Y);let be=$[J];be===void 0&&(be={type:void 0,texture:void 0},$[J]=be),(be.type!==B||be.texture!==ae)&&(Y!==J&&(n.activeTexture(J),Y=J),n.bindTexture(B,ae||Ue[B]),be.type=B,be.texture=ae)}function k(){let B=$[Y];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Oe(){try{n.compressedTexImage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function ht(){try{n.texSubImage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function _e(){try{n.texSubImage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function Tt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function Xe(){try{n.texStorage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function D(){try{n.texStorage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function C(){try{n.texImage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function Z(){try{n.texImage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function fe(B){return h[B]!==void 0?h[B]:n.getParameter(B)}function oe(B,ae){h[B]!==ae&&(n.pixelStorei(B,ae),h[B]=ae)}function ve(B){W.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),W.copy(B))}function Ae(B){ee.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ee.copy(B))}function te(B,ae){let J=c.get(ae);J===void 0&&(J=new WeakMap,c.set(ae,J));let be=J.get(B);be===void 0&&(be=n.getUniformBlockIndex(ae,B.name),n.uniformBlockBinding(ae,be,be),J.set(B,be))}function se(B,ae,J){let ge=c.get(ae).get(B);l[ge]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,J),l[ge]=J)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,$={},d={},l={},x=new WeakMap,y=[],S=null,m=!1,g=null,M=null,b=null,v=null,w=null,p=null,f=null,_=new Ne(0,0,0),A=0,E=!1,T=null,I=null,U=null,P=null,N=null,W.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ve,bindFramebuffer:pt,drawBuffers:z,useProgram:X,setBlending:ne,setMaterial:le,setFlipSided:me,setCullFace:ce,setLineWidth:Pe,setPolygonOffset:Ce,setScissorTest:De,activeTexture:xe,bindTexture:We,unbindTexture:k,compressedTexImage2D:Oe,compressedTexImage3D:Te,texImage2D:C,texImage3D:Z,pixelStorei:oe,getParameter:fe,updateUBOMapping:te,uniformBlockBinding:se,texStorage2D:Xe,texStorage3D:D,texSubImage2D:ht,texSubImage3D:_e,compressedTexSubImage2D:Tt,compressedTexSubImage3D:ke,scissor:ve,viewport:Ae,reset:Se}}function zg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap,h=new Set,d,x=new WeakMap,y=new Set,S=new FinalizationRegistry(D=>y.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return m?new OffscreenCanvas(D,C):Mr("canvas")}function M(D,C,Z){let fe=1,oe=Xe(D);if((oe.width>Z||oe.height>Z)&&(fe=Z/Math.max(oe.width,oe.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ve=Math.floor(fe*oe.width),Ae=Math.floor(fe*oe.height);d===void 0&&(d=g(ve,Ae));let te=C?g(ve,Ae):d;return te.width=ve,te.height=Ae,te.getContext("2d").drawImage(D,0,0,ve,Ae),Ze("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ve+"x"+Ae+")."),te}else return"data"in D&&Ze("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),D;return D}function b(D){return D.generateMipmaps}function v(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function p(D,C,Z,fe,oe,ve=!1){if(D!==null){if(n[D]!==void 0)return n[D];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ae;fe&&(Ae=e.get("EXT_texture_norm16"),Ae||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=C;if(C===n.RED&&(Z===n.FLOAT&&(te=n.R32F),Z===n.HALF_FLOAT&&(te=n.R16F),Z===n.UNSIGNED_BYTE&&(te=n.R8),Z===n.UNSIGNED_SHORT&&Ae&&(te=Ae.R16_EXT),Z===n.SHORT&&Ae&&(te=Ae.R16_SNORM_EXT)),C===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(te=n.R8UI),Z===n.UNSIGNED_SHORT&&(te=n.R16UI),Z===n.UNSIGNED_INT&&(te=n.R32UI),Z===n.BYTE&&(te=n.R8I),Z===n.SHORT&&(te=n.R16I),Z===n.INT&&(te=n.R32I)),C===n.RG&&(Z===n.FLOAT&&(te=n.RG32F),Z===n.HALF_FLOAT&&(te=n.RG16F),Z===n.UNSIGNED_BYTE&&(te=n.RG8),Z===n.UNSIGNED_SHORT&&Ae&&(te=Ae.RG16_EXT),Z===n.SHORT&&Ae&&(te=Ae.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(te=n.RG8UI),Z===n.UNSIGNED_SHORT&&(te=n.RG16UI),Z===n.UNSIGNED_INT&&(te=n.RG32UI),Z===n.BYTE&&(te=n.RG8I),Z===n.SHORT&&(te=n.RG16I),Z===n.INT&&(te=n.RG32I)),C===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(te=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(te=n.RGB16UI),Z===n.UNSIGNED_INT&&(te=n.RGB32UI),Z===n.BYTE&&(te=n.RGB8I),Z===n.SHORT&&(te=n.RGB16I),Z===n.INT&&(te=n.RGB32I)),C===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),Z===n.UNSIGNED_INT&&(te=n.RGBA32UI),Z===n.BYTE&&(te=n.RGBA8I),Z===n.SHORT&&(te=n.RGBA16I),Z===n.INT&&(te=n.RGBA32I)),C===n.RGB&&(Z===n.UNSIGNED_SHORT&&Ae&&(te=Ae.RGB16_EXT),Z===n.SHORT&&Ae&&(te=Ae.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),C===n.RGBA){let se=ve?vr:nt.getTransfer(oe);Z===n.FLOAT&&(te=n.RGBA32F),Z===n.HALF_FLOAT&&(te=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(te=se===mt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Ae&&(te=Ae.RGBA16_EXT),Z===n.SHORT&&Ae&&(te=Ae.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function f(D,C){let Z;return D?C===null||C===bn||C===ds?Z=n.DEPTH24_STENCIL8:C===Nn?Z=n.DEPTH32F_STENCIL8:C===Ks&&(Z=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===bn||C===ds?Z=n.DEPTH_COMPONENT24:C===Nn?Z=n.DEPTH_COMPONENT32F:C===Ks&&(Z=n.DEPTH_COMPONENT16),Z}function _(D,C){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==gt&&D.minFilter!==Nt?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function A(D){let C=new WeakRef(D);i.get(D).__ref=C,y.add(C),S.register(D,C,C)}function E(D){let C=i.get(D).__ref;C!==void 0&&(y.delete(C),S.unregister(C))}function T(D){U(D.target)}function I(D){P(D.target)}function U(D){D.removeEventListener("dispose",T),E(D),L(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function P(D){D.removeEventListener("dispose",I),E(D),H(D)}function N(){for(let D of y){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?P(C):U(C))}y.clear(),h.clear()}function L(D){let C=i.get(D);if(C.__webglInit===void 0)return;let Z=D.source,fe=x.get(Z);if(fe){let oe=fe[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&O(D),Object.keys(fe).length===0&&x.delete(Z)}i.remove(D)}function O(D){let C=i.get(D);n.deleteTexture(C.__webglTexture);let Z=D.source,fe=x.get(Z);delete fe[C.__cacheKey],a.memory.textures--}function H(D){let C=i.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&U(Z),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(C.__webglFramebuffer[oe]))for(let ve=0;ve<C.__webglFramebuffer[oe].length;ve++)n.deleteFramebuffer(C.__webglFramebuffer[oe][ve]);else n.deleteFramebuffer(C.__webglFramebuffer[oe]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[oe])}else{if(Array.isArray(C.__webglFramebuffer))for(let oe=0;oe<C.__webglFramebuffer.length;oe++)n.deleteFramebuffer(C.__webglFramebuffer[oe]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let oe=0;oe<C.__webglColorRenderbuffer.length;oe++)C.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[oe]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let fe=D.textures;for(let oe=0,ve=fe.length;oe<ve;oe++){let Ae=i.get(fe[oe]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(fe[oe])}i.remove(D)}let F=0;function Y(){F=0}function $(){return F}function ue(D){F=D}function he(){let D=F;return D>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function W(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function ee(D,C){let Z=i.get(D);if(D.isVideoTexture&&Tt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let fe=D.image;if(fe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{le(Z,D,C);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+C)}function ye(D,C){let Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){le(Z,D,C);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+C)}function Ue(D,C){let Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){le(Z,D,C);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+C)}function pe(D,C){let Z=i.get(D);if(D.version>0&&Z.__version!==D.version){me(Z,D,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+C)}let Ve={[Ba]:n.REPEAT,[Cn]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},pt={[gt]:n.NEAREST,[_u]:n.NEAREST_MIPMAP_NEAREST,[Or]:n.NEAREST_MIPMAP_LINEAR,[Nt]:n.LINEAR,[uo]:n.LINEAR_MIPMAP_NEAREST,[Vn]:n.LINEAR_MIPMAP_LINEAR},z={[Su]:n.NEVER,[gc]:n.ALWAYS,[bu]:n.LESS,[pc]:n.LEQUAL,[wu]:n.EQUAL,[mc]:n.GEQUAL,[Au]:n.GREATER,[Eu]:n.NOTEQUAL};function X(D,C){if(C.type===Nn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Nt||C.magFilter===uo||C.magFilter===Or||C.magFilter===Vn||C.minFilter===Nt||C.minFilter===uo||C.minFilter===Or||C.minFilter===Vn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Ve[C.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ve[C.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ve[C.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,pt[C.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,pt[C.minFilter]),C.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,z[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gt||C.minFilter!==Or&&C.minFilter!==Vn||C.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function re(D,C){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",T),A(C));let fe=C.source,oe=x.get(fe);oe===void 0&&(oe={},x.set(fe,oe));let ve=W(C);if(ve!==D.__cacheKey){oe[ve]===void 0&&(oe[ve]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),oe[ve].usedTimes++;let Ae=oe[D.__cacheKey];Ae!==void 0&&(oe[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&O(C)),D.__cacheKey=ve,D.__webglTexture=oe[ve].texture}return Z}function j(D,C,Z){return Math.floor(Math.floor(D/Z)/C)}function ne(D,C,Z,fe){let ve=D.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Z,fe,C.data);else{ve.sort((B,ae)=>B.start-ae.start);let Ae=0;for(let B=1;B<ve.length;B++){let ae=ve[Ae],J=ve[B],be=ae.start+ae.count,ge=j(J.start,C.width,4),Me=j(ae.start,C.width,4);J.start<=be+1&&ge===Me&&j(J.start+J.count-1,C.width,4)===ge?ae.count=Math.max(ae.count,J.start+J.count-ae.start):(++Ae,ve[Ae]=J)}ve.length=Ae+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let B=0,ae=ve.length;B<ae;B++){let J=ve[B],be=Math.floor(J.start/4),ge=Math.ceil(J.count/4),Me=be%C.width,He=Math.floor(be/C.width),tt=ge,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,He),t.texSubImage2D(n.TEXTURE_2D,0,Me,He,tt,de,Z,fe,C.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function le(D,C,Z){let fe=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(fe=n.TEXTURE_3D);let oe=re(D,C),ve=C.source;t.bindTexture(fe,D.__webglTexture,n.TEXTURE0+Z);let Ae=i.get(ve);if(ve.version!==Ae.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let de=nt.getPrimaries(nt.workingColorSpace),qe=C.colorSpace===Yt?null:nt.getPrimaries(C.colorSpace),et=C.colorSpace===Yt||de===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let se=M(C.image,!1,s.maxTextureSize);se=ke(C,se);let Se=r.convert(C.format,C.colorSpace),B=r.convert(C.type),ae=p(C.internalFormat,Se,B,C.normalized,C.colorSpace,C.isVideoTexture);X(fe,C);let J,be=C.mipmaps,ge=C.isVideoTexture!==!0,Me=Ae.__version===void 0||oe===!0,He=ve.dataReady,tt=_(C,se);if(C.isDepthTexture)ae=f(C.format===wi,C.type),Me&&(ge?t.texStorage2D(n.TEXTURE_2D,1,ae,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,ae,se.width,se.height,0,Se,B,null));else if(C.isDataTexture)if(be.length>0){ge&&Me&&t.texStorage2D(n.TEXTURE_2D,tt,ae,be[0].width,be[0].height);for(let de=0,qe=be.length;de<qe;de++)J=be[de],ge?He&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,Se,B,J.data):t.texImage2D(n.TEXTURE_2D,de,ae,J.width,J.height,0,Se,B,J.data);C.generateMipmaps=!1}else ge?(Me&&t.texStorage2D(n.TEXTURE_2D,tt,ae,se.width,se.height),He&&ne(C,se,Se,B)):t.texImage2D(n.TEXTURE_2D,0,ae,se.width,se.height,0,Se,B,se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ge&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,ae,be[0].width,be[0].height,se.depth);for(let de=0,qe=be.length;de<qe;de++)if(J=be[de],C.format!==wn)if(Se!==null)if(ge){if(He)if(C.layerUpdates.size>0){let et=bc(J.width,J.height,C.format,C.type);for(let Re of C.layerUpdates){let _t=J.data.subarray(Re*et/J.data.BYTES_PER_ELEMENT,(Re+1)*et/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Re,J.width,J.height,1,Se,_t)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,se.depth,Se,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,ae,J.width,J.height,se.depth,0,J.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,se.depth,Se,B,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,ae,J.width,J.height,se.depth,0,Se,B,J.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ge&&Me&&t.texStorage2D(n.TEXTURE_2D,tt,ae,be[0].width,be[0].height);for(let de=0,qe=be.length;de<qe;de++)J=be[de],C.format!==wn?Se!==null?ge?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,Se,J.data):t.compressedTexImage2D(n.TEXTURE_2D,de,ae,J.width,J.height,0,J.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?He&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,Se,B,J.data):t.texImage2D(n.TEXTURE_2D,de,ae,J.width,J.height,0,Se,B,J.data)}else if(C.isDataArrayTexture)if(ge){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,ae,se.width,se.height,se.depth),He)if(C.layerUpdates.size>0){let de=bc(se.width,se.height,C.format,C.type);for(let qe of C.layerUpdates){let et=se.data.subarray(qe*de/se.data.BYTES_PER_ELEMENT,(qe+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qe,se.width,se.height,1,Se,B,et)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Se,B,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,Se,B,se.data);else if(C.isData3DTexture)ge?(Me&&t.texStorage3D(n.TEXTURE_3D,tt,ae,se.width,se.height,se.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Se,B,se.data)):t.texImage3D(n.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,Se,B,se.data);else if(C.isFramebufferTexture){if(Me)if(ge)t.texStorage2D(n.TEXTURE_2D,tt,ae,se.width,se.height);else{let de=se.width,qe=se.height;for(let et=0;et<tt;et++)t.texImage2D(n.TEXTURE_2D,et,ae,de,qe,0,Se,B,null),de>>=1,qe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){let de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),se.parentNode!==de){de.appendChild(se),h.add(C),de.onpaint=qe=>{let et=qe.changedElements;for(let Re of h)et.includes(Re.image)&&(Re.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{let et=n.RGBA,Re=n.RGBA,_t=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,et,Re,_t,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(ge&&Me){let de=Xe(be[0]);t.texStorage2D(n.TEXTURE_2D,tt,ae,de.width,de.height)}for(let de=0,qe=be.length;de<qe;de++)J=be[de],ge?He&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Se,B,J):t.texImage2D(n.TEXTURE_2D,de,ae,Se,B,J);C.generateMipmaps=!1}else if(ge){if(Me){let de=Xe(se);t.texStorage2D(n.TEXTURE_2D,tt,ae,de.width,de.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,B,se)}else t.texImage2D(n.TEXTURE_2D,0,ae,Se,B,se);b(C)&&C.mipmapsAutoUpdate===!0&&v(fe),Ae.__version=ve.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function me(D,C,Z){if(C.image.length!==6)return;let fe=re(D,C),oe=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Z);let ve=i.get(oe);if(oe.version!==ve.__version||fe===!0){t.activeTexture(n.TEXTURE0+Z);let Ae=nt.getPrimaries(nt.workingColorSpace),te=C.colorSpace===Yt?null:nt.getPrimaries(C.colorSpace),se=C.colorSpace===Yt||Ae===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Se=C.isCompressedTexture||C.image[0].isCompressedTexture,B=C.image[0]&&C.image[0].isDataTexture,ae=[];for(let Re=0;Re<6;Re++)!Se&&!B?ae[Re]=M(C.image[Re],!0,s.maxCubemapSize):ae[Re]=B?C.image[Re].image:C.image[Re],ae[Re]=ke(C,ae[Re]);let J=ae[0],be=r.convert(C.format,C.colorSpace),ge=r.convert(C.type),Me=p(C.internalFormat,be,ge,C.normalized,C.colorSpace),He=C.isVideoTexture!==!0,tt=ve.__version===void 0||fe===!0,de=oe.dataReady,qe=_(C,J);X(n.TEXTURE_CUBE_MAP,C);let et;if(C.isDepthTexture){if(Me=f(C.format===wi,C.type),tt)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,J.width,J.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Me,J.width,J.height,0,be,ge,null)}else if(Se){He&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Me,J.width,J.height);for(let Re=0;Re<6;Re++){et=ae[Re].mipmaps;for(let _t=0;_t<et.length;_t++){let Wt=et[_t];C.format!==wn?be!==null?He?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t,0,0,Wt.width,Wt.height,be,Wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t,Me,Wt.width,Wt.height,0,Wt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t,0,0,Wt.width,Wt.height,be,ge,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t,Me,Wt.width,Wt.height,0,be,ge,Wt.data)}}}else{if(et=C.mipmaps,He&&tt){et.length>0&&qe++;let Re=Xe(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Me,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(B){He?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ae[Re].width,ae[Re].height,be,ge,ae[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Me,ae[Re].width,ae[Re].height,0,be,ge,ae[Re].data);for(let _t=0;_t<et.length;_t++){let Ri=et[_t].image[Re].image;He?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t+1,0,0,Ri.width,Ri.height,be,ge,Ri.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t+1,Me,Ri.width,Ri.height,0,be,ge,Ri.data)}}else{He?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,be,ge,ae[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Me,be,ge,ae[Re]);for(let _t=0;_t<et.length;_t++){let Wt=et[_t];He?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t+1,0,0,be,ge,Wt.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t+1,Me,be,ge,Wt.image[Re])}}}b(C)&&C.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ve.__version=oe.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ce(D,C,Z,fe,oe,ve){let Ae=r.convert(Z.format,Z.colorSpace),te=r.convert(Z.type),se=p(Z.internalFormat,Ae,te,Z.normalized,Z.colorSpace),Se=i.get(C),B=i.get(Z);if(B.__renderTarget=C,!Se.__hasExternalTextures){let ae=Math.max(1,C.width>>ve),J=Math.max(1,C.height>>ve);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,ve,se,ae,J,C.depth,0,Ae,te,null):t.texImage2D(oe,ve,se,ae,J,0,Ae,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),_e(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,oe,B.__webglTexture,0,ht(C)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,oe,B.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(D,C,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),C.depthBuffer){let fe=C.depthTexture,oe=fe&&fe.isDepthTexture?fe.type:null,ve=f(C.stencilBuffer,oe),Ae=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(C),ve,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(C),ve,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ve,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,D)}else{let fe=C.textures;for(let oe=0;oe<fe.length;oe++){let ve=fe[oe],Ae=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),se=p(ve.internalFormat,Ae,te,ve.normalized,ve.colorSpace);_e(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(C),se,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(C),se,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,se,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(D,C,Z){let fe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(C.depthTexture);oe.__renderTarget=C;let ve=fe?C.depthTexture.image[0]:C.depthTexture.image;(!oe.__webglTexture||ve.width!==C.width||ve.height!==C.height)&&(ve.width=C.width,ve.height=C.height,C.depthTexture.needsUpdate=!0),fe?pe(C.depthTexture,0):ee(C.depthTexture,0);let Ae=oe.__webglTexture,te=ht(C),se=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Se=C.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===mi)_e(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,se,Ae,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,Se,se,Ae,0);else if(C.depthTexture.format===wi)_e(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,se,Ae,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,Se,se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(D){let C=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let fe=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),fe){let oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,fe.removeEventListener("dispose",oe)};fe.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=fe}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(Z)for(let fe=0;fe<6;fe++)Ce(C.__webglFramebuffer[fe],D,fe);else D.texture.mipmaps.length>0?Ce(C.__webglFramebuffer[0],D,0):Ce(C.__webglFramebuffer,D,0);else if(Z){C.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[fe]),C.__webglDepthbuffer[fe]===void 0)C.__webglDepthbuffer[fe]=n.createRenderbuffer(),Pe(C.__webglDepthbuffer[fe],D,!1);else{let oe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ve)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Pe(C.__webglDepthbuffer,D,!1);else{let oe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(D,C,Z){let fe=i.get(D);C!==void 0&&ce(fe.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&De(D)}function We(D){let C=D.texture,Z=i.get(D),fe=i.get(C);D.addEventListener("dispose",I),A(D);let oe=D.textures,ve=D.isWebGLCubeRenderTarget===!0,Ae=oe.length>1;if(Ae||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=C.version,a.memory.textures++),ve){Z.__webglFramebuffer=[];for(let te=0;te<6;te++)if(C.mipmaps.length>0){Z.__webglFramebuffer[te]=[];for(let se=0;se<C.mipmaps.length;se++)Z.__webglFramebuffer[te][se]=n.createFramebuffer()}else Z.__webglFramebuffer[te]=n.createFramebuffer()}else{if(C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let te=0;te<C.mipmaps.length;te++)Z.__webglFramebuffer[te]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let te=0,se=oe.length;te<se;te++){let Se=i.get(oe[te]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&_e(D)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let te=0;te<oe.length;te++){let se=oe[te];Z.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[te]);let Se=r.convert(se.format,se.colorSpace),B=r.convert(se.type),ae=p(se.internalFormat,Se,B,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),J=ht(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ae,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Z.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),X(n.TEXTURE_CUBE_MAP,C);for(let te=0;te<6;te++)if(C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)ce(Z.__webglFramebuffer[te][se],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,se);else ce(Z.__webglFramebuffer[te],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);b(C)?v(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let te=0,se=oe.length;te<se;te++){let Se=oe[te],B=i.get(Se),ae=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,B.__webglTexture),X(ae,Se),ce(Z.__webglFramebuffer,D,Se,n.COLOR_ATTACHMENT0+te,ae,0),b(Se)&&v(ae)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,fe.__webglTexture),X(te,C),C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)ce(Z.__webglFramebuffer[se],D,C,n.COLOR_ATTACHMENT0,te,se);else ce(Z.__webglFramebuffer,D,C,n.COLOR_ATTACHMENT0,te,0);b(C)?v(te):C.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&De(D)}function k(D){let C=D.textures;for(let Z=0,fe=C.length;Z<fe;Z++){let oe=C[Z];if(b(oe)&&oe.mipmapsAutoUpdate===!0){let ve=w(D),Ae=i.get(oe).__webglTexture;t.bindTexture(ve,Ae),v(ve),t.unbindTexture()}}}let Oe=[];function Te(D){if(D.samples>0){if(_e(D)===!1){let C=D.textures,Z=D.width,fe=D.height,oe=n.COLOR_BUFFER_BIT,ve=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(D),te=C.length>1;if(te)for(let Se=0;Se<C.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Se=0;Se<C.length;Se++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let B=i.get(C[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,Z,fe,0,0,Z,fe,oe,n.NEAREST),l===!0&&(Oe.length=0,Oe.push(n.COLOR_ATTACHMENT0+Se),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Oe.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<C.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let B=i.get(C[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let C=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ht(D){return Math.min(s.maxSamples,D.samples)}function _e(D){let C=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Tt(D){let C=a.render.frame;u.get(D)!==C&&(u.set(D,C),D.update())}function ke(D,C){let Z=D.colorSpace,fe=D.format,oe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==gi&&Z!==Yt&&(nt.getTransfer(Z)===mt?(fe!==wn||oe!==Bt)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",Z)),C}function Xe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=ue,this.setTexture2D=ee,this.setTexture2DArray=ye,this.setTexture3D=Ue,this.setTextureCube=pe,this.rebindTextures=xe,this.setupRenderTarget=We,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=_e,this.dispose=N}function kg(n,e){function t(i,s=Yt){let r,a=nt.getTransfer(s);if(i===Bt)return n.UNSIGNED_BYTE;if(i===po)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lc)return n.BYTE;if(i===cc)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===fo)return n.INT;if(i===bn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===fc)return n.ALPHA;if(i===dc)return n.RGB;if(i===wn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===ps)return n.RED;if(i===go)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===xo)return n.RG_INTEGER;if(i===_o)return n.RGBA_INTEGER;if(i===Br||i===zr||i===kr||i===Gr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yo||i===vo||i===Mo||i===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bo||i===wo||i===Ao||i===Eo||i===To||i===Vr||i===Co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bo||i===wo)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ao)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Eo)return r.COMPRESSED_R11_EAC;if(i===To)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vr)return r.COMPRESSED_RG11_EAC;if(i===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ro||i===Io||i===Po||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Go||i===Vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Io)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Do)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ho||i===Wo||i===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ho)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qo||i===Yo||i===Hr||i===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pt({vertexShader:Gg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends $n{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,x=null,y=null,S=typeof XRWebGLBinding<"u",m=new Oc,g={},M=t.getContextAttributes(),b=null,v=null,w=[],p=[],f=new $e,_=null,A=null,E=new xn;E.viewport=new St;let T=new xn;T.viewport=new St;let I=[E,T],U=new ao,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ee=w[W];return ee===void 0&&(ee=new Hs,w[W]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(W){let ee=w[W];return ee===void 0&&(ee=new Hs,w[W]=ee),ee.getGripSpace()},this.getHand=function(W){let ee=w[W];return ee===void 0&&(ee=new Hs,w[W]=ee),ee.getHandSpace()};function L(W){let ee=p.indexOf(W.inputSource);if(ee===-1)return;let ye=w[ee];ye!==void 0&&(ye.update(W.inputSource,W.frame,c||a),ye.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let W=0;W<w.length;W++){let ee=p[W];ee!==null&&(p[W]=null,w[W].disconnect(ee))}P=null,N=null,m.reset();for(let W in g)delete g[W];if(e.setRenderTarget(b),x=null,d=null,h=null,s=null,v=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(f.width,f.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(f),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ue=null,pe=null;M.depth&&(pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=M.stencil?wi:mi,Ue=M.stencil?ds:bn);let Ve={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new un(d.textureWidth,d.textureHeight,{format:wn,type:Bt,depthTexture:new kn(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new un(x.framebufferWidth,x.framebufferHeight,{format:wn,type:Bt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(W){for(let ee=0;ee<W.removed.length;ee++){let ye=W.removed[ee],Ue=p.indexOf(ye);Ue>=0&&(p[Ue]=null,w[Ue].disconnect(ye))}for(let ee=0;ee<W.added.length;ee++){let ye=W.added[ee],Ue=p.indexOf(ye);if(Ue===-1){for(let Ve=0;Ve<w.length;Ve++)if(Ve>=p.length){p.push(ye),Ue=Ve;break}else if(p[Ve]===null){p[Ve]=ye,Ue=Ve;break}if(Ue===-1)break}let pe=w[Ue];pe&&pe.connect(ye)}}function F(W,ee){ee===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ee.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ee=W.near,ye=W.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),U.near=T.near=E.near=ee,U.far=T.far=E.far=ye,(P!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,N=U.far),U.layers.mask=W.layers.mask|6,E.layers.mask=U.layers.mask&-5,T.layers.mask=U.layers.mask&-3;let Ue=W.parent,pe=U.cameras;F(U,Ue);for(let Ve=0;Ve<pe.length;Ve++)F(pe[Ve],Ue);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,U,Ue)};function Y(W,ee,ye){ye===null?W.matrix.copy(ee.matrixWorld):(W.matrix.copy(ye.matrixWorld),W.matrix.invert(),W.matrix.multiply(ee.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ga*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&x===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(W){return g[W]};let $=null;function ue(W,ee){if(u=ee.getViewerPose(c||a),y=ee,u!==null){let ye=u.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let Ue=!1;ye.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let z=0;z<ye.length;z++){let X=ye[z],re=null;if(x!==null)re=x.getViewport(X);else{let ne=h.getViewSubImage(d,X);re=ne.viewport,z===0&&(e.setRenderTargetTextures(v,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(v))}let j=I[z];j===void 0&&(j=new xn,j.layers.enable(z),j.viewport=new St,I[z]=j),j.matrix.fromArray(X.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(X.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(re.x,re.y,re.width,re.height),z===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(j)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){h=i.getBinding();let z=h.getDepthInformation(ye[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(pe&&pe.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let z=0;z<ye.length;z++){let X=ye[z].camera;if(X){let re=g[X];re||(re=new Rr,g[X]=re);let j=h.getCameraImage(X);re.sourceTexture=j}}}}for(let ye=0;ye<w.length;ye++){let Ue=p[ye],pe=w[ye];Ue!==null&&pe!==void 0&&pe.update(Ue,ee,c||a)}$&&$(W,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),y=null}let he=new rf;he.setAnimationLoop(ue),this.setAnimationLoop=function(W){$=W},this.dispose=function(){}}},Hg=new ut,mf=new Qe;mf.set(-1,0,0,0,1,0,0,0,1);function Wg(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,vc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&x(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),y(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),S(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function x(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,g){g.matcap&&(m.matcap.value=g.matcap)}function S(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xg(n,e,t,i){let s={},r={};function a(M,b){let v=b.program;i.uniformBlockBinding(M,v,s[M.id])}function o(M,b){let v=s[M.id];v===void 0&&(y(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",m));let w=b.program;i.updateUBOMapping(M,w);let p=e.render.frame;r[M.id]!==p&&(c(M),r[M.id]=p)}function l(M){let b=n.createBuffer(),v=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],v=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let p=0,f=v.length;p<f;p++){let _=v[p];if(Array.isArray(_))for(let A=0,E=_.length;A<E;A++)u(_[A],p,A,w);else u(_,p,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,b,v,w){if(d(M,b,v,w)===!0){let p=M.__offset,f=M.value;if(Array.isArray(f)){let _=0;for(let A=0;A<f.length;A++){let E=f[A],T=S(E,!0);h(E,M.__data,_),_+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,p,M.__data)}}function h(M,b,v){typeof M=="number"||typeof M=="boolean"?b[v]=M:M.isMatrix3?(b[v]=M.elements[0],b[v+1]=M.elements[1],b[v+2]=M.elements[2],b[v+3]=0,b[v+4]=M.elements[3],b[v+5]=M.elements[4],b[v+6]=M.elements[5],b[v+7]=0,b[v+8]=M.elements[6],b[v+9]=M.elements[7],b[v+10]=M.elements[8],b[v+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-v),v):M.toArray(b,v)}function d(M,b,v,w){let p=M.value,f=b+"_"+v;if(Array.isArray(p)){w[f]===void 0&&(w[f]=[]);let _=w[f],A=!1;for(let E=0;E<p.length;E++)x(p[E],_,E)===!0&&(A=!0);return A}return x(p,w,f)}function x(M,b,v){if(b[v]===void 0)return typeof M=="number"||typeof M=="boolean"?b[v]=M:ArrayBuffer.isView(M)?b[v]=M.slice():b[v]=M.clone(),!0;{let w=b[v];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return b[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function y(M){let b=M.uniforms,v=0,w=16;for(let f=0,_=b.length;f<_;f++){let A=Array.isArray(b[f])?b[f]:[b[f]];for(let E=0,T=A.length;E<T;E++){let I=A[E],U=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(b[f])||Array.isArray(I.value),N=v;for(let O=0,H=U.length;O<H;O++){let F=U[O],Y=S(F,P),$=v%w,ue=$%Y.boundary,he=$+ue;v+=ue,he!==0&&w-he<Y.storage&&(v+=w-he),O===0&&(N=v),v+=Y.storage}let L=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new L((v-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let p=v%w;return p>0&&(v+=w-p),M.__size=v,M.__cache={},this}function S(M,b){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let b=M.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Yg(){return ni===null&&(ni=new Qn(qg,16,16,Vi,Hn),ni.name="DFG_LUT",ni.minFilter=Nt,ni.magFilter=Nt,ni.wrapS=Cn,ni.wrapT=Cn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Qs=class{constructor(e={}){let{canvas:t=Cu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:x=Bt}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=a;let S=x,m=new Set([_o,xo,go]),g=new Set([Bt,bn,Ks,ds,po,mo]),M=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,p=null,f=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,I=null,U=null,P=null,N=null;this._outputColorSpace=vn;let L=0,O=0,H=null,F=-1,Y=null,$=new St,ue=new St,he=null,W=new Ne(0),ee=0,ye=t.width,Ue=t.height,pe=1,Ve=null,pt=null,z=new St(0,0,ye,Ue),X=new St(0,0,ye,Ue),re=!1,j=new Oi,ne=new Xa,le=!1,me=!1,ce=new ut,Pe=new V,Ce=new St,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function We(){return H===null?pe:1}let k=i;function Oe(R,G){return t.getContext(R,G)}let Te,ht,_e,Tt,ke,Xe,D,C,Z,fe,oe,ve,Ae,te,se,Se,B,ae,J,be,ge,Me,He;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Re,!1),k===null){let G="webgl2";if(k=Oe(G,R),k===null)throw Oe(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(R){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ke("WebGLRenderer: "+R.message),R}function tt(){Te=new s1(k),Te.init(),ge=new kg(k,Te),ht=new Ym(k,Te,e,ge),_e=new Bg(k,Te),ht.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),U=k.createFramebuffer(),P=k.createFramebuffer(),N=k.createFramebuffer(),Tt=new o1(k),ke=new wg,Xe=new zg(k,Te,_e,ke,ht,ge,Tt),D=new i1(E),C=new cp(k),Me=new Xm(k,C),Z=new r1(k,C,Tt,Me),fe=new c1(k,Z,C,Me,Tt),ae=new l1(k,ht,Xe),se=new Zm(ke),oe=new bg(E,D,Te,ht,Me,se),ve=new Wg(E,ke),Ae=new Eg,te=new Lg(Te),B=new Wm(E,D,_e,fe,y,l),Se=new Og(E,fe,ht),He=new Xg(k,Tt,ht,_e),J=new qm(k,Te,Tt),be=new a1(k,Te,Tt),Tt.programs=oe.programs,E.capabilities=ht,E.extensions=Te,E.properties=ke,E.renderLists=Ae,E.shadowMap=Se,E.state=_e,E.info=Tt}S!==Bt&&(A=new u1(S,t.width,t.height,o,s,r));let de=new Bc(E,k);this.xr=de,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(R){R!==void 0&&(pe=R,this.setSize(ye,Ue,!1))},this.getSize=function(R){return R.set(ye,Ue)},this.setSize=function(R,G,Q=!0){if(de.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=R,Ue=G,t.width=Math.floor(R*pe),t.height=Math.floor(G*pe),Q===!0&&(t.style.width=R+"px",t.style.height=G+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(ye*pe,Ue*pe).floor()},this.setDrawingBufferSize=function(R,G,Q){ye=R,Ue=G,pe=Q,t.width=Math.floor(R*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(S===Bt){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy($)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,G,Q,q){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,G,Q,q),_e.viewport($.copy(z).multiplyScalar(We()).round())},this.getScissor=function(R){return R.copy(X)},this.setScissor=function(R,G,Q,q){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,G,Q,q),_e.scissor(ue.copy(X).multiplyScalar(We()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){_e.setScissorTest(re=R)},this.setOpaqueSort=function(R){Ve=R},this.setTransparentSort=function(R){pt=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,Q=!0){let q=0;if(R){let K=!1;if(H!==null){let Ee=H.texture.format;K=m.has(Ee)}if(K){let Ee=H.texture.type,Fe=g.has(Ee),we=B.getClearColor(),Le=B.getClearAlpha(),Ge=we.r,je=we.g,at=we.b;Fe?(M[0]=Ge,M[1]=je,M[2]=at,M[3]=Le,k.clearBufferuiv(k.COLOR,0,M)):(b[0]=Ge,b[1]=je,b[2]=at,b[3]=Le,k.clearBufferiv(k.COLOR,0,b))}else q|=k.COLOR_BUFFER_BIT}G&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),B.dispose(),Ae.dispose(),te.dispose(),Xe.dispose(),ke.dispose(),D.dispose(),fe.dispose(),Z.dispose(),Me.dispose(),He.dispose(),oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",mh),de.removeEventListener("sessionend",gh),Ki.stop()};function qe(R){R.preventDefault(),_c("WebGLRenderer: Context Lost."),T=!0}function et(){_c("WebGLRenderer: Context Restored."),T=!1;let R=Tt.autoReset,G=Se.enabled,Q=Se.autoUpdate,q=Se.needsUpdate,K=Se.type;tt(),Tt.autoReset=R,Se.enabled=G,Se.autoUpdate=Q,Se.needsUpdate=q,Se.type=K}function Re(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function _t(R){let G=R.target;G.removeEventListener("dispose",_t),Wt(G)}function Wt(R){Ri(R),ke.remove(R)}function Ri(R){let G=ke.get(R).programs;G!==void 0&&(G.forEach(function(Q){oe.releaseProgram(Q)}),R.isShaderMaterial&&oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,Q,q,K,Ee){G===null&&(G=De);let Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,we=vd(R,G,Q,q,K);_e.setMaterial(q,Fe);let Le=Q.index,Ge=1;if(q.wireframe===!0){if(Le=Z.getWireframeAttribute(Q),Le===void 0)return;Ge=2}let je=Q.drawRange,at=Q.attributes.position,Be=je.start*Ge,ot=(je.start+je.count)*Ge;Ee!==null&&(Be=Math.max(Be,Ee.start*Ge),ot=Math.min(ot,(Ee.start+Ee.count)*Ge)),Le!==null?(Be=Math.max(Be,0),ot=Math.min(ot,Le.count)):at!=null&&(Be=Math.max(Be,0),ot=Math.min(ot,at.count));let Lt=ot-Be;if(Lt<0||Lt===1/0)return;Me.setup(K,q,we,Q,Le);let At,vt=J;if(Le!==null&&(At=C.get(Le),vt=be,vt.setIndex(At)),K.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*We()),vt.setMode(k.LINES)):vt.setMode(k.TRIANGLES);else if(K.isLine){let tn=q.linewidth;tn===void 0&&(tn=1),_e.setLineWidth(tn*We()),K.isLineSegments?vt.setMode(k.LINES):K.isLineLoop?vt.setMode(k.LINE_LOOP):vt.setMode(k.LINE_STRIP)}else K.isPoints?vt.setMode(k.POINTS):K.isSprite&&vt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let tn=K._multiDrawStarts,ze=K._multiDrawCounts,cn=K._multiDrawCount,dt=Le?C.get(Le).bytesPerElement:1,$i=ke.get(q).currentProgram.getUniforms();for(let nn=0;nn<cn;nn++)$i.setValue(k,"_gl_DrawID",nn),vt.render(tn[nn]/dt,ze[nn])}else if(K.isInstancedMesh)vt.renderInstances(Be,Lt,K.count);else if(Q.isInstancedBufferGeometry){let tn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,tn);vt.renderInstances(Be,Lt,ze)}else vt.render(Be,Lt)};function ph(R,G,Q,q){I!==null&&R.isNodeMaterial&&I.setObject(q,R),le===!0&&se.setState(R,Q,!1),R.transparent===!0&&R.side===jn&&R.forceSinglePass===!1?(R.side=dn,R.needsUpdate=!0,ur(R,G,q),R.side=Gi,R.needsUpdate=!0,ur(R,G,q),R.side=jn):ur(R,G,q)}this.compile=function(R,G,Q=null){Q===null&&(Q=R),I!==null&&I.renderStart(R,G,Q),p=te.get(Q),p.init(G),_.push(p),Q.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),R!==Q&&R.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights(),I!==null&&I.updateLights(p.state.lightsArray),me=this.localClippingEnabled,le=se.init(this.clippingPlanes,me),le===!0&&se.setGlobalState(this.clippingPlanes,G),I!==null&&Se.render(p.state.shadowsArray,Q,G);let q=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let Fe=0;Fe<Ee.length;Fe++){let we=Ee[Fe];ph(we,Q,G,K),q.add(we)}else ph(Ee,Q,G,K),q.add(Ee)}),p=_.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(R,G,Q=null){let q=this.compile(R,G,Q);return new Promise(K=>{function Ee(){if(q.forEach(function(Fe){let Le=ke.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&q.delete(Fe)}),q.size===0){K(R);return}setTimeout(Ee,10)}Te.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let xl=null;function _d(R){xl&&xl(R)}function mh(){Ki.stop()}function gh(){Ki.start()}let Ki=new rf;Ki.setAnimationLoop(_d),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(R){xl=R,de.setAnimationLoop(R),R===null?Ki.stop():Ki.start()},de.addEventListener("sessionstart",mh),de.addEventListener("sessionend",gh),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(R,G);let Q=de.enabled===!0&&de.isPresenting===!0,q=A!==null&&(H===null||Q)&&A.begin(E,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,G,H),p=te.get(R,_.length),p.init(G),p.state.textureUnits=Xe.getTextureUnits(),_.push(p),ce.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ne.setFromArrayCamera(G):j.setFromProjectionMatrix(ce,Rn,G.reversedDepth),me=this.localClippingEnabled,le=se.init(this.clippingPlanes,me),w=Ae.get(R,f.length),w.init(),f.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Fe=E.xr.getDepthSensingMesh();Fe!==null&&_l(Fe,G,-1/0,E.sortObjects)}_l(R,G,0,E.sortObjects),w.finish(),I!==null&&I.updateLights(p.state.lightsArray),E.sortObjects===!0&&w.sort(Ve,pt),xe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,xe&&B.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),le===!0&&se.beginShadows();let K=p.state.shadowsArray;if(Se.render(K,R,G),le===!0&&se.endShadows(),(q&&A.hasRenderPass())===!1){let Fe=w.opaque,we=w.transmissive;if(p.setupLights(),G.isArrayCamera){let Le=G.cameras;if(we.length>0)for(let Ge=0,je=Le.length;Ge<je;Ge++){let at=Le[Ge];_h(Fe,we,R,at)}xe&&B.render(R);for(let Ge=0,je=Le.length;Ge<je;Ge++){let at=Le[Ge];xh(w,R,at,at.viewport)}}else we.length>0&&_h(Fe,we,R,G),xe&&B.render(R),xh(w,R,G)}H!==null&&O===0&&(Xe.updateMultisampleRenderTarget(H),Xe.updateRenderTargetMipmap(H)),q&&A.end(E),R.isScene===!0&&R.onAfterRender(E,R,G),Me.resetDefaultState(),F=-1,Y=null,_.pop(),_.length>0?(p=_[_.length-1],Xe.setTextureUnits(p.state.textureUnits),le===!0&&se.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,I!==null&&I.renderEnd()};function _l(R,G,Q,q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){let Fe=G.isArrayCamera?ne:j;if(!R.frustumCulled||R.intersectsFrustum(Fe)){q&&Ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ce);let we=fe.update(R),Le=R.material;Le.visible&&w.push(R,we,Le,Q,Ce.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Fe=G.isArrayCamera?ne:j;if(!R.frustumCulled||R.intersectsFrustum(Fe)){let we=fe.update(R),Le=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ce.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ce.copy(we.boundingSphere.center)),Ce.applyMatrix4(R.matrixWorld).applyMatrix4(ce)),Array.isArray(Le)){let Ge=we.groups;for(let je=0,at=Ge.length;je<at;je++){let Be=Ge[je],ot=Le[Be.materialIndex];ot&&ot.visible&&w.push(R,we,ot,Q,Ce.z,Be,G)}}else Le.visible&&w.push(R,we,Le,Q,Ce.z,null,G)}}}let Ee=R.children;for(let Fe=0,we=Ee.length;Fe<we;Fe++)_l(Ee[Fe],G,Q,q)}function xh(R,G,Q,q){let{opaque:K,transmissive:Ee,transparent:Fe}=R;p.setupLightsView(Q),le===!0&&se.setGlobalState(E.clippingPlanes,Q),q&&_e.viewport($.copy(q)),K.length>0&&sa(K,G,Q),Ee.length>0&&sa(Ee,G,Q),Fe.length>0&&sa(Fe,G,Q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function _h(R,G,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[q.id]===void 0){let Be=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");p.state.transmissionRenderTarget[q.id]=new un(1,1,{generateMipmaps:!0,type:Be?Hn:Bt,minFilter:Vn,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let Ee=p.state.transmissionRenderTarget[q.id],Fe=q.viewport||$;Ee.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);let we=E.getRenderTarget(),Le=E.getActiveCubeFace(),Ge=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(W),ee=E.getClearAlpha(),ee<1&&E.setClearColor(16777215,.5),E.clear(),xe&&B.render(Q);let je=E.toneMapping;E.toneMapping=ti;let at=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),le===!0&&se.setGlobalState(E.clippingPlanes,q),sa(R,Q,q),Xe.updateMultisampleRenderTarget(Ee),Xe.updateRenderTargetMipmap(Ee),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ot=0,Lt=G.length;ot<Lt;ot++){let At=G[ot],{object:vt,geometry:tn,material:ze,group:cn}=At;if(ze.side===jn&&vt.layers.test(q.layers)){let dt=ze.side;ze.side=dn,ze.needsUpdate=!0,yh(vt,Q,q,tn,ze,cn),ze.side=dt,ze.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(Ee),Xe.updateRenderTargetMipmap(Ee))}E.setRenderTarget(we,Le,Ge),E.setClearColor(W,ee),at!==void 0&&(q.viewport=at),E.toneMapping=je}function sa(R,G,Q){let q=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Ee=R.length;K<Ee;K++){let Fe=R[K],{object:we,geometry:Le,group:Ge}=Fe,je=Fe.material;je.allowOverride===!0&&q!==null&&(je=q),we.layers.test(Q.layers)&&yh(we,G,Q,Le,je,Ge)}}function yh(R,G,Q,q,K,Ee){I!==null&&K.isNodeMaterial&&I.setObject(R,K),R.onBeforeRender(E,G,Q,q,K,Ee),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(E,G,Q,q,R,Ee),K.transparent===!0&&K.side===jn&&K.forceSinglePass===!1?(K.side=dn,K.needsUpdate=!0,E.renderBufferDirect(Q,G,q,K,R,Ee),K.side=Gi,K.needsUpdate=!0,E.renderBufferDirect(Q,G,q,K,R,Ee),K.side=jn):E.renderBufferDirect(Q,G,q,K,R,Ee),R.onAfterRender(E,G,Q,q,K,Ee)}function vh(R){let G=0;for(let Q of R)Q.texture!==null&&G++;return G}function ur(R,G,Q){G.isScene!==!0&&(G=De);let q=ke.get(R),K=p.state.lights,Ee=p.state.shadowsArray,Fe=K.state.version,we=oe.getParameters(R,K.state,Ee,G,Q,p.state.lightProbeGridArray),Le=oe.getProgramCacheKey(we),Ge=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let je=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=D.get(R.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",_t),Ge=new Map,q.programs=Ge,q.programVariants=new Map);let at=Ge.get(Le);if(at!==void 0){if(q.currentProgram===at&&q.lightsStateVersion===Fe)return Sh(R,we),at}else we.uniforms=oe.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Q,we),R.onBeforeCompile(we,E),at=oe.acquireProgram(we,Le),Ge.set(Le,at),q.uniforms=we.uniforms;let Be=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=se.uniform),Sh(R,we),q.needsLights=Sd(R),q.lightsStateVersion=Fe,q.needsLights&&(Be.ambientLightColor.value=K.state.ambient,Be.lightProbe.value=K.state.probe,Be.sunLights.value=K.state.sun,Be.sunLightShadows.value=K.state.sunShadow,Be.directionalLights.value=K.state.directional,Be.directionalLightShadows.value=K.state.directionalShadow,Be.spotLights.value=K.state.spot,Be.spotLightShadows.value=K.state.spotShadow,Be.rectAreaLights.value=K.state.rectArea,Be.ltc_1.value=K.state.rectAreaLTC1,Be.ltc_2.value=K.state.rectAreaLTC2,Be.pointLights.value=K.state.point,Be.pointLightShadows.value=K.state.pointShadow,Be.hemisphereLights.value=K.state.hemi,Be.sunShadowMatrix.value=K.state.sunShadowMatrix,Be.sunShadowCascade.value=K.state.sunShadowCascade,Be.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Be.spotLightMatrix.value=K.state.spotLightMatrix,Be.spotLightMap.value=K.state.spotLightMap,Be.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=vh(p.state.lightProbeGridArray),q.currentProgram=at,q.uniformsList=null,at}function yd(R,G,Q,q,K){let Ee=ke.get(R),Fe=Ee.currentProgram.id+","+q+","+K,we=Ee.programVariants.get(Fe);return we===void 0?(we=ur(R,G,Q),Ee.programVariants.set(Fe,we)):(Ee.currentProgram=we,Ee.uniformsList=null,Ee.outputColorSpace=q,Ee.toneMapping=K),we}function Mh(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=$s.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Sh(R,G){let Q=ke.get(R);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function vd(R,G,Q,q,K){G.isScene!==!0&&(G=De),Xe.resetTextureUnits();let Ee=G.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,we=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:nt.workingColorSpace,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ge=D.get(q.envMap||Fe,Le),je=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,at=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!Q.morphAttributes.position,ot=!!Q.morphAttributes.normal,Lt=!!Q.morphAttributes.color,At=ti;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(At=E.toneMapping);let vt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,tn=vt!==void 0?vt.length:0,ze=ke.get(q),cn=p.state.lights;if(le===!0&&(me===!0||R!==Y)){let Ct=R===Y&&q.id===F;se.setState(q,R,Ct)}let dt=!1,$i=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==cn.state.version||K.isBatchedMesh&&ze.batching===!1||!K.isBatchedMesh&&ze.batching===!0||K.isBatchedMesh&&ze.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&ze.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&ze.instancing===!1||!K.isInstancedMesh&&ze.instancing===!0||K.isSkinnedMesh&&ze.skinning===!1||!K.isSkinnedMesh&&ze.skinning===!0||K.isInstancedMesh&&ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ze.instancingMorph===!1&&K.morphTexture!==null||ze.envMap!==Ge||q.fog===!0&&ze.fog!==Ee||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==se.numPlanes||ze.numIntersection!==se.numIntersection)||ze.vertexAlphas!==je||ze.vertexTangents!==at||ze.morphTargets!==Be||ze.morphNormals!==ot||ze.morphColors!==Lt||ze.morphTargetsCount!==tn||ze.numLightProbeGrids!==vh(p.state.lightProbeGridArray)?dt=!0:(ze.outputColorSpace!==we||ze.toneMapping!==At)&&($i=!0):(dt=!0,ze.__version=q.version);let nn=ze.currentProgram;(dt===!0||$i===!0)&&(nn=$i===!0?yd(q,G,K,we,At):ur(q,G,K),I&&q.isNodeMaterial&&I.onUpdateProgram(q,nn,ze));let ra=!1,Ii=!1,Qi=!1,ft=nn.getUniforms(),Qt=ze.uniforms;if(_e.useProgram(nn.program)&&(ra=!0,Ii=!0,Qi=!0),q.id!==F&&(F=q.id,Ii=!0),ra||Y!==R){_e.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ft.setValue(k,"projectionMatrix",R.projectionMatrix),ft.setValue(k,"viewMatrix",R.matrixWorldInverse);let Xt=ft.map.cameraPosition;Xt!==void 0&&Xt.setValue(k,Pe.setFromMatrixPosition(R.matrixWorld)),ht.logarithmicDepthBuffer&&ft.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ft.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,Ii=!0,Qi=!0)}if(ze.needsLights&&(cn.state.sunShadowMap.length>0&&ft.setValue(k,"sunShadowMap",cn.state.sunShadowMap,Xe),cn.state.directionalShadowMap.length>0&&ft.setValue(k,"directionalShadowMap",cn.state.directionalShadowMap,Xe),cn.state.spotShadowMap.length>0&&ft.setValue(k,"spotShadowMap",cn.state.spotShadowMap,Xe),cn.state.pointShadowMap.length>0&&ft.setValue(k,"pointShadowMap",cn.state.pointShadowMap,Xe)),K.isSkinnedMesh){ft.setOptional(k,K,"bindMatrix"),ft.setOptional(k,K,"bindMatrixInverse");let Ct=K.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),ft.setValue(k,"boneTexture",Ct.boneTexture,Xe))}K.isBatchedMesh&&(ft.setOptional(k,K,"batchingTexture"),ft.setValue(k,"batchingTexture",K._matricesTexture,Xe),ft.setOptional(k,K,"batchingIdTexture"),ft.setValue(k,"batchingIdTexture",K._indirectTexture,Xe),ft.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&ft.setValue(k,"batchingColorTexture",K._colorsTexture,Xe));let Un=Q.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ae.update(K,Q,nn),(Ii||ze.receiveShadow!==K.receiveShadow)&&(ze.receiveShadow=K.receiveShadow,ft.setValue(k,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Qt.envMapIntensity.value=G.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=Yg()),Ii){if(ft.setValue(k,"toneMappingExposure",E.toneMappingExposure),ze.needsLights&&Md(Qt,Qi),Ee&&q.fog===!0&&ve.refreshFogUniforms(Qt,Ee),ve.refreshMaterialUniforms(Qt,q,pe,Ue,p.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Ct=v,Xt=0;for(let li of p.state.lightProbeGridArray)li.texture!==null&&(Ct.textures[Xt]=li.texture,Ct.min[Xt]=li.boundingBox.min,Ct.max[Xt]=li.boundingBox.max,Ct.resolution[Xt]=li.resolution,Xt++);for(let li in Ct)Ct[li].length=Xt;Qt.probesSH.value=Ct.textures,Qt.probesMin.value=Ct.min,Qt.probesMax.value=Ct.max,Qt.probesResolution.value=Ct.resolution}$s.upload(k,Mh(ze),Qt,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($s.upload(k,Mh(ze),Qt,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ft.setValue(k,"center",K.center),ft.setValue(k,"modelViewMatrix",K.modelViewMatrix),ft.setValue(k,"normalMatrix",K.normalMatrix),ft.setValue(k,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Ct=q.uniformsGroups;for(let Xt=0,li=Ct.length;Xt<li;Xt++){let wh=Ct[Xt];He.update(wh,nn),He.bind(wh,nn)}}return nn}function Md(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Sd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,G,Q){let q=ke.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ke.get(R.texture).__webglTexture=G,ke.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let Q=ke.get(R);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,Q=0){H=R,L=G,O=Q;let q=null,K=!1,Ee=!1;if(R){let we=ke.get(R);if(we.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(k.FRAMEBUFFER,we.__webglFramebuffer),$.copy(R.viewport),ue.copy(R.scissor),he=R.scissorTest,_e.viewport($),_e.scissor(ue),_e.setScissorTest(he),F=-1;return}else if(we.__webglFramebuffer===void 0)Xe.setupRenderTarget(R);else if(we.__hasExternalTextures)Xe.rebindTextures(R,ke.get(R.texture).__webglTexture,ke.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let je=R.depthTexture;if(we.__boundDepthTexture!==je){if(je!==null&&ke.has(je)&&(R.width!==je.image.width||R.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);let Ge=ke.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[G])?q=Ge[G][Q]:q=Ge[G],K=!0):R.samples>0&&Xe.useMultisampledRTT(R)===!1?q=ke.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[Q]:q=Ge,$.copy(R.viewport),ue.copy(R.scissor),he=R.scissorTest}else $.copy(z).multiplyScalar(pe).floor(),ue.copy(X).multiplyScalar(pe).floor(),he=re;if(Q!==0&&(q=U),_e.bindFramebuffer(k.FRAMEBUFFER,q)&&_e.drawBuffers(R,q),_e.viewport($),_e.scissor(ue),_e.setScissorTest(he),K){let we=ke.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,we.__webglTexture,Q)}else if(Ee){let we=G;for(let Le=0;Le<R.textures.length;Le++){let Ge=ke.get(R.textures[Le]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Le,Ge.__webglTexture,Q,we)}}else if(R!==null&&Q!==0){let we=ke.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,we.__webglTexture,Q)}F=-1};function bh(R){let G=ke.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=ht.textureFormatReadable(R.format),G.__typeReadable=ht.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,Q,q,K,Ee,Fe,we=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe],Array.isArray(Le)&&(Le=Le[0])),Le){_e.bindFramebuffer(k.FRAMEBUFFER,Le);try{let Ge=R.textures[we],je=Ge.format,at=Ge.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let Be=bh(Ge);if(Be.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-q&&Q>=0&&Q<=R.height-K&&k.readPixels(G,Q,q,K,ge.convert(je),ge.convert(at),Ee)}finally{let Ge=H!==null?ke.get(H).__webglFramebuffer:null;_e.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,G,Q,q,K,Ee,Fe,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe],Array.isArray(Le)&&(Le=Le[0])),Le)if(G>=0&&G<=R.width-q&&Q>=0&&Q<=R.height-K){_e.bindFramebuffer(k.FRAMEBUFFER,Le);let Ge=R.textures[we],je=Ge.format,at=Ge.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let Be=bh(Ge);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(G,Q,q,K,ge.convert(je),ge.convert(at),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Lt=H!==null?ke.get(H).__webglFramebuffer:null;_e.bindFramebuffer(k.FRAMEBUFFER,Lt);let At=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Iu(k,At,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ot),k.deleteSync(At),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,Q=0){let q=Math.pow(2,-Q),K=Math.floor(R.image.width*q),Ee=Math.floor(R.image.height*q),Fe=G!==null?G.x:0,we=G!==null?G.y:0;Xe.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Fe,we,K,Ee),_e.unbindTexture()},this.copyTextureToTexture=function(R,G,Q=null,q=null,K=0,Ee=0){let Fe,we,Le,Ge,je,at,Be,ot,Lt,At=R.isCompressedTexture?R.mipmaps[Ee]:R.image;if(Q!==null)Fe=Q.max.x-Q.min.x,we=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,je=Q.min.y,at=Q.isBox3?Q.min.z:0;else{let ft=Math.pow(2,-K);Fe=Math.floor(At.width*ft),we=Math.floor(At.height*ft),R.isDataArrayTexture?Le=At.depth:R.isData3DTexture?Le=Math.floor(At.depth*ft):Le=1,Ge=0,je=0,at=0}q!==null?(Be=q.x,ot=q.y,Lt=q.z):(Be=0,ot=0,Lt=0);let vt=ge.convert(G.format),tn=ge.convert(G.type),ze;G.isData3DTexture?(Xe.setTexture3D(G,0),ze=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Xe.setTexture2DArray(G,0),ze=k.TEXTURE_2D_ARRAY):(Xe.setTexture2D(G,0),ze=k.TEXTURE_2D),_e.activeTexture(k.TEXTURE0),_e.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),_e.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),_e.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let cn=_e.getParameter(k.UNPACK_ROW_LENGTH),dt=_e.getParameter(k.UNPACK_IMAGE_HEIGHT),$i=_e.getParameter(k.UNPACK_SKIP_PIXELS),nn=_e.getParameter(k.UNPACK_SKIP_ROWS),ra=_e.getParameter(k.UNPACK_SKIP_IMAGES);_e.pixelStorei(k.UNPACK_ROW_LENGTH,At.width),_e.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At.height),_e.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),_e.pixelStorei(k.UNPACK_SKIP_ROWS,je),_e.pixelStorei(k.UNPACK_SKIP_IMAGES,at);let Ii=R.isDataArrayTexture||R.isData3DTexture,Qi=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let ft=ke.get(R),Qt=ke.get(G),Un=ke.get(ft.__renderTarget),Ct=ke.get(Qt.__renderTarget);_e.bindFramebuffer(k.READ_FRAMEBUFFER,Un.__webglFramebuffer),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Xt=0;Xt<Le;Xt++)Ii&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.get(R).__webglTexture,K,at+Xt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.get(G).__webglTexture,Ee,Lt+Xt)),k.blitFramebuffer(Ge,je,Ge+Fe,je+we,Be,ot,Be+Fe,ot+we,k.DEPTH_BUFFER_BIT,k.NEAREST);_e.bindFramebuffer(k.READ_FRAMEBUFFER,null),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||ke.has(R)){let ft=ke.get(R),Qt=ke.get(G);_e.bindFramebuffer(k.READ_FRAMEBUFFER,P),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let Un=0;Un<Le;Un++)Ii?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ft.__webglTexture,K,at+Un):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ft.__webglTexture,K),Qi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qt.__webglTexture,Ee,Lt+Un):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qt.__webglTexture,Ee),K!==0?k.blitFramebuffer(Ge,je,Ge+Fe,je+we,Be,ot,Be+Fe,ot+we,k.COLOR_BUFFER_BIT,k.NEAREST):Qi?k.copyTexSubImage3D(ze,Ee,Be,ot,Lt+Un,Ge,je,Fe,we):k.copyTexSubImage2D(ze,Ee,Be,ot,Ge,je,Fe,we);_e.bindFramebuffer(k.READ_FRAMEBUFFER,null),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Qi?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(ze,Ee,Be,ot,Lt,Fe,we,Le,vt,tn,At.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,Ee,Be,ot,Lt,Fe,we,Le,vt,At.data):k.texSubImage3D(ze,Ee,Be,ot,Lt,Fe,we,Le,vt,tn,At):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,Be,ot,Fe,we,vt,tn,At.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,Be,ot,At.width,At.height,vt,At.data):k.texSubImage2D(k.TEXTURE_2D,Ee,Be,ot,Fe,we,vt,tn,At);_e.pixelStorei(k.UNPACK_ROW_LENGTH,cn),_e.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dt),_e.pixelStorei(k.UNPACK_SKIP_PIXELS,$i),_e.pixelStorei(k.UNPACK_SKIP_ROWS,nn),_e.pixelStorei(k.UNPACK_SKIP_IMAGES,ra),Ee===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(ze),_e.unbindTexture()},this.initRenderTarget=function(R){ke.get(R).__webglFramebuffer===void 0&&Xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xe.setTextureCube(R,0):R.isData3DTexture?Xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xe.setTexture2DArray(R,0):Xe.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){L=0,O=0,H=null,_e.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Kr=["#0d0b14","#1a1626","#2a2438","#3b3350","#4e4a5a","#6a6574","#8a8678","#a89a7c","#c8c4b0","#e8e4d0","#f8f4e4","#1f3e2a","#2a5f38","#2f7a3f","#3f9048","#5a9a48","#4f8a3f","#a8d060","#3e6a48","#20504c","#2f6a60","#3a8a7a","#70c0a8","#1c2a4a","#2c4470","#3d7486","#4a879a","#6aa8c8","#a8dce4","#2c2448","#3a2f5a","#4c3a70","#6a4c9a","#9a7ad8","#c080ff","#443f54","#3a1418","#6e1219","#a8302a","#e8463f","#ff6a5f","#2a211a","#4a3524","#5c4c3c","#7a5a38","#8a6840","#a8682a","#c88a30","#f0a040","#8a7650","#9c8e70","#7a7038","#e8c95c","#f0e070","#fff6c0","#f2c9a0","#d9a07a","#b07a58","#7a4a34","#f08ab0","#ff70a0","#c25a66","#90e040","#70e0c0"],tl=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],zc=n=>(n/=255,n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));function xf(n,e,t){let i=zc(n),s=zc(e),r=zc(t),a=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*r),o=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*r),l=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*l,1.9779984951*a-2.428592205*o+.4505937099*l,.0259040371*a+.7827717662*o-.808675766*l]}var gf=Kr.map(n=>xf(...tl(n)));function nl(n,e){let t=xf(n[0],n[1],n[2]),i=0,s=1e9;for(let r=0;r<gf.length;r++){let a=gf[r],o=((t[0]-a[0])**2+(t[1]-a[1])**2+(t[2]-a[2])**2)/(e&&e[r]||1);o<s&&(s=o,i=r)}return i}var gs=32;function il(n){let e=gs,t=new Uint8Array(e*e*e*4),i=Kr.map(tl);for(let s=0;s<e;s++)for(let r=0;r<e;r++)for(let a=0;a<e;a++){let o=i[nl([a*255/(e-1),s*255/(e-1),r*255/(e-1)],n)],l=(s*e*e+r*e+a)*4;t[l]=o[0],t[l+1]=o[1],t[l+2]=o[2],t[l+3]=255}return t}function Zg(n,e){let t=gs,i=r=>Math.round(r/255*(t-1)),s=(i(e[1])*t*t+i(e[2])*t+i(e[0]))*4;return[n[s],n[s+1],n[s+2]]}var Kg="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",$g=`precision highp float;
uniform sampler2D tScene,tDepth,tOver,tLut;uniform vec2 res;uniform vec3 ink,grade,lift;uniform vec4 tint;uniform float spread,edge,usePal,useInk,useDither,sat;
// voxel view: the hero outline, the darker night and the flashlight (lamp: hero on screen and aim, lampS: ground units across the screen)
uniform float charInk,dark,lampOn;uniform vec4 lamp;uniform vec2 lampS;
varying vec2 vUv;
// 4x4 Bayer threshold built from the 2x2 one: b2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
float b2(vec2 p){return mod(2.*p.x+3.*p.y,4.);}
float bayer(vec2 p){p=floor(p);return (4.*b2(mod(p,2.))+b2(mod(floor(p/2.),2.))+.5)/16.;}
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${gs}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
void main(){
  vec4 s=texture2D(tScene,vUv);vec4 o=texture2D(tOver,vUv);
  bool card=abs(s.a-.5)<.2;
  vec3 col=s.rgb;
  // the stage's colour grade (sprites keep their own colours)
  if(!card)col=mix(vec3(dot(col,vec3(.299,.587,.114))),col,sat)*grade+lift;
  // Ink: this pixel sits just outside something nearer (and not a sprite, which brings its own outline)
  if(useInk>.5&&!card){
    vec2 px=1./res;float d=depthAt(vUv),hit=0.;
    for(int k=0;k<4;k++){vec2 off=k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y);
      float dn=depthAt(vUv+off);vec4 sn=texture2D(tScene,vUv+off);if(d-dn>edge&&abs(sn.a-.5)>.2)hit=1.;}
    col=mix(col,ink,hit*.9);
  }
  col=mix(col,o.rgb,o.a);
  // voxel characters (marked .75 in alpha, enemies .88): a dark outline round them, a light rim on top and a little more contrast, so they read on any ground.
  // An enemy's outline is deep crimson and its rim red, so it is never taken for a hero, also at the widest camera
  #define WHO(a) (abs(a-.815)<.135)
  #define FOE(a) (a>.82)
  bool me=charInk>0.&&WHO(s.a);
  if(charInk>0.){vec2 px=charInk/res;
    if(me){float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.16);col=(col-.5)*1.08+.515;float up=texture2D(tScene,vUv+vec2(0.,px.y)).a;if(!WHO(up))col=FOE(s.a)?mix(col*1.15,vec3(1.,.3,.22),.5):col*1.2+.05;}
    else if(s.a<.95||s.a>.982){float n=0.,f=0.;// not over sparks and strings (.965)
      for(int k=0;k<8;k++){vec2 d=k<4?(k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y)):.7*(k==4?px:k==5?-px:k==6?vec2(px.x,-px.y):vec2(-px.x,px.y));
      float a=texture2D(tScene,vUv+d).a;if(WHO(a)){n=1.;if(FOE(a))f=1.;}}
      col=mix(col,f>.5?vec3(.36,.02,.05):ink*.45,.86*n);}}
  vec3 base=col;
  col=mix(col,tint.rgb,tint.a);
  // night is darker; the flashlight gives the real colours back inside its cone, and everything outside it goes a little darker still
  if(dark>0.){bool who=me;col*=1.-(who?.08:.27)*dark;if(who)col=mix(col,base,.22*dark);
    if(lampOn>0.){vec2 d=(vUv-lamp.xy)*lampS;float L=length(d),ca=dot(d/max(L,1.),lamp.zw),
      cone=smoothstep(.8,.93,ca)*(1.-smoothstep(300.,560.,L)),pool=.6*(1.-smoothstep(30.,120.,L)),lit=max(cone,pool)*lampOn;
      col*=1.-.3*dark*lampOn*(1.-lit);col=mix(col,base*vec3(1.1,1.02,.84)+vec3(.035,.028,.01),lit*min(1.,dark*1.2));}}
  // Sprites keep their hand-picked colours; the world and the effects go through dither and palette
  if(usePal>.5&&!(card&&o.a<.5)){
    if(useDither>.5)col+=(bayer(vUv*res)-.5)*spread;
    col=lut(col);
  }
  gl_FragColor=vec4(col,1.);
}`;function _f(n){let e=new un(4,4,{minFilter:gt,magFilter:gt,depthBuffer:!0});e.depthTexture=new kn(4,4),e.depthTexture.type=bn,e.depthTexture.minFilter=gt,e.depthTexture.magFilter=gt;let t=new Qn(il(),gs*gs,gs,wn,Bt);t.minFilter=t.magFilter=gt,t.needsUpdate=!0;let i=document.createElement("canvas");i.width=i.height=4;let s=new Ln(i);s.minFilter=s.magFilter=gt,s.colorSpace=Yt,s.flipY=!0;let r=new Pt({vertexShader:Kg,fragmentShader:$g,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:e.texture},tDepth:{value:e.depthTexture},tOver:{value:s},tLut:{value:t},res:{value:new $e(4,4)},ink:{value:new V(.1,.08,.14)},tint:{value:new St(0,0,0,0)},spread:{value:.045},edge:{value:.002},usePal:{value:1},useInk:{value:1},useDither:{value:1},grade:{value:new V(1,1,1)},lift:{value:new V(0,0,0)},sat:{value:1},charInk:{value:0},dark:{value:0},lampOn:{value:0},lamp:{value:new St(0,0,1,0)},lampS:{value:new $e(1,1)}}}),a=new lt(new Mn(2,2),r);a.frustumCulled=!1;let o=new xi;o.add(a);let l=new cs(-1,1,1,-1,0,1),c=0,u=0;return{rt:e,overCanvas:i,overCtx:i.getContext("2d"),uniforms:r.uniforms,size(h,d){h===c&&d===u||(c=h,u=d,e.setSize(h,d),i.width=h,i.height=d,r.uniforms.res.value.set(h,d),s.dispose())},setLut(h){t.image.data.set(il(h)),t.needsUpdate=!0},render(){s.needsUpdate=!0,n.setRenderTarget(null),n.render(o,l)},dispose(){e.dispose(),e.depthTexture.dispose(),t.dispose(),s.dispose(),r.dispose(),a.geometry.dispose()}}}var yf=8;function vf(n,{shadowSize:e=1024}={}){let t=new os(14674175,4866096,1.15);t.position.set(0,0,1),n.add(t);let i=new hs(16773328,1.6),s=new bt;n.add(s),i.target=s,i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.bias=-.0015,i.shadow.normalBias=1,Object.assign(i.shadow.camera,{near:1,far:4e3}),n.add(i);let r=[];for(let o=0;o<yf;o++){let l=new ls(16765072,0,160,2);n.add(l),r.push(l)}let a=new Ne;return{sun:i,hemi:t,points:r,update(o){let l=o.sun.dir,c=Math.hypot(l[0],l[1],l[2])||1;s.position.set(o.cx,o.cy,0),i.position.set(o.cx+l[0]/c*1500,o.cy+l[1]/c*1500,l[2]/c*1500);let u=Math.max(o.vw,o.vh)*.75,h=i.shadow.camera;h.right!==u&&(h.left=-u,h.right=u,h.top=u,h.bottom=-u,h.updateProjectionMatrix()),i.color.set(o.sun.col),i.intensity=o.sun.i,t.color.set(o.amb.sky),t.groundColor.set(o.amb.ground),t.intensity=o.amb.i;let d=(o.lights||[]).slice().sort((x,y)=>y.i/(1+Math.hypot(y.x-o.cx,y.y-o.cy)*.004)-x.i/(1+Math.hypot(x.x-o.cx,x.y-o.cy)*.004));for(let x=0;x<yf;x++){let y=r[x],S=d[x];if(!S){y.intensity=0;continue}y.position.set(S.x,S.y,S.z||30),y.color.copy(a.set(S.col)),y.distance=S.r||160,y.intensity=S.i*90}},dispose(){i.dispose(),t.dispose(),r.forEach(o=>o.dispose())}}}var Qg=`uniform float footY,bias,camY,depthR;varying vec2 vUv;varying float vZ;
void main(){vUv=uv;vZ=position.z;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
  // depth comes from the feet, not from each pixel's height
  p.z=(-(footY+bias-camY))/depthR;gl_Position=p;}`,jg=`uniform sampler2D map;uniform vec3 light;uniform float alpha,sink;varying vec2 vUv;varying float vZ;
// sink: wading actors hide everything under the waterline
void main(){vec4 c=texture2D(map,vUv);if(c.a<.5||vZ<sink)discard;gl_FragColor=vec4(c.rgb*light,.5);}`;function Mf(n){let e=[],t=new WeakMap,i=new V(1,1,1),s=0,r=0,a=4e3,o=null,l=(u,h)=>{let d=t.get(u);return d?h&&(d.needsUpdate=!0):(d=new Ln(u),d.minFilter=d.magFilter=gt,d.colorSpace=Yt,d.generateMipmaps=!1,t.set(u,d)),d};function c(){let u=new xt;u.setAttribute("position",new Ye(new Float32Array(12),3)),u.setAttribute("uv",new Ye([0,1,1,1,1,0,0,0],2)),u.setIndex([0,2,1,0,3,2]);let h=new Pt({vertexShader:Qg,fragmentShader:jg,side:2,uniforms:{map:new wt(null),footY:new wt(0),bias:new wt(8),camY:new wt(0),depthR:new wt(a),light:new wt(i),alpha:new wt(1),sink:new wt(0)}}),d=new lt(u,h);return d.frustumCulled=!1,d.matrixAutoUpdate=!1,n.add(d),d}return{begin(u,h,d,x){s=0,r=u,a=h,o=x||null,d&&i.set(d[0],d[1],d[2])},add(u,h,d,x,y){let S=e[s]||(e[s]=c());s++,S.visible=!0;let m=S.geometry.attributes.position.array,g=0;if(o){g=(h[0]+h[2]+h[4]+h[6])/4;let b=o.R,v=o.V;for(let w=0;w<4;w++){let p=h[w*2]-g,f=d-h[w*2+1];m[w*3]=g+p*b[0]+f*v[0],m[w*3+1]=d+p*b[1]+f*v[1],m[w*3+2]=f*v[2]}}else for(let b=0;b<4;b++)m[b*3]=h[b*2],m[b*3+1]=d,m[b*3+2]=d-h[b*2+1];S.geometry.attributes.position.needsUpdate=!0;let M=S.material.uniforms;M.map.value=l(u,x),M.footY.value=o?-o.depth(g,d,o.cx,o.cy):d,M.sink.value=y||0,M.camY.value=o?0:r,M.depthR.value=a},end(){for(let u=s;u<e.length;u++)e[u].visible=!1},dispose(){e.forEach(u=>{u.geometry.dispose(),u.material.dispose()})}}}var mn={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0}},xs={hero:{value:new $e(-1e6,-1e6)},on:{value:1}},kc=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`,sl=Math.SQRT1_2,Sf=40*Math.PI/180,Jg=Math.sin(Sf).toFixed(5),ex=Math.cos(Sf).toFixed(5),tx=`vec2(${sl},${-sl})`,nx=`vec2(${-sl},${-sl})`,ix=`{vec2 d=vWx.xy-uHero;float u=dot(d,${nx}),a=abs(dot(d,${tx})),up=u*${Jg}+vWx.z*${ex};
float f=uFadeOn*step(u,-6.)*smoothstep(7.,12.,vWx.z)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*.78)discard;}}`;function $r(n,{sway:e=!1,fade:t=!1,ground:i=!1,grain:s=i,lit:r=!0}={}){return n.onBeforeCompile=a=>{Object.assign(a.uniforms,{uSnow:mn.snow,uWet:mn.wet,uRain:mn.rain,uWind:mn.wind,uT:mn.time,uHero:xs.hero,uFadeOn:xs.on}),a.vertexShader=`varying vec3 vWx;uniform float uT,uWind;
`+(e?`attribute float sway;
`:"")+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e?`#ifdef USE_INSTANCING
vec2 wp=instanceMatrix[3].xy;
#else
vec2 wp=vec2(0.);
#endif
{float wh=max(transformed.z,0.)/60.,g=sin(uT*(1.3+uWind*1.6)+wp.x*.031+wp.y*.023)*(1.4+uWind*2.6)+uWind*2.6*(.6+.4*sin(uT*.7+wp.x*.008-wp.y*.006));
float b=(wh*wh+wh*.12)*g*sway;transformed.x+=b;transformed.y+=b*.45;}`:"")).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWx=(modelMatrix*w).xyz;}`),a.fragmentShader=`varying vec3 vWx;uniform float uSnow,uWet,uRain,uT,uFadeOn;uniform vec2 uHero;
`+kc+`
`+a.fragmentShader.replace("void main() {",`void main() {
`+(t?ix:"")),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4;
${s?`vec2 gp=vWx.xy+vWx.z*vec2(.63,-.41);float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${i?".87+.26*gr":".48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))"};`:""}
diffuseColor.rgb*=1.-uWet*(${i?".24":".14"});
${i?`float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25)*smoothstep(.15,.8,uWet);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:""}
float sn=uSnow*smoothstep(.28,.62,up${i?"":"*.9"}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${i?s?"mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)":"(.5+.2*n)":".94"});}`))},n.customProgramCacheKey=()=>"land"+(e?1:0)+(t?1:0)+(i?1:0)+(s?1:0)+(r?1:0),n}var sx=new ut().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),Qr=new Ne,ie=(n,e,t=0,i=0,s=0,r={})=>((r.sx||r.sy||r.sz)&&n.scale(r.sx||1,r.sy||1,r.sz||1),(r.rx||r.ry||r.rz)&&n.applyMatrix4(new ut().makeRotationFromEuler(new fn(r.rx||0,r.ry||0,r.rz||0))),n.translate(t,i,s),{geo:n,col:e,glow:!!r.glow,sway:r.sway!==void 0?r.sway:1,soft:!!n.userData.soft,lit:r.lit||0,round:r.round?1:0}),yt=(n,e,t,i=5)=>new Mi(n,e,t,i,1),Af=(n,e,t=6)=>new ss(n,e,t,1);function bf(n){if(!n.length)return null;let e=[],t=[],i=[],s=[];for(let a of n){let o=a.geo.index?a.geo.toNonIndexed():a.geo;a.soft||o.computeVertexNormals(),o.applyMatrix4(sx);let l=o.attributes.position.array,c=o.attributes.normal.array;Qr.set(a.col);for(let u=0;u<l.length;u+=3){e.push(l[u],l[u+1],l[u+2]),t.push(c[u],c[u+1],c[u+2]);let h=1+a.lit+(a.round?.17*c[u+2]-.04+.09*(st(Math.round(l[u]),Math.round(l[u+1]*3+l[u+2]))-.5):0);i.push(Math.min(1,Qr.r*h),Math.min(1,Qr.g*h),Math.min(1,Qr.b*h)),s.push(a.sway)}a.geo.dispose()}let r=new xt;return r.setAttribute("position",new Ye(e,3)),r.setAttribute("normal",new Ye(t,3)),r.setAttribute("color",new Ye(i,3)),r.setAttribute("sway",new Ye(s,1)),r}var si=0,st=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7+7.3)*43758.5453;return t-Math.floor(t)};function rt(n,e=0,t=.14,i=2){let s=new rs(1,Math.max(0,i-si)),r=s.attributes.position,a=s.attributes.normal,o=st(e)*6.28,l=st(e,2)*6.28;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),d=r.getZ(c),x=1+t*(Math.sin(u*3.1+o)+Math.sin(h*3.7+l)+Math.sin(d*3.3+o+l))*.55+t*.45*Math.sin(u*7+d*6+l)*Math.cos(h*6+o);a.setXYZ(c,u,h,d),r.setXYZ(c,u*x*n,h*x*n,d*x*n)}return s.userData.soft=!0,s}function gn(n,e=0,t=.3,i=1){let s=rt(n,e,t,i+si),r=s.attributes.position;for(let a=0;a<r.count;a++)r.getY(a)<-n*.35&&r.setY(a,-n*.35);return s.userData.soft=!1,s}function Zt(n,e,t,{bend:i=0,seed:s=0,flare:r=.7,seg:a=8}={}){let o=new Mi(e,n,t,Math.max(5,a-si*2),4),l=o.attributes.position,c=st(s,5)*6.28;for(let u=0;u<l.count;u++){let h=l.getX(u),d=l.getZ(u),x=l.getY(u)+t/2,y=x/t,S=Math.atan2(d,h),m=1+r*Math.exp(-y*9)*(1+.35*Math.cos(S*3+c))+.05*Math.sin(S*5+y*7+c);h=h*m+Math.cos(c)*i*y*y,d=d*m+Math.sin(c)*i*y*y,l.setXYZ(u,h,x,d)}return o.computeVertexNormals(),o.userData.soft=!0,o}function _s(n,e,t,i,s=.75){let r=[],a=[],o=si?2:3,l=Math.cos(i),c=Math.sin(i),u=(x,y)=>{let S=n*(1-x*x)*.5*y,m=t*x*x,g=e*x*(1-.18*x*Math.min(1,Math.abs(t)/e));return[m*l-S*c,g,m*c+S*l]},h=(x,y,S)=>{for(let m of[x,y,S,x,S,y])r.push(...m),a.push(l*(1-s),s,c*(1-s))};for(let x=0;x<o;x++){let y=x/o,S=(x+1)/o,m=u(y,-1),g=u(y,1),M=u(S,1),b=u(S,-1);h(m,g,M),x<o-1&&h(m,M,b)}let d=new xt;return d.setAttribute("position",new Ye(r,3)),d.setAttribute("normal",new Ye(a,3)),d.userData.soft=!0,d}function rx(n,e,t){let i=Math.max(7,13-si*4),s=[],r=[];for(let o=0;o<i*2;o++){let l=o/(i*2)*6.283+st(t)*6,c=(o%2?.74:1)*(1+.12*(st(t,o)-.5));r.push([Math.cos(l)*n*c,(o%2?.16:0)*e+st(o,t)*e*.06,Math.sin(l)*n*c])}for(let o=0;o<i*2;o++){let l=r[o],c=r[(o+1)%(i*2)];s.push(0,e,0,...c,...l,0,e*.22,0,...l,...c)}let a=new xt;return a.setAttribute("position",new Ye(s,3)),a.computeVertexNormals(),a}function Hi(n,e,t=0,i=.05){let s=new Lr(1,Math.max(8,16-si*6),Math.max(4,7-si*2),0,Math.PI*2,0,Math.PI*.56),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),u=1+i*Math.sin(Math.atan2(c,o)*5+t);r.setXYZ(a,o*n*u,Math.max(-.12,l)*e,c*n*u)}return s.computeVertexNormals(),s.userData.soft=!0,s}var Js=(n,e,t,i,s,r,a,{flat:o=1,size:l=3.6,sway:c=1}={})=>si?[]:Array.from({length:n},(u,h)=>{let d=st(a,h),x=h*2.39996,y=1-1.65*d,S=Math.sqrt(Math.max(0,1-y*y)),m=l*(.7+.7*st(h,a));return ie(new Pr(m,0),r[h%r.length],t+Math.cos(x)*S*e,i+y*e*o,s+Math.sin(x)*S*e,{sy:.55,rz:Math.cos(x)*.7*S,rx:-Math.sin(x)*.7*S,sway:c,lit:.12*y})}),rl=(n,e,t,i={})=>t.flatMap(([s,r,a,o],l)=>[ie(rt(s,e*7+l,i.wob||.13),n.canopy[(e+l)%3],r,a,o,{sy:i.sy||.88,sway:i.sway,round:1}),...Js(i.n||Math.round(s*1.1),s*1.02,r,a,o,n.canopy,e*3+l,{flat:i.sy||.88,size:s*.21,sway:i.sway})]),Wn=(n,e,t,i,s,r,a,o,l=0,c={})=>ie(Zt(n,e,t,{flare:0,bend:c.bend||2,seed:c.seed||t,seg:6}),i,s,r,a,{rz:o,rx:l,sway:c.sway===void 0?.3:c.sway}),Ef={oak:(n,e)=>[ie(Zt(5,3.2,32,{bend:3,seed:e}),n.trunk,0,0,0,{sway:0}),Wn(2,1,17,n.trunk,0,20,0,.8),Wn(1.8,.9,15,n.trunk,0,22,0,-.85,.3),...rl(n,e,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],pine:(n,e)=>{let t=[ie(Zt(3.8,1.4,56,{bend:1.5,seed:e}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<6;i++){let s=i/5;t.push(ie(rx(20-s*14.5,17-s*4,e*9+i),n.canopy[(e+i)%3],Math.sin(i*2+e)*.8,10+i*9.6,Math.cos(i*2+e)*.8,{sway:.35+s*.65,ry:i*.7,lit:-.05+s*.14}))}return t},willow:(n,e)=>{let t=[ie(Zt(6.4,4,30,{bend:6,seed:e+2}),n.trunk,0,0,0,{sway:0}),Wn(2.4,1.2,18,n.trunk,0,22,0,.9),Wn(2.2,1.1,18,n.trunk,0,22,0,-.9,.4),...rl(n,e,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];for(let i=0;i<26;i++){let s=i*2.39996,r=13+9*st(i,e),a=20+14*st(e,i);t.push(ie(_s(4.2,a,4,s,.4),n.canopy[(e+i)%3],Math.cos(s)*r,43-r*.18,Math.sin(s)*r,{rx:Math.PI,sway:1.2,lit:-.04}))}return t},dead:(n,e)=>{let t=[ie(Zt(5,2,42,{bend:7,seed:e+1}),n.trunk,0,0,0,{sway:0})],i=st(e,3)*6;for(let s=0;s<6;s++){let r=i+s*1.9,a=18+s*4.4,o=20-s*1.6,l=Math.cos(r),c=Math.sin(r);t.push(Wn(1.9-s*.2,.6,o,n.canopy[(e+s)%3],0,a,0,-l*.95,c*.95,{bend:4,seed:s+e})),t.push(Wn(.9,.3,o*.55,n.trunk,l*o*.5,a+o*.42,c*o*.5,-l*.2+.5,c*.3,{bend:2,seed:s}))}return t},shroom:(n,e)=>{let t=[ie(Zt(7.5,5,36,{bend:4,seed:e,flare:.5,seg:10}),n.trunk,0,0,0,{sway:0}),ie(Hi(26,19,e),n.canopy[e],2,32,1,{sway:.2,round:1}),ie(yt(22,15,2.5,14),"#e8dcc4",2,31,1,{sway:.2}),ie(Hi(9,7,e+3),n.canopy[(e+1)%3],-13,13,8,{sway:.1}),ie(Zt(2.4,1.8,14,{bend:2,flare:.3}),n.trunk,-13,0,8,{sway:0})];for(let i=0;i<9;i++){let s=i*2.4+e,r=6+i*1.9,a=33+19*Math.sqrt(Math.max(0,1-(r/26)**2));t.push(ie(rt(2.1+st(i,e)*1.6,i,0,1),n.glow,2+Math.cos(s)*r,a,1+Math.sin(s)*r,{sy:.4,glow:!0,sway:.2}))}return t},cypress:(n,e)=>[ie(Zt(3.4,2.4,14,{bend:0,seed:e}),n.trunk,0,0,0,{sway:0}),...[[10.5,0,20,0,1.25],[10,1,36,1,1.4],[8,-.5,52,0,1.5],[5,0,67,0,1.8]].flatMap(([t,i,s,r,a],o)=>[ie(rt(t,e*5+o,.12),n.canopy[(e+o)%3],i,s,r,{sy:a,sway:.3+o*.15,round:1}),...Js(9,t,i,s,r,n.canopy,o+e,{flat:a,size:2.2,sway:.3+o*.15})])],maple:(n,e)=>[ie(Zt(4.4,2.6,32,{bend:4,seed:e+4}),n.trunk,0,0,0,{sway:0}),...[0,1,2,3].map(t=>ie(rt(1.5,t,.2,1),"#2a211a",Math.cos(t*2.2)*3.5,6+t*6,Math.sin(t*2.2)*3.5,{sy:.55,sway:0})),Wn(1.8,.8,16,n.trunk,0,20,0,.8),Wn(1.6,.8,15,n.trunk,0,21,0,-.8,-.4),...rl(n,e,[[17,0,45,0],[13,-14,37,3],[12.5,13,39,-5],[11,4,37,11],[10,-2,58,2]],{wob:.17})],root:(n,e)=>{let t=[ie(Zt(9,5.5,24,{bend:4,seed:e,flare:.9,seg:10}),n.trunk,0,0,0,{sway:0}),...rl(n,e,[[18,0,33,0],[12,-13,29,6],[12,12,30,-6]],{sy:.6,sway:.3})];for(let i=0;i<6;i++){let s=i/6*6.283+st(e)*2;t.push(ie(new as(9+i%2*3,1.9,5,Math.max(5,9-si*3),Math.PI),n.trunk,Math.cos(s)*12,-1,Math.sin(s)*12,{ry:-s,sway:0}))}for(let i=0;i<4;i++)t.push(ie(rt(2,i,0,1),n.glow,Math.cos(i*1.7+e)*11,41-i*1.2,Math.sin(i*1.7+e)*11,{glow:!0,sway:.3}));return t},thorn:(n,e)=>{let t=[ie(Zt(4.6,2.6,28,{bend:9,seed:e}),n.trunk,0,0,0,{sway:0})],i=st(e,5)*6.28,s=Math.cos(i)*9,r=Math.sin(i)*9;t.push(ie(Zt(2.6,1,30,{bend:-12,seed:e,flare:0}),n.trunk,s,27,r,{sway:.3}),Wn(1.9,.6,22,n.trunk,s*.6,20,r*.6,.9),Wn(1.7,.5,20,n.trunk,s*.5,18,r*.5,-.8,.6));for(let a=0;a<16;a++){let o=a*2.4,l=8+a*3,c=Math.min(1,l/28)**2;t.push(ie(Af(1.3,8+4*st(a,e),5),n.canopy[(e+a)%3],s*c*(l>28?1-(l-28)/40:1)+Math.cos(o)*4,l,r*c*(l>28?1-(l-28)/40:1)+Math.sin(o)*4,{rz:-Math.cos(o)*1.25,rx:Math.sin(o)*1.25,sway:.2}))}return t},spire:(n,e)=>{let t=(i,s,r,a,o,l,c)=>{let u=new ss(i,s,7,4),h=u.attributes.position;for(let d=0;d<h.count;d++){let x=h.getY(d),y=x/s+.5,S=1+.22*(st(Math.round(x),Math.round(Math.atan2(h.getZ(d),h.getX(d))*3)+c)-.5)*(1-y);h.setX(d,h.getX(d)*S+Math.sin(y*3+c)*i*.2),h.setZ(d,h.getZ(d)*S)}return ie(u,l,r,s/2,a,{rz:o,sway:0})};return[t(11,76,0,0,.03,n.canopy[e],e),t(7.5,44,11,4,-.16,n.canopy[(e+1)%3],e+3),t(6,30,-10,6,.2,n.canopy[(e+2)%3],e+5),ie(rt(2,1,.3,1),n.glow,-3,24,8.4,{sy:5.5,sx:.5,sz:.5,glow:!0,sway:0,rz:.08}),ie(rt(1.6,2,.3,1),n.glow,5,15,9,{sy:4,sx:.5,sz:.5,glow:!0,sway:0,rz:-.2})]}},al=(n,e,t,i,s,r,a=2.6)=>Array.from({length:n},(o,l)=>{let c=l/n*6.283;return ie(rt(a*.62,l,0,1),t,i+Math.cos(c)*e,s,r+Math.sin(c)*e,{sy:.4,sx:1.25,ry:-c})}),ys=(n,e,t,i,s,r,a=0,o=0)=>Array.from({length:t},(l,c)=>{let u=c*2.39996+e,h=i*Math.sqrt((c+.4)/t),d=.65+.6*st(c,e+t);return ie(_s(r,s*d,s*.45*st(e+3,c),u),n.grass[(e+c)%3],a+Math.cos(u)*h,0,o+Math.sin(u)*h,{lit:.05*(c%3)})}),wf={shrub:(n,e)=>[...[[8.5,0,7,0],[7,-7,5.5,3],[6.6,7,6,-2],[5.6,1,5,7]].flatMap(([t,i,s,r],a)=>[ie(rt(t,e*5+a,.15),n.shrub[(e+a)%3],i,s,r,{sy:.86,sway:.4,round:1}),...Js(8,t,i,s,r,n.shrub,e+a,{flat:.86,size:1.9,sway:.4})]),...e===1?[0,1,2,3,4].map(t=>ie(rt(1.1,t,0,1),n.flower[t%3],Math.cos(t*2.4)*7,9+t%3*2,Math.sin(t*2.4)*6,{sway:.4})):[]],thicket:(n,e)=>{let t=[];for(let i=0;i<13;i++){let s=i*2.4+e,r=14*Math.sqrt((i+.5)/13),a=28+st(i,e)*16;t.push(ie(_s(4.4,a,5+7*st(e,i),s,.55),n.canopy[(i+e)%3],Math.cos(s)*r,0,Math.sin(s)*r*.7,{sway:1.1}))}return t.concat(ys(n,e,7,13,14,2.4))},grass:(n,e)=>ys(n,e,9,5,11,1.9),fern:(n,e)=>Array.from({length:8},(t,i)=>{let s=i/8*6.283+e*.4,r=9+3*st(i,e);return ie(_s(4.2,r,10+2*st(e,i),s),n.grass[(e+i)%2],0,0,0,{lit:.04*(i%3)})}),flower:(n,e)=>[0,1,2].flatMap(t=>{let i=t*2.1+e,s=Math.cos(i)*3.6,r=Math.sin(i)*3.6,a=7+t*1.6;return[ie(yt(.4,.5,a,4),n.grass[0],s,a/2,r),ie(_s(1.8,5,3.4,i),n.grass[1],s,0,r),...al(5,1.9,n.flower[(e+t)%3],s,a,r,2.3),ie(rt(1.05,t,0,1),n.flower[(e+t+1)%3],s,a+.4,r,{sy:.7})]}),mush:(n,e)=>{let t=["#a8302a","#c88a30","#6a4c9a"][e];return[ie(Zt(1.7,1.1,5.5,{bend:.6,flare:.3}),"#e8e4d0",0,0,0,{sway:0}),ie(Hi(5.2,4.2,e),t,0,5,0,{sway:0}),ie(Zt(1.1,.8,3.4,{bend:.4,flare:.3}),"#e8e4d0",5,0,2.5,{sway:0}),ie(Hi(3.1,2.6,e+1),t,5,3,2.5,{sway:0}),...[0,1,2,3].map(i=>ie(rt(.75,i,0,1),"#f8f4e4",Math.cos(i*1.7)*2.6,8.1-i*.3,Math.sin(i*1.7)*2.6,{sy:.5,sway:0}))]},rock:(n,e)=>{let t=["#7c7886","#928e80","#625e6e"][e];return[ie(gn(9,e+1,.2),t,0,2.6,0,{sy:.68,sz:.86,sway:0}),ie(gn(4.6,e+4,.2),t,8.5,1.2,4,{sy:.7,sway:0,lit:.06}),ie(gn(3,e+7,.2),t,-8,.8,5,{sy:.7,sway:0,lit:-.05}),ie(rt(5,e,.2,1),n.grass[0],-2,7.6,-1,{sy:.22,sway:0})]},reed:(n,e)=>[...Array.from({length:6},(t,i)=>{let s=i*2.4+e;return ie(_s(2,20+8*st(i,e),5*st(e,i)+1,s,.5),n.grass[(e+i)%3],Math.cos(s)*3.4,0,Math.sin(s)*3.4)}),...[0,1].flatMap(t=>[ie(yt(.45,.55,23+t*4,4),n.grass[(e+1)%3],t*4-2,11.5+t*2,t*2-1),ie(rt(1.5,t,0,1),"#6a4c34",t*4-2,24+t*4,t*2-1,{sy:2})])],lily:(n,e)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([t,i,s],r)=>ie(new Mi(t,t*.9,.7,12,1,!1,.35+r,5.8),n.grass[(e+r)%3],i,.6,s,{sway:0,lit:.05})),...al(6,1.9,n.flower[e],1,1.9,.5,2.4),...al(4,.9,n.flower[e],1,2.8,.5,1.9),ie(rt(.9,1,0,1),"#f0e070",1,3.2,.5)],house:null},Gc="#a67c4e",Vc="#c69c66",Tf="#7c5836",Wi={stone:(n,e)=>[ie(gn(7.5,e+2,.16,2),["#7c7886","#8f8b7e","#625e6e"][e],0,11,0,{sy:2.1+e*.3,sz:.62,rz:(e-1)*.09,sway:0}),ie(rt(4.6,e,.2,1),n.grass[0],2,1,4,{sy:.4,sway:0}),ie(gn(3.2,e+5,.2),"#6e6a78",8,1,2,{sy:.7,sway:0})],flowerbed:(n,e)=>[0,1,2,3,4,5,6].flatMap(t=>{let i=t*2.4,s=2.6*Math.sqrt(t)+1,r=Math.cos(i)*s*1.5,a=Math.sin(i)*s*1.3,o=5+3*st(t,e);return[ie(yt(.35,.45,o,3),n.grass[0],r,o/2,a),...al(5,1.6,n.flower[(e+t)%3],r,o,a,2),ie(rt(.9,t,0,1),"#f0e070",r,o+.3,a,{sy:.7})]}).concat(ys(n,e,8,10,7,1.6)),stump:(n,e)=>[ie(Zt(7.6,6.2,9,{seed:e,flare:.45,seg:12}),n.trunk,0,0,0,{sway:0}),ie(yt(6.1,6.1,.5,14),"#d09a50",0,9.1,0,{sway:0}),ie(yt(3.9,3.9,.5,12),"#b8803c",0,9.3,0,{sway:0}),ie(yt(1.6,1.6,.5,9),"#d8a860",0,9.5,0,{sway:0}),...e?[ie(Hi(3,1.6,e),"#e0a050",7,4,2,{sway:0})]:[]],log:(n,e)=>[ie(yt(4.6,5,34,12),n.trunk,0,4.2,0,{rz:Math.PI/2,sway:0}),ie(yt(4,4,.6,12),"#d09a50",17.2,4.2,0,{rz:Math.PI/2,sway:0}),ie(yt(4.3,4.3,.6,12),"#d09a50",-17.2,4.2,0,{rz:Math.PI/2,sway:0}),Wn(1.6,.9,7,n.trunk,4,7,0,-.5,.4,{sway:0}),ie(rt(5,e,.2,1),n.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],fernbed:(n,e)=>[-8,0,8].flatMap((t,i)=>Array.from({length:6},(s,r)=>{let a=r/6*6.283+i;return ie(_s(3.6,8,9,a),n.grass[(e+r)%3],t,0,i*5-5)})),mound:(n,e)=>[ie(Hi(27,10,e,.08),n.gnd,0,0,0,{sway:0,round:1}),ie(gn(4.4,e,.2),"#7c7886",4,13,0,{sy:1.7,sway:0}),...ys(n,e,8,20,9,1.8)],web:(n,e)=>[ie(Zt(1.5,.9,25,{bend:3,seed:e}),"#4a3524",-13,0,0,{sway:0}),ie(Zt(1.5,.9,25,{bend:3,seed:e+2}),"#4a3524",13,0,0,{sway:0}),...[0,1,2,3].map(t=>ie(yt(.3,.3,27,4),"#e8e4d0",0,15,0,{rz:Math.PI/2+t*Math.PI/4,sway:.2})),...[4,7.5,11].map(t=>ie(new as(t,.28,4,10),"#e8e4d0",0,15,0,{sway:.2}))],bones:(n,e)=>[ie(rt(3.6,e,.08,2),"#ece6d4",0,3,0,{sway:0}),ie(rt(.9,1,0,1),"#2a2430",1.3,3.2,3,{sway:0}),ie(rt(.9,1,0,1),"#2a2430",-1.3,3.2,3,{sway:0}),...[[6,2,.5+e,9],[-5,-2,-.4,7]].flatMap(([t,i,s,r])=>[ie(yt(.7,.7,r,6),"#d4cebc",t,1,i,{rz:Math.PI/2,ry:s,sway:0}),ie(rt(1.2,1,0,1),"#d4cebc",t+Math.cos(s)*r/2,1,i-Math.sin(s)*r/2,{sway:0}),ie(rt(1.2,1,0,1),"#d4cebc",t-Math.cos(s)*r/2,1,i+Math.sin(s)*r/2,{sway:0})])],glowshroom:(n,e)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([t,i,s,r],a)=>[ie(Zt(1.7*r/6+.4,1.1*r/6+.3,s,{bend:.8,seed:a+e,flare:.3}),"#e8e4d0",t,0,i,{sway:0}),ie(Hi(r,r*.75,a+e),a===1?n.flower[e]:n.glow,t,s,i,{glow:!0,sway:0})]),column:(n,e)=>{let t=e===2?40:e===1?28:18,i=[ie(yt(8,8.6,4,14),"#b8b09c",0,2,0,{sway:0})];for(let s=0;s<Math.round(t/9);s++)i.push(ie(yt(5.9,6.1,8.4,12),s%2?"#b0a48a":"#a69a80",Math.sin(s*5+e)*.5,8+s*8.8,Math.cos(s*3+e)*.5,{ry:s*.4,sway:0}));return i.push(e===2?ie(yt(8.4,6.4,4,14),"#c8c0ac",0,t+6,0,{sway:0}):ie(gn(5.8,e,.22),"#b0a48a",0,t+3,0,{sy:.5,sway:0}),ie(yt(5,5.4,8,12),"#a69a80",13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),ie(rt(4.6,e,.2,1),n.shrub[e],-5,2,5,{sy:.6,sway:.1})),i},rubble:(n,e)=>[0,1,2,3,4].map(t=>ie(gn(5-t*.7,t+e*5,.24),["#928e80","#b0a48a","#7a7684"][(e+t)%3],Math.cos(t*2.4)*t*3.2,1,Math.sin(t*2.4)*t*2.6,{sy:.75,ry:t+e,sway:0})),ivy:(n,e)=>[[8,0,0],[6,7,3],[5,-6,4]].flatMap(([t,i,s],r)=>[ie(rt(t,e+r,.18),n.shrub[(e+r)%3],i,2,s,{sy:.42,sway:.2,round:1}),...Js(7,t,i,2,s,n.shrub,r+e,{flat:.45,size:1.8,sway:.2})]),leafpile:(n,e)=>[ie(rt(10,e,.14),n.canopy[e],0,.6,0,{sy:.32,sway:0,round:1}),ie(rt(6,e+2,.14),n.canopy[(e+1)%3],8,.5,3,{sy:.34,sway:0}),...Js(16,10,0,.6,0,n.canopy,e,{flat:.34,size:1.8,sway:0})],gear:(n,e)=>[ie(new as(7,1.9,6,16),"#b0743a",0,8.6,0,{sway:0}),...Array.from({length:8},(t,i)=>{let s=i/8*6.283;return ie(yt(1.3,1.6,3.4,5),"#a8682a",Math.cos(s)*9.4,8.6+Math.sin(s)*9.4,0,{rz:s-Math.PI/2,sway:0})}),ie(yt(2.6,2.6,3.6,10),"#7a5a38",0,8.6,0,{rx:Math.PI/2,sway:0}),...[0,1].map(t=>ie(yt(.8,.8,13,6),"#9a6632",0,8.6,0,{rz:t*Math.PI/2,sway:0})),ie(gn(5,e,.2),"#6a5848",4,1,5,{sy:.5,sway:0})],crystal:(n,e)=>[0,1,2,3,4].map(t=>{let i=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return ie(yt(0,s*.62,s*1.5,6),[n.glow,"#a8dce4",n.flower[e]][t%3],Math.cos(i)*t*2,s*3.1,Math.sin(i)*t*2,{rz:-Math.cos(i)*.09*t,rx:Math.sin(i)*.09*t,glow:!0,sway:0})}).concat([0,1,2,3,4].map(t=>{let i=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return ie(yt(s*.62,s*.5,s*2.4,6),[n.glow,"#a8dce4",n.flower[e]][t%3],Math.cos(i)*t*2,s*1.2,Math.sin(i)*t*2,{rz:-Math.cos(i)*.09*t,rx:Math.sin(i)*.09*t,glow:!0,sway:0,lit:-.14})}),[ie(gn(6.4,e,.22),"#3b3350",0,.6,0,{sy:.4,sway:0})]),burrow:(n,e)=>[ie(Hi(21,11,e,.1),n.gnd,0,0,0,{sway:0,round:1}),ie(rt(8,e,.06),"#0d0b14",0,3,15.5,{sz:.5,sy:.85,sway:0}),...[0,1,2,3,4].map(t=>ie(gn(3,t+e,.2),"#55505e",Math.cos(t*.8-.1)*11,1+Math.sin(t*.8-.1)*7,17,{sway:0})),...ys(n,e,6,14,8,1.8)],voidpool:(n,e)=>[ie(yt(16,17,.8,20),"#2a2438",0,.5,0,{sway:0}),ie(yt(13.5,13.5,.9,20),n.glow,0,.8,0,{glow:!0,sway:0}),ie(yt(8,8,.9,16),"#e0b8ff",1,1,1,{glow:!0,sway:0}),...Array.from({length:9},(t,i)=>{let s=i/9*6.283;return ie(gn(2.6+1.5*st(i,e),i,.25),"#3a2f5a",Math.cos(s)*16.4,1,Math.sin(s)*16.4,{sway:0})})],thornbush:(n,e)=>[ie(rt(8,e,.18),n.shrub[e],0,6,0,{sway:.3,round:1}),ie(rt(5.6,e+2,.18),n.shrub[(e+1)%3],7,4,3,{sway:.3}),...Array.from({length:12},(t,i)=>{let s=i*2.4;return ie(Af(.95,8+3*st(i,e),5),n.canopy[(e+i)%3],Math.cos(s)*7,5+i%4*2.2,Math.sin(s)*7,{rz:-Math.cos(s)*1.15,rx:Math.sin(s)*1.15,sway:.3})})],lava:(n,e)=>[ie(rt(11,e,.16),"#2a1c20",0,0,0,{sy:.1,sz:.8,sway:0}),...[0,1,2,3,4].map(t=>ie(rt(5.2-t*.7,t+e,.22,1),t%2?"#f0a040":n.glow,Math.cos(t*2.1+e)*t*3,1,Math.sin(t*2.1+e)*t*2.2,{sy:.12,sx:1.7,ry:t*.9+e,glow:!0,sway:0}))],spike:(n,e)=>[[4,21,0,0],[2.7,13,6,2],[2.2,10,-5,3]].map(([t,i,s,r],a)=>{let o=new ss(t,i,7,3);return ie(o,n.canopy[(e+a)%3],s,i/2,r,{sway:0,rz:(e-1)*.12-s*.02})}).concat([ie(gn(5.5,e,.25),n.canopy[(e+1)%3],0,.4,1,{sy:.4,sway:0})]),rail:(n,e)=>[...[-20,20].flatMap(t=>[ie(yt(2.3,2.7,16,9),Gc,t,8,0,{sway:0}),ie(rt(2.9,1,0,1),Vc,t,16.4,0,{sy:.75,sway:0})]),ie(yt(1.5,1.5,40,7),Vc,0,13,0,{rz:Math.PI/2,sway:0}),ie(yt(1.2,1.2,40,7),Gc,0,7.4,0,{rz:Math.PI/2,sway:0}),ie(yt(.9,.9,12,6),Tf,e*8-8,10,0,{rz:.5,sway:0})],shore:(n,e)=>{let t=n.tree==="spire",i=t?["#3b3350","#4a3a48","#2a2438"]:["#8d8a84","#a29d90","#77747c"];return Array.from({length:6},(r,a)=>{let o=3.9+1.7*st(a,e+2);return ie(gn(o,a+e*6,.15,1),i[(a+e)%3],-17+a*6.9+st(e,a),2.2,st(a+3,e)*2.4-1.2,{sy:.95,sx:1.05,ry:a,sway:0,lit:.08*(st(a,e)-.5)})}).concat(t?[ie(rt(2,e,.2,1),n.glow,4,1.2,4.4,{sy:.5,sx:3,glow:!0,sway:0})]:[ie(rt(3.4,e,.2,1),n.grass[e],-6+e*7,1.6,-4,{sy:.6,sway:.2}),...ys(n,e,4,4,8,1.7,10-e*9,-5)])}};Wi.bush=(n,e)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([t,i,s,r],a)=>[ie(rt(t,e*7+a,.17),n.canopy[(e+a)%3],i,s,r,{sy:.6,sway:.14,round:1}),...Js(a?7:12,t,i,s,r,n.canopy,e*3+a,{flat:.62,size:2.6,sway:.2})]);Wi.crag=(n,e)=>{let t=n.crag||["#8a8678","#5c584e"];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(e===1?1:0).map(([i,s,r,a,o],l)=>ie(gn(i*(.86+.24*st(l,e)),e*9+l,.26),new Ne(t[0]).lerp(new Ne(t[1]),(l*.37+e*.2)%1),s,r,a,{sy:o,ry:st(e,l)*3,rz:(st(l+4,e)-.5)*.5,sway:0}))};Wi.cobble=(n,e)=>{let t=[],i=new Ne(n.gnd).lerp(new Ne("#9a958a"),.62);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=st(r+e*5,s),o=st(s+3,r+e),l=-15+r*10+(s%2?1.6:-1.6)+(a-.5)*1.4,c=-15+s*10+(o-.5)*1.4;t.push(ie(rt(5.1+a*.7,r*4+s+e*16,.07,1),i,l,.1,c,{sy:.24,sx:.96+.1*o,sway:0,lit:(a-.5)*.2}))}return t.concat(e===1?[]:ys(n,e,4,1.5,3.4,1.2,e?5:-5,e?-5:5))};Wi.deck=(n,e)=>[-13,13].map(t=>ie(yt(2,2,40,7),Tf,0,.4,t,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(t=>{let i=new Mi(3.7,3.7,40.6+st(t,e)*1.6,8,1);return i.scale(1,1,.36),ie(i,[Gc,Vc,"#b48a58","#9a7044"][(t+e*2)%4],-16+t*8,2.5+st(e,t)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));var Hc=["tree","shrub","thicket","grass","fern","flower","mush","rock","reed","lily"],ax=[...Object.keys(Wi),"reed","lily"],ox=Object.keys(Ef),Ai=(n,e,t)=>{let i=n*374761393+e*668265263+t*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},Wc=n=>{si=n?1:0},lx=(n,e,t)=>e==="tree"?()=>Ef[n.tree](n,t):e==="ruin"?()=>Wi.column(n,t):wf[e]?()=>wf[e](n,t):Wi[e]?()=>Wi[e](n,t):null;function Cf(n,e,t,{small:i=new Set(["grass","flower","lily"]),tint:s=.1}={}){let r=new Je,a=new Map,o=[],l=new ut,c=new Mt,u=new V,h=new V,d=new V(0,0,1),x=0,y=0;for(let m of e){let g=((m.v|0)%3+3)%3,M=m.t+"|"+g,b=a.get(M);if(!b){let v=lx(n,m.t,g);if(!v)continue;b={kind:m.t,v:g,build:v,list:[]},a.set(M,b)}b.list.push(m)}for(let m of a.values()){let g=m.list.length,M=m.build(),b=[[bf(M.filter(v=>!v.glow)),t.solid],[bf(M.filter(v=>v.glow)),t.glow]].filter(v=>v[0]);m.mat=new Float32Array(g*16),m.xy=new Float32Array(g*2),m.col=new Float32Array(g*3),y+=g,m.list.forEach((v,w)=>{let p=Ai(v.x|0,v.y|0,7),f=v.sc||.85+Ai(v.x|0,v.y|0,3)*.3,_=v.rot===void 0?1+(Ai(v.x|0,v.y|0,5)-.5)*2*s:1+(Ai(v.x|0,v.y|0,5)-.5)*s;c.setFromAxisAngle(d,v.rot===void 0?p*Math.PI*2:v.rot),u.set(f,f,f),h.set(v.x,v.y,v.z||0),l.compose(h,c,u),m.mat.set(l.elements,w*16),m.xy[w*2]=v.x,m.xy[w*2+1]=v.y,m.col[w*3]=_*(1+(p-.5)*s*.6),m.col[w*3+1]=_,m.col[w*3+2]=_*(1-(p-.5)*s*.6),m.kind==="tree"&&(n.tree==="shroom"||n.tree==="root"||n.tree==="spire")?o.push({x:v.x,y:v.y,z:30+(v.z||0),col:n.glow}):(m.kind==="glowshroom"||m.kind==="crystal"||m.kind==="voidpool"||m.kind==="lava")&&w%2===0&&o.push({x:v.x,y:v.y,z:12,col:n.glow})}),m.list=null,m.ims=b.map(([v,w])=>{let p=new Pn(v,w,g);return p.castShadow=w===t.solid&&!i.has(m.kind),p.receiveShadow=w===t.solid,p.frustumCulled=!1,p.count=0,p.setColorAt(0,Qr.set("#fff")),x+=g*v.attributes.position.count/3,r.add(p),p})}let S=0;return r.userData.update=m=>{S=0;for(let g of a.values()){let M=g.xy.length/2,[b]=g.ims,v=0,w=b.instanceMatrix.array,p=b.instanceColor.array;for(let f=0;f<M;f++)m(g.xy[f*2],g.xy[f*2+1])&&(w.set(g.mat.subarray(f*16,f*16+16),v*16),p.set(g.col.subarray(f*3,f*3+3),v*3),v++);for(let f of g.ims)f!==b&&(f.instanceMatrix.array.set(w.subarray(0,v*16)),f.instanceColor.array.set(p.subarray(0,v*3))),f.count=v,f.visible=v>0,f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0;S+=v}},r.userData.glows=o,r.userData.count=y,r.userData.tris=x,r.userData.info=()=>({items:y,drawn:S}),r.userData.dispose=()=>{for(let m of a.values())for(let g of m.ims)g.geometry.dispose(),g.dispose()},r}function Rf(n,{deck:e=!0}={}){let{map:t,ground:i,MW:s,MH:r,T:a}=n,o=[];if(!i)return o;let l=(h,d)=>h>=0&&d>=0&&h<s&&d<r&&!t[d*s+h],c=(h,d)=>l(h,d)&&i[d*s+h]===3,u=n.deckEW;for(let h=0;h<r;h++)for(let d=0;d<s;d++){if(!l(d,h)||i[h*s+d]===3)continue;let x=i[h*s+d]===4,y=(d+.5)*a,S=(h+.5)*a,m=Math.floor(Ai(d,h,31)*3);x&&e&&o.push({t:"deck",x:y,y:S,v:m,sc:a/40,rot:!u||u[h*s+d]?0:Math.PI/2});for(let[g,M,b]of[[0,1,0],[-1,0,Math.PI/2],[0,-1,Math.PI],[1,0,-Math.PI/2]])if(c(d+g,h+M)){let v=x?a/2-1.5:a/2-2.5;o.push({t:x?"rail":"shore",x:y+g*v,y:S+M*v,v:(m+g+2*M+3)%3,sc:a/40,rot:b,dx:g,dy:M})}}return o}function Xc(n,e,t=[]){let i=[],{map:s,ground:r,MW:a,MH:o,T:l}=e,c=a*o,u=d=>r&&r[d]===3,h=(d,x)=>t.every(y=>Math.hypot(y.x-d,y.y-x)>y.r);return n.extras.forEach(([d,x],y)=>{let S=d==="reed"||d==="lily",m=0;for(let g=0;g<x*30&&m<x;g++){let M=Math.floor(Ai(g,y,a)*c),b=M%a,v=M/a|0;if(s[M])continue;if(S){if(d==="lily"?!u(M):!(u(M)||[M-1,M+1,M-a,M+a].some(f=>f>=0&&f<c&&u(f))))continue}else if(u(M)||r&&(r[M]===2||r[M]===4||r[M]>=5))continue;let w=(b+.2+Ai(b,v,y+11)*.6)*l,p=(v+.2+Ai(b,v,y+13)*.6)*l;h(w,p)&&(i.push({t:d,x:w,y:p,v:Math.floor(Ai(b,v,y)*3)}),m++)}}),i}var Kt=(n,e)=>{let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},jr=new Float32Array(65536);for(let n=0;n<65536;n++)jr[n]=Kt(n&255,(n>>8)+911);function ri(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=t&255,o=t+1&255,l=(i&255)<<8,c=(i+1&255)<<8,u=jr[l+a],h=jr[c+a];return(u+(jr[l+o]-u)*s)*(1-r)+(h+(jr[c+o]-h)*s)*r}function If(n,e,t){let i=n/t,s=e/t,r=Math.floor(i),a=Math.floor(s),o=9;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let u=r+c,h=a+l,d=u+.15+.7*Kt(u,h)-i,x=h+.15+.7*Kt(u+77,h-31)-s,y=d*d+x*x;y<o&&(o=y)}return Math.sqrt(Math.max(0,1-o*.95))}var on=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Gt=n=>{let e=new Ne(n);return[e.r,e.g,e.b]},Rt=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],ol={oak:{h:25,lump:24,up:11,rough:2,side:["#6b5238","#8a6a46"],leaf:1,dot:[["shrub",.22],["flower",.12]]},pine:{h:26,lump:20,up:12,rough:3,side:["#4c4a3e","#6a6854"],leaf:1,dot:[["shrub",.2],["fern",.2]]},willow:{h:23,lump:26,up:8,rough:2,side:["#3e3022","#5a4630"],leaf:1,dot:[["reed",.2],["shrub",.14]]},dead:{h:23,lump:30,up:7,rough:7,side:["#4a4654","#6e6a78"],top:["#7a7686","#5c5868"],moss:.25,dot:[["bones",.04],["rock",.14]]},shroom:{h:20,lump:28,up:8,rough:3,side:["#4a3a2a","#6a563c"],top:["#7a7038","#5f6a34"],moss:.5,dot:[["glowshroom",.2],["mush",.16]]},cypress:{h:21,lump:34,up:5,rough:8,side:["#7a7466","#a49c88"],top:["#aaa290","#8a8474"],moss:.45,dot:[["rubble",.16],["ivy",.2]]},maple:{h:25,lump:23,up:11,rough:3,side:["#5c3c26","#8a5a34"],leaf:1,dot:[["leafpile",.16],["shrub",.16]]},root:{h:24,lump:26,up:8,rough:6,side:["#221d30","#3b3350"],top:["#37304a","#274648"],moss:.3,dot:[["crystal",.1],["fern",.12]]},thorn:{h:22,lump:24,up:8,rough:8,side:["#241e34","#3a2f5a"],top:["#45386a","#2e264a"],moss:.2,dot:[["thornbush",.2]]},spire:{h:24,lump:22,up:9,rough:10,side:["#15111e","#2a2438"],top:["#2e273e","#1a1626"],moss:0,dot:[["spike",.16],["lava",.07]]}};function cx(n,e,t=1){let{map:i,MW:s,MH:r,T:a}=n,o=ol[e.tree]||ol.oak,l=(h,d)=>h<0||d<0||h>=s||d>=r||i[d*s+h]?1:0,c=(h,d)=>{let x=h/a-.5,y=d/a-.5,S=Math.floor(x),m=Math.floor(y),g=x-S,M=y-m;return(l(S,m)*(1-g)+l(S+1,m)*g)*(1-M)+(l(S,m+1)*(1-g)+l(S+1,m+1)*g)*M};return{mass:c,height:(h,d,x=c(h,d))=>{if(x<.3)return-3;let y=ri(h*.06,d*.06),S=x+(y-.5)*.1,m=on(.36,.56,S),g=on(.44,.72,S);return-3+t*((o.h+3)*m+g*o.up*If(h,d,o.lump)+(ri(h*.11+40,d*.11)-.5)*o.rough*m+(x>.9?ri(h*.02,d*.02)*5:0))},L:o,k3:t}}var hx=16;function ux(n,e,t,i){let{map:s,ground:r,MW:a,MH:o,T:l}=n,c=t?10:hx,u=a*c,h=o*c,d=document.createElement("canvas");d.width=u,d.height=h;let x=d.getContext("2d"),y=x.createImageData(u,h),S=y.data,m=new Uint8Array(a*o);for(let F=0;F<m.length;F++)m[F]=n.bld&&n.bld[F]?7:s[F]?0:r?r[F]===4?3:r[F]:0;let g=n.chunks.map(F=>({c:F,w:F.canvas.width,h:F.canvas.height,d:F.canvas.getContext("2d").getImageData(0,0,F.canvas.width,F.canvas.height).data,s:F.canvas.width/((F.tx1-F.tx0)*l)})),M=(F,Y)=>{let $=F/l,ue=Y/l;for(let he of g)if($>=he.c.tx0&&$<he.c.tx1&&ue>=he.c.ty0&&ue<he.c.ty1){let W=(Math.min(he.h-1,Math.floor((Y-he.c.ty0*l)*he.s))*he.w+Math.min(he.w-1,Math.floor((F-he.c.tx0*l)*he.s)))*4;return[he.d[W]/255,he.d[W+1]/255,he.d[W+2]/255]}return[.4,.45,.35]},b={};for(let F=0,Y=0;F<m.length;F+=7){if(s[F])continue;let $=m[F],ue=b[$]||(b[$]=[0,0,0,0]);if(!(ue[3]>900))for(let he=0;he<3;he++){let W=M((F%a+.2+.6*Kt(F,he))*l,((F/a|0)+.2+.6*Kt(he,F))*l);ue[0]+=W[0],ue[1]+=W[1],ue[2]+=W[2],ue[3]++}}let v=(F,Y)=>{let $=b[F];return $&&$[3]?[$[0]/$[3],$[1]/$[3],$[2]/$[3]]:Y},w=v(0,Gt(e.gnd)),p=v(1,Rt(Gt(e.gnd),Gt("#8a6a46"),.5)),f=v(2,Gt("#a89a7c")),_=Rt(w,Gt(e.grass[1]),.34),A=Rt(w,Gt(e.grass[2]),.24),E=Rt(w,Gt(e.grass[0]),.4).map(F=>F*.84),T=e.tree==="spire",I=T?Gt("#241a22"):Rt(Gt(e.gnd),Gt("#4e3c28"),.6),U=T?Gt("#3a2a30"):Rt(p,Gt("#c8b48a"),.45),P=p.map(F=>F*.8),N=Rt(p,Gt("#d8c8a0"),.28),L=Gt(e.water.deep).map(F=>F*.7),O=f.map(F=>F*.66),H=new Float32Array(8);for(let F=0;F<h;F++){let Y=(F+.5)/c-.5,$=Math.floor(Y),ue=Y-$,he=Math.max(0,$),W=Math.min(o-1,$+1),ee=(F+.5)/c*l;for(let ye=0;ye<u;ye++){let Ue=(ye+.5)/c-.5,pe=Math.floor(Ue),Ve=Ue-pe,pt=Math.max(0,pe),z=Math.min(a-1,pe+1),X=(ye+.5)/c*l,re=he*a+pt,j=he*a+z,ne=W*a+pt,le=W*a+z,me=m[re],ce=m[j],Pe=m[ne],Ce=m[le],De=me,xe=1,We=me===3?1:0,k=ri(X*.045,ee*.045),Oe=ri(X*.13+31,ee*.13+9);if(me!==ce||me!==Pe||me!==Ce){H.fill(0),H[me]+=(1-Ve)*(1-ue),H[ce]+=Ve*(1-ue),H[Pe]+=(1-Ve)*ue,H[Ce]+=Ve*ue,We=H[3];let ke=-9,Xe=-9;for(let D=0;D<8;D++){if(!H[D])continue;let C=H[D]+(D===3?0:(ri(X*.07+D*37,ee*.07)-.5)*.3);C>ke?(Xe=ke,ke=C,De=D):C>Xe&&(Xe=C)}xe=ke-Xe}let Te;if(De===0){let ke=ri(X*.011+5,ee*.011);Te=Rt(w,_,on(.35,.8,k)),Te=Rt(Te,E,on(.52,.85,ke)*.6),Te=Rt(Te,A,on(.62,.9,Oe)*.7);let Xe=.95+.1*Oe;Te=[Te[0]*Xe,Te[1]*Xe,Te[2]*Xe]}else De===1?(Te=Rt(p,P,on(.4,.85,k)*.7),Te=Rt(Te,N,on(.55,.9,Oe)*.7),xe<.3&&(Te=Rt(Te,P,(1-xe/.3)*.45))):De===3?Te=We<.62?Rt(I,L,on(.5,.62,We)):L:De===2?Te=Rt(O,w,on(.6,.85,k)*.35):Te=M(X,ee);if(De!==3&&We>.1){let ke=on(.14,.46,We+(Oe-.5)*.12);Te=Rt(Te,We>.34?I:U,ke*.85)}let ht=s[re]*(1-Ve)*(1-ue)+s[j]*Ve*(1-ue)+s[ne]*(1-Ve)*ue+s[le]*Ve*ue,_e=1-.36*on(.04,.45,ht),Tt=(F*u+ye)*4;S[Tt]=Te[0]*_e*255,S[Tt+1]=Te[1]*_e*255,S[Tt+2]=Te[2]*_e*255,S[Tt+3]=De===0?255:196}}return x.putImageData(y,0,0),d}var fx=640;function dx(n,e,t,i,s){let{MW:r,MH:a,T:o}=n,{mass:l,height:c,L:u}=i,h=t?o/3:o/5,d=Math.round(r*o/h),x=Math.round(a*o/h),y=new Float32Array((d+1)*(x+1)),S=new Float32Array((d+1)*(x+1)),m=new Je,g=0;for(let f=0;f<=x;f++)for(let _=0;_<=d;_++){let A=_*h,E=f*h,T=l(A,E),I=f*(d+1)+_;S[I]=T,y[I]=c(A,E,T)}let M=u.side.map(Gt),b=e.canopy.map(Gt),v=(u.top||u.side).map(Gt),w=Rt(Gt(e.grass[0]),Gt(e.shrub[0]),.5),p=fx/h|0;for(let f=0;f<x;f+=p)for(let _=0;_<d;_+=p){let A=[],E=[],T=[],I=[],U=new Map,P=(O,H)=>{let F=H*(d+1)+O,Y=U.get(F);if(Y!==void 0)return Y;Y=A.length/3,U.set(F,Y);let $=O*h,ue=H*h,he=y[F],W=(y[Math.min(d,O+1)+H*(d+1)]-y[Math.max(0,O-1)+H*(d+1)])/(2*h),ee=(y[O+Math.min(x,H+1)*(d+1)]-y[O+Math.max(0,H-1)*(d+1)])/(2*h),ye=Math.hypot(W,ee,1);A.push($,ue,he),E.push(-W/ye,-ee/ye,1/ye);let Ue=Math.max(0,Math.min(1,he/i.k3/(u.h+u.up*.5))),pe=1-1/ye,Ve=ri($*.05+9,ue*.05),pt=ri($*.17,ue*.17+60),z=If($,ue,u.lump),X,re=.5+.5*Math.sin(he/i.k3*.75+Ve*5),j=Rt(M[0],M[1],Math.min(1,Ue*.75+re*.3));if(u.leaf){let le=Rt(b[Kt(Math.floor($/u.lump),Math.floor(ue/u.lump))*3|0],b[0],.45);X=Rt(j,le.map(me=>me*(.66+.42*z+.16*(pt-.5))),on(.34,.62,Ue+(pt-.5)*.3))}else{let le=Rt(v[0],v[1],on(.3,.7,Ve)).map(me=>me*(.76+.3*z+.2*(pt-.5)));X=Rt(j,le,on(.5,.85,Ue-pe*.25+.12)),u.moss&&(X=Rt(X,w,u.moss*on(.45,.8,pt*.5+Ve*.5+.1-pe*.3)*(Ue>.3?1:.4)))}let ne=.7+.3*on(0,.35,Ue);return T.push(X[0]*ne,X[1]*ne,X[2]*ne),Y};for(let O=f;O<Math.min(x,f+p);O++)for(let H=_;H<Math.min(d,_+p);H++){let F=O*(d+1)+H;if(S[F]<.3&&S[F+1]<.3&&S[F+d+1]<.3&&S[F+d+2]<.3)continue;let Y=P(H,O),$=P(H+1,O),ue=P(H+1,O+1),he=P(H,O+1);I.push(Y,ue,$,Y,he,ue),g++}if(!I.length)continue;let N=new xt;N.setAttribute("position",new Ye(A,3)),N.setAttribute("normal",new Ye(E,3)),N.setAttribute("color",new Ye(T,3)),N.setIndex(new ns(I,1)),N.computeBoundingSphere(),N.boundingSphere.radius+=60;let L=new lt(N,s);L.castShadow=!0,L.receiveShadow=!0,m.add(L)}return m.userData.quads=g,m.userData.dispose=()=>m.children.forEach(f=>f.geometry.dispose()),m}function px(n){let{map:e,ground:t,isle:i,MW:s,MH:r,T:a}=n;if(!i)return null;let o=document.createElement("canvas");o.width=s,o.height=r;let l=o.getContext("2d"),c=l.createImageData(s,r);for(let y=0;y<s*r;y++){let S=!i[y]&&t[y]!==2&&t[y]!==4&&t[y]!==3;c.data[y*4]=78,c.data[y*4+1]=142,c.data[y*4+2]=172,c.data[y*4+3]=S||e[y]?255:0}l.putImageData(c,0,0);let u=new Ln(o);u.magFilter=u.minFilter=Nt,u.generateMipmaps=!1,u.colorSpace=Yt;let h=new Ut({map:u,transparent:!0,opacity:0,depthWrite:!1}),d=new Mn(s*a,r*a).scale(1,-1,1),x=new lt(d,h);return x.position.set(s*a/2,r*a/2,1.4),x.visible=!1,x.receiveShadow=!0,x.userData.set=y=>{x.visible=y>.02,h.opacity=.62*y,x.position.z=.8+1.2*y},x.userData.dispose=()=>{u.dispose(),h.dispose(),d.dispose()},x}function mx(n,e,t,i){let{map:s,MW:r,MH:a,T:o}=n,l=n.ground||[],c=[],u=(m,g)=>m>=0&&g>=0&&m<r&&g<a&&!s[g*r+m],h=(m,g)=>u(m,g)?l[g*r+m]||0:-1,d=n.avoid||[],x=(m,g)=>d.every(M=>Math.hypot(M.x-m,M.y-g)>M.r*.8),y=(m,g)=>{let M=i.height(m,g);return M>1?M-1.5:0},S=(m,g,M,b,v)=>c.push(Object.assign({t:m,x:g,y:M,v:b,z:y(g,M)},v));for(let m of n.props)m.t!=="lamp"&&S(m.t,m.x,m.y,m.v);for(let m of Xc(e,n,d))S(m.t,m.x,m.y,m.v);for(let m of Rf(n))c.push(m);for(let m=0;m<a;m++)for(let g=0;g<r;g++){let M=Kt(g*7,m*13),b=Kt(m*5+3,g*11),v=g*o,w=m*o,p=b*3|0;if(s[m*r+g]){if(i.L.leaf&&M<(t?.12:.86)&&S("bush",v+o*(.3+.4*b),w+o*(.3+.4*Kt(g,m+9)),p,{sc:.8+.45*b}),!i.L.leaf&&M<(t?.1:.5)&&S("crag",v+o*(.3+.4*b),w+o*(.3+.4*Kt(g,m+9)),p,{sc:.7+.6*Kt(g+5,m)}),t&&M>.5||!(u(g+1,m)||u(g-1,m)||u(g,m+1)||u(g,m-1)))continue;let _=M;for(let[A,E]of i.L.dot){if(_<E){S(A,v+o*(.3+.4*b),w+o*(.3+.4*Kt(g,m)),p,{sc:.7+.4*b});break}_-=E}continue}let f=l[m*r+g]||0;if(f===0){if(t)continue;let _=1+(M*3|0);for(let A=0;A<_;A++){let E=Kt(g*31+A,m*17-A),T=Kt(m*29+A,g*19+A);ri((v+E*o)*.011+5,(w+T*o)*.011)<.34&&A||S("grass",v+E*o,w+T*o,(E*97|0)%3,{sc:.5+.45*T,z:0})}b>.965&&S("flower",v+o*.5,w+o*.4,p,{sc:.8,z:0}),M<.008&&x(v,w)&&S("log",v+o/2,w+o/2,p,{z:0})}else if(f===1){if(t)continue;M<.3&&S("rock",v+o*(.15+.7*b),w+o*(.15+.7*Kt(g+3,m)),p,{sc:.14+.16*b,z:0});for(let[_,A]of[[1,0],[-1,0],[0,1],[0,-1]])h(g+_,m+A)===0&&Kt(g*3+_,m*3+A)<.7&&S("grass",v+o*(.5+_*.47+(A?Kt(g,m+_)-.5:0)),w+o*(.5+A*.47+(_?Kt(m,g+A)-.5:0)),p,{sc:.55+.3*b,z:0})}else f===2&&S("cobble",v+o/2,w+o/2,p,{z:0,sc:o/40,rot:(M*4|0)*Math.PI/2})}return c}function Pf(n,e,t=!1,i=!1){n.bld&&n.bld.some(p=>p)&&(n=Object.assign({},n,{map:n.map.map((p,f)=>p&&!n.bld[f]?1:0)}));let{MW:s,MH:r,T:a}=n,o=new Je,l=cx(n,e,i?.66:1);Wc(t);let c=new Ln(ux(n,e,t,l));c.magFilter=Nt,c.minFilter=Vn,c.anisotropy=4,c.colorSpace=Yt;let u=$r(new Ut({map:c}),{ground:!0}),h=new Mn(s*a,r*a).scale(1,-1,1),d=new lt(h,u);d.position.set(s*a/2,r*a/2,0),d.receiveShadow=!0,o.add(d);let x=new Ot({color:new Ne((ol[e.tree]||ol.oak).side[0]).multiplyScalar(.34)}),y=new Mn(s*a*3,r*a*3).scale(1,-1,1),S=new lt(y,x);S.position.set(s*a/2,r*a/2,-4),o.add(S);let m=$r(new Ut({vertexColors:!0}),{fade:!0,grain:!0}),g=dx(n,e,t,l,m);o.add(g);let M=$r(new Ut({vertexColors:!0}),{sway:!0,fade:!0}),b=$r(new Ot({vertexColors:!0}),{sway:!0,fade:!0,lit:!1}),v=Cf(Object.assign({},e,{crag:l.L.top||l.L.side}),mx(n,e,t,l),{solid:M,glow:b},{small:new Set(["grass","flower","lily","cobble","deck"])});o.add(v),Wc(!1);let w=px(n);return w&&o.add(w),o.userData.tide=p=>{w&&w.userData.set(p)},o.userData.pixel=!!i,o.userData.light=!!t,o.userData.blocks=v.userData.count+g.userData.quads,o.userData.glows=v.userData.glows,o.userData.info=v.userData.info,o.userData.update=v.userData.update,o.userData.dispose=()=>{g.userData.dispose(),v.userData.dispose(),w&&w.userData.dispose();for(let p of[h,u,c,y,x,m,M,b])p.dispose()},o}var gx="varying vec2 vW;void main(){vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",xx=`uniform vec3 deep,shallow,foam,hi;uniform float t,light,glow,px,wind,rain,snow;uniform vec2 size;uniform sampler2D field;varying vec2 vW;
${kc}
void main(){
  vec2 w=px>0.?floor(vW/px)*px:vW;
  float n=wxn(w*.045)*.65+wxn(w*.13)*.35,f=texture2D(field,w/size).r,e=f+(n-.5)*.09-.5;
  if(e<0.)discard;
  float sp=1.+wind*1.3,d=smoothstep(.02,.4,e);
  // two layers of drifting noise make the light on the surface
  vec2 a=w*.034+vec2(t*.11,-t*.07)*sp,b=w*.05+vec2(-t*.08,t*.1)*sp;
  float m=wxn(a)+wxn(b+3.7),caus=1.-smoothstep(.0,.1+.04*wind,abs(m-1.)),swell=wxn(w*.018+t*.05*sp);
  vec3 c=mix(shallow*1.12,deep,d*.85+swell*.15);
  c=mix(c,hi,caus*(.16+.2*(1.-d))*(1.-rain*.5));
  c+=hi*step(.965,wxn(w*.21+vec2(t*.6*sp,t*.35)))*.28*(1.-rain*.6);
  // wind: long streaks running with it
  c=mix(c,hi,wind*.22*smoothstep(.72,.86,wxn(vec2(dot(w,vec2(.9,.4))*.02-t*.9,dot(w,vec2(-.4,.9))*.11))));
  // the shore: a foam edge that breathes, and two thin lines rolling in
  float lap=.035+.022*sin(t*1.5+n*9.)+wind*.012;
  c=mix(c,foam,(1.-smoothstep(lap*.6,lap,e))*.85);
  for(int k=0;k<2;k++){float q=fract(t*.13*sp+float(k)*.5+n*.25),r=.3*(1.-q);c=mix(c,foam,smoothstep(.016,.0,abs(e-r))*q*.5);}
  // rings where rain lands
  if(rain>.01){for(int k=0;k<2;k++){vec2 g=w/(17.+float(k)*9.)+float(k)*5.3,i=floor(g),q=fract(g)-.5-.4*(vec2(wxh(i),wxh(i+7.))-.5);float ph=fract(t*(1.1+.3*float(k))+wxh(i+3.)),rr=length(q);
    c+=foam*smoothstep(.05,.0,abs(rr-ph*.4))*(1.-ph)*rain*.5;}}
  // ice creeping in from the shore in snow
  c=mix(c,vec3(.8,.89,.95),snow*(1.-glow)*(1.-smoothstep(.05,.2+.1*n,e))*.7);
  gl_FragColor=vec4(c*mix(light,1.,glow),1.);
}`;function _x(n){let{map:e,ground:t,MW:i,MH:s}=n,r=new Uint8Array(i*s);for(let a=0;a<r.length;a++)r[a]=!e[a]&&t&&(t[a]===3||t[a]===4)?255:0;return r}function Lf(n,e,t){let{map:i,ground:s,MW:r,MH:a,T:o}=n;if(!s)return null;let l=_x(n),c=[],u=.8,h=(M,b)=>M>=0&&b>=0&&M<r&&b<a&&l[b*r+M]>0;for(let M=0;M<a;M++)for(let b=0;b<r;b++){let v=!1;for(let A=-1;A<=1&&!v;A++)for(let E=-1;E<=1;E++)if(h(b+E,M+A)){v=!0;break}if(!v)continue;let w=b*o,p=w+o,f=M*o,_=f+o;c.push(w,f,u,p,_,u,p,f,u,w,f,u,w,_,u,p,_,u)}if(!c.length)return null;let d=new xt;d.setAttribute("position",new Ye(c,3));let x=new Qn(l,r,a,ps,Bt);x.minFilter=x.magFilter=Nt,x.wrapS=x.wrapT=Cn,x.unpackAlignment=1,x.needsUpdate=!0;let y=M=>new V(...new Ne(M).toArray()),S=e.tree==="spire",m=new Pt({vertexShader:gx,fragmentShader:xx,uniforms:{deep:new wt(y(e.water.deep)),shallow:new wt(y(e.water.shallow)),foam:new wt(y(e.water.foam)),hi:new wt(y(e.water.hi)),t:new wt(0),light:new wt(1),glow:new wt(S?1:0),px:new wt(t||0),size:new wt(new $e(r*o,a*o)),field:new wt(x),wind:mn.wind,rain:mn.rain,snow:mn.snow}}),g=new lt(d,m);return g.frustumCulled=!1,g.receiveShadow=!1,g.renderOrder=0,g.userData.update=(M,b,v)=>{m.uniforms.t.value=M,m.uniforms.light.value=b,m.uniforms.px.value=v?0:t||0},g.userData.dispose=()=>{d.dispose(),m.dispose(),x.dispose()},g}var yx=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;
void main(){vC=color;vA=alpha;vS=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}`,vx=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`,Nf={butterflies:{n:26,cols:["#f0e070","#f08ab0","#e8e4d0","#6aa8c8"],size:[2,3],glow:!1,z:[8,40],move:"flutter"},pollen:{n:120,cols:["#fff6c0","#f0e070"],size:[1,2],glow:!0,z:[4,70],move:"drift",alpha:.55},fireflies:{n:70,cols:["#f0e070","#a8d060"],size:[2,3],glow:!0,z:[4,32],move:"blink",night:!0},dust:{n:90,cols:["#a89a7c","#c8c4b0"],size:[1,2],glow:!1,z:[2,50],move:"drift",alpha:.5},spores:{n:130,cols:["#90e040","#a8d060","#c080ff"],size:[1,3],glow:!0,z:[0,80],move:"rise",alpha:.7},leaves:{n:46,cols:["#2f7a3f","#4f8a3f","#5a9a48"],size:[2,3],glow:!1,z:[0,90],move:"fall"},autumn:{n:80,cols:["#c88a30","#a8682a","#e8463f","#f0a040"],size:[2,3],glow:!1,z:[0,90],move:"fall"},mist:{n:34,cols:["#a8dce4","#e8e4d0"],size:[14,22],glow:!1,z:[0,10],move:"drift",alpha:.13},ash:{n:150,cols:["#6a6574","#8a8678","#c080ff"],size:[1,2],glow:!1,z:[0,90],move:"fall",alpha:.75},embers:{n:150,cols:["#e8463f","#ff6a5f","#f0a040"],size:[1,3],glow:!0,z:[0,90],move:"rise"}},qc=900,Ei=(n,e)=>n+Math.random()*(e-n);function Df(n,e){let t=new xt;t.setAttribute("position",new Ye(new Float32Array(n*3),3)),t.setAttribute("color",new Ye(new Float32Array(n*3),3)),t.setAttribute("size",new Ye(new Float32Array(n),1)),t.setAttribute("alpha",new Ye(new Float32Array(n),1));let i=new Pt({vertexShader:yx,fragmentShader:vx,transparent:!0,depthWrite:!1,blending:Jn,blendEquation:pn,blendSrc:Gn,blendDst:e?Dn:bi,blendSrcAlpha:ei,blendDstAlpha:Dn}),s=new is(t,i);return s.frustumCulled=!1,s.renderOrder=3,s}function Uf(n){let e=Df(qc+260,!1),t=Df(qc+260,!0);n.add(e,t);let i=new Ne,s=null,r=[],a=[],o=(l,c,u,h,d,x,y,S)=>{let m=l.geometry.attributes;m.position.array.set([u,h,d],c*3),i.set(x),m.color.array.set([i.r,i.g,i.b],c*3),m.size.array[c]=y,m.alpha.array[c]=S};return{setWeather(l){s=Nf[l]||null,r=[]},burst(l,c,u,h,{n:d=14,power:x=1,dir:y,up:S=60,life:m=.45,size:g=2,glow:M=!0,grav:b=220}={}){for(let v=0;v<d*x&&a.length<qc;v++){let w=y===void 0?Ei(0,Math.PI*2):y+Ei(-.9,.9),p=Ei(40,150)*x;a.push({x:l,y:c,z:u,vx:Math.cos(w)*p,vy:Math.sin(w)*p*.7,vz:Ei(S*.4,S)*x,t:m*Ei(.6,1.2),m,c:Array.isArray(h)?h[v%h.length]:h,s:Math.round(Ei(g*.6,g+.5)),g:M,grav:b})}},update(l,c){let u=c.vw,h=c.vh,d=c.cx,x=c.cy,y=c.time,S=c.night||0,m=c.reduced,g=0,M=0;if(s){let b=s,v=Math.min(260,Math.round(b.n*(m?.35:1)*Math.min(1.6,u*h/(820*470))));for(;r.length<v;)r.push({ox:Math.random(),oy:Math.random(),z:Ei(b.z[0],b.z[1]),ph:Math.random()*6.28,s:Math.round(Ei(b.size[0],b.size[1])),c:b.cols[Math.random()*b.cols.length|0],sp:Ei(.6,1.4)});for(let w=0;w<v;w++){let p=r[w],f=m?.25:1,_=0,A=0,E=0,T=b.alpha||1;b.move==="flutter"?(_=Math.sin(y*.7*p.sp+p.ph)*60,A=Math.cos(y*.5*p.sp+p.ph)*40,E=Math.sin(y*6+p.ph)*4):b.move==="drift"?(p.ox+=l*.006*p.sp*f,A=Math.sin(y*.3+p.ph)*12,E=Math.sin(y*.8+p.ph)*3):b.move==="blink"?(_=Math.sin(y*.4+p.ph)*30,A=Math.cos(y*.33+p.ph)*24,T=Math.max(0,Math.sin(y*2*p.sp+p.ph))*(b.night?.25+S:1)):b.move==="rise"?(p.z+=l*14*p.sp*f,p.z>b.z[1]&&(p.z=b.z[0],p.ox=Math.random(),p.oy=Math.random()),_=Math.sin(y+p.ph)*6,T*=Math.min(1,(b.z[1]-p.z)/20)):b.move==="fall"&&(p.z-=l*22*p.sp*f,p.ox+=l*.01*f,p.z<b.z[0]&&(p.z=b.z[1],p.ox=Math.random(),p.oy=Math.random()),_=Math.sin(y*1.5+p.ph)*10);let I=d-u/2+((p.ox*u+_)%u+u)%u,U=x-h/2+((p.oy*(h+120)+A)%(h+120)+h+120)%(h+120);b.glow?o(t,M++,I,U,p.z+E,p.c,p.s,T):o(e,g++,I,U,p.z+E,p.c,p.s,T)}}a=a.filter(b=>(b.t-=l)>0);for(let b of a){b.x+=b.vx*l,b.y+=b.vy*l,b.z+=b.vz*l,b.vz-=b.grav*l,b.z<0&&(b.z=0,b.vz*=-.3,b.vx*=.6,b.vy*=.6);let v=Math.min(1,b.t/b.m*1.5);b.g?o(t,M++,b.x,b.y,b.z,b.c,b.s,v):o(e,g++,b.x,b.y,b.z,b.c,b.s,v)}for(let[b,v]of[[e,g],[t,M]]){let w=b.geometry;w.setDrawRange(0,v);for(let p of["position","color","size","alpha"])w.attributes[p].needsUpdate=!0}},counts:()=>({weather:r.length,bursts:a.length}),dispose(){for(let l of[e,t])l.geometry.dispose(),l.material.dispose()}}}var Ff={transparent:!0,depthWrite:!1,blending:Jn,blendEquation:pn,blendSrc:Gn,blendDst:Dn,blendSrcAlpha:ei,blendDstAlpha:Dn},Mx="attribute vec3 color;attribute float size;varying vec3 vC;void main(){vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}",Sx="varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=r<.3?.9:r<.6?.45:.18;gl_FragColor=vec4(mix(vec3(1.),vC,smoothstep(.0,.35,r)),a);}",bx="attribute vec2 st;varying vec2 vSt;void main(){vSt=st;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",wx=`uniform vec3 col;uniform float t,power;varying vec2 vSt;
void main(){float w=abs(vSt.y),flick=.85+.15*sin(vSt.x*40.-t*50.);
  float core=step(w,.18),mid=step(w,.5),edge=step(w,1.);
  vec3 c=mix(col,vec3(1.),core);float a=(core*.9+mid*.35+edge*.15)*flick*power*smoothstep(0.,.04,vSt.x)*(1.-smoothstep(.92,1.,vSt.x));
  if(a<.02)discard;gl_FragColor=vec4(c,a);}`,ll=160,Ax=6;function Of(n,e){let t=new xt;t.setAttribute("position",new Ye(new Float32Array(ll*3),3)),t.setAttribute("color",new Ye(new Float32Array(ll*3),3)),t.setAttribute("size",new Ye(new Float32Array(ll),1));let i=new is(t,new Pt(Object.assign({vertexShader:Mx,fragmentShader:Sx},Ff)));i.frustumCulled=!1,i.renderOrder=4,n.add(i);let s=[];for(let l=0;l<Ax;l++){let c=new xt;c.setAttribute("position",new Ye(new Float32Array(18),3)),c.setAttribute("st",new Ye([0,-1,1,1,1,-1,0,-1,0,1,1,1],2));let u=new lt(c,new Pt(Object.assign({vertexShader:bx,fragmentShader:wx,side:2,uniforms:{col:new wt(new V(1,1,1)),t:new wt(0),power:new wt(1)}},Ff)));u.frustumCulled=!1,u.renderOrder=5,u.visible=!1,n.add(u),s.push(u)}let r=new Ne,a=[],o=l=>typeof l=="string"&&l[0]!=="#"&&l.indexOf(",")>0&&!l.startsWith("rgb")?"rgb("+l+")":l;return{update(l,c){let u=c.time||0,h=t.attributes,d=0;for(let S of c.shots||[]){if(d>=ll)break;r.set(o(S.col||"255,200,120")),h.position.array.set([S.x,S.y,S.z||18],d*3),h.color.array.set([r.r,r.g,r.b],d*3),h.size.array[d]=S.big?26:13,d++}t.setDrawRange(0,d),h.position.needsUpdate=h.color.needsUpdate=h.size.needsUpdate=!0;let x=c.beams||[];s.forEach((S,m)=>{let g=x[m];if(S.visible=!!g,!g)return;let M=g.z||24,b=Math.cos(g.a),v=Math.sin(g.a),w=g.full?16:11,p=-v*w,f=b*w,_=g.x+b*g.len,A=g.y+v*g.len;S.geometry.attributes.position.array.set([g.x+p,g.y+f,M,_-p,A-f,M,_+p,A+f,M,g.x+p,g.y+f,M,g.x-p,g.y-f,M,_-p,A-f,M]),S.geometry.attributes.st.array.set([0,1,1,-1,1,1,0,1,0,-1,1,-1]),S.geometry.attributes.st.needsUpdate=!0,S.geometry.attributes.position.needsUpdate=!0;let T=S.material.uniforms;r.set(o(g.col||"170,255,210")),T.col.value.set(r.r,r.g,r.b),T.t.value=u,T.power.value=g.full?1:.8,Math.random()<.5&&e&&e.burst(_,A,M,[o(g.col||"170,255,210"),"#fff6c0"],{n:2,power:.6,up:40,life:.3,size:2})});for(let S of c.hits||[]){let m=o(S.col||"255,220,150"),g=S.power||1;e&&e.burst(S.x,S.y,S.z||22,[m,"#fff6c0"],{n:S.k==="bossdie"?60:S.k==="gib"?20:10,power:Math.min(2,g),up:S.k==="bossdie"?160:70,life:S.k==="bossdie"?1:.4,size:S.k==="bossdie"?3:2}),a.push({x:S.x,y:S.y,z:30,col:m,r:S.k==="bossdie"?320:120,i:S.k==="bossdie"?2:.7,t:S.k==="bossdie"?.6:.14,m:S.k==="bossdie"?.6:.14})}a=a.filter(S=>(S.t-=l)>0);let y=a.map(S=>({x:S.x,y:S.y,z:S.z,col:S.col,r:S.r,i:S.i*S.t/S.m}));for(let S of x)y.push({x:S.x+Math.cos(S.a)*S.len*.5,y:S.y+Math.sin(S.a)*S.len*.5,z:30,col:o(S.col||"170,255,210"),r:Math.max(140,S.len*.6),i:S.full?1.4:.9});return y},dispose(){t.dispose(),i.material.dispose(),s.forEach(l=>{l.geometry.dispose(),l.material.dispose()})}}}var Ex=["n","grade","sat","lift","ink","sun","sky","gnd","tree","canopy","trunk","shrub","grass","flower","extras","water","weather","glow"],er=[{n:"Sunrise Hollow",grade:[1.025,1,.96],sat:1.05,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#f8f4e4",gnd:"#c8c4b0",tree:"oak",canopy:["#3f9048","#5a9a48","#2f7a3f"],trunk:"#4a3524",shrub:["#2f7a3f","#4f8a3f","#3f9048"],grass:["#4f8a3f","#5a9a48","#a8d060"],flower:["#f0e070","#f08ab0","#e8e4d0"],extras:[["stone",14],["flowerbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"butterflies",glow:"#fff6c0"},{n:"Noonshade Thicket",grade:[1,1.015,.97],sat:1.03,lift:[0,0,0],ink:"#1a1626",sun:"#f8f4e4",sky:"#f8f4e4",gnd:"#9c8e70",tree:"pine",canopy:["#2a5f38","#2f7a3f","#1f3e2a"],trunk:"#5c4c3c",shrub:["#2f7a3f","#2a5f38","#4f8a3f"],grass:["#3f9048","#4f8a3f","#a8d060"],flower:["#f0e070","#f0a040","#f8f4e4"],extras:[["stump",20],["fernbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f8f4e4",hi:"#a8dce4"},weather:"pollen",glow:"#fff6c0"},{n:"Duskwater Fen",grade:[1.04,.965,.93],sat:.95,lift:[.02,0,0],ink:"#2a2438",sun:"#e8c95c",sky:"#70c0a8",gnd:"#3e6a48",tree:"willow",canopy:["#3e6a48","#2f6a60","#20504c"],trunk:"#4a3524",shrub:["#2f6a60","#3e6a48","#20504c"],grass:["#3e6a48","#2f6a60","#70c0a8"],flower:["#9a7ad8","#70c0a8","#f0e070"],extras:[["reed",90],["lily",60],["stump",10]],water:{deep:"#20504c",shallow:"#2f6a60",foam:"#70c0a8",hi:"#a8dce4"},weather:"fireflies",glow:"#f0e070"},{n:"Webbed Barrow",grade:[.95,.975,1.04],sat:.72,lift:[0,0,.02],ink:"#0d0b14",sun:"#a8dce4",sky:"#8a8678",gnd:"#4e4a5a",tree:"dead",canopy:["#5c4c3c","#4a3524","#6a6574"],trunk:"#4a3524",shrub:["#3e6a48","#443f54","#2a5f38"],grass:["#3e6a48","#6a6574","#8a8678"],flower:["#9a7ad8","#e8e4d0","#a8dce4"],extras:[["stone",40],["mound",18],["web",22],["bones",16]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#c8c4b0",hi:"#6aa8c8"},weather:"dust",glow:"#a8dce4"},{n:"Sporefall Marsh",grade:[1,1.03,.93],sat:1,lift:[0,.01,0],ink:"#1a1626",sun:"#a8d060",sky:"#c8c4b0",gnd:"#7a7038",tree:"shroom",canopy:["#9a7ad8","#c25a66","#f0a040"],trunk:"#e8e4d0",shrub:["#7a7038","#4f8a3f","#3e6a48"],grass:["#7a7038","#90e040","#4f8a3f"],flower:["#90e040","#c080ff","#f0a040"],extras:[["glowshroom",70],["reed",40]],water:{deep:"#5c4c3c",shallow:"#7a7038",foam:"#90e040",hi:"#a8d060"},weather:"spores",glow:"#90e040"},{n:"Ruined Vale",grade:[1.01,.995,.97],sat:.88,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#e8e4d0",gnd:"#8a8678",tree:"cypress",canopy:["#2a5f38","#3e6a48","#1f3e2a"],trunk:"#4a3524",shrub:["#3e6a48","#2f7a3f","#4f8a3f"],grass:["#4f8a3f","#3e6a48","#8a8678"],flower:["#e8e4d0","#f08ab0","#f0e070"],extras:[["column",34],["rubble",40],["ivy",20]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"leaves",glow:"#fff6c0"},{n:"Rustleaf Woods",grade:[1.05,.99,.92],sat:1.02,lift:[.01,0,0],ink:"#2a211a",sun:"#f2c9a0",sky:"#f0e070",gnd:"#a8682a",tree:"maple",canopy:["#c88a30","#a8682a","#f0a040"],trunk:"#e8e4d0",shrub:["#a8682a","#c88a30","#7a5a38"],grass:["#8a6840","#c88a30","#7a7038"],flower:["#e8463f","#f0a040","#f0e070"],extras:[["leafpile",50],["gear",16],["stump",14]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f0e070",hi:"#a8dce4"},weather:"autumn",glow:"#f0a040"},{n:"Midnight Warrens",grade:[.92,.96,1.08],sat:.85,lift:[0,0,.03],ink:"#0d0b14",sun:"#6aa8c8",sky:"#2c4470",gnd:"#2a2438",tree:"root",canopy:["#20504c","#1f3e2a","#2c4470"],trunk:"#2a211a",shrub:["#20504c","#2c4470","#1f3e2a"],grass:["#20504c","#3a8a7a","#2c4470"],flower:["#70c0a8","#6aa8c8","#9a7ad8"],extras:[["crystal",46],["burrow",16],["stone",18]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#a8dce4",hi:"#6aa8c8"},weather:"mist",glow:"#70c0a8"},{n:"Blightmoor",grade:[1,.94,1.05],sat:.9,lift:[.01,0,.02],ink:"#0d0b14",sun:"#9a7ad8",sky:"#6a4c9a",gnd:"#3a2f5a",tree:"thorn",canopy:["#4c3a70","#3a2f5a","#6a4c9a"],trunk:"#2a2438",shrub:["#3a2f5a","#4c3a70","#443f54"],grass:["#443f54","#4c3a70","#6a4c9a"],flower:["#c080ff","#ff70a0","#70e0c0"],extras:[["voidpool",22],["thornbush",40],["bones",14]],water:{deep:"#2c2448",shallow:"#3a2f5a",foam:"#c080ff",hi:"#9a7ad8"},weather:"ash",glow:"#c080ff"},{n:"The Last Night",grade:[1.03,.92,.92],sat:.78,lift:[.03,0,0],ink:"#0d0b14",sun:"#ff6a5f",sky:"#3a1418",gnd:"#1a1626",tree:"spire",canopy:["#1a1626","#2a2438","#3b3350"],trunk:"#0d0b14",shrub:["#2a2438","#3a1418","#1a1626"],grass:["#2a2438","#3a1418","#4e4a5a"],flower:["#e8463f","#ff6a5f","#f0a040"],extras:[["lava",34],["spike",30],["bones",16]],water:{deep:"#3a1418",shallow:"#a8302a",foam:"#f0a040",hi:"#ff6a5f"},weather:"embers",glow:"#e8463f"}];function Yc(n,e,t){return e?er[[0,1,2,3,6,8][t]??0]:er[Math.max(0,Math.min(9,(n||1)-1))]}var Jt=Math.PI/2,Tx=new V(0,1,0),Bf=new V(0,0,1),zf=new Mt,ir=(n,e,t,i)=>n.setFromAxisAngle(Bf,e).multiply(zf.setFromAxisAngle(Tx,-(Jt+t))).multiply(zf.setFromAxisAngle(Bf,i)),Cx=["tw","ln","dz","fx","rx","lx","hy","sp"],nr=n=>[...n.R||[-.2,-1.2,0],...n.L||[.2,-1.2,0],...n.W||n.R||[0,0,0],...Cx.map(e=>n[e]||0)].map(e=>e||0),Ft=(n,e,t,i,s={})=>({gait:n,wind:nr(e),hit:nr(t),end:nr(i),cast:nr(s.cast||{R:[-.45,1.05,0],L:[.45,1.05,0],ln:-.1,dz:1}),two:[e.two,t.two,i.two],twoCast:(s.cast||{}).two,aim:!!(e.W||t.W),spin:s.spin||0,swap:!!s.swap,throws:!!s.throws}),Zc={R:[-.2,1.15,0],W:[0,Jt,0],L:[.55,1.05,0],ln:-.1,dz:1},Hf={Necromancer:Ft("glide",{R:[-.55,.6,0],W:[-.1,1.95,0],L:[.75,.2,0],ln:-.1},{R:[.1,.15,0],W:[.05,.6,0],L:[.15,.3,0],lx:3,ln:.18,fx:2},{R:[.05,-.05,0],W:[0,.95,0],L:[.35,.1,0],ln:.08},{cast:Zc}),"Blood Reaper":Ft("prowl",{R:[-1.05,-.1,0],W:[-1.3,.1,-Jt],two:-9,tw:-.4,ln:.04,dz:-1.4,sp:.3},{R:[-.05,-.2,0],W:[.25,-.04,-Jt],two:-9,tw:.35,ln:.14,fx:4,dz:-1.4,sp:.35},{R:[.75,-.2,0],W:[1.6,.04,-Jt],two:-9,tw:.75,ln:.1,fx:3,dz:-1,sp:.3}),"Toxin Alchemist":Ft("walk",{R:[-1.15,1.05,0],L:[.35,.25,0],tw:-.25,ln:-.12},{R:[.1,.35,0],L:[.8,-.7,0],tw:.3,ln:.2,fx:2},{R:[.35,-.75,0],L:[.9,-.9,0],tw:.35,ln:.2},{throws:1}),"Soul Stealer":Ft("prowl",{R:[-.5,-.75,0],L:[.5,.15,0],tw:-.3,ln:-.08},{R:[0,.5,0],L:[.4,.35,0],rx:3,tw:.2,ln:.14,fx:2},{R:[0,.3,0],L:[.55,.1,0],rx:1,ln:.06}),"Shadow Monarch":Ft("stride",{R:[-1.1,.75,0],W:[-1.35,1.1,.8],L:[.7,-.35,0],tw:-.3,ln:-.1,sp:.2},{R:[.1,.05,0],W:[.45,-.12,.8],L:[1,-.6,0],tw:.4,ln:.18,fx:5,sp:.35},{R:[.85,-.55,0],W:[1.45,-.35,.8],L:[1.1,-.8,0],tw:.6,ln:.14,fx:4,sp:.3}),Puppeteer:Ft("walk",{R:[-.55,.95,0],L:[.55,.95,0],ln:-.14},{R:[-.1,-.15,0],L:[.1,-.15,0],rx:2,lx:2,ln:.22,fx:2},{R:[-.45,-.1,0],L:[.45,-.1,0],ln:.1}),"Void Empress":Ft("glide",{R:[-1.25,.5,0],L:[1.25,.5,0],ln:-.14,dz:1},{R:[-.06,.2,0],L:[.06,.2,0],ln:.14,fx:1},{R:[-.45,.1,0],L:[.45,.1,0],ln:.04}),"Plague Doctor":Ft("walk",{R:[-.35,-.5,0],L:[1.1,-.05,0],lx:-3,tw:.55,ln:-.04,sp:-.2},{R:[-.6,-.6,0],L:[-.12,-.02,0],lx:6,tw:-.35,ln:.22,fx:5,sp:-.35},{R:[-.5,-.7,0],L:[-.05,-.25,0],lx:3,tw:-.2,ln:.12,fx:3,sp:-.2},{cast:{R:[-.1,1.15,0],L:[.6,.5,0],ln:-.1}}),"Mad Scientist":Ft("walk",{R:[-.3,-.3,0],W:[.14,.02,0],two:11,rx:3,tw:-.14,ln:.2,dz:-2,sp:.4},{R:[-.35,.12,0],W:[.1,.62,0],two:11,rx:-4,ln:-.28,fx:-4,sp:.5},{R:[-.2,-.35,0],W:[.06,.2,0],two:11,rx:-1,ln:-.06,fx:-2,sp:.35}),"Demon Knight":Ft("stomp",{R:[-.75,.95,Jt],W:[-1.1,1.3,Jt],two:-4,tw:-.15,ln:-.14,dz:1,sp:.2},{R:[0,-.05,Jt],W:[0,-.18,Jt],two:-4,ln:.32,fx:5,dz:-2,sp:.4},{R:[0,-.4,Jt],W:[.05,-.36,Jt],two:-4,ln:.3,fx:5,dz:-2,sp:.4}),"Gravity Weaver":Ft("hover",{R:[-.6,1.1,0],L:[.6,1.1,0],ln:-.12,dz:3},{R:[-.08,.1,0],L:[.08,.1,0],rx:2,lx:2,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08}),"Mecha Tyrant":Ft("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1}),"Chrono Thief":Ft("prowl",{R:[-.1,.35,0],L:[.9,-.5,0],ln:-.06,tw:-.15},{R:[.02,.15,0],L:[.1,.3,0],rx:3,lx:2,ln:.14,fx:3,tw:.1},{R:[0,0,0],L:[.5,-.1,0],rx:1,ln:.06}),"Swarm Queen":Ft("fly",{R:[-.9,1,0],L:[.9,1,0],ln:-.16,dz:2},{R:[-.1,.02,0],L:[.1,.02,0],ln:.28,fx:3},{R:[-.5,-.2,0],L:[.5,-.2,0],ln:.12}),"Ice Archmage":Ft("glide",{R:[-.6,.65,0],W:[-.15,1.95,0],L:[.7,.35,0],ln:-.12},{R:[.08,.2,0],W:[.05,.45,0],L:[.2,.3,0],lx:2,ln:.18,fx:2},{R:[.05,0,0],W:[0,.85,0],L:[.4,.1,0],ln:.08},{cast:Zc}),"Deep Siren":Ft("swim",{R:[-1.1,-.85,0],W:[.45,.03,0],two:15,rx:-6,tw:-.45,ln:-.06},{R:[-.12,-.35,0],W:[-.25,-.02,0],two:9,rx:8,tw:.25,ln:.18,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5}),"Ash Shaman":Ft("walk",{R:[-.35,1.2,0],W:[-.15,2,0],two:-9,ln:-.14},{R:[0,.02,0],W:[0,.04,0],two:-9,ln:.26,fx:4,sp:.3},{R:[0,-.25,0],W:[0,-.12,0],two:-9,ln:.22,fx:4,sp:.3},{cast:Zc}),"Soul Forger":Ft("stomp",{R:[-.8,.75,Jt],W:[-1.25,1.2,Jt],two:-11,tw:-.25,ln:-.1,dz:1,sp:.25},{R:[0,-.3,Jt],W:[0,-.48,Jt],two:-11,ln:.36,fx:5,dz:-3,sp:.45},{R:[0,-.3,Jt],W:[0,-.4,Jt],two:-11,ln:.32,fx:5,dz:-3,sp:.45}),"Mirror Jester":Ft("skip",{R:[-1.5,.05,0],L:[1.1,.5,0],tw:-.6,ln:.1,dz:-3,sp:.35},{R:[-.35,.02,0],L:[1.3,.3,0],rx:3,ln:.12,fx:5},{R:[.5,-.1,0],L:[1.3,.4,0],tw:.3,ln:.06,fx:4},{spin:1}),"Cyber Priest":Ft("glide",{R:[-.35,.75,0],L:[.6,.3,0],ln:-.1},{R:[.02,.1,0],L:[.35,.25,0],rx:4,ln:.18,fx:3},{R:[-.05,-.05,0],L:[.5,0,0],rx:1,ln:.08},{cast:{R:[-.95,.5,0],L:[.95,.5,0],ln:-.12,dz:1}})},kf=nr({R:[-.25,-1.35,0],L:[.25,-1.35,0],ln:.1,hy:.4,dz:-1}),Gf=nr({R:[-.45,1.25,0],L:[.45,1.25,0],ln:-.16,hy:.2,dz:-4,sp:.2}),tr=(n,e,t,i)=>{for(let s=0;s<n.length;s++)n[s]=e[s]+(t[s]-e[s])*i},Kc=n=>n<0?0:n>1?1:n,Vf=n=>n*n*(3-2*n),ai={land:.14,end:.42,rest:.62};function Wf(n,e,t,i,s){if(e==="wind"){let r=Kc((t-.5)*2);return tr(s,n.wind,n.wind,0),s[10]-=.05*r,s[9]+=Math.sin(i*41)*.025*r,1}return e==="hit"?(t<ai.land?tr(s,n.wind,n.hit,Vf(Kc(t/ai.land))):tr(s,n.hit,n.end,Vf(Kc((t-ai.land)/(ai.end-ai.land)))),t<ai.rest?1:0):e==="cast"?(tr(s,n.cast,n.cast,0),s[11]+=Math.sin(i*5)*.6,1):e==="stun"?(tr(s,kf,kf,0),s[9]=Math.sin(i*2.6)*.22,s[10]+=Math.cos(i*2.1)*.07,1):e==="scared"?(tr(s,Gf,Gf,0),s[9]=Math.sin(i*34)*.05,1):0}var Xf={walk(){},stride(n,e){n.body.rotation.y-=.03*e,n.inner.rotation.x*=1.5},prowl(n,e){n.inner.position.z-=1.6*e,n.body.rotation.y+=.13*e,n.head.rotation.y-=.1*e},glide(n,e,t,i){let s=.72*e;n.legL.rotation.y*=1-s,n.legR.rotation.y*=1-s,n.inner.position.z+=(-Math.abs(Math.sin(t))*1.3+Math.sin(i*2.2)*.7)*e,n.inner.rotation.x*=1-.8*e,n.inner.rotation.z*=1-.7*e,n.body.rotation.y+=.1*e},stomp(n,e,t){let i=Math.sin(t),s=Math.abs(i),r=Math.pow(1-s,5);n.legL.position.z+=Math.max(0,i)*2.6*e,n.legR.position.z+=Math.max(0,-i)*2.6*e,n.inner.position.z+=(s*1.5-r*1.8)*e,n.inner.rotation.x+=i*.075*e,n.body.rotation.y+=(.05+r*.06)*e},skip(n,e,t){let i=Math.sin(t),s=Math.abs(i);n.inner.position.z+=s*5*e,n.legL.rotation.y-=Math.max(0,i)*.75*e,n.legR.rotation.y-=Math.max(0,-i)*.75*e,n.inner.rotation.x+=Math.cos(t)*.1*e,n.armL.rotation.x+=.45*e*s,n.armR.rotation.x-=.45*e*s},swim(n,e,t,i){let s=Math.sin(t*.8);n.inner.rotation.z+=s*.2*e,n.inner.rotation.x+=Math.cos(t*.8)*.09*e,n.inner.position.z+=(2.2+Math.sin(i*3)*1.2)*(.4+.6*e),n.body.rotation.y+=.2*e,n.head.rotation.z-=s*.16*e,n.head.rotation.y-=.14*e},fly(n,e,t,i){n.inner.position.z+=4.5+Math.sin(i*5.2)*1.3,n.legL.rotation.y=.28+.4*e+Math.sin(i*2.3)*.06,n.legR.rotation.y=.4+.4*e-Math.sin(i*2.1)*.06,n.body.rotation.y+=.2*e,n.head.rotation.y-=.14*e,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.6*e},hover(n,e,t,i){n.legL.rotation.y*=1-.8*e,n.legR.rotation.y*=1-.8*e,n.inner.position.z-=Math.abs(Math.sin(t))*1.3*e,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.8*e,n.body.rotation.y+=.16*e,n.head.rotation.y-=.1*e}},Jr=17;var Xi=(n,e,t)=>new vi(n,e,t).scale(1,-1,1),Kf=.75,Rx=.88,Ix=.965,qf=n=>(n.userData.nomark=1,n.userData.mark={value:Ix},n.onBeforeCompile=e=>rr(n,e),n);function rr(n,e){e.uniforms.uMark=n.userData.mark||(n.userData.mark={value:Kf}),e.fragmentShader=`uniform float uMark;
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
#ifdef OPAQUE
	gl_FragColor.a=uMark;
#endif`)}function eh(n,e){let t=e?Rx:Kf;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material.userData;s.nomark||(s.mark?s.mark.value=t:s.mark={value:t})})}var Px=.28,Lx=.55,ea=Xi(1,1,1),$c=ea.attributes.position.array,sr=ea.attributes.normal.array,Dx=ea.index.array,Yf=[0,1,2,3,4,5].map(n=>{let e=[sr[n*12],sr[n*12+1],sr[n*12+2]],t=e.findIndex(i=>Math.abs(i)>.5);return t*2+(e[t]<0?1:0)}),Zf=new Map,$f=new fn,Qc=new Mt,oi=new V,Ms=new Ne;function Nx(n,e){let t=0;for(let h of n)for(let d=0;d<6;d++)(h.f===void 0||h.f>>Yf[d]&1)&&t++;let i=new Float32Array(t*12),s=new Int8Array(t*12),r=new Uint8Array(t*12),a=new Uint8Array(t*8),o=new Uint32Array(t*6),l=0,c=0;for(let h of n){let d=h.rx||h.ry||h.rz;d&&Qc.setFromEuler($f.set(h.rx,h.ry,h.rz)),Ms.setHex(h.c);let x=e&&!h.g?e[h.lit===void 0?0:1]:1,y=Ms.r*255*x,S=Ms.g*255*x,m=Ms.b*255*x,g=(h.lit===void 0?Px:h.lit)*255,M=h.g?255:0;for(let b=0;b<6;b++)if(!(h.f!==void 0&&!(h.f>>Yf[b]&1))){for(let v=0;v<4;v++){let w=(b*4+v)*3,p=(l+v)*3;oi.set($c[w]*h.w,$c[w+1]*h.d,$c[w+2]*h.h),d&&oi.applyQuaternion(Qc),i[p]=oi.x+h.x,i[p+1]=oi.y+h.y,i[p+2]=oi.z+h.z,oi.set(sr[w],sr[w+1],sr[w+2]),d&&oi.applyQuaternion(Qc),s[p]=oi.x*127,s[p+1]=oi.y*127,s[p+2]=oi.z*127,r[p]=y,r[p+1]=S,r[p+2]=m,a[(l+v)*2]=g,a[(l+v)*2+1]=M}for(let v=0;v<6;v++)o[c++]=Dx[b*6+v]-b*4+l;l+=4}}let u=new xt;return u.setAttribute("position",new jt(i,3)),u.setAttribute("normal",new jt(s,3,!0)),u.setAttribute("color",new jt(r,3,!0)),u.setAttribute("lit",new jt(a,2,!0)),u.setIndex(new jt(o,1)),u}function Ux(){let n=new Ut({color:16777215,vertexColors:!0}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{rr(n,t),t.uniforms.uFlash=e,t.vertexShader=`attribute vec2 lit;varying vec2 vLit;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vLit=lit;`),t.fragmentShader=`uniform float uFlash;varying vec2 vLit;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*vLit.x+vec3(uFlash*.5);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLit.y);
#include <opaque_fragment>`)},n}function Fx(n){let e=new Ot({color:16777215,vertexColors:!0,transparent:!0,opacity:n,depthWrite:!1,blending:Jn,blendEquation:pn,blendSrc:Gn,blendDst:bi,blendSrcAlpha:ei,blendDstAlpha:Dn});return e.userData.solid=!1,e.userData.nomark=1,e}var Ti=(n,e,t)=>n+(e-n)*t,jc=(n,e,t)=>Math.max(e,Math.min(t,n)),Jc=n=>n-Math.floor(n),vs=n=>Jc(Math.sin(n*127.1+311.7)*43758.5453),Ox={idle:1,walk:.8,run:.5,jump:.25};function Qf(n,e){let t=new Map,i=new Map,s=[],r=[],a=[],o=[],l=n.inner,c=Ux();s.push(c);let u=(z,X,re)=>{let j=z.get(X);return j||(j=[],z.set(X,j)),j.push(re),re},h=(z,X,re,j,ne,le,me,ce,Pe,Ce,De,xe)=>u(t,z,{w:X,d:re,h:j,c:ne,x:le,y:me,z:ce,g:Pe?1:0,rx:Ce||0,ry:De||0,rz:xe||0}),d=(z,X,re,j,ne,le,me,ce,Pe,Ce,De)=>u(i,z,{w:X,d:re,h:j,c:ne,x:le,y:me,z:ce,g:1,rx:Pe||0,ry:Ce||0,rz:De||0}),x=(z,X)=>{for(let re of X)h(z,...re)},y=(z,X,re,j,ne,le,me)=>{let ce=new Je;return ce.position.set(X||0,re||0,j||0),ce.rotation.set(ne||0,le||0,me||0),z.add(ce),ce};n.part=h,n.clear=(...z)=>z.forEach(X=>t.delete(X)),n.live=r,n.grips=a,n.own=o,n.flow=0,n.foe=void 0;let S=y(n.root,0,0,0);n.aura=S;let m=(z,X,re,j)=>{let ne=j.k||1,le=j.d||1,me=X.length,ce=Math.max(...X.map(Ce=>Ce.length)),Pe=j.back?-1:1;X.forEach((Ce,De)=>{for(let xe=0;xe<Ce.length;){let We=Ce[xe],k=1;for(;Ce[xe+k]===We;)k++;let Oe=re[We];if(Oe!==void 0&&We!==" "){let Te=Array.isArray(Oe)?Oe:[Oe,0];(j.veil?d:h)(z,le,k*ne,ne,Te[0],j.x||0,(j.y||0)+Pe*((ce/2-xe-k/2)*ne),(j.z||0)+(me/2-De-.5)*ne,j.veil?0:Te[1])}xe+=k}})},g=(z,X,re)=>{let j=(le,me)=>Math.abs((le>>16)-(me>>16))+Math.abs((le>>8&255)-(me>>8&255))+Math.abs((le&255)-(me&255))<70,ne=X.seen.length;for(let le=0;le<ne;le++){let me=le*4,ce=n.headCol?n.headCol(X.list[me+3]):X.list[me+3],Pe=(re||[]).some(Ce=>j(ce,Ce))&&X.list[me]>2;u(t,z,{w:X.size,d:X.size,h:X.size,c:ce,x:X.list[me],y:X.list[me+1],z:X.list[me+2],g:Pe?1:0,lit:Lx,f:X.seen[le],rx:0,ry:0,rz:0})}},M=(z,X)=>{let re=X.n||5,j=X.len/re,ne=[],le=y(z,X.x,X.y||0,X.z,X.rx||0,0,0);for(let me=0;me<re;me++){let ce=Ti(X.w,X.w2||X.w,re>1?me/(re-1):0),Pe=X.th||1.4;if(h(le,Pe,ce,j+.5,me%2&&X.c2?X.c2:X.c,0,0,-j/2),X.lin!==void 0&&h(le,.7,ce-1,j+.5,X.lin,Pe/2+.3,0,-j/2),X.wrap)for(let Ce of[1,-1])h(le,X.wrap,1.2,j+.5,X.c,X.wrap/2,Ce*ce/2,-j/2),X.lin!==void 0&&h(le,X.wrap-.4,.6,j+.5,X.lin,X.wrap/2,Ce*(ce/2-.8),-j/2);if(X.folds)for(let Ce=-1;Ce<=1;Ce++)h(le,.5,1.1,j+.5,X.folds,-Pe/2-.15,Ce*ce*.3,-j/2);if(me===re-1&&X.rag)for(let Ce=0,De=Math.max(3,Math.round(ce/3));Ce<De;Ce++){let xe=1.4+vs(Ce*3+ce)*3.2;h(le,Pe,ce/De-.5,xe,X.c,0,-ce/2+(Ce+.5)*ce/De,-j-xe/2+.2)}ne.push(le),me<re-1&&(le=y(le,0,0,-j))}return r.push((me,ce)=>{let Pe=n.flow,Ce=X.sway===void 0?1:X.sway;ne.forEach((De,xe)=>{De.rotation.y=xe?Pe*.1*Ce+Math.sin(ce*(2+5*Pe)-xe*.95)*(.035+.07*Pe)*Ce+(X.curl||0):(X.rest||.06)+Pe*.5*Ce+Math.sin(ce*1.7)*.02,De.rotation.x=Math.sin(ce*1.3-xe*.7)*.02*Ce+(xe?0:X.rx||0)})}),ne},b=z=>{let X=z.n||3,re=z.len/X,j=[],ne=y(l,0,0,z.z);for(let le=0;le<X;le++){let me=(le+.5)/X,ce=Ti(z.a[0],z.b[0],me),Pe=Ti(z.a[1],z.b[1],me);h(ne,ce,Pe,re+.4,z.c,0,0,-re/2);let Ce=Math.max(2,Math.round(Pe/4.6)),De=Math.max(2,Math.round(ce/5));for(let xe of[1,-1]){for(let We=0;We<Ce;We++)z.f!==void 0&&xe>0&&Math.abs(-Pe/2+(We+.5)*Pe/Ce)<z.fw/2||h(ne,.6,Pe/Ce*.42,re+.4,We%2?z.e:z.d,xe*(ce/2+.1),-Pe/2+(We+.5)*Pe/Ce,-re/2);for(let We=0;We<De;We++)h(ne,ce/De*.42,.6,re+.4,We%2?z.d:z.e,-ce/2+(We+.5)*ce/De,xe*(Pe/2+.1),-re/2)}if(z.f!==void 0&&(h(ne,.8,z.fw,re+.4,z.f,ce/2+.2,0,-re/2),z.fe!==void 0))for(let xe of[1,-1])h(ne,1,.9,re+.4,z.fe,ce/2+.25,xe*(z.fw/2+.3),-re/2,z.feg);if(le===X-1&&(z.hem!==void 0&&h(ne,ce+.8,Pe+.8,1.3,z.hem,0,0,-re+.5,z.hemg),z.rag))for(let xe of[1,-1]){let We=Math.round(Pe/2.6),k=Math.round(ce/2.8);for(let Oe=0;Oe<We;Oe++){let Te=.8+vs(Oe*5+xe*3+Pe)*z.rag;h(ne,1.4,Pe/We-.5,Te,Oe%2?z.c:z.d,xe*(ce/2-.6),-Pe/2+(Oe+.5)*Pe/We,-re-Te/2+.2)}for(let Oe=0;Oe<k;Oe++){let Te=.8+vs(Oe*7+xe*5+ce)*z.rag;h(ne,ce/k-.5,1.4,Te,Oe%2?z.d:z.c,-ce/2+(Oe+.5)*ce/k,xe*(Pe/2-.6),-re-Te/2+.2)}}j.push(ne),le<X-1&&(ne=y(ne,0,0,-re))}return r.push((le,me)=>{let ce=n.flow,Pe=Math.abs(n.legL.rotation.y);j.forEach((Ce,De)=>{Ce.rotation.y=ce*.07+Math.sin(me*(1.6+4*ce)-De*.8)*(.012+.03*ce),Ce.rotation.x=Math.sin(me*1.2-De*.6)*.012+n.legL.rotation.y*.04,Ce.scale.x=1+(De+1)*Pe*.05})}),j},v=(z,X,re={})=>{let j=re.w||7.4;h(z,j*.82,j*.82,5,X,0,0,-7.6),h(z,j,j,3.6,X,0,0,-10.8),h(z,j+.3,j+.3,.9,re.e===void 0?X:re.e,0,0,-12.4,re.g),h(z,j-1.6,j-1.6,.6,re.in===void 0?789008:re.in,0,0,-12.7)},w=(z,X,re,j={})=>{n.clear(z),h(z,j.w||4.4,j.w||4.4,j.l||12,X,0,0,-(j.l||12)/2),h(z,4,4,3.2,re,0,0,-13.5),h(z,1.5,1.5,2.2,re,2.2,0,-12.8)},p=(z,X,re={})=>{let j=n.head;for(let ne of[1,-1])h(j,13.5,1.3,16,z,1.6,ne*10.9,7.4),h(j,2.2,2,15,X,8.8,ne*10,6.2,re.g);h(j,2.2,18,2.2,X,9.8,0,14.4,re.g),h(j,17,19,3,z,-1.6,0,20.2),h(j,10,12,2.6,z,-4,0,22.6),re.flat||(h(j,6,7,3,z,-7.6,0,24),h(j,5,5,3.4,re.d===void 0?z:re.d,-11.4,0,22.6),h(j,3.6,3.6,3.4,re.d===void 0?z:re.d,-14,0,19.6))},f=(z,X,re,j,ne=1,le=1381918,me=0)=>{h(z,4.4*ne,4.6*ne,3.6*ne,14999496,X,re,j),h(z,3.6*ne,3.4*ne,1.5*ne,13420202,X+.3*ne,re,j-2.4*ne);for(let ce of[-1,1])h(z,.6*ne,1.3*ne,1.4*ne,le,X+2.1*ne,re+ce*1.1*ne,j-.1*ne,me);h(z,.5*ne,.7*ne,.7*ne,2762788,X+2.1*ne,re,j-1.3*ne);for(let ce of[-1,0,1])h(z,.4*ne,.35*ne,1.1*ne,4867642,X+2.05*ne,re+ce*.9*ne,j-2.6*ne)},_=(z,X,re,j={})=>{let ne=qf(new Ot({color:16777215}));s.push(ne);let le=new Pn(ea,ne,X),me=new bt,ce={x:0,y:0,z:0,s:1,c:16777215};Ms.setHex(16777215);for(let Pe=0;Pe<X;Pe++)le.setColorAt(Pe,Ms);return le.frustumCulled=!1,z.add(le),(n.vmeshes||(n.vmeshes=[])).push(le),le.userData.motes=1,r.push((Pe,Ce)=>{for(let De=0;De<X;De++)ce.sx=ce.sy=ce.sz=0,re(De,Ce,ce,Pe),me.position.set(ce.x,ce.y,ce.z),me.scale.set(ce.sx||ce.s||1e-4,ce.sy||ce.s||1e-4,ce.sz||ce.s||1e-4),me.updateMatrix(),le.setMatrixAt(De,me.matrix),le.setColorAt(De,Ms.setHex(ce.c));le.instanceMatrix.needsUpdate=!0,le.instanceColor.needsUpdate=!0}),le},A=(z,X,re,j,ne={})=>{let le=ne.n||12,me=ne.r||2,ce=ne.h||9,Pe=ne.s||2.6,Ce=ne.cols||[16762968,16751152,16737308,12595224],De=ne.sp||1.7;return _(z,le,(xe,We,k)=>{let Oe=Jc(We*De+xe/le+vs(xe)*.2),Te=xe*2.4+We*2,ht=me*(1-Oe)*(.5+vs(xe+9)*.7);k.x=X+Math.cos(Te)*ht+(ne.dx||0)*Oe*ce,k.y=re+Math.sin(Te)*ht+(ne.dy||0)*Oe*ce,k.z=j+Oe*ce,k.s=Pe*(1-Oe*.85)*(.6+vs(xe+4)*.6),k.c=Ce[Math.min(Ce.length-1,Math.floor(Oe*Ce.length))]})},E=(z,X,re)=>{let j=qf(re?new Ot({color:X}):new Ut({color:X}));s.push(j);let ne=new Pn(ea,j,z),le=new bt,me=new V,ce=new V(0,0,1);ne.frustumCulled=!1,n.root.add(ne),(n.vmeshes||(n.vmeshes=[])).push(ne);for(let Pe=0;Pe<z;Pe++)le.scale.setScalar(1e-4),le.updateMatrix(),ne.setMatrixAt(Pe,le.matrix);return{m:ne,set(Pe,Ce,De,xe){me.subVectors(De,Ce);let We=me.length()||1e-4;le.position.addVectors(Ce,De).multiplyScalar(.5),le.quaternion.setFromUnitVectors(ce,me.divideScalar(We)),le.scale.set(xe,xe,We),le.updateMatrix(),ne.setMatrixAt(Pe,le.matrix),ne.instanceMatrix.needsUpdate=!0}}},T=(z,X,re,j,ne=new V)=>{for(ne.set(X,re,j);z&&z!==n.root;)z.updateMatrix(),ne.applyMatrix4(z.matrix),z=z.parent;return ne},I={along:new Mt().setFromEuler(new fn(0,Math.PI,0)),blade:new Mt,scythe:new Mt(Math.SQRT1_2,Math.SQRT1_2,0,0),keep:null},U=(z,X={})=>{let re=y(z,X.x===void 0?1:X.x,X.y||0,X.z===void 0?-13.6:X.z),j=new Mt().setFromEuler(new fn(...X.carry||[0,0,0]));return a.push({G:re,a:z,c:j,o:X,k:0,s:I[X.strike||"along"]}),re},P=(z,X)=>{n.stance={L:z,R:X}},N=new Mt,L=new Mt,O=new Mt,H=new Mt,F=new V,Y=new V,$=new V,ue=z=>{F.set(z.o.x===void 0?1:z.o.x,z.o.y||0,z.o.z===void 0?-13.6:z.o.z),T(z.a,F.x,F.y,F.z,Y),O.copy(z.a.quaternion);for(let ne=z.a.parent;ne&&ne!==n.root;ne=ne.parent)O.premultiply(ne.quaternion);F.set(0,0,z.o.strike==="blade"?-1:1).applyQuaternion(N).applyQuaternion(O);let X=(2.4-Y.z)/z.o.reach;if(F.z>=X||X>=.98)return;let re=Math.hypot(F.x,F.y),j=Math.sqrt(1-X*X);re<.05?$.set(j,0,X):$.set(F.x/re*j,F.y/re*j,X),H.setFromUnitVectors(F,$),N.premultiply(O),N.premultiply(H),N.premultiply(O.invert())},he=Hf[e.replace(/-$/,"")],W=new Array(Jr).fill(0),ee=new Array(Jr).fill(0),ye=new Mt,Ue=new Mt,pe=new Mt;n.mv=0,n.wk=0,n.gather=0,n.burst=0;let Ve=(z,X)=>{z.quaternion.slerp(X,n.mv)},pt=(z,X,re,j,ne)=>{let le=z.act,me=z.u||0;le===void 0&&(z.anim==="attack"?(le=(z.q||0)<.2?"wind":"hit",me=le==="wind"?1:((z.q||0)-.2)/.8):z.anim==="cast"&&(le="cast")),(ne||!he)&&(le=null);let ce=le==="hit",Pe=le?Wf(he,le,me,X,ee):0;if(he&&he.swap&&(z.n||0)%2===1&&(le==="wind"||le==="hit")){for(let Te=0;Te<3;Te++){let ht=ee[Te],_e=ee[3+Te];ee[Te]=Te===1?_e:-_e,ee[3+Te]=Te===1?ht:-ht}ee[9]*=-1;let Oe=ee[13];ee[13]=ee[14],ee[14]=Oe,ee[16]*=-1}if(Pe)if(j||n.mv<.03)for(let Oe=0;Oe<Jr;Oe++)W[Oe]=ee[Oe];else{let Oe=re(ce?48:15);for(let Te=0;Te<Jr;Te++)W[Te]+=(ee[Te]-W[Te])*Oe}n.mv=j?Pe:n.mv+(Pe-n.mv)*re(Pe?ce?40:15:8),n.mv<.004&&(n.mv=0),n.gather=j?le==="wind"?me:0:n.gather+((le==="wind"?Math.min(1,me*1.4):0)-n.gather)*re(le==="wind"?12:30),n.burst=le==="hit"&&!ne?Math.sin(Math.min(1,me/ai.rest)*Math.PI):0;let De=n.mv;if(n.inner.position.x=W[12]*De,n.armL.position.x=W[14]*De,n.legL.rotation.z=n.legR.rotation.z=0,!De)return null;n.inner.rotation.z=Ti(n.inner.rotation.z,W[9],De),n.body.rotation.y+=W[10]*De,n.inner.position.z+=W[11]*De,n.armR.position.x+=W[13]*De,n.head.rotation.y+=W[15]*De,n.head.rotation.z=Ti(n.head.rotation.z,-W[9]*.8,De);let xe=-W[9]*.7*De,We=W[16]*De*(z.moving?.3:1);if(n.legL.rotation.z=n.legR.rotation.z=xe,n.legL.rotation.y-=We,n.legR.rotation.y+=We,he.spin&&le==="hit"&&!z.still){let Oe=jc(me/.5,0,1),Te=(1-(1-Oe)*(1-Oe))*Math.PI*2;n.inner.rotation.z+=Te,n.head.rotation.z*=1-Math.sin(Oe*Math.PI)}ir(pe,W[0],W[1],W[2]),Ve(n.armR,pe),ir(ye,W[6],W[7],W[8]);let k=le==="wind"?he.two[0]:le==="hit"?he.two[me<ai.land?0:1]:le==="cast"?he.twoCast:n.lastTwo;if(n.lastTwo=k,k!==void 0&&le!=="stun"&&le!=="scared"){let Oe=a.find(ht=>ht.a===n.armR);F.set(Oe&&Oe.o.x!==void 0?Oe.o.x:1,0,Oe&&Oe.o.z!==void 0?Oe.o.z:-13.6).applyQuaternion(n.armR.quaternion).add(n.armR.position),Y.set(0,0,-k).applyQuaternion(ye).add(F).sub(n.armL.position);let Te=Math.hypot(Y.x,Y.y);n.armL.position.x+=jc(Y.length()-13.6,-3,5)*De*Y.x/(Y.length()||1),ir(pe,Math.atan2(Y.y,Y.x),Math.atan2(Y.z,Te),0)}else ir(pe,W[3],W[4],W[5]);return Ve(n.armL,pe),ir(Ue,W[3],W[4],W[5]),le};return n.tick=(z,X)=>{let re=n.lt===void 0,j=re?1:jc(X-n.lt,0,.1);n.lt=X;let ne=z.still?0:X,le=xe=>1-Math.exp(-j*xe),me=!!(z.dead||z.dash>=0);(!!z.foe!==n.foe||n.foeW!==n.wpnG)&&(n.foe=!!z.foe,n.foeW=n.wpnG,eh(n,n.foe)),n.flow+=((z.moving&&!z.dead?z.anim==="run"||z.sprint?1:.55:z.dash>=0?.8:0)-n.flow)*le(5);let ce=z.moving&&!me&&!(z.jump>=0)&&z.anim!=="hit"?1:0;n.wk=re?ce:n.wk+(ce-n.wk)*le(9);let Pe=me?0:Ox[z.anim]||0;if(n.sw=re?Pe:(n.sw||0)+(Pe-(n.sw||0))*le(11),n.stance)for(let[xe,We]of[[n.armL,n.stance.L],[n.armR,n.stance.R]]){let k=xe.rotation;k.set(Ti(k.x,We[0],n.sw),Ti(k.y,We[1]+k.y*.3,n.sw),Ti(0,We[2]||0,n.sw))}he&&!me&&Xf[he.gait](n,n.wk,z.ph!==void 0?z.ph:(z.walk||0)/4*Math.PI*2,ne),z.foe&&z.hit>0&&!me&&(n.body.rotation.y-=Math.min(.2,z.hit)*1.1),pt(z,ne,le,re,me);let Ce=!he&&!me&&(z.anim==="attack"||z.anim==="charge"||z.anim==="beam"||z.atk&&!z.anim),De=(z.anim==="charge"||z.anim==="beam")&&!z.act;for(let xe of a){let We=he&&!me&&!De,k=!!(me||(he?De:Ce)&&!(xe.o.calm&&(z.mk==="cast"||!z.mk))&&!(xe.o.late&&(z.q||0)<xe.o.late));if(xe.k=re?+k:xe.k+((k?1:0)-xe.k)*le(16),N.copy(xe.c),xe.o.hang){let Oe=Math.sin(ne*2.1)*.1+n.flow*Math.sin(ne*9)*.14-n.burst*.5;N.multiply(L.setFromEuler($f.set(Math.sin(ne*1.6)*.12,Oe,0)))}(xe.o.up||xe.o.hang)&&(L.copy(xe.a.quaternion).invert(),N.premultiply(L)),xe.s&&N.slerp(xe.s,xe.k),We&&n.mv&&xe.s&&!xe.o.hang&&!(z.act==="stun"||z.act==="scared")&&(L.copy(xe.a.quaternion).invert().multiply(xe.a===n.armR?ye:Ue),L.multiply(xe.s),N.slerp(L,n.mv)),xe.o.reach&&(xe.k>.01||n.mv>.01)&&!me&&ue(xe),xe.G.quaternion.copy(N),We&&he.throws&&xe.a===n.armR&&z.act==="hit"&&xe.G.visible&&(xe.G.visible=(z.u||0)<ai.land||(z.u||0)>.85)}S.visible=!z.dead;for(let xe of r)xe(z,ne)},n.join=()=>{let z=0,X=(j,ne,le)=>j.forEach((me,ce)=>{let Pe=e+"|"+ne+z++,Ce=Zf.get(Pe);Ce||(Ce=Nx(me,n.tone),Zf.set(Pe,Ce));let De=new lt(Ce,le);De.castShadow=ne==="s",ce.add(De)});if(X(t,"s",c),i.size){let j=Fx(n.veilO||.62);s.push(j),X(i,"v",j)}(n.vmats||(n.vmats=[])).push(c),n.boxes=0,t.forEach(j=>{n.boxes+=j.length}),t.clear(),i.clear();let re=n.dispose;n.dispose=()=>{re(),s.forEach(j=>j.dispose())}},{M:n,p:h,A:x,g:y,I:l,get H(){return n.head},get L(){return n.armL},get R(){return n.armR},aura:S,live:r,veil:d,pix:m,hull:g,cape:M,robe:b,sleeve:v,arm:w,hood:p,skull:f,motes:_,flame:A,ropes:E,at:T,grip:U,stance:P,own:(...z)=>o.push(...z),eyes:(...z)=>{n.eyeCols=z},lerp:Ti,fr:Jc,rnd:vs,v3:(z,X,re)=>new V(z,X,re)}}var Xn=(n,e,t={})=>{let i=t.d||10,s=t.w||13.5;n.p(n.I,i,s,t.h||16,e,0,0,t.z||21)},Ss=(n,e,t,i={})=>{let{p:s,I:r,rnd:a}=n,o=i.w||20,l=i.q||12.6;if(s(r,l,o,4.6,e,0,0,27.2),s(r,l+1.2,o+1.6,1.3,t,0,0,24.8),i.rag)for(let c of[1,-1]){for(let u=0,h=Math.round(o/2.5);u<h;u++){let d=1+a(u*3+c)*i.rag;s(r,1.4,o/h-.4,d,u%2?e:t,c*(l/2+.1),-o/2+(u+.5)*o/h,24.4-d/2)}for(let u=0;u<4;u++){let h=1+a(u*9+c)*i.rag;s(r,2.4,1.4,h,u%2?t:e,-l/2+2+u*2.9,c*(o/2+.3),24.4-h/2)}}},An=(n,e,t=14.4,i={})=>{let{p:s,I:r}=n,a=i.w||14.4,o=i.d||10.9;s(r,o,a,2.2,e,0,0,t),i.buckle!==void 0&&(s(r,1,3.6,3,i.buckle,o/2+.3,0,t),s(r,1.1,1.8,1.4,e,o/2+.45,0,t))},th=(n,e,t,i={})=>{for(let s of[n.M.legL,n.M.legR])n.p(s,6.6,6,i.h||4.6,e,.2,0,-8.6),n.p(s,8.4,6.6,3,e,1.1,0,-11.6),n.p(s,8.8,7,.9,t,1.1,0,-12.8),n.p(s,7,6.4,1.1,t,.2,0,-6.6)},ln=(n,e)=>{e(n.M.legL,1),e(n.M.legR,-1)},Vt=(n,e)=>{e(n.L,1),e(n.R,-1)},nh=(n,e,t,i,s,r,a,o,l)=>{for(let[c,u]of[[1,.42],[.92,.7],[.72,.92],[.42,1]])n.p(e,i,t*2*c,t*2*u,s,r,a,o,l)},qi=(n,e,t,i,s,r,a,o)=>{for(let[l,c,u]of[[1,.62,.62],[.62,1,.62],[.62,.62,1],[.85,.85,.5],[.85,.5,.85],[.5,.85,.85]])n.p(e,t*2*l,t*2*c,t*2*u,i,s,r,a,o)},cl=(n,e,t,i,s,r,a,o,l,c)=>{n.p(e,t,t,i*.55,s,a,o,l),n.p(e,t*.55,t*1.04,i*.5,r,a+t*.26,o,l,c),n.p(e,t*.62,t*.62,i*.28,r,a,o,l+i*.4,c),n.p(e,t*.3,t*.3,i*.2,16777215,a,o,l+i*.58,1),n.p(e,t*.62,t*.62,i*.22,s,a,o,l-i*.36),n.p(e,t*.3,t*.3,i*.16,r,a,o,l-i*.52,c)},jf={Necromancer(n,e){n.tone=[.82,.8];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=2899253,h=1779746,d=4546642,x=3860624,y=12124120,S=5937784;e.eyes(x,y),Xn(e,u),i(r,[[1,3.4,14,h,5.2,0,20.5],[1,1.2,14,d,5.4,2.4,20.5],[1,1.2,14,d,5.4,-2.4,20.5]]),Ss(e,3492159,d,{w:21,rag:2}),e.robe({c:u,d:h,e:d,z:15,len:13.4,a:[11.6,15],b:[16.6,22],n:3,rag:2.4,f:h,fw:4}),An(e,h,15),e.skull(r,7.2,0,25.4,.95),e.skull(r,6.6,0,19.2,.95),e.hood(3029558,4874838,{d:h}),Vt(e,v=>{e.arm(v,u,S),e.sleeve(v,u,{w:8,e:d})}),e.stance([.75,-1],[-.35,-.75]);let m=e.grip(o,{up:1,calm:1,carry:[.06,.05,0]});i(m,[[1.7,1.7,30,8018486,0,0,3],[1.9,1.9,5,6046246,.5,.3,-9],[2.2,2.2,3,9070656,-.4,0,4],[2,2,6,9070656,.4,-.3,17],[3,3,2,6046246,0,0,20]]),e.skull(m,.4,0,25.4,1.7,x,1),i(m,[[3,5.6,1.2,6046246,-1,0,21.4]]),e.flame(m,-.6,0,28.6,{n:16,r:3.6,h:12,s:3.2,cols:[y,8060858,x,1743454]});let g=s(l,0,0,0);e.pix(g,["  GGG  "," GGGGG ","GGGGGGG","G  G  G","GG GGGG","GGG GGG","GGG GG "," GGGGG ","  GGG  ","   GG  ","    G  "],{G:[5959848,1]},{k:1,d:2.4,veil:1});let M=[[3,18,44,1],[-4,24,20,1.1],[5,-22,21,.8]].map(([v,w,p,f])=>{let _=s(l,v,w,p);return e.skull(_,0,0,0,f,x,1),{q:_,x:v,y:w,z:p}}),b=e.v3(0,0,0);c.push((v,w)=>{e.at(a,2,0,-20,b),g.position.set(b.x+1+n.burst*16,b.y+1,b.z+13+Math.sin(w*2.3)*1.2-n.burst*6),g.rotation.z=Math.sin(w*1.3)*.25,g.scale.setScalar(1+n.gather*.25+n.burst*.4),M.forEach((p,f)=>{p.q.position.set(p.x+Math.sin(w*.9+f*2)*2+n.burst*(18+f*6),(p.y+Math.cos(w*.7+f*2)*2)*(1-n.burst*.45),p.z+Math.sin(w*1.7+f*2.1)*2+(34-p.z)*n.burst*.5),p.q.rotation.z=Math.sin(w*.8+f)*.5})})},"Blood Reaper"(n,e){n.tone=[.64,.6];let{p:t,A:i,g:s,I:r,L:a,R:o}=e,l=9080730,c=6054252,u=3356223,h=9314091,d=6231840;e.eyes(16724016);for(let[M,b]of[[a,10.4],[o,-10.4]])M.position.y=b;i(r,[[10,14.5,15,u,0,0,21],[2,12.6,7.4,l,5.4,0,24.6],[2.4,1,7.4,c,5.5,0,24.6],[2.2,5,1,11844292,5.6,3.2,27],[2.2,5,1,11844292,5.6,-3.2,27]]);for(let M=0;M<3;M++)i(r,[[1.8,10-M*1.2,1.9,M%2?c:l,5.2,0,19.8-M*2.1]]);i(r,[[1.6,13,9,c,-5.4,0,24],[1.8,1.2,9,l,-5.6,0,24]]),An(e,4862494,14,{w:15.4,buckle:l}),Ss(e,h,d,{w:18,q:13}),i(r,[[6,11,3,h,4.5,0,29.2]]);let x=s(r,6.4,0,13);i(x,[[1,7,5,h,0,0,-2.6],[1,6,5,h,0,0,-7],[1,2,3,d,0,2,-10],[1,2.4,2,h,0,-1.6,-9.8],[1.2,1.2,9,d,.1,0,-4.6]]);let y=s(r,-6.2,0,13);i(y,[[1,8,6,h,0,0,-3],[1,7,4,d,0,0,-7.6]]),e.live.push((M,b)=>{let v=n.legL.rotation.y;x.rotation.y=-Math.abs(v)*.7-.04,y.rotation.y=Math.abs(v)*.7+n.flow*.2+Math.sin(b*2)*.03}),ln(e,M=>i(M,[[7,6.4,5,l,.2,0,-2.6],[7.4,6.8,1,c,.2,0,-5],[8,5,3.6,l,.6,0,-6.6],[6.8,6.2,4,c,.2,0,-9.2],[9,6.8,3,l,1.2,0,-11.6],[9.2,3,1.2,c,1.4,0,-10.4]])),Vt(e,(M,b)=>{e.arm(M,u,c,{w:5}),i(M,[[6.2,6.2,4.6,l,0,0,-8.6],[6.6,6.6,1,c,0,0,-6.6],[6.6,6.6,1,c,0,0,-10.8],[4.8,4.8,3.4,l,0,0,-13.4]])}),i(a,[[10,10,5,l,0,1.4,0],[10.6,10.6,1.4,c,0,1.4,-2.6],[7,7,2,11844292,0,1.6,3],[3,3,3,l,0,2.4,5],[1.8,1.8,3,13685980,0,2.8,7.6],[2,5,2,l,0,7,.6],[1.2,3,1.2,13685980,0,9.6,.8],[5,2,2,l,5.6,1.4,.6]]),i(o,[[8.6,8.6,4.6,l,0,-1,0],[9,9,1.2,c,0,-1,-2.4],[6,6,1.6,11844292,0,-1.2,2.6]]),e.hood(h,11020854,{d}),e.pix(n.head,["  MMM  "," MMMMM "," MBMBM ","  MMM  "],{M:6975612,B:u},{x:9.6,z:2.4,k:1.7,d:1.4}),e.stance([.1,-.72,0],[-.1,-1.05,0]);let S=e.grip(o,{up:1,strike:"scythe",late:.2,carry:[1.02,0,-.16],x:2});i(S,[[1.9,1.9,44,8018488,0,0,-5],[2.4,2.4,3,4862494,0,0,-26],[2.6,2.6,4,u,0,0,15.6],[3.4,3.4,2,l,0,0,18.4]]);let m=18,g=3;for(let M=0;M<=22;M++){let b=-1.62+M*.1190909090909091,v=1-Math.pow(Math.abs(b+.1)/1.75,1.7),w=1.2+4.8*Math.max(0,v),p=Math.sin(b)*m,f=g+Math.cos(b)*m,_=(w-1)/2;t(S,1.7,2.7,w,M%5?4869463:3948360,0,p*(1-_/m),g+(f-g)*(1-_/m),0,-b),t(S,1.9,2.7,1,13159894,0,p*(1+.5/m),g+(f-g)*(1+.5/m),0,-b),t(S,1.8,2.7,.8,16726600,0,p*(1-(w-.2)/m),g+(f-g)*(1-(w-.2)/m),1,-b)}},"Toxin Alchemist"(n,e){n.tone=[.85,.8];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c}=e,u=6054724,h=4475442,d=7370842,x=4911216,y=11599808;e.eyes(3852378,7331978),Xn(e,5919808),i(r,[[1,13.6,1.2,4670002,4.6,0,24],[1,1,12,4670002,5.1,0,21]]),An(e,6965806,14.6,{buckle:12106948});for(let g=0;g<6;g++)t(r,1.2,2.8,3,6965806,5.5,-5+g*2,27-g*2.1,0,.8);i(r,[[1.4,2,3,x,6.2,-2.6,25,1],[1.4,2,1,14210240,6.2,-2.6,27],[1.4,2,3,11591744,6.2,.8,21.4,1],[1.4,2,1,14210240,6.2,.8,23.4],[3,4,4,6965806,4.6,5.4,12.6],[3.2,4.2,1.4,9069632,4.6,5.4,14.4],[3,3,4.4,x,5.2,-5,12.4,1],[3.2,3.2,1,4862494,5.2,-5,13],[2,2,1.4,14210240,5.2,-5,15.2]]),Ss(e,u,h,{w:20,q:12.4,rag:1.6}),i(r,[[4,6,4,14209208,3.6,7,26.4],[5,16,3.6,d,2.6,0,29.4]]),e.cape(r,{x:-7.4,z:26,len:20,w:19,w2:23,c:u,c2:5659968,lin:h,folds:h,n:5,wrap:4,rag:1});for(let g of[1,-1])i(r,[[5,5,13,10135200,-11,g*3.6,24],[5.3,5.3,1.2,6976622,-11,g*3.6,27],[5.3,5.3,1.2,6976622,-11,g*3.6,20],[3.4,3.4,2,6976622,-11,g*3.6,31.4],[1.4,1.4,2,14263872,-11,g*3.6,33.2],[.8,2,6,x,-13.6,g*3.6,23.6,1]]);i(r,[[2,14,2,3817018,-9,0,30]]),ln(e,g=>i(g,[[6,5.6,5,6182980,0,0,-3],[6.4,5.8,1.4,4867382,0,0,-6]])),th(e,6965806,4862494),Vt(e,g=>{e.arm(g,5919808,6965806),i(g,[[5.2,5.2,1.6,4862494,0,0,-9],[4.8,4.8,3,6965806,0,0,-11.2]])}),i(a,[[3,6,5,4146239,10.4,0,3.4],[2,4.4,4,6975594,12.2,0,3.2],[.8,2.8,.8,2764330,13.3,0,4.2],[.8,2.8,.8,2764330,13.3,0,2.6]]);for(let g of[1,-1])i(a,[[4.4,4.4,4,5659734,10.6,g*5.4,1.8],[1,3.4,3.2,9081482,13,g*5.4,1.8],[2,5.4,5.4,3422260,9.8,g*4.4,7.4],[1.4,3.8,3.8,x,10.9,g*4.4,7.4,1],[1,1,1.4,15794164,11.4,g*4.4+.9,8.6,1],[14,1.2,2,4862494,2,g*10.2,7.4]]);e.stance([.35,-.95],[-.4,-.75]);let S=e.grip(l,{up:1,x:2,z:-15.4,strike:"blade"});i(S,[[2.2,2.2,3.6,14217432,0,0,0],[3,3,1,13166792,0,0,1.6],[2,2,1.2,10123850,0,0,2.6],[6.6,6.6,6.2,3124812,0,0,-5,1],[7.8,5,4.2,x,0,0,-5.2,1],[5,7.8,4.2,x,0,0,-5.2,1],[5.2,5.2,1.2,y,0,0,-2,1],[1,1.8,2.2,15794164,3.8,1.2,-3.8,1]]),e.motes(S,7,(g,M,b)=>{let v=e.fr(M*.8+g/7);b.x=Math.sin(g*2.4+M)*1.2,b.y=Math.cos(g*2.4+M)*1.2,b.z=3+v*11,b.s=1.5*(1-v)+.3,b.c=g%2?x:y});let m=s(o,2,0,-17);qi(e,m,3.2,3820080,0,0,0),i(m,[[1.6,1.6,1.4,9083504,0,0,3.4],[.8,.8,2,14207120,.4,0,4.8],[1,1,1,10137722,2.6,1,1.4]]),e.motes(m,5,(g,M,b)=>{let v=e.fr(M*3+g/5);b.x=.4+Math.sin(g*2.4)*3*v,b.y=Math.cos(g*2.4)*3*v,b.z=6+v*2.5,b.s=1.1*(1-v),b.c=g%2?16769152:10157936})},"Soul Stealer"(n,e){n.tone=[.75,.72];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=5784422,h=3812167,d=7691400,x=12615935,y=15784191,S=11045512;e.eyes(13664511,13138687),Xn(e,u),i(r,[[1,2.2,10,h,5.2,1.6,21],[1,2,8,d,5.2,-3,22]]),Ss(e,6574202,h,{w:21,rag:4.6}),e.robe({c:u,d:h,e:d,z:14.4,len:9.6,a:[11.4,15],b:[14.6,19],n:2,rag:5}),An(e,11047786,15),i(r,[[1.4,1.8,6.6,11047786,6.4,-2.4,11.4],[1.6,2.4,1.6,9074256,6.4,-2.4,8],[4.4,4.6,5,11045978,4.6,6.4,11.6],[4.8,5,1.4,13151352,4.6,6.4,13.6],[1,1.4,1.4,6968372,7,6.4,12]]),ln(e,p=>i(p,[[6,5.4,6,h,0,0,-4],[5.2,4.8,3,S,0,0,-8.6],[8,6.2,3,6966336,1,0,-11.6]])),e.hood(u,d,{d:h}),Vt(e,(p,f)=>{e.arm(p,u,S,{l:9}),i(p,[[7,7,4,u,0,0,-6.6],[4,4,3,S,0,0,-10.6]]);for(let _=0;_<4;_++)i(p,[[1.8,1.2,2+e.rnd(_+f)*2.6,_%2?u:h,-2.6+_*1.8,f*3.2,-9.6],[1.2,1.8,2+e.rnd(_*3+f)*2.4,_%2?h:u,_%2?3.2:-3.2,-2.6+_*1.8,-9.6]])}),e.stance([.22,-.18],[-.5,-1.42]);let m=e.grip(o,{hang:1,strike:"blade",x:1,z:-14.6}),g=3947082,M=6052464;for(let p=0;p<4;p++)i(m,[[p%2?.8:2,p%2?2:.8,2,9078936,0,0,-1.4-p*1.8]]);i(m,[[3.4,3.4,1.4,M,0,0,-9],[6.4,6.4,1.6,g,0,0,-10.4],[8.2,8.2,1.4,M,0,0,-11.8],[8.2,8.2,1.4,M,0,0,-20.6],[6,6,1.4,g,0,0,-21.8],[2,2,1.4,M,0,0,-23],[4.6,4.6,7,x,0,0,-16.2,1],[3,3,5,y,0,0,-16.2,1]]);for(let[p,f]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(m,1.1,1.1,8,g,p*3.4,f*3.4,-16.2);e.motes(m,8,(p,f,_)=>{let A=f*2.2+p*.8,E=e.fr(f*.5+p/8);_.x=Math.cos(A)*(4+E*3),_.y=Math.sin(A)*(4+E*3),_.z=-19+E*14,_.s=1.5*(1-E)+.3,_.c=p%2?x:y});let b=["  GGGG  "," GGGGGG ","GGDGGDGG","GGDGGDGG","GGGGGGGG","GGGDDGGG","GGGDDGGG"," GGGGGG "," GGGGGGG","  GGGGGG","   GGGGG","    GGG ","     GG ","      G "],v=[[2,24,36,1],[-9,-15,52,1],[4,-25,10,.72]].map(([p,f,_,A],E)=>{let T=s(l,p,f,_);return e.pix(T,b,{G:[E%2?11571440:10514656,1],D:[3807836,1]},{k:A,d:2.6*A,veil:1}),{q:T,x:p,y:f,z:_}});n.veilO=.78;let w=e.v3(0,0,0);c.push((p,f)=>v.forEach((_,A)=>{let E=f*.8+A*2.1,T=n.gather*.55,I=n.burst;A||e.at(o,1,0,-26,w),_.q.position.set(e.lerp(_.x+Math.sin(E)*3,w.x,T)+I*(26+A*7),e.lerp(_.y+Math.cos(E*.8)*3,w.y,T)*(1-I*.5),e.lerp(_.z+Math.sin(E*1.6)*2.6,w.z,T)+(30-_.z)*I*.5),_.q.rotation.set(Math.sin(E)*.14,0,Math.sin(E*.7)*.45)}))},"Shadow Monarch"(n,e){n.headCol=M=>{let b=M>>16,v=M>>8&255,w=M&255,p=(b+v+w)/3;return Math.max(b,v,w)-Math.min(b,v,w)<26&&p>46&&p<182?p>150?7106170:p>120?3421503:2368814:M};let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=2105644,h=3027006,d=11542058,x=8262688,y=15251514;e.eyes(13639728,16732256),Xn(e,u),i(r,[[1.2,5.6,12.6,d,5.1,0,20.6],[1.3,.8,12.6,x,5.3,0,20.6],[1.5,4,3.6,15789284,5.4,0,28],[1.7,2.4,2.2,14209224,5.6,0,25.8],[1.4,2,13,h,5.3,3.8,21],[1.4,2,13,h,5.3,-3.8,21]]);for(let M=0;M<4;M++)t(r,.8,1,1,y,6.1,1.4,24-M*2.6);i(r,[[1.4,11,1.2,y,6,0,30],[1.8,2.6,2.6,y,6.6,0,29.6],[.6,1.4,1.4,13639728,7.6,0,29.6,1]]),ln(e,M=>i(M,[[6,5.4,9,2500660,0,0,-5],[8.4,6.2,3,1052696,1.2,0,-11.6],[2,5,1,3816522,4.6,0,-10.4]]));for(let M of[1,-1]){let b=s(r,-1,M*10,29,M*-.42,0,M*-.22);i(b,[[12,1.5,9,u,0,0,3.4],[10.6,.8,8,d,.4,M*-1.1,3.6],[6,1.5,4,u,-2.6,0,9],[5,.8,3.4,d,-2.4,M*-1.1,8.8],[2,1.8,3,u,5.4,0,6.6]])}i(r,[[1.5,20,9,u,-10.2,0,33],[.8,18.6,8,d,-9.2,0,33]]),e.cape(r,{x:-8.4,z:30,len:27,w:22,w2:31,c:u,c2:1842471,lin:d,folds:1316125,n:6,wrap:6,rag:.8,rest:.05}),Vt(e,M=>{e.arm(M,u,15789284),i(M,[[5,5,1.4,15789284,0,0,-11.4],[4.8,4.8,1,h,0,0,-10],[.8,1,1,y,2.6,0,-10]])}),e.stance([.45,-1],[-.2,-.35]);let S=e.grip(l,{x:2,carry:[-1.12,-.36,0],strike:"blade",reach:33}),m=2892352,g=4864112;i(S,[[1.9,1.9,6,3811920,0,0,2],[2.6,2.6,1.8,g,0,0,5.6],[2.2,9,1.6,g,0,0,-1.6],[2,2,3,g,0,4.4,-3],[2,2,3,g,0,-4.4,-3],[1.5,4,25,m,0,0,-15],[1.7,1,24,11029232,0,.2,-14.6,1],[1.5,3,3.4,m,0,0,-29],[1.5,1.6,3,g,0,0,-32],[1.5,2,2,m,0,2.6,-9],[1.5,2,2,m,0,-2.6,-14],[1.5,2,2,m,0,2.6,-20],[1.3,.7,25,8022184,.1,-2,-15]]);{let M=[[0,0],[16,24],[44,37],[64,13],[54,-8],[46,-2],[38,-16],[28,-8],[18,-20],[10,-10]],b=.72,v=1.9,w=22,p=(A,E)=>{let T=!1;for(let I=0,U=9;I<10;U=I++){let[P,N]=M[I],[L,O]=M[U];N>E!=O>E&&A<(L-P)*(E-N)/(O-N)+P&&(T=!T)}return T},f=(A,E)=>[[44,37],[64,13],[38,-16],[18,-20]].some(([T,I])=>{let U=Math.max(0,Math.min(1,(A*T+E*I)/(T*T+I*I)));return Math.hypot(A-T*U,E-I*U)<2.4}),_=[1,-1].map(A=>{let E=s(r,-9.4,A*3,28),T=s(E,0,A*w,0);for(let I=-15;I<28;I+=v){let U=null,P=()=>{if(!U)return;let N=U.n*v,L=U.y>=w;t(L?T:E,U.c===1?1.7:1,N+.1,v+.1,U.c===1?10099248:I<-2?4657182:3082259,0,A*(U.y+N/2-(L?w:0)),I),U=null};for(let N=1;N<48;N+=v){let L=(N+v/2)/b,O=I/b,H=p(L,O),F=H&&f(L,O)?1:0;U&&(!H||F!==U.c||U.y<w&&N>=w)&&P(),H&&(U?U.n++:U={y:N,n:1,c:F})}P()}return E.visible=!1,{a:E,b:T,s:A}});c.push((A,E)=>_.forEach(T=>{if(T.a.visible=!!A.bat,!A.bat)return;let I=A.still?.2:Math.sin(E*9),U=A.still?0:Math.sin(E*9-.9);T.a.rotation.set(T.s*(.12+I*.42),0,T.s*(.34-I*.12)),T.b.rotation.set(T.s*(-.1+U*.5),0,T.s*.22)}))}e.motes(o,18,(M,b,v)=>{let w=e.fr(b*.7+M/18),p=M*2.4+b*1.6;v.x=3+Math.cos(p)*(1+w*3.4),v.y=Math.sin(p)*(1+w*3.4),v.z=-17.5-w*15,v.s=3.2*(1-w)+.5,v.c=w<.25?10115808:M%3?2759228:4861040})},Puppeteer(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3419188,d=2367272,x=4997192,y=10506456,S=13668607,m=3815492;e.eyes(10506456,12615920),Xn(e,h),i(r,[[1.2,5.4,13,5913644,5.2,0,20],[1.4,3.6,3.4,9058976,5.8,0,27],[1.6,2,2.4,S,6,0,25.2]]);for(let _=0;_<4;_++)t(r,.8,1,1,15245376,6,0,23-_*2.2);for(let _ of[1,-1])i(r,[[1.8,2.6,13,x,5.4,_*4,21],[2,4,3.4,x,5.2,_*4.6,27.6]]);let g=[1,-1].map(_=>{let A=s(r,-1,_*4.4,14,0,0,0);return i(A,[[11,6.4,7,h,-.2,_*.9,-3.2],[9,6.2,5,d,-1.6,_*1,-8.6],[2.2,5,3,h,-5,_*1,-12],[.8,1.4,9,x,5.6,_*-2,-4.4]]),A});u.push((_,A)=>g.forEach((E,T)=>{let I=T?n.legR:n.legL;E.rotation.y=Math.max(-.12,I.rotation.y*.5)+n.flow*.14+Math.sin(A*2+T)*.02})),ln(e,_=>i(_,[[5.9,5.3,9,3159624,0,0,-5],[8.2,6,2.8,1315868,1.2,0,-11.6]])),Vt(e,_=>{e.arm(_,h,15789284),i(_,[[5.4,5.4,2.4,x,0,0,-9.6],[4.6,4.6,1,15789284,0,0,-11.4]])});let M=s(a,-1.4,0,17,.05,-.06,0);i(M,[[26,27,1.8,m,0,0,0],[27,24,1.2,2894388,0,0,-.6],[17,17.6,13,m,0,0,7],[17.6,18.2,3.2,9058976,0,0,2.4],[18.2,18.8,1.2,m,0,0,13.4],[1,3,10,5657702,8.7,4,8]]),e.stance([1.28,-.42],[-1.28,-.42]);let b=8017464,v=[1,-1].map(_=>{let A=e.grip(_>0?o:l,{up:1,x:0,z:-15.4,strike:"keep",carry:[0,0,_*.3]});i(A,[[9,1.2,1.2,b,0,0,-1],[1.2,8,1.2,b,0,0,-1.2],[1.6,1.6,1.6,14263872,0,0,-1]]);let E=s(c,0,0,0),T=s(E,0,0,0),I=2499630;e.pix(T,[" KKKKK ","KKKKKKK","KWKKKWK","KWKKKWK","KKKKKKK","KWKWKWK"," KWWWK "],{K:I,W:[16047359,1]},{k:1.15,d:6.4,x:0,z:13.4}),i(T,[[4,5,6,3420220,0,0,6],[.6,1.4,4,y,2.2,0,6.6,1]]);let U=[[0,3.4,8.4],[0,-3.4,8.4],[0,1.5,3],[0,-1.5,3]].map(([P,N,L],O)=>{let H=s(T,P,N,L);return i(H,[[1.7,1.7,O<2?5.4:4.6,I,0,0,-2.2],[2.2,2.2,1.6,O<2?I:1315868,.3,0,O<2?-5.4:-4.8]]),H});return{s:_,bar:A,q:E,bo:T,li:U}}),w=e.ropes(8,12611839,1),p=e.v3(0,0,0),f=e.v3(0,0,0);u.push((_,A)=>v.forEach((E,T)=>{e.at(E.bar,0,0,-1.6,p);let I=Math.max(1,p.z-31),U=A*2.6+T*1.9;E.q.position.set(p.x+3+n.burst*17,p.y+E.s*1.5*(1-n.burst),I+Math.abs(Math.sin(U))*2.4+n.burst*9),E.q.rotation.z=Math.sin(U*.5)*.4,E.bo.rotation.x=Math.sin(U)*.12,E.li[0].rotation.x=1.5+Math.sin(U)*.7,E.li[1].rotation.x=-1.5+Math.sin(U+1)*.7,E.li[2].rotation.y=Math.sin(U)*.8,E.li[3].rotation.y=-Math.sin(U)*.8,E.q.visible=E.bar.visible,[[0,0,17,0,0],[0,0,9,4,0],[0,0,9,-4,1],[0,0,3,0,2]].forEach((P,N)=>{e.at(E.bar,N===0?4:N===3?-4:0,N===1?3.6:N===2?-3.6:0,-1.6,p),N===0?e.at(E.bo,0,0,17.4,f):N===3?e.at(E.li[2],0,0,-2,f):e.at(E.li[N-1],0,0,-5,f),E.bar.visible?w.set(T*4+N,p,f,.5):w.set(T*4+N,p,p,.01)})}))},"Void Empress"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3420234,d=2367802,x=5393522,y=10123984,S=1578e4;e.eyes(10506456,12615920),i(r,[[8.6,11.4,9,h,0,0,23.4],[7.6,9.4,5,d,0,0,17],[1.2,6,4,S,4,0,27.4],[1.4,9.4,1.2,y,4.2,0,25],[1.2,1,8,y,4.4,0,20.6],[1.2,1.2,6,x,4.2,3,20.6],[1.2,1.2,6,x,4.2,-3,20.6],[8.6,10.4,1.4,y,0,0,14.6]]),e.robe({c:h,d,e:x,z:14.4,len:13.8,a:[9.6,12],b:[20,25],n:4,f:4472418,fw:5,fe:y,hem:6970520});for(let v of[1,-1]){let w=s(r,0,v*7.6,27.6);for(let p=0;p<5;p++)t(w,2.2,1.6,7.4-p*.7,p%2?6977704:5002884,3.4-p*2.2,v*(1.4+p*.2),2.6,0,v*-(.62+p*.08),(p-2)*.16);for(let p=0;p<4;p++)t(w,2,1.4,5,p%2?5002884:8293564,2.6-p*2,v*3.6,1,0,v*-1.05)}Vt(e,v=>{e.arm(v,h,S),i(v,[[4.8,4.8,1,y,0,0,-11.4],[4.7,1.2,9,x,0,0,-6]])});let m=s(a,-.4,0,16.4),g=8027796,M=11054276;i(m,[[20.6,21,2.6,g,0,0,0],[21,21.4,.9,M,0,0,1.2],[1.4,3.4,3.6,13648064,10.6,0,.8,1],[1.6,1.4,1.6,16761076,10.9,0,1.4,1]]);for(let[v,w,p,f]of[[9.6,0,13,2.6],[9,4.8,9.6,2.2],[9,-4.8,9.6,2.2],[7,9,11,2.2],[7,-9,11,2.2],[0,10,8,2.2],[0,-10,8,2.2],[-8,8,9,2.2],[-8,-8,9,2.2],[-10,0,9,2.4]])i(m,[[f,f,p*.55,g,v,w,1.2+p*.27],[f*.66,f*.66,p*.36,M,v*1.02,w*1.02,1.2+p*.7],[f*.36,f*.36,p*.2,15001848,v*1.04,w*1.04,1.2+p*.95]]);e.stance([.62,-1.02],[-.62,-1.02]);let b=[[3,23,38,1],[3,-23,38,1],[6,19,13,.68],[6,-19,13,.68]].map(([v,w,p,f],_)=>{let A=s(c,v,w,p),E=s(A,0,0,0);qi(e,A,4.4*f,459790,0,0,0);for(let T=0;T<16;T++){let I=T*Math.PI/8;t(E,1.4*f,2.6*f,1.6*f,T%4?10113264:14725375,0,Math.cos(I)*6.4*f,Math.sin(I)*6.4*f,1,I+Math.PI/2)}for(let T=0;T<9;T++){let I=T*.7+.3;t(E,1*f,2.2*f,1*f,6961344,0,Math.cos(I)*(8.2+T*.16)*f,Math.sin(I)*(8.2+T*.16)*f,1,I+Math.PI/2)}return e.motes(A,6,(T,I,U)=>{let P=e.fr(I*.6+T/6),N=T*2.1+I*3;U.x=Math.sin(T)*2,U.y=Math.cos(N)*11*f*(1-P),U.z=Math.sin(N)*11*f*(1-P),U.s=1.5*f*(1-P)+.3,U.c=T%2?13144319:9064672}),{q:A,r:E,x:v,y:w,z:p}});u.push((v,w)=>{let p=v.atk||v.anim==="cast"?1.25:1;b.forEach((f,_)=>{let A=Math.max(n.gather*.8,n.burst*.9);f.q.position.set(e.lerp(f.x,20,A)+n.burst*16,e.lerp(f.y*(.96+.04*p),f.y*.62,A),e.lerp(f.z+Math.sin(w*1.4+_*1.6)*1.8,_<2?30:17,A)),f.q.scale.setScalar(p+Math.sin(w*3+_)*.04+n.burst*.25),f.r.rotation.x=w*(_%2?2.2:-2.2)})})},"Plague Doctor"(n,e){n.tone=[.9,.9];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=4604728,h=3157542,d=6183498,x=14997684,y=3486510,S=4911216;e.eyes(3852378,7399568),Xn(e,u),i(r,[[1,1.2,13,h,5.2,0,21]]);for(let b=0;b<3;b++)t(r,.8,1.2,1.2,11046992,5.8,1.8,22-b*3);Ss(e,u,h,{w:21,q:13.4}),i(r,[[11,17,3,d,0,0,29.6],[14,22,1.2,d,0,0,23.8]]),An(e,6965806,14.8,{buckle:12633292}),i(r,[[5,4,6,6965806,2,8.6,11.8],[5.4,4.4,1.6,9069632,2,8.6,14.2],[1,1.6,1.6,14263872,4.8,8.6,12.6],[3,3,3.4,9069632,4.8,5,12]]),e.robe({c:u,d:h,e:d,z:14,len:9,a:[11.4,14.8],b:[14.4,18.4],n:2,rag:3,f:h,fw:3.4}),ln(e,b=>i(b,[[5.8,5.2,6,3420714,0,0,-3.4]])),th(e,6965806,4862494),Vt(e,b=>{e.arm(b,u,4862494),i(b,[[5.6,5.6,1.6,h,0,0,-8.4],[5,5,4.4,6965806,0,0,-11],[5.4,5.4,1,9069632,0,0,-9.4]])});for(let b=0;b<9;b++){let v=6.6-b*.62,w=6.2-b*.52,p=10.4+b*1.75,f=6-b*b*.085;if(i(a,[[2.1,v,w,b>6?11048298:b%3===2?13944476:x,p,0,f],[2.1,.7,w+.3,11838586,p,0,f]]),b&&b<8&&b%2)for(let _ of[1,-1])t(a,.8,.5,1,8023114,p,_*(v/2+.1),f-.6)}for(let b of[1,-1])i(a,[[2,6,6,2762786,9.2,b*5,9],[1.6,4,4,3124812,10,b*5,9,1],[1,1.8,1.8,13172692,10.6,b*5+.7,9.6,1],[15,1.2,1.8,4862494,1.6,b*10,8]]);let m=s(a,-.6,0,15.8,.03,-.04,0);i(m,[[27,28,1.8,y,0,0,0],[17.4,18,9.4,y,0,0,5],[18,18.6,2.6,6969922,0,0,2.2],[18,18.6,1,2499615,0,0,9.6],[1.2,3.6,3,14263872,9.2,0,2.4],[1.4,1.8,1.4,6969922,9.4,0,2.4]]),e.stance([.3,-.98],[-.35,-.95]);let g=e.grip(l,{up:1,x:2,z:-15,strike:"blade"});i(g,[[2,2,7,13692120,0,0,1],[2.8,2.8,1,15269872,0,0,4.6],[6.4,6.4,6,3124812,0,0,-5.2,1],[7.4,5,4,S,0,0,-5.4,1],[5,7.4,4,S,0,0,-5.4,1],[5,5,1,11599808,0,0,-2.2,1],[1,1.8,2,15794164,3.6,1.2,-4,1]]),e.motes(g,8,(b,v,w)=>{let p=e.fr(v*.6+b/8);w.x=Math.sin(p*7+b)*1.8,w.y=Math.cos(p*6+b)*2.4,w.z=6+p*12,w.s=2*(1-p)+.4,w.c=b%2?7401616:3124812});let M=e.grip(o,{x:2.4,z:-15.4,carry:[0,1.2,0],strike:"blade"});i(M,[[2.6,2.6,8,12643536,0,0,-2],[2.8,2.8,4.4,3852378,0,0,-3.6,1],[3.4,3.4,1,10134190,0,0,2.2],[1,1,4,10134190,0,0,4.4],[3.2,3.2,1,10134190,0,0,6.4],[1.6,1.6,1.4,10134190,0,0,-6.8],[.7,.7,6,14739184,0,0,-10]])},"Mad Scientist"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=14999768,d=12367530,x=3420730,y=5941472,S=11593983,m=15777840,g=12088378,M=9344414;e.eyes(7329535,10151167),Xn(e,4867408),i(r,[[1.2,4,12,15261904,4.9,0,21.4],[1.4,1.8,9,3824266,5.4,0,21.6],[1.4,2.8,2,3824266,5.4,0,26.6]]);for(let P of[1,-1])i(r,[[11.4,4.4,16.4,h,0,P*5.6,21],[1.6,2.8,9,16052972,5.9,P*3.9,24.6],[1,3,3,d,6,P*5.4,17]]);i(r,[[1.4,14.4,16.4,h,-5.6,0,21]]);let b=[1,-1].map(P=>{let N=s(r,0,P*4.6,13.6);return i(N,[[11.8,5.6,9.4,h,0,P*1,-4.2],[11.9,5.8,1.2,d,0,P*1,-8.4],[1,1,9,d,5.9,P*-1.4,-4.2],[1,3,2.6,d,6,P*1.4,-2]]),N}),v=s(r,-5.4,0,13.6);i(v,[[1.6,9,9.4,h,0,0,-4.2],[1.8,1,9.4,d,-.1,0,-4.2]]),u.push((P,N)=>{b.forEach((L,O)=>{let H=O?n.legR:n.legL;L.rotation.y=H.rotation.y*.45+n.flow*.1,L.rotation.x=(O?-1:1)*(.06+n.flow*.08+Math.sin(N*2+O)*.015)}),v.rotation.y=n.flow*.35+Math.sin(N*1.8)*.03}),ln(e,P=>i(P,[[5.9,5.3,9,x,0,0,-5],[8.2,6,2.8,2761760,1.2,0,-11.6]])),Vt(e,P=>{e.arm(P,h,6965806),i(P,[[5.2,5.2,1.4,d,0,0,-9.6],[4.8,4.8,3.4,6965806,0,0,-11.8]])});for(let[P,N,L,O,H,F,Y,$]of[[-2,0,17.4,20,20,4,0,0],[-8.6,0,9,5,21,15,0,0],[2,0,20,8,10,7,0,-.3],[-3,5,21,7,6,9,-.35,-.5],[-3,-5,21,7,6,9,.35,-.5],[-8,0,21,7,8,9,0,-.8],[-9,7,17,6,6,10,-.7,-.7],[-9,-7,17,6,6,10,.7,-.7],[-5,10.6,14,8,5,9,-.8,-.2],[-5,-10.6,14,8,5,9,.8,-.2],[-8,11,8,6,4,8,-1,-.3],[-8,-11,8,6,4,8,1,-.3],[6,5.6,18.6,5,5,5,-.4,.1],[6,-5.6,18.6,5,5,5,.4,.1],[-12,0,13,5,10,9,0,-1]])t(a,O,H,F,(Math.abs(N)+L|0)%3?M:11844290,P,N,L,0,Y,$);for(let P of[1,-1])i(a,[[2,5.8,5.8,4864552,9.4,P*4.4,7],[1.4,4,4,y,10.4,P*4.4,7,1],[1,1.4,1.6,15794175,10.9,P*4.4+.8,8,1]]);i(a,[[1.4,3,1.2,4864552,10,0,7]]),i(r,[[5,13,12,5591116,-9,0,22],[1,11,3,3814964,-11.6,0,19],[.8,2,1.6,16732224,-11.9,3,19.2,1],[.8,2,1.6,5308272,-11.9,-3,19.2,1]]);for(let P of[1,-1]){for(let N=0;N<4;N++)t(r,4.4,4.4,1.2,N%2?g:14193740,-9.4,P*4.6,29+N*1.7);i(r,[[2,2,9,3814964,-9.4,P*4.6,31]]),qi(e,r,2.6,S,-9.4,P*4.6,38,1)}e.stance([-.52,-1.1,0],[-.16,-1.02,0]);let w=e.grip(l,{up:1,strike:"blade",x:2,z:-13,carry:[-.5,-1.42,0],reach:24});i(w,[[4.4,4,11,y,0,0,-4],[4.8,2.4,12,3828376,.2,0,-3],[2.6,2.8,5,6965806,-3.2,0,1],[3.4,3.4,4,3817032,0,0,4],[2.8,2.8,12,6975608,0,0,-14],[1.4,1.4,8,S,2.4,0,-5,1]]);for(let P=0;P<4;P++)t(w,5.4,5.4,1.5,m,0,0,-10.6-P*2.5);i(w,[[4,4,2,16773280,0,0,-20.6,1],[2.4,2.4,2,16777215,0,0,-22,1]]),e.motes(w,8,(P,N,L)=>{let O=1+n.gather*.8+n.burst*3.4,H=e.fr(N*(3.2+n.gather*3)+P/8),F=P*2.4;L.x=Math.cos(F)*H*4.4*O,L.y=Math.sin(F)*H*4.4*O,L.z=-22.6-H*3*O,L.s=1.5*(1-H)*O,L.c=P%2?16769120:16775376});let p=e.ropes(22,9100543,1),f=e.ropes(7,2763828,0),_=e.v3(0,0,0),A=e.v3(0,0,0),E=e.v3(0,0,0),T=[e.v3(0,0,0),e.v3(0,0,0)],I=[[-9.4,4.6,38],[-9.4,-4.6,38]],U=(P,N,L,O,H,F,Y)=>{T[0].copy(L);for(let $=0;$<N;$++){let ue=($+1)/N,he=Math.floor(H*14)+$*7+F*31,W=$===N-1?0:Y;T[1].copy(L).lerp(O,ue),T[1].x+=(e.rnd(he)-.5)*W,T[1].y+=(e.rnd(he+5)-.5)*W,T[1].z+=(e.rnd(he+9)-.5)*W,p.set(P+$,T[0],T[1],.8),T[0].copy(T[1])}};u.push((P,N)=>{let L=Math.floor(N*14),O=H=>e.rnd(L+H*17)>.25;e.at(r,...I[0],_),e.at(r,...I[1],A),U(0,6,_,A,N,0,5);for(let H=0;H<2;H++){e.at(r,...I[H],_);let F=Math.floor(N*5)+H*9;if(E.set(_.x+(e.rnd(F)-.3)*12,_.y+(H?-1:1)*(8+e.rnd(F+3)*9),_.z-6+e.rnd(F+6)*16),O(H))U(6+H*8,8,_,E,N,H+1,5);else for(let Y=0;Y<8;Y++)p.set(6+H*8+Y,_,_,.01)}if(e.at(r,-7,-6.6,18,_),e.at(w,0,0,5.4,A),w.visible){T[0].copy(_);for(let H=0;H<7;H++){let F=(H+1)/7;T[1].copy(_).lerp(A,F),T[1].z-=Math.sin(F*Math.PI)*6,T[1].y-=Math.sin(F*Math.PI)*7,f.set(H,T[0],T[1],1.3),T[0].copy(T[1])}}else for(let H=0;H<7;H++)f.set(H,_,_,.01)})},"Demon Knight"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=3947076,h=5591646,d=2499628,x=16742944,y=16760912,S=11035182;e.eyes(16747050,16760928);for(let[M,b]of[[o,10.6],[l,-10.6]])M.position.y=b;i(r,[[10.6,15,15,u,0,0,21],[2,13,7.6,h,5.2,0,24.4],[2.4,1,7.6,S,5.4,0,24.4],[1.6,10,1,S,5.8,0,20.6],[1.8,.8,4,x,6.4,3.6,25,1,.4],[1.8,.8,3,x,6.4,4.8,23,1,-.6],[1.8,.8,5,x,6.4,-4,24.4,1,-.35],[1.8,.8,3,y,6.5,-3,22.6,1,.7],[1.8,9,2.2,h,4.8,0,18.4],[1.8,8,2.2,d,4.8,0,16]]),i(r,[[1.8,13,10,h,-5.4,0,23.6],[2,1,7,x,-5.6,0,24,1,.2],[2,.8,4,x,-5.6,3,22,1,-.5]]),An(e,d,13.8,{w:16,buckle:S}),i(r,[[1.2,2,1.6,x,6.6,0,13.8,1]]);for(let M of[1,-1]){let b=s(r,0,M*5,12.6);i(b,[[11.6,6,4.6,h,0,M*1,-2],[11.8,6.2,1,S,0,M*1,-4.4],[10.6,5.4,3,u,0,M*1,-5.8]]),c.push(()=>{b.rotation.y=(M>0?n.legL:n.legR).rotation.y*.55,b.rotation.x=M*.06})}let m=s(r,6.4,0,12.6);i(m,[[1.2,4.6,8,6036504,0,0,-4],[1.3,2,2.4,6036504,0,0,-8.6]]),c.push(()=>{m.rotation.y=-Math.abs(n.legL.rotation.y)*.6}),ln(e,M=>i(M,[[7,6.4,5,u,.2,0,-3],[8,5.4,3.8,h,.8,0,-6.2],[8.4,2,2,S,1,0,-6.2],[7,6.4,4,u,.2,0,-9.2],[7.4,.8,3,x,.4,1.4,-9.2,1],[9.2,7,3,h,1.2,0,-11.6],[9.4,7.2,.8,S,1.2,0,-12.7]])),Vt(e,(M,b)=>{e.arm(M,d,h,{w:5}),i(M,[[6.4,6.4,5,u,0,0,-8.8],[6.8,6.8,1,S,0,0,-6.6],[6.8,6.8,1,S,0,0,-11],[.8,1,4,x,3.4,.8,-8.8,1],[11,10.4,4.6,h,0,b*1.6,0],[9.6,9,2.4,u,0,b*1.8,3],[6.4,6,1.6,h,0,b*2,4.8],[11.4,10.8,1.2,S,0,b*1.6,-2.4],[1,.9,4.4,x,5.4,b*1.6,1,1,b*.5],[1,.9,3,y,5.5,b*3.4,.4,1,b*-.5]]),e.flame(M,-.6,b*2.4,5,{n:16,r:4.2,h:13,s:3.6,dy:b*.12})});for(let M of[1,-1]){let b=s(a,-.6,M*10.2,12,M*-.95,0,0);for(let v=0;v<7;v++){let w=5.4-v*.66;t(b,w,w,3.8,v<2?6964784:v<5?10120262:14203020,0,0,1.6),v<6&&t(b,w+.4,w+.4,.6,5913126,0,0,3),b=s(b,0,0,3.2,M*(v<1?-.1:v<4?.42:.06),-.03,0)}}i(a,[[2,20.8,1.4,S,9.4,0,13.4],[2,1.4,9,S,10,0,15.6]]),e.stance([.2,-.25],[-.25,-.4]);let g=e.grip(l,{x:2,carry:[-1.1,-.4,0],strike:"blade",reach:31});i(g,[[2.2,2.2,7,4862494,0,0,2.4],[3.2,3.2,2,S,0,0,6.6],[2.6,11,2,h,0,0,-1.8],[2.8,2,3.4,S,0,5.4,-2.4],[2.8,2,3.4,S,0,-5.4,-2.4],[1.8,5,24,15751704,0,0,-14.6,1],[2,2.6,24,16756800,0,0,-14.2,1],[2.1,1,20,16773296,0,0,-13,1],[1.8,3.4,3,16747050,0,0,-27.6,1],[1.8,1.6,2.6,16765040,0,0,-30,1]]),e.motes(g,22,(M,b,v)=>{let w=e.fr(b*1.6+M/22+e.rnd(M)*.3),p=-4-e.rnd(M+3)*24;v.x=Math.sin(M*3+b*4)*1.2,v.y=2+w*7,v.z=p-w*2,v.s=3.2*(1-w)*(.5+e.rnd(M+8)*.6)+.3,v.c=w<.3?16769152:w<.65?16748592:14170648})},"Gravity Weaver"(n,e){n.tone=[.82,.8];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=4600418,h=3022918,d=6703758,x=10510576,y=14729471,S=14198920;e.eyes(11563263,13672703),n.clear(n.legL,n.legR),Xn(e,u),i(r,[[1,4.6,14,h,5.1,0,21],[1.2,.8,14,x,5.4,2.6,21,1],[1.2,.8,14,x,5.4,-2.6,21,1],[1.8,3,3,15259903,6.2,0,24.6,1],[1.6,4.4,1.2,14263872,6,0,27],[1.6,1.4,3,14263872,6.1,0,27.6]]),Ss(e,5586296,d,{w:22,q:13.4}),An(e,9075352,15.2),e.robe({c:u,d:h,e:d,z:15,len:17,a:[11.4,14.8],b:[17,23],n:4,f:h,fw:5,fe:x,feg:1,hem:d,rag:2.4}),e.hood(u,d,{d:h}),Vt(e,M=>{e.arm(M,u,S),e.sleeve(M,u,{w:9.4,e:x,g:1}),i(M,[[7,7,3,h,0,0,-9]])}),e.stance([.72,-1.02],[-.72,-1.02]);let m=[];for(let M=0;M<8;M++){let b=s(l,0,0,0),v=1.6+e.rnd(M+2)*2.8;i(b,[[v*1.3,v,v,8022648,0,0,0],[v,v*1.3,v*.7,6049374,0,0,-.2],[v*.8,v*.8,v*1.3,9338506,0,0,0]]),m.push({q:b,a:M*.785,r:21+e.rnd(M)*6,z:8+e.rnd(M+7)*42})}let g=[[4,25,38,14718010,16760928,10510576,-.5],[4,-25,38,5929688,10537215,14708896,.45]].map(([M,b,v,w,p,f,_])=>{let A=s(l,M,b,v,_,0,0),E=s(A,0,0,0,0,.42,0);qi(e,A,3,w,0,0,0,1),i(A,[[1,2,2,p,2.8,.6,1,1]]);for(let T=0;T<22;T++){let I=T*Math.PI/11;t(E,1.2,2.7,1.2,T%5?f:16777215,Math.sin(I)*4.6,Math.cos(I)*8.6,0,1,0,0,Math.atan2(-Math.sin(I)*8.6,-Math.cos(I)*4.6)+Math.PI/2)}return{q:A,o:E,y:b,z:v,k:_}});c.push((M,b)=>{!M.dead&&!(M.dash>=0)&&(n.root.position.z+=(5+Math.sin(b*1.8)*1.4)*(M.size||1.55)),m.forEach((v,w)=>{let p=v.a+b*.35+n.gather*1.2,f=n.burst,_=n.gather*(1-f);v.q.position.set(Math.cos(p)*v.r*(.7-.3*_)*(1-f*.5)+f*34+_*10,Math.sin(p)*v.r*(1-.5*Math.max(_,f)),e.lerp(e.lerp(v.z+Math.sin(b*1.1+w)*2.4,60+w%3*4,_),30+w%4*3,f)),v.q.rotation.set(b*.6+w,b*.4+w,0)}),g.forEach((v,w)=>{v.q.position.z=v.z+Math.sin(b*1.3+w*2)*1.8,v.q.rotation.x=v.k+Math.sin(b*.7+w)*.1,v.o.rotation.x=Math.sin(b*.9+w)*.18})}),e.motes(l,12,(M,b,v)=>{let w=e.fr(b*.4+M/12),p=M*2.4+b*.6;v.x=Math.cos(p)*(6+M%3*3),v.y=Math.sin(p)*(8+M%4*3),v.z=-4+w*16,v.s=1.6*(1-w)+.3,v.c=M%3?x:y})},"Mecha Tyrant"(n,e){n.tone=[.64,.62];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=10131084,h=7105124,d=10115636,x=3948100,y=16725028,S=16752768;e.eyes(16719904,16732224),n.clear(o,l,n.legL,n.legR),o.position.set(0,14,28),l.position.set(0,-14,28),n.legL.position.y=5.2,n.legR.position.y=-5.2,i(r,[[13,20,10,u,0,0,25],[13.6,1,10.4,h,0,0,25],[2,8,7.6,u,6.6,5.2,25.6],[2,8,7.6,u,6.6,-5.2,25.6],[2.3,2.6,2.2,d,6.7,6,23.4],[2.3,1.6,3,d,6.7,-7,27],[2.3,1,1,x,6.8,2.4,28.4],[2.3,1,1,x,6.8,-2.4,28.4],[10,12,7,x,0,0,17.6],[12,15.6,4,u,0,0,13.2],[12.4,4,2.4,d,0,4.6,12.6],[14,11,3,h,0,0,30.6]]);for(let g=0;g<4;g++)t(r,1.2,8.6-g*1,1.1,g%2?S:y,5.2,0,20.8-g*1.8,1);qi(e,r,2.6,y,6.4,0,24.4,1),i(r,[[1.8,6.6,1,x,7.4,0,27.4],[1.8,6.6,1,x,7.4,0,21.4],[1.8,1,6.6,x,7.4,3.2,24.4],[1.8,1,6.6,x,7.4,-3.2,24.4]]);for(let g of[1,-1])i(r,[[2,2,8,12104874,1,g*6.6,18],[2.8,2.8,3,x,1,g*6.6,20.4]]);i(r,[[4.6,4.6,12,h,-5.6,8,35],[5.4,5.4,2,x,-5.6,8,41],[5,5,1.2,d,-5.6,8,36],[9,14,9,h,-8.6,0,25],[1,10,1,y,-13.2,0,27,1],[1,10,1,y,-13.2,0,24.6,1]]),e.motes(r,10,(g,M,b)=>{let v=e.fr(M*.6+g/10);b.x=-5.6-v*8+Math.sin(g*2+M)*1.4,b.y=8+Math.cos(g*3)*2*v,b.z=42+v*15,b.s=2+v*3.4*(1-v*.6),v>.8&&(b.s*=(1-v)*5),b.c=g%2?6052440:7828590}),i(a,[[2,16,3,h,9.4,0,11.6],[3,14,4,8289398,8.8,0,1.6],[1.4,10,1,x,10.6,0,2.2],[3.4,5,5,x,8.2,-4.4,7.2],[1.6,3.4,3.4,y,10.2,-4.4,7.2,1],[4,2,6,h,0,10.8,7],[4,2,6,h,0,-10.8,7],[1.2,1.2,7,x,-4,9.6,20],[1.8,1.8,1.8,y,-4,9.6,24,1]]),i(o,[[14,12,10,u,0,2.4,1.4],[11,9,2.4,u,0,2.6,7.4],[14.6,12.6,1.6,h,0,2.4,-3],[14.4,5,3.4,d,0,4,4],[2,2,5,h,3,5,9.6],[2,2,4,h,-3,5,9],[14.4,1.2,10,h,0,-1,1.4],[6,6,5,x,0,1.4,-6],[2,2,6,12104874,3.4,1.4,-6],[11,11,9,u,.6,1.8,-13.4],[11.6,11.6,1.6,d,.6,1.8,-9.8],[10.6,10.8,7,h,1.2,1.8,-20.6],[1,9.6,1,x,6.7,1.8,-19]]);for(let g=0;g<4;g++)t(o,3,2.2,4.4,u,6,-2.2+g*2.7,-22);i(o,[[4,3,4,u,3,-4.4,-19.4]]),i(l,[[12,10.6,9,u,0,-1.8,1],[9,8,2,u,0,-2,6.4],[12.6,11.2,1.4,h,0,-1.8,-3],[12.4,4,2.6,d,0,-3,-1],[1.8,1.8,5,13157562,2,-3,9],[1.8,1.8,4,13157562,-2,-4,8.4],[5.4,5.4,6,x,0,-1.2,-6],[1.8,1.8,6,12104874,-3,-1.2,-6],[8.6,8.6,6.4,u,0,-1.2,-11.6],[9,9,1.2,d,0,-1.2,-9.4],[6.4,6.4,3,x,.4,-1.2,-15.6]]),qi(e,l,2.8,y,2.2,-1.2,-17,1);let m=[1,-1].map(g=>{let M=s(l,1,-1.2+g*3.6,-16);return i(M,[[3.6,2.8,5,h,0,g*1.4,-2],[3.2,2.6,5,u,.4,g*2.6,-6.4],[2.8,2.4,4,u,.8,g*1.4,-10],[2.2,2,3,14210250,1,g*-.6,-12.4]]),M});m.push((g=>(i(g,[[3,3,5,h,1.6,0,-2],[2.6,2.8,4,u,2.6,0,-6],[2.2,2,3,14210250,1.6,0,-9]]),g))(s(l,3.6,-1.2,-16))),c.push((g,M)=>{let b=g.anim==="attack"?.5-Math.sin(Math.min(1,g.q||0)*Math.PI)*.75:Math.sin(M*1.6)*.12+.1;m[0].rotation.x=b,m[1].rotation.x=-b,m[2].rotation.y=-b}),ln(e,(g,M)=>i(g,[[9,8,5.4,u,0,0,-2],[6,5.4,2.4,x,0,0,-5.6],[2,2,5,12104874,-3.6,0,-6],[10,8.4,5.6,u,0,0,-8.8],[10.4,3.4,2.4,d,0,M*2,-8],[10.2,1,5.6,h,0,0,-8.8],[12.4,9.6,3,h,1.4,0,-11.8],[3,9.8,1.6,u,6.6,0,-11.6]])),e.stance([.2,-.18],[-.22,-.4])},"Chrono Thief"(n,e){n.tone=[.85,.82];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3290174,d=2237484,x=4737880,y=16765024,S=16051416;e.eyes(3852378,7401632),Xn(e,h),i(r,[[1,1.2,13,d,5.1,0,21],[2,15,3.4,d,3.4,0,29]]);for(let v=0;v<7;v++)t(r,1.4,2.6,2.8,6965806,5.4,-5.4+v*1.8,27.4-v*1.9,0,.78),v<4&&t(r,1.4,2.6,2.8,6965806,5.4,5.4-v*1.8,27.4-v*1.9,0,-.78);i(r,[[1.8,3.6,3.6,14263872,6.1,.2,21.4],[1.9,1.8,1.8,d,6.3,.2,21.4],[1.8,2.6,2.6,14263872,6,5,26.6]]),An(e,6965806,14.4,{buckle:14263872}),i(r,[[3,3.6,4,6965806,5,-5,13],[3.2,3.8,1.2,9069632,5,-5,14.8],[3,3.6,4,6965806,-1,7.6,12.6],[2,2.6,2.6,14263872,6,5,12.4],[1.4,1.4,1.4,S,7.2,5,12.4]]),ln(e,v=>i(v,[[6,5.4,6,2763830,0,0,-3.4],[6.2,5.6,1,4862494,0,0,-4]])),th(e,6965806,4862494,{h:5.6}),Vt(e,(v,w)=>{e.arm(v,h,6965806),i(v,[[5.6,5.6,2.6,x,0,0,-1.4]])}),i(o,[[6.6,6.6,6.4,14263872,0,0,-9.4],[7,7,1.2,11041320,0,0,-6.6],[7,7,1.2,11041320,0,0,-12],[1.2,3.4,3.4,7329535,3.6,0,-9.4,1],[1.4,1.2,1.2,15794175,3.8,.7,-8.6,1],[5.2,5.2,3.4,14263872,.2,0,-13.8],[3.4,1.6,3.4,15779944,0,3.8,-9.4],[2,2,2,11041320,-3.6,0,-9.4]]),i(l,[[5.4,5.4,4,4862494,0,0,-10],[5.7,5.7,1,14263872,0,0,-8.2]]);for(let v of[1,-1])i(a,[[2,5.8,5.8,9071156,9.6,v*4.4,7],[1.4,4,4,3124842,10.6,v*4.4,7,1],[1,1.6,1.6,13696992,11.1,v*4.4+.8,8,1],[14,1.2,2,4862494,2,v*10.2,7]]);i(a,[[1.4,20.4,6,2369070,9.7,0,1.6]]);let m=s(r,-9.4,11.4,33,0,0,0);nh(e,m,8.6,3,11041320,0,0,0),nh(e,m,7.6,3.6,14263872,0,0,0),nh(e,m,6,4.2,S,0,0,0);for(let v=0;v<12;v++){let w=v*Math.PI/6;t(m,4.6,v%3?.7:1.1,v%3?.7:1.4,3812380,0,Math.sin(w)*4.9,Math.cos(w)*4.9)}i(m,[[2,3,2.4,14263872,0,0,9.8],[1.4,4.4,1.2,14263872,0,0,11.4],[6,3,3,4862494,3,-4,-6]]);let g=[[1.2,3.2],[.8,4.6]].map(([v,w],p)=>{let f=s(m,0,0,0);return i(f,[[4.9+p*.3,v,w,2102284,0,0,w/2]]),f});i(m,[[5.6,1.4,1.4,11041320,0,0,0]]),e.stance([.15,-.3],[-.35,-1.15]);let M=e.grip(l,{strike:"keep",up:1,x:2,z:-15}),b=s(M,0,0,0);i(b,[[8.6,8.6,1.6,14263872,0,0,-7.4],[7,7,1,11041320,0,0,-6.2],[8.6,8.6,1.6,14263872,0,0,7.4],[7,7,1,11041320,0,0,6.2],[5.6,5.6,2.2,14218495,0,0,4.6],[4,4,1.8,14218495,0,0,2.6],[2,2,1.6,y,0,0,0,1],[4,4,1.8,y,0,0,-2.6,1],[5.6,5.6,2.2,y,0,0,-4.6,1],[3,3,1.4,16774336,0,0,2,1]]);for(let[v,w]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(b,1,1,13,13146680,v*3.5,w*3.5,0);e.motes(M,12,(v,w,p)=>{let f=w*1.5+v*.524,_=e.fr(w*.4+v/12);p.x=Math.cos(f)*7.4,p.y=Math.sin(f)*7.4,p.z=2+_*22,p.s=1.5*(1-_)+.3,p.c=v%3?y:16774336}),u.push((v,w)=>{g[0].rotation.x=-w*.35,g[1].rotation.x=-w*2.1;let p=e.fr(w/6),f=p>.86?(p-.86)/.14:0;b.position.set(1+n.burst*9,0,12.6+Math.sin(w*2)*1+n.gather*3),b.scale.setScalar(1+n.gather*.2+n.burst*.3);let _=v.act==="hit"?Math.min(1,(v.u||0)/.6):f;b.rotation.set(0,_*_*(3-2*_)*Math.PI,w*.5+n.gather*2)})},"Swarm Queen"(n,e){n.tone=[.62,.6];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=9067572,d=5912604,x=15253546,y=13145660,S=4876836,m=11591744;e.eyes(7331936,9105520),n.clear(o,l,n.legL,n.legR),n.veilO=.72,i(r,[[9,11.4,9,h,0,0,23.6],[10.4,14,4.6,y,0,0,27.6],[11,12,2,14725216,0,0,29.8],[1.4,7,5,y,4.8,0,24],[1.2,4.4,1.2,x,5,0,20.6],[1.2,4,1.2,d,5,0,19.2],[5.6,6.4,5,d,0,0,17.4],[8.6,10,4,h,0,0,14]]);for(let _=0;_<6;_++)t(r,2,2,2.4,_%2?y:14725216,5.4,-6+_*2.4,25.6);let g=s(r,-3,2,14,0,.62,-.2);[[8,8.6,3.2,x],[10.4,11,3.2,S],[12,12.6,3.4,x],[12,12.4,3.4,S],[10.4,10.6,3.2,x],[7.6,7.6,3,S],[4.4,4.4,3,x],[1.6,1.6,4,2759696]].forEach(([_,A,E,T],I)=>{t(g,_,A,E+.3,T,-I*.5,0,-1.6-I*3.1),I>0&&I<6&&t(g,_+.4,A*.4,1,I%2?m:16773280,-I*.5,0,-1-I*3.1)}),u.push((_,A)=>{g.rotation.y=.62+Math.sin(A*2.2)*.07+n.flow*.2,g.rotation.z=-.2+Math.sin(A*1.3)*.08});let M=[];for(let _ of[1,-1]){let A=s(r,-5.4,_*3.4,28),E=s(r,-5.4,_*3.4,22);[[1,4],[4,5.6],[8,7.4],[12,8.6],[16,9],[20,8.4],[24,6.6],[27,4]].forEach(([I,U])=>e.veil(A,.8,4.2,U,14208188,0,_*I,U*.18)),i(A,[[1.2,28,1.1,9073760,0,_*14,4.8],[1.2,20,.8,11049088,0,_*11,1]]);for(let I=0;I<5;I++)t(A,1.2,.7,5,11049088,0,_*(5+I*4.6),1.6,0,_*.4);[[1,3],[4,4.6],[8,6],[12,6.4],[15.4,4.6]].forEach(([I,U])=>e.veil(E,.8,4.2,U,14734532,0,_*I,0)),i(E,[[1.2,17,1,9073760,0,_*8.6,2.6],[1.2,12,.7,11049088,0,_*7,-.4]]),M.push({w:A,u:E,s:_})}u.push((_,A)=>M.forEach(E=>{let T=Math.sin(A*34),I=.55+n.flow*.3;E.w.rotation.set(E.s*(.34+T*.24*I),0,E.s*(-.34+T*.3*I)),E.u.rotation.set(E.s*(-.24-T*.2*I),0,E.s*(-.3-T*.26*I))}));let b=(_,A,E)=>i(_,[[3.2,3.2,6,A,0,0,-2.6],[4,4,2,d,0,0,-6],[2.6,2.6,6.4,A,.5,0,-9.4],[3.4,2.8,2,d,.8,0,-12.8],[1,1,2.6,2759696,1.8,.9,-14.6],[1,1,2.6,2759696,1.8,-.9,-14.6]]);Vt(e,_=>b(_,h));let v=[1,-1].map(_=>{let A=s(r,1.4,_*6,21.4);return b(A,8015402),A.scale.setScalar(.86),{q:A,s:_}});u.push((_,A)=>v.forEach(E=>{let T=E.s>0?n.armL:n.armR;E.q.rotation.set(E.s*(.75+Math.sin(A*1.9)*.05),T.rotation.y*.55-.35,0)})),ln(e,_=>i(_,[[4.4,4.2,5.4,h,0,0,-2],[5,4.6,1.6,x,0,0,-4.8],[3,3,5,d,-1,0,-7.6],[3.4,3.2,1.4,h,-1.2,0,-10],[6.4,3.4,2,d,.8,0,-12],[2,1,1,2759696,4.6,1,-12.4],[2,1,1,2759696,4.6,-1,-12.4]]));let w=s(a,-.6,0,17.4);i(w,[[12,12.6,2.4,x,0,0,0],[12.4,13,.8,16773280,0,0,-.8],[1.2,2,2,13641784,6.4,0,.4,1]]);for(let[_,A]of[[6,0],[5.4,5],[5.4,-5],[0,6],[0,-6],[-5.4,5],[-5.4,-5],[-6,0]])i(w,[[1.9,1.9,_===6?5:3.6,x,_,A,_===6?3.4:2.8],[1.2,1.2,1.2,16774320,_,A,_===6?6.4:5]]);let p=[1,-1].map(_=>{let A=s(a,6.4,_*4,16);for(let E=0;E<6;E++)t(A,1.6-E*.1,1.6-E*.1,3.4,d,0,0,1.5),A=s(A,0,0,2.9,_*(E<2?-.22:.34),E<3?.1:.3,0);return i(A,[[2.2,2.2,2.2,3810320,0,0,.6]]),A});for(let _ of[1,-1])i(a,[[2.4,6,8,2775588,9.4,_*5,8.2],[1.8,4.6,6.4,7331936,10.6,_*5,8.6,1],[1,1.8,2,15794160,11.6,_*5+1,10.6,1],[3.4,2.2,4,d,10.6,_*2.2,.4],[2,1.4,2.4,3810320,11.6,_*1.4,-2]]);let f=[];for(let _=0;_<7;_++){let A=s(c,0,0,0),E=s(A,0,0,1.6);i(A,[[4.4,2.8,2.8,x,0,0,0],[1.1,3,3,2761752,.4,0,0],[1.1,3,3,2761752,-1.4,0,0],[1.4,2.2,2.2,2761752,2.6,0,0],[1,.7,.7,2761752,-2.8,0,0]]),i(E,[[1.8,6.4,.5,15267071,0,0,.4]]),f.push({q:A,w:E,i:_})}u.push((_,A)=>f.forEach(E=>{let T=E.i*.9+A*(.7+E.i%3*.14),I=20+E.i%3*5,U=n.burst,P=1-n.gather*.35*(1-U)-U*.6;E.q.position.set(Math.cos(T)*I*.75*P+U*(26+E.i*5),Math.sin(T)*I*P,12+E.i*6.4+Math.sin(A*3+E.i*2)*2.4+(24-E.i*5)*.6*U),E.q.rotation.z=(T+Math.PI/2)*(1-U),E.w.rotation.x=Math.sin(A*50+E.i)*.5})),e.stance([.5,-.55],[-.5,-.55])},"Ice Archmage"(n,e){n.tone=[.96,.92];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=10931690,d=7315402,x=13953786,y=4881588,S=3826842,m=16055039,g=9099519,M=14214384;e.eyes(5818623,11069695),Xn(e,h),i(r,[[1.2,6,14,y,5,0,20.6],[1.4,1,14,S,5.2,0,20.6],[1.6,1.8,14,m,5.4,3.6,21],[1.6,1.8,14,m,5.4,-3.6,21]]),Ss(e,x,m,{w:21,q:13.2}),An(e,8034488,15,{buckle:m}),e.robe({c:h,d,e:x,z:14.6,len:13.4,a:[11.6,15],b:[16.4,21.6],n:3,f:y,fw:6,fe:m,hem:m}),i(r,[[1.6,1,10,g,7.6,1.6,8.4],[1.6,1,10,g,7.6,-1.6,8.4]]),ln(e,f=>i(f,[[8.4,6.2,3,S,1,0,-11.6]])),e.hood(h,m,{d});for(let f of[1,-1])i(a,[[2,5.4,1.6,m,9.8,f*4.6,10,0,f*.12]]);let b=s(a,9.6,0,3.4,0,.34,0);i(b,[[2.6,13,4,m,0,0,0],[2.8,11.4,4.4,15003898,.2,0,-3.6],[2.8,9.4,4.4,m,.2,0,-7.2]]);let v=s(b,.2,0,-9);i(v,[[2.6,7,4,15003898,0,0,-1.6],[2.4,4.6,4,m,0,0,-5],[2,2.4,3,15003898,0,0,-7.8]]),i(b,[[1,1.2,9,12901614,1.6,2.6,-4],[1,1.2,9,12901614,1.6,-2.6,-4],[1.6,6.4,1.8,m,1.6,3.4,2.4,0,-.3],[1.6,6.4,1.8,m,1.6,-3.4,2.4,0,.3]]),u.push((f,_)=>{b.rotation.y=.34+Math.sin(_*1.8)*.03+n.flow*.12,v.rotation.y=Math.sin(_*1.8-.8)*.07+n.flow*.16}),Vt(e,f=>{e.arm(f,h,M),e.sleeve(f,h,{w:8.6,e:m,in:S})}),e.stance([.55,-1],[-.35,-.72]);let w=e.grip(l,{up:1,calm:1,carry:[.05,.05,0]});i(w,[[1.8,1.8,34,13163754,0,0,2],[2.2,2.2,4,10139856,.5,0,-6],[2.2,2.2,4,15003898,-.4,.3,6],[2.6,2.6,3,10139856,0,0,17.6],[1.6,1.6,7,13163754,0,2.6,21,0,-.5],[1.6,1.6,7,13163754,0,-2.6,21,0,.5],[1.4,1.4,6,13163754,0,4,26,0,.1],[1.4,1.4,6,13163754,0,-4,26,0,-.1]]),cl(e,w,4.6,13,8045808,12119295,0,0,28,1),cl(e,w,2.6,7,8045808,12119295,0,4.6,31,1),cl(e,w,2.6,7,8045808,12119295,0,-4.6,31,1),e.motes(w,9,(f,_,A)=>{let E=e.fr(_*.5+f/9),T=f*2.4+_;A.x=Math.cos(T)*(3+E*5),A.y=Math.sin(T)*(3+E*5),A.z=34-E*16,A.s=1.3*(1-E)+.3,A.c=f%2?16777215:g});let p=[[2,23,44,1],[6,20,31,.8],[-4,28,30,1.05],[1,-24,42,.7],[5,25,16,.6],[-8,12,56,.7]].map(([f,_,A,E],T)=>{let I=s(c,f,_,A);return cl(e,I,4*E,12*E,7915764,12644607,0,0,0,1),{q:I,x:f,y:_,z:A,i:T}});u.push((f,_)=>p.forEach(A=>{let E=n.burst,T=Math.max(n.gather,E);A.q.position.set(A.x+T*6+E*(22+A.i*5),A.y*(1-.35*T),A.z+Math.sin(_*1.5+A.i*1.3)*1.8+(36-A.z)*T*.35),A.q.rotation.set(Math.sin(A.i)*.35*(1-T),T*1.5,(_*.7+A.i)*(1-T))})),e.motes(a,10,(f,_,A)=>{let E=e.fr(_*.45+f/10*.4),T=e.fr(_*.45)<.75;A.x=12+E*13,A.y=Math.sin(f*2.4)*(1+E*4),A.z=3.4-E*2+Math.cos(f*3)*(1+E*2),A.s=T?1.6*(1-E)+.2:0,A.c=f%2?15399167:12117247})},"Deep Siren"(n,e){n.tone=[.8,.78];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=4437146,d=8839360,x=2913416,y=3951744,S=6584496,m=13920432,g=10110088;e.eyes(7331968,10551216),n.clear(o,l,n.legL,n.legR),i(r,[[8,11,10,h,0,0,23],[7.2,9.4,4,h,0,0,17],[1.8,4.6,4,m,4.2,2.8,24.2],[1.8,4.6,4,m,4.2,-2.8,24.2],[1.6,11.2,1.2,g,4,0,25.6],[1.4,5,7,d,3.8,0,18.6]]);for(let A=0;A<3;A++)for(let E of[1,-1])t(r,1,2.4,.8,x,3.2,E*4.6,21-A*1.8);i(r,[[1.4,1.4,1.4,16773280,4.6,0,28.4,1],[1,8,.8,15255664,4.3,0,28.8]]);let M=[];[[0,0,13,10.6,13],[.8,.2,10,11,13.4],[1.4,1.2,7,11,13],[1.2,3.2,4.6,10.6,12],[.2,6.4,3.4,9.8,11],[-1.4,10,3,9,10],[-3.4,13.6,3,8,9],[-5.8,16.8,3.4,7,8],[-8,19.4,4.8,6,6.8],[-9.6,21.2,7.2,5,5.6],[-10.2,22.2,10.4,4,4.4],[-10.2,22.6,13.6,3.2,3.4]].forEach(([A,E,T,I,U],P)=>{let N=s(r,A,E,T),L=P<3?h:P<6?3710100:P<9?x:y;if(t(N,I,U,P<4?4.2:Math.max(4,I*.72),L,0,0,0),t(N,I*.8,U*.8,P<4?4.6:Math.max(4.4,I*.9),L,0,0,0),P<9)for(let O=0;O<4;O++)t(N,1,1.9,1.2,P%2?d:P<5?6605996:5810356,I/2+.15,-U*.38+O*U*.25+P%2*.8,P<4?.6:.4);if(P===0||P===1)for(let O of[1,-1])i(N,[[6,1.2,4,m,-1,O*(U/2+.6),-.4,0,O*-.5],[3.4,1,3,g,-4,O*(U/2+1.4),-1.6,0,O*-.6]]);(P===5||P===8)&&i(N,[[4,1.2,5,m,0,0,I*.5+1.6]]),M.push({q:N,x:A,y:E,z:T})});let v=s(M[11].q,0,0,1.6);for(let A of[1,-1])[[2,6,y],[4.8,8,S],[7.8,9,y],[10.6,7.4,S],[13,4.6,m]].forEach(([E,T,I],U)=>t(v,1.3,2.9,T,I,-U*.2,A*E,T*.36+U*1));i(v,[[1.6,2,5,S,0,0,1]]),u.push((A,E)=>{let T=1+n.flow*2.2,I=1.6+n.flow*5;M.forEach((U,P)=>{let N=Math.max(0,P-2)/9;U.q.position.set(U.x-n.flow*N*9+Math.sin(E*I-P*.5)*N*1.2*T,U.y*(1-n.flow*.45)+Math.sin(E*I*.9-P*.55)*N*2.2*T,U.z+Math.max(0,Math.sin(E*I-P*.6))*N*1.2)}),v.rotation.set(Math.sin(E*I-5)*.3,Math.sin(E*I*.8)*.2-.2,.3)}),Vt(e,(A,E)=>{i(A,[[4,4,12.4,h,0,0,-6],[3.8,3.8,3.4,d,0,0,-13.6],[1.4,1.4,2.2,d,2,0,-13],[6,1.1,7,m,-3.6,E*1,-8.6,0,0,.3],[3.4,1,5,g,-6,E*1,-7],[4.3,4.3,1.2,15255664,0,0,-3.4]])});for(let[A,E,T]of[[7,6,m],[3.6,10,g],[0,13,m],[-3.6,11,g],[-7,8,m],[-9.6,5,g]])t(a,3.4,1.8,E,T,A-E*.14,0,16+E/2,0,0,-.12);i(a,[[18,20.4,2.4,3843212,-.4,0,17]]);let w=[1,-1].map(A=>{let E=s(a,-1,A*10,8);[[0,9,m],[2.2,8,S],[4.4,7.4,m],[6.6,5,g]].forEach(([T,I,U],P)=>t(E,1.3,2.5,I,U,-P*.9,A*(1+T),P*1.1));for(let T=0;T<3;T++)t(E,1.6,8,.8,y,-.8,A*4.4,-3+T*3.4,0,A*(.1+T*.16));return{q:E,s:A}});u.push((A,E)=>w.forEach(T=>{T.q.rotation.z=T.s*(-.3+Math.sin(E*2.4)*.12)})),i(a,[[1.6,8,1.4,1854024,9.6,0,2.2],[1.8,1.1,1.8,16777215,9.9,2.4,1.6],[1.8,1.1,1.8,16777215,9.9,-2.4,1.6],[1.8,1.1,1.4,16777215,9.9,0,2.8]]),e.stance([.32,-.35],[-.36,-.78]);let p=e.grip(l,{up:1,late:.2,carry:[.07,.04,0],reach:38}),f=10137800,_=13952244;i(p,[[1.7,1.7,44,8163498,0,0,1],[2.1,2.1,2,f,0,0,-6],[2.1,2.1,2,f,0,0,8],[2.4,2.4,3,f,0,0,21],[2,13.4,1.9,f,0,0,23.4],[1.8,1.8,12,f,0,0,29],[1.8,1.8,9,f,0,5.8,28],[1.8,1.8,9,f,0,-5.8,28],[1.3,3.4,1.8,_,0,0,35],[1.2,1.6,2.6,_,0,0,37],[1.3,3,1.8,_,0,5.8,32.6],[1.2,1.4,2.4,_,0,5.8,34.6],[1.3,3,1.8,_,0,-5.8,32.6],[1.2,1.4,2.4,_,0,-5.8,34.6],[2.4,2.4,2,7332032,0,0,26,1]]),e.motes(c,12,(A,E,T)=>{let I=e.fr(E*.35+A/12),U=A*2.4+E*.9;T.x=Math.cos(U)*(14+A%3*4),T.y=Math.sin(U)*(16+A%4*3),T.z=4+I*40,T.s=1.7*(1-I*.6),T.c=A%3?10154216:14745594})},"Ash Shaman"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=11035966,d=9063982,x=3947072,y=5657436,S=14998724,m=11545632,g=6048314;e.eyes(16724e3,14688288),i(r,[[9.6,13.4,15,h,0,0,21],[1.2,5.4,3.8,12088392,4.6,3.2,25],[1.2,5.4,3.8,12088392,4.6,-3.2,25],[1.2,11.6,.8,d,4.7,0,22.8],[1.3,.8,10,d,4.7,0,20],[1.2,10,.8,d,4.7,0,19.6],[1.5,1,5,m,4.8,4.6,21,0,.5],[1.5,1,5,m,4.8,-4.6,21,0,-.5]]);for(let f=-2;f<=2;f++)i(r,[[1.2,1.1,2.8-Math.abs(f)*.3,S,5.9,f*2,27.4+Math.abs(f)*.5]]);i(r,[[1.3,10.6,.9,4862494,5.6,0,28.9]]);for(let f=0;f<2;f++)for(let _=0;_<18;_++){let A=_*Math.PI/9+f*.17,E=4+e.rnd(_*3+f)*2.6;t(r,3.4,3.4,E,(_+f)%3?x:y,Math.cos(A)*(6.4+f*1.6),Math.sin(A)*(9.4+f*1.4),28.4-f*2.2,0,-Math.sin(A)*.3,Math.cos(A)*.3)}i(r,[[11,17,3,x,0,0,29]]),An(e,4862494,14.6,{w:14.8,d:11}),e.skull(r,6.8,0,14.2,1.2);for(let f of[1,-1])for(let _=0;_<3;_++)t(r,1.2,1.2,3.4-_*.5,S,5.8-_*.4,f*(4+_*1.5),12.2);let M=s(r,6,0,13);i(M,[[1.1,5.4,5,m,0,0,-2.6],[1.1,1.6,4.6,m,0,1.8,-6.6],[1.1,1.4,6,9052184,0,0,-7],[1.1,1.6,3.4,m,0,-1.8,-6.4]]);let b=s(r,-6,0,13);i(b,[[1.2,9,6,g,0,0,-3],[1.2,2.6,4,m,0,2,-7],[1.2,3,5,g,0,-2,-7.4]]),u.push((f,_)=>{let A=Math.abs(n.legL.rotation.y);M.rotation.y=-A*.7+Math.sin(_*2)*.03,b.rotation.y=A*.6+n.flow*.2});for(let f of[1,-1]){let _=s(r,0,f*5.6,13);for(let A=0;A<4;A++)t(_,2.5,2.4,6+e.rnd(A+f)*3.4,A%2?g:7232070,-4+A*2.6,f*1,-3.6);u.push(()=>{_.rotation.y=(f>0?n.legL:n.legR).rotation.y*.4})}ln(e,f=>i(f,[[6,5.4,5,g,0,0,-2.6],[5.4,5,4.4,h,0,0,-7.4],[5.8,5.4,1.2,4862494,0,0,-9.6],[8,6,2.8,d,1,0,-11.8],[2,1.2,1.4,h,5,1.8,-12.2],[2,1.2,1.4,h,5,-1.8,-12.2],[2,1.2,1.4,h,5.2,0,-12.2]])),Vt(e,(f,_)=>{e.arm(f,h,d),i(f,[[5.2,5.2,3.4,x,0,0,-9.4],[5,5,1,4862494,0,0,-4.4],[5,1.2,1,m,0,0,-6.4]])});for(let f=0;f<4;f++){for(let _ of[1,-1])for(let A=0;A<4;A++)t(a,3.8,2.4,5+e.rnd(A*7+f*3+_)*3,(A+f)%3?x:y,-8.6+A*3.7,_*(10.5+e.rnd(A+f)*.8),15.4-f*4.4,0,_*.16);for(let _=0;_<6;_++)t(a,2.4,3.9,5+e.rnd(_*5+f)*3,(_+f)%3?x:y,-10.2-e.rnd(_*2+f)*.8,-9.4+_*3.8,15.4-f*4.4,0,0,.16)}for(let f=0;f<5;f++)t(a,17,3.8,2,f%2?x:y,-1.6,-8+f*4,18.2+e.rnd(f)*.8);for(let f of[1,-1]){let _=s(a,-1,f*9.4,13.4,f*-1.15,0,0);for(let A=0;A<7;A++){let E=4.6-A*.54;t(_,E,E,3.6,A<3?3812906:A<5?6048834:9074794,0,0,1.5),A<5&&t(_,E+.4,E+.4,.6,2366490,0,0,2.8),_=s(_,0,0,3,f*(A<2?.16:.36),-.03,0)}}i(a,[[2,15,2.4,S,9.6,0,13.4],[2.4,4,4,S,10,0,3.4],[2.6,1.6,1.6,2761760,10.2,0,4.4]]);for(let f of[1,-1])i(a,[[1.2,4.4,4.2,1840146,10,f*4.6,7],[1.2,2,2,16724e3,10.4,f*4.4,7,1],[1.4,1.2,5,m,10.2,f*1.6,13]]);for(let f=-2;f<=2;f++)t(a,1.6,1.3,2.4,S,10.2,f*1.9,.2);e.stance([.25,-.12],[-.38,-.72]);let v=e.grip(l,{up:1,calm:1,carry:[.06,.04,0]}),w=6966324,p=4994596;i(v,[[1.9,1.9,30,w,0,0,0],[2.3,2.3,5,p,.5,0,-6],[2.3,2.3,4,8544318,-.4,.3,6],[2.8,2.8,3,p,0,0,15],[1.8,1.8,8,w,0,3,18.6,0,-.5],[1.8,1.8,8,w,0,-3,18.6,0,.5],[1.6,1.6,7,p,0,4.4,24.6,0,.35],[1.6,1.6,7,p,0,-4.4,24.6,0,-.35],[1.6,1.6,6,w,2.6,0,19,0,0,.5],[1.4,2.6,1,m,1.6,0,12.6],[1,1,4,S,1.6,1.4,10.6],[1,1,3.4,S,1.6,-1.4,10.8]]),qi(e,v,2.6,16756800,0,0,23,1),e.flame(v,0,0,22,{n:20,r:4.2,h:16,s:4}),e.motes(c,18,(f,_,A)=>{let E=e.fr(_*.45+f/18+e.rnd(f)*.3),T=f*2.4+_*.3;A.x=Math.cos(T)*(8+f%4*4)+Math.sin(_+f)*2*E,A.y=Math.sin(T)*(10+f%5*3.6),A.z=2+E*56,A.s=f%4===3?3*(1-E)+.6:1.5*(1-E)+.3,A.c=f%4===3?4867144:E<.4?16760912:16738848})},"Soul Forger"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=4211276,h=5658980,d=2632242,x=16751146,y=16766072,S=11037236;e.eyes(16769162,16760928);for(let[M,b]of[[o,11],[l,-11]])M.position.y=b;i(r,[[11,15.6,15,u,0,0,21],[2,14,8,h,5.4,0,24.4]]),e.pix(r,["AAAAAAAAAA ","AAAAAAAAAAA"," AAAAAAA   ","   AAAA    ","   AAAA    ","  AAAAAA   "," AAAAAAAA  "],{A:[x,1]},{x:6.5,y:0,z:23.8,k:1,d:.9}),e.pix(r,[" YYYYYY "],{Y:[y,1]},{x:7,y:.4,z:26.8,k:1,d:.6}),i(r,[[1.8,10,2.2,h,5,0,18.6],[1.9,6,.8,x,5.3,0,18.6,1],[1.8,9,2.2,d,5,0,16.2],[1.8,14,10,h,-5.6,0,23.6]]),e.pix(r,["O   O","OO OO"," OOO ","  O  ","  O  "," OOO "],{O:[x,1]},{x:-6.8,z:24,k:1.3,d:.7}),An(e,d,14,{w:16.4,d:11.6,buckle:S}),i(r,[[1.2,2,1.6,y,6.7,0,14,1]]);let m=s(r,6.6,0,13);i(m,[[1.4,9,6,4862494,0,0,-3],[1.4,8,3,4862494,0,0,-7],[1.5,9.2,1,S,0,0,-.6]]),e.pix(m,["O O O","OOOOO"],{O:[x,1]},{x:.9,z:-4.6,k:1,d:.5}),c.push(()=>{m.rotation.y=-Math.abs(n.legL.rotation.y)*.65}),ln(e,M=>i(M,[[7.2,6.6,5,u,.2,0,-3],[8.4,5.6,3.8,h,.8,0,-6.2],[.8,2.4,2.4,x,5.2,0,-6.2,1],[7.2,6.6,4,u,.2,0,-9.2],[7.6,6.9,.7,x,.2,0,-8,1],[9.6,7.4,3,h,1.2,0,-11.6],[9.8,7.6,.8,d,1.2,0,-12.8]])),Vt(e,(M,b)=>{e.arm(M,d,h,{w:5.4}),i(M,[[12,11,5,h,0,b*1.8,.4],[10.4,9.6,2.6,u,0,b*2,3.8],[7,6.4,1.4,h,0,b*2.2,5.6],[12.4,11.4,1,x,0,b*1.8,-2.4,1],[7,7,6,u,0,0,-9.4],[7.4,7.4,.9,x,0,0,-6.8,1],[7.4,7.4,.9,S,0,0,-12],[5.6,5.6,3.6,h,0,0,-14]]),e.pix(M,["O O","OOO"," O ","O O"],{O:[y,1]},{x:6.2,y:b*1.8,z:1.4,k:1,d:.6}),e.pix(M,["OO","O ","OO"],{O:[x,1]},{x:3.7,y:0,z:-9.4,k:1,d:.5})}),i(a,[[2,1.6,8,14193210,10.2,0,15.4],[19,2.2,2.6,14193210,-.4,0,19.6]]),e.stance([.2,-.55],[-.28,-.8]);let g=e.grip(l,{up:1,carry:[.16,-.12,0],reach:34});i(g,[[2.3,2.3,36,5001050,0,0,2],[3,3,2.4,S,0,0,-16],[2.8,2.8,1.4,S,0,0,-4],[2.8,2.8,1.4,S,0,0,4],[3.4,3.4,3,d,0,0,18],[11.4,17,10.4,u,0,0,25],[11.8,2.4,10.8,h,0,6.4,25],[11.8,2.4,10.8,h,0,-6.4,25],[12,5,5,x,0,0,25,1],[12.3,2.4,2.4,y,0,0,25,1],[9.4,1,8.4,x,0,8.7,25,1],[9.4,1,8.4,x,0,-8.7,25,1],[7,1.2,6,y,0,8.8,25,1],[7,1.2,6,y,0,-8.8,25,1],[7,7,1.4,S,0,0,30.6]]),e.motes(g,14,(M,b,v)=>{let w=e.fr(b*1.1+M/14+e.rnd(M)*.2),p=M%2?1:-1;v.x=Math.sin(M*2.4)*4,v.y=p*(8.6+w*3),v.z=26+w*13,v.s=(M%3?1.3:2.2)*(1-w)+.2,v.c=w<.35?16773296:w<.7?x:14176284})},"Mirror Jester"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3421247,d=2368558,x=12595328,y=9314400,S=15777840,m=15789284;e.eyes(14688304,16732256);for(let p of[1,-1]){let f=p>0?h:x,_=p>0?d:y;i(r,[[10,6.75,16,f,0,p*3.4,21],[1.2,1.8,1.8,p>0?x:h,5.1,p*3.6,24.6,0,.78],[1.2,1.8,1.8,p>0?x:h,5.1,p*3.6,19.4,0,.78],[10.2,1,16,_,0,p*6.5,21]])}for(let p=0;p<3;p++)t(r,1.2,1.5,1.5,S,5.6,0,25-p*3.6);An(e,d,14.4,{buckle:S});for(let p=0;p<14;p++){let f=p*Math.PI/7,_=Math.cos(f)*7.4,A=Math.sin(f)*10.4,E=p%2?x:h;t(r,3.6,4,3.6,E,_,A,27.6),t(r,2,2,2.2,E,_*1.12,A*1.1,25),p%2===0&&t(r,1.4,1.4,1.4,S,_*1.18,A*1.14,23.4)}i(r,[[10,14,2.6,y,0,0,29.6]]);let g=[];for(let p=0;p<10;p++){let f=p*Math.PI/5+.31,_=s(r,Math.cos(f)*4.6,Math.sin(f)*6.4,13.6),A=p%2?h:x;i(_,[[3.2,3.6,3,A,0,0,-1.4],[2,2.2,2.4,A,0,0,-4],[1.2,1.2,1.2,S,0,0,-5.6]]),g.push({q:_,a:f})}u.push((p,f)=>g.forEach((_,A)=>{let E=n.flow*.3+.16+Math.sin(f*3+A)*.04;_.q.rotation.set(Math.sin(_.a)*E,-Math.cos(_.a)*E,0)})),n.clear(n.legL,n.legR),ln(e,(p,f)=>{let _=f>0?h:x;i(p,[[5.6,5.2,11,_,0,0,-5.5],[1,2,2,f>0?x:h,2.6,0,-4,0,.78],[8,5.8,2.8,f>0?x:h,1.2,0,-11.8],[3,3.6,2.6,f>0?x:h,5.6,0,-10.6],[2,2.4,2.4,f>0?x:h,7,0,-8.8],[1.8,1.8,1.8,S,7.4,0,-7]])}),Vt(e,(p,f)=>{let _=f>0?h:x;e.arm(p,_,m),i(p,[[6,6,2.6,f>0?x:h,0,0,-1],[5.4,5.4,1.6,f>0?x:h,0,0,-9.8],[4.8,4.8,1,S,0,0,-11.2]])}),i(a,[[21,10.8,4.6,h,-.2,5.3,16.6],[21,10.8,4.6,x,-.2,-5.3,16.6],[16,8.6,3,h,-.4,4.2,20],[16,8.6,3,x,-.4,-4.2,20],[1.6,20,1.6,S,10,0,14.2],[5,21.4,12,d,-8.6,0,8]]);for(let p of[1,-1])i(a,[[10,1.4,10,p>0?h:x,-3.6,p*10.2,9]]);let M=[1,-1].map(p=>{let f=p>0?h:x,_=p>0?4868696:14702752,A=[],E=s(a,-.6,p*5.4,20.4,p*-.5,0,0);for(let T=0;T<7;T++){let I=9.4-T*1.05;t(E,I,I,4,T%2?_:f,0,0,1.4),A.push({q:E,r:p*(T?-.28-T*.035:-.5)}),E=s(E,0,0,3.2)}return qi(e,E,2.3,S,0,0,1.4),i(E,[[4.8,1,.8,9071128,0,0,.8]]),{s:p,ch:A}});i(a,[[3,3,3,S,10.6,0,17.4]]),u.push((p,f)=>M.forEach(_=>_.ch.forEach((A,E)=>{A.q.rotation.x=A.r+Math.sin(f*(2.2+n.flow*7)-E*.55+_.s)*(.03+n.flow*.09),A.q.rotation.y=-n.flow*.07*E+Math.sin(f*1.7-E*.4)*.02})));let b=(p,f)=>{let _=[" W     ","WWW    ","WLWW   ","WLLWW  ","WWLLWW "," WWLLWW"," WWWLLW","  WWWWW","   WWW ","    W  "];e.pix(p,_,{W:11061468,L:[16055551,1]},{k:f,d:.9})},v=[[4,26,40,1.25],[2,-26,41,1.3],[7,23,12,.9],[7,-23,12,.8],[-6,14,55,.7],[-2,-30,24,.6]].map(([p,f,_,A],E)=>{let T=s(c,p,f,_);return b(T,A),{q:T,x:p,y:f,z:_,i:E}});u.push((p,f)=>v.forEach(_=>{let A=n.burst,E=A*2.4,T=Math.cos(E),I=Math.sin(E),U=1-n.gather*.3*(1-A)+A*.25;_.q.position.set((_.x*T-_.y*I)*U,(_.x*I+_.y*T)*U,_.z+Math.sin(f*1.4+_.i*1.7)*2+(28-_.z)*A*.6),_.q.rotation.set(Math.sin(f*.8+_.i)*.4+_.i*.7,0,Math.sin(f*.9+_.i*1.3)*.8+E)})),e.stance([.62,-.98],[-.5,-.95]);let w=e.grip(l,{up:1,x:2.4,strike:"along",carry:[.2,.25,0],reach:18});i(w,[[1.9,1.9,5,y,0,0,-.4],[2.2,2.2,1.4,S,0,0,-3],[1.8,5,1.2,S,0,0,2.4],[1.1,2.8,9,13950184,0,0,7.4],[1.2,1.2,9,16777215,0,-.9,7.4],[1,1.8,2.6,13950184,0,-.5,13],[.9,.9,1.6,16777215,0,-.9,14.8]])},"Cyber Priest"(n,e){n.tone=[.85,.85];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=2895418,d=1842727,x=4079954,y=14176496,S=5959904,m=14221306;e.eyes(7332056,14745596,10506456,9105638),Xn(e,h),i(r,[[1.2,5.4,14,d,5,0,20.6],[1.5,1,14,y,5.4,3.2,20.6,1],[1.5,1,14,y,5.4,-3.2,20.6,1],[1,1,6,S,5.3,0,18,1],[10.3,.8,9,y,0,6.9,21,0],[10.3,.8,9,y,0,-6.9,21,0]]),e.pix(r,[" CCC ","C   C","C W C","C   C"," CCC "],{C:[S,1],W:[m,1]},{x:6,z:25,k:1.1,d:.9}),i(r,[[11,17,3,h,0,0,29],[11.4,17.6,.9,y,0,0,27.4,1]]),An(e,d,14.2),i(r,[[1,4,1.4,S,5.8,0,14.2,1]]);let g=[1,-1].map(_=>{let A=s(r,0,_*4.4,13.6);return i(A,[[12,6.6,5,h,0,_*1.2,-2.2],[13,7.2,5,h,0,_*1.7,-6.6],[13.4,7.6,1,y,0,_*1.7,-9.2,1],[1.2,1,9.6,y,6.4,_*-2,-4.6,1],[.8,1,5,S,6.8,_*2.6,-5,1],[5,.8,1,S,-1,_*5.5,-5.4,1],[1,.8,3.4,S,1.6,_*5.5,-4,1]]),A});u.push((_,A)=>g.forEach((E,T)=>{let I=T?n.legR:n.legL;E.rotation.y=I.rotation.y*.45+n.flow*.12,E.rotation.x=(T?-1:1)*(.07+n.flow*.1+Math.sin(A*1.8+T)*.015)})),i(r,[[1.2,13,3,h,-5.8,0,22]]),e.pix(r,["N  N  N","N  N  N","NN N NN"," N N N "," NNNNN ","   N   ","   N   "],{N:[S,1]},{x:-6.4,z:20.6,k:1.5,d:.7,back:1}),ln(e,_=>i(_,[[5.8,5.2,9,d,0,0,-5],[8.6,6.2,3,x,1.2,0,-11.4],[8.8,6.4,.9,S,1.2,0,-12.6,1],[1,6.4,.9,y,5.4,0,-10.8,1],[.8,1,5,S,3,0,-5.6,1]])),Vt(e,_=>{e.arm(_,h,2767428),e.sleeve(_,h,{w:8,e:y,g:1}),i(_,[[.8,1,6,S,2.4,0,-4,1],[4.2,4.2,.8,S,0,0,-14,1]])}),e.hood(h,y,{d,g:1}),i(a,[[1.2,1.2,5,S,9.7,2.4,9,1],[1.2,1.2,5,S,9.7,-2.4,9,1],[1.2,5.4,1.2,S,9.7,0,11.6,1],[1.2,1.2,3,S,9.7,0,3.4,1],[1.2,1.2,3,S,9.6,5,4.6,1],[1.2,1.2,3,S,9.6,-5,4.6,1]]),e.stance([.4,-.85],[-.5,-1.15]);let M=(_,A,E)=>{let T=A[0].length+4,I=A.length+4;e.veil(_,.4,T*E,I*E,1862248,-.3,0,0),i(_,[[.8,T*E,E,S,0,0,I*E/2,1],[.8,T*E,E,S,0,0,-I*E/2,1],[.8,E,I*E,S,0,T*E/2,0,1],[.8,E,I*E,S,0,-T*E/2,0,1]]),e.pix(_,A,{C:[S,1],W:[m,1]},{k:E,d:.8})};n.veilO=.5;let b=[[4,25,34,.95,["CC CCCC","       ","CCCC CC","       ","CC CC  ","       ","CCCCCC "]],[4,-25,40,1,["CWC  CC","CCC C  ","     CC","CC CCC ","C C    ","CCC CCC","  C  C "]]].map(([_,A,E,T,I],U)=>{let P=s(c,_,A,E,0,0,U?.35:-.35);return M(P,I,T),{q:P,z:E,i:U}}),v=[[6,23,52,["CCC","C C","C C","C C","CCC"]],[6,18,54,[" C ","CC "," C "," C ","CCC"]],[6,-20,56,[" C ","CC "," C "," C ","CCC"]],[6,24,14,["CCC","C C","C C","C C","CCC"]],[6,-24,18,[" C ","CC "," C "," C ","CCC"]]].map(([_,A,E,T],I)=>{let U=s(c,_,A,E);return e.pix(U,T,{C:[3850424,1]},{k:.9,d:.7}),{q:U,z:E,i:I}}),w=e.grip(l,{up:1,strike:"keep",x:2,z:-15}),p=s(w,0,0,10);i(p,[[2,3.4,10,m,0,0,0,1],[2,10,3.4,m,0,0,0,1],[1.4,4.6,11.2,S,0,0,0,1],[1.4,11.2,4.6,S,0,0,0,1]]);let f=s(p,0,0,0);for(let _=0;_<12;_++){let A=_*Math.PI/6;t(f,1,2.2,.9,_%3?S:y,0,Math.cos(A)*8.6,Math.sin(A)*8.6,1,A+Math.PI/2)}u.push((_,A)=>{let E=n.burst,T=_.act==="cast"||_.anim==="cast"?1:0;n.heal=(n.heal||0)+(T-(n.heal||0))*.12,p.position.set(E*26,0,10+Math.sin(A*2)*1-E*9),p.scale.setScalar(1+n.gather*.25+E*.5+n.heal*.5),p.rotation.z=Math.sin(A*.9)*.5*(1-E),f.rotation.x=A*(1.2+n.gather*4),b.forEach(I=>{I.q.position.z=I.z+Math.sin(A*1.3+I.i*2)*1.6,I.q.scale.setScalar(1+n.heal*.35)}),v.forEach(I=>{I.q.position.z=I.z+e.fr(A*.25+I.i*.3)*9,I.q.visible=e.fr(A*1.7+I.i*.37)>.16})})}};var ah=40*Math.PI/180,Zn=Math.sin(ah),Yi=Math.cos(ah),ia=Math.SQRT1_2,En=[ia,-ia],en=[-ia,-ia],Bx=-Math.PI/4,zx=n=>n/Math.sqrt(Zn);function cd(n,e,t,i,s,r=4e3){let a=2*s/t,o=2*s/i,l=En[0]*n+En[1]*e,c=en[0]*n+en[1]*e;return[a*En[0],a*En[1],0,-a*l,o*en[0]*Zn,o*en[1]*Zn,o*Yi,-o*Zn*c,en[0]*Yi/r,en[1]*Yi/r,-Zn/r,-Yi*c/r,0,0,0,1]}function kx(n,e,t,i,s,r,a,o){let l=n-i,c=e-s;return{x:r/2+o*(l*En[0]+c*En[1]),y:a/2-o*((l*en[0]+c*en[1])*Zn+t*Yi)}}function Gx(n,e,t,i,s,r,a,o=0){let l=(n-s/2)/a,c=(r/2-e)/a,u=(c-o*Yi)/Zn;return{x:t+l*En[0]+u*en[0],y:i+l*En[1]+u*en[1]}}function oh(n,e,t,i){return((n-t)*en[0]+(e-i)*en[1])*Yi}function Vx(n,e,t){return(n/(2*t)+e/(2*t)/Zn)*ia}function lh(n,e,t,i,s,r,a,o=60){let l=n-t,c=e-i,u=l*En[0]+c*En[1],h=(l*en[0]+c*en[1])*Zn;return Math.abs(u)<s/(2*a)+o&&h>-r/(2*a)-o-120&&h<r/(2*a)+o}var hd=[en[0]*Zn,en[1]*Zn,Yi];var Ht={skin:1578e4,hair:3811872,hat:7034176,band:3812384,coat:13808774,coatD:12098156,shirt:3752014,tie:9054762,legs:4866616,shoe:2106156,eye:1844272,gun:2763828},Hx=.28;function Wx(n,e=1){let{w:t,h:i,front:s,side:r,back:a,cx:o,sx:l,top:c,k:u}=n,h=(w,p,f)=>p>=0&&f>=0&&p<t&&f<i&&w[(f*t+p)*4+3]>100,d=(w,p,f)=>{let _=(f*t+p)*4;return w[_]<<16|w[_+1]<<8|w[_+2]},x=Math.ceil(t/e),y=Math.ceil(i/e),S=new Uint8Array(x*x*y),m=(w,p,f)=>S[(f*x+p)*x+w],g=w=>w*e+(e>>1);for(let w=0;w<y;w++)for(let p=0;p<x;p++)if(h(s,g(p),g(w)))for(let f=0;f<x;f++)h(r,g(f),g(w))&&(S[(w*x+f)*x+p]=1);let M=[],b=[],v=e*u;for(let w=0;w<y;w++)for(let p=0;p<x;p++)for(let f=0;f<x;f++){if(!m(f,p,w))continue;let _=p+1>=x||!m(f,p+1,w),A=p===0||!m(f,p-1,w),E=f===0||f+1>=x||!m(f-1,p,w)||!m(f+1,p,w),T=w===0||!m(f,p,w-1),I=w+1>=y||!m(f,p,w+1);if(!_&&!A&&!E&&!T&&!I)continue;let U=g(f),P=g(w),N=g(p),L=Math.round(2*o-U-1),O;_?O=d(s,U,P):A?O=h(a,L,P)?d(a,L,P):d(s,U,P):E&&!T&&N>=l-(n.face||0)?O=d(s,U,P):O=d(r,N,P),M.push((N-l)*u,(U-o)*u,(c-P)*u,O),b.push((_?1:0)|(A?2:0)|(f+1>=x||!m(f+1,p,w)?4:0)|(f===0||!m(f-1,p,w)?8:0)|(T?16:0)|(I?32:0))}return{list:M,size:v,seen:b}}function ch(n){let{w:e,h:t,front:i,ax:s,ay:r,k:a,z0:o}=n,l=[];for(let c=0;c<t;c++)for(let u=0;u<e;u++){let h=(c*e+u)*4;if(i[h+3]<=100)continue;let d=i[h]<<16|i[h+1]<<8|i[h+2];for(let x=-1;x<=1;x++)l.push((u-s)*a,x*a,o-(c-r)*a,d)}return{list:l,size:a}}var Xx=.55,ud=-.3,hh=n=>{let e=new Ot({color:n});return e.onBeforeCompile=t=>rr(e,t),e};function qx(){let n=new Ut({color:16777215}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{rr(n,t),t.uniforms.uFlash=e,t.fragmentShader=`uniform float uFlash;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*`+Xx.toFixed(2)+"+vec3(uFlash);")},n}var uh=Xi(1,1,1);function cr(n,e){let t=e.list.length/4,i=qx(),s=new Pn(uh,i,Math.max(1,t)),r=new bt,a=new Ne;for(let o=0;o<t;o++){let l=o*4;r.position.set(e.list[l],e.list[l+1],e.list[l+2]),r.scale.setScalar(e.size),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.setHex(e.list[l+3]),s.setColorAt(o,a)}return s.count=t,s.castShadow=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),n&&((n.vmats||(n.vmats=[])).push(i),(n.vmeshes||(n.vmeshes=[])).push(s)),s}var Zi=new WeakMap,pl=(n,e)=>{let t=Zi.get(n);return t||(t=Wx(n,e),Zi.set(n,t)),t};function fd(n){let e=new Ut({color:n});return e.emissive.setHex(n).multiplyScalar(Hx),e.userData.base=e.emissive.clone(),e.onBeforeCompile=t=>rr(e,t),e}function hr(){let n=new Map,e=[],t=new Map,i=h=>(n.has(h)||n.set(h,fd(h)),n.get(h)),s=h=>(t.has(h)||t.set(h,hh(h)),t.get(h)),r=(h,d,x,y,S,m,g,M,b)=>{let v=Xi(d,x,y);e.push(v);let w=new lt(v,b?s(S):i(S));return w.position.set(m,g,M),w.castShadow=!b,h.add(w),w},a=new Je,o=new Je,l=new Je;a.add(o),o.position.z=24,o.add(l),l.position.z=-24;let u={root:a,body:o,inner:l,part:r,limb:(h,d,x)=>{let y=new Je;return y.position.set(h,d,x),l.add(y),y},mats:n,lean:0,wpn:null,wpnG:null,dispose(){e.forEach(h=>h.dispose()),n.forEach(h=>h.dispose()),t.forEach(h=>h.dispose()),(u.vmeshes||[]).forEach(h=>{h.material.dispose(),h.dispose()})}};return u}var Ci=6965802,ta=4861984,qn=11055288,ar=2763828,Jf=14262826,Yx={knife:[[1.4,1,8,qn,1,0,-19.5],[2,2,3,ta,1,0,-15.5]],cane:[[1.6,1.6,16,2105900,1,0,-22],[3,3,2,Jf,1,0,-14.5]],baton:[[2,2,12,2105900,1,0,-20]],pin:[[3,3,11,13148272,1,0,-20.5],[1.4,1.4,3,Ci,1,0,-14],[1.4,1.4,3,Ci,1,0,-27.5]],wrench:[[2,1.4,12,qn,1,0,-20],[2,5,3,qn,1,0,-27]],hook:[[1.6,1.6,14,5593696,1,0,-21],[1.6,4,1.6,5593696,1,1.6,-28]],torch:[[3,3,8,ar,1,0,-18],[3.4,3.4,1.2,16774848,1,0,-22.6,1]],money:[[6,6,6,9075264,1,0,-19],[2,2,2,5917224,1,0,-15.4]],gavel:[[1.6,1.6,10,Ci,1,0,-19],[3,7,3,ta,1,0,-25]],bat:[[2.4,2.4,12,13146720,1,0,-20],[3.4,3.4,7,13146720,1,0,-28.5]],shovel:[[1.6,1.6,16,Ci,1,0,-22],[1,6,7,qn,1,0,-32.5]],cleaver:[[1.8,1.8,5,ta,1,0,-16],[1.2,8,10,qn,1,2.5,-23]],axe:[[2,2,16,11542560,1,0,-22],[1.2,8,6,qn,1,3,-28]],pistol:[[3,2.4,9,ar,1.2,0,-19],[4,2.4,2.6,ar,3.4,0,-15.2]],wind:[[5.4,5.4,4.4,"wc",0,0,-14.4,1]],camera:[[5,4,4,ar,1.5,0,-17],[1.5,2.5,2.5,7329535,4.2,0,-17,1]],tommy:[[3,2.4,13,ar,1.2,0,-21],[4,4,4,ar,1.2,0,-19],[2,2,3,Ci,1.2,0,-14.5]],blaster:[[3.4,3,10,6975608,1.2,0,-19.5],[3,3,2,"wc",1.2,0,-25.5,1]],candle:[[2.4,2.4,6,15261904,1,0,-17],[1.6,1.6,2.4,"wc",1,0,-21.4,1]],book:[[6,2,8,"wc",2,0,-16],[6.2,1,7.4,15261904,2,1.2,-16]],flask:[[4,4,5,"wc",1.5,0,-17.5,1],[1.6,1.6,2.4,14210248,1.5,0,-14.6]],orb:[[5,5,5,"wc",1.5,0,-17.5,1]],sword:[[2.4,1.2,18,"wc",1,0,-23],[2,6,1.4,ta,1,0,-14.6]],scythe:[[1.6,1.6,20,ta,1,0,-24],[1,10,2,qn,1,4,-34]],hammer:[[1.8,1.8,14,Ci,1,0,-20],[6,9,6,8026752,1,0,-27]],trident:[[1.6,1.6,20,4885152,1,0,-24],[1,1,5,qn,1,0,-36],[1,1,4,qn,1,2.5,-35],[1,1,4,qn,1,-2.5,-35]],staff:[[2,2,22,Ci,1,0,-25],[3.4,3.4,3.4,"wc",1,0,-37.5,1]],bow:[[1.2,1.6,22,Ci,2.5,0,-15],[1,1,22,15261904,1,0,-15]],spear:[[1.6,1.6,24,Ci,1,0,-26],[2,2,4,qn,1,0,-40]],censer:[[1,1,6,9079434,1,0,-17],[4,4,4,Jf,1,0,-22]],herb:[[2,2,8,4160058,1,0,-18],[4,4,3,7323466,1,0,-23]],cards:[[3,1,4,15657696,2,0,-16],[3,1,4,10491928,2.4,1,-16.4]],medkit:[[6,3,5,15657696,1,0,-17],[1,1.2,3,13117480,2.6,0,-17]],shield:[[2,12,14,"wc",2.6,0,-10]]},Zx={wind:7334143,blaster:3852378,candle:10506456,book:5913210,flask:3852378,orb:10506456,sword:5913226,staff:7332e3,shield:6976648};function Kx(n,e){if(n.offA===e||(n.offA=e,n.alpha=void 0,n.offG&&(n.offG.parent.remove(n.offG),n.offG.traverse(s=>{s.isInstancedMesh&&(s.material.dispose(),s.dispose())}),n.offG=null),!e||!n.armL))return;let t=new Je;(n.wpn==="shield"?n.armR:n.armL).add(t),n.offG=t;let i=Zi.get(e);i||(i=ch(e),Zi.set(e,i)),t.add(cr(null,i))}function ml(n,e,t,i){if(n.wpn===e&&n.wpnC===t&&n.wpnA===i)return;if(n.wpn=e,n.wpnC=t,n.wpnA=i,n.alpha=void 0,n.wpnG&&(n.wpnG.parent.remove(n.wpnG),n.wpnG.traverse(o=>{o.isMesh&&o.geometry!==uh&&o.geometry.dispose(),o.isInstancedMesh&&(o.material.dispose(),o.dispose())})),n.wpnG=null,i){let o=new Je;(e==="shield"?n.armL:n.armR).add(o),n.wpnG=o,e==="shield"&&(o.rotation.z=Math.PI/2,o.position.set(3,2,4));let l=Zi.get(i);l||(l=ch(i),Zi.set(i,l));let c=cr(null,l);o.add(c),n.wpnMat=c.material;return}let s=Yx[e];if(!s)return;let r=new Je;(e==="shield"?n.armL:n.armR).add(r),n.wpnG=r;let a=t||Zx[e]||11055288;for(let o of s){let l=Xi(o[0],o[1],o[2]),c=o[3]==="wc"?a:o[3],u=new lt(l,o[7]?hh(c):fd(c));u.position.set(o[4],o[5],o[6]),u.castShadow=!o[7],o[7]||n.mats.set("w"+n.mats.size,u.material),r.add(u)}}function $x(n){let e=hr(),{part:t,limb:i,inner:s}=e;e.legL=i(0,3.6,14),e.legR=i(0,-3.6,14);for(let o of[e.legL,e.legR])t(o,5.5,5,12,Ht.legs,0,0,-6),t(o,8,6,3,Ht.shoe,1.2,0,-12.5);t(s,10,14,7,Ht.coatD,0,0,11.5),t(s,10,14,15,Ht.coat,0,0,22.5),t(s,1,5,11,Ht.shirt,5.2,0,23),t(s,1.2,1.8,8,Ht.tie,5.6,0,22.5),t(s,10.6,14.6,1.6,Ht.band,0,0,16),e.armL=i(0,9,29),e.armR=i(0,-9,29);for(let o of[e.armL,e.armR])t(o,4.6,4.6,13,Ht.coat,0,0,-6.5),t(o,4,4,3,Ht.skin,0,0,-14.3);let r=e.head=i(0,0,30.5);if(n&&n.head)return r.position.z=29.5,e.headTilt=ud,r.add(cr(e,pl(n.head))),ml(e,"pistol"),e;t(r,14,14,13,Ht.skin,0,0,6.5),t(r,6,14.4,6,Ht.hair,-4.4,0,8),t(r,14.4,14.4,2,Ht.hair,-.2,0,12.4),t(r,1,2.4,2.8,Ht.eye,7.1,3.2,6.8),t(r,1,2.4,2.8,Ht.eye,7.1,-3.2,6.8),t(r,1,3.2,.8,Ht.hair,7.1,3.2,8.9),t(r,1,3.2,.8,Ht.hair,7.1,-3.2,8.9),t(r,1,7,2.2,13146232,7.1,0,2.2),t(r,1,3,1,9062970,7.2,0,3.4);let a=new Je;return a.position.set(-1.5,0,14),a.rotation.y=-.18,r.add(a),t(a,17,17,1.6,Ht.hat,0,0,0),t(a,11.6,11.6,6,Ht.hat,0,0,3.6),t(a,12,12,1.6,Ht.band,0,0,1.4),t(a,11.6,4,1.4,5916210,0,0,6.6),ml(e,"pistol"),e}function Qx(){let n=new Je,e={root:n,form:1,frames:new Map,vmats:[],vmeshes:[],dispose(){e.vmeshes.forEach(t=>{t.material.dispose(),t.dispose()})}};return e}function jx(n,e){let t=n.frames.get(e);return t||(t=cr(n,pl(e,e.step||2)),n.root.add(t),n.frames.set(e,t)),t}var It={navy:2502730,navyD:1581114,navyL:3424350,fur:4861984,furL:9071178,furD:2759184,boot:3810324,claw:15788760,eye:16764992,gold:15255900,nose:1052688};function Jx(){let n=hr(),{part:e,limb:t,inner:i}=n;n.lean=.22,n.legL=t(0,4.2,15),n.legR=t(0,-4.2,15);for(let o of[n.legL,n.legR])e(o,6.5,6,8,It.navyD,0,0,-4),e(o,5.5,5.5,6,It.navy,-1.5,0,-10),e(o,9,6.5,3,It.boot,1.8,0,-13.6);e(i,12,16,8,It.navy,0,0,13),e(i,12,17,16,It.navy,0,0,25),e(i,1,7,13,It.furL,6.3,0,25),e(i,1.3,2,9,9054762,6.9,0,25),e(i,12.6,17.4,1.8,It.navyD,0,0,18.5),e(i,4,12,5,It.fur,-6,0,33);let s=new Je;s.position.set(-6.5,0,15),s.rotation.y=.9,i.add(s),e(s,5,5,14,It.fur,0,0,-6),e(s,4,4,5,It.furL,0,0,-14),n.armL=t(0,11,32),n.armR=t(0,-11,32);for(let o of[n.armL,n.armR]){e(o,5.5,5.5,14,It.navy,0,0,-7),e(o,5.5,5.5,4,It.fur,0,0,-15.5);for(let l=-1;l<=1;l++)e(o,1,1.2,3.5,It.claw,2.6,l*1.8,-19)}let r=n.head=t(1,0,33.5);e(r,13,13,12,It.fur,0,0,6),e(r,8,8,6,It.furL,9,0,3.5),e(r,2,3,2,It.nose,13.2,0,5.6),e(r,6,7,1.6,It.claw,9.5,0,1.2),e(r,1,2.2,2.2,It.eye,6.6,3.2,8),e(r,1,2.2,2.2,It.eye,6.6,-3.2,8),e(r,3,3,6,It.fur,-2,4.6,14),e(r,3,3,6,It.fur,-2,-4.6,14);let a=new Je;return a.position.set(0,0,12.4),a.rotation.y=-.12,r.add(a),e(a,13.6,13.6,4,It.navy,-1,0,1.6),e(a,6,12,1.2,1052696,6,0,0),e(a,1,3,3,It.gold,5.9,0,2.4),n}var Yn=n=>n?parseInt(String(n).replace("#","").slice(0,6),16):0;function e2(n,e,t){let i=hr(),s=jf[e],r=s&&Qf(i,e+(t&&t.head?"":"-")),{part:a,limb:o,inner:l}=i,c=Yn(n.s)||1578e4,u=Yn(n.h)||3811872,h=Yn(n.t)||5592422,d=Yn(n.t2)||14540253,x=Yn(n.b)||3752014,y=Yn(n.f)||2106156,S=Yn(n.hc)||3355443,m=Yn(n.mc),g=Yn(n.wc),M=n.o||"shirt",b=M==="robe"||M==="dress",v=M==="coat";i.legL=o(0,3.6,13),i.legR=o(0,-3.6,13);for(let f of[i.legL,i.legR])a(f,5.5,5,11,b?h:x,0,0,-5.5),a(f,7.5,6,2.6,y,1,0,-11.7);if(!s){if(b?a(l,10,14,9,h,0,0,8.5):v&&a(l,10,14,6,h,0,0,11),a(l,10,13.5,16,h,0,0,21),M==="ribs")for(let f=0;f<4;f++)a(l,1,10,1.4,d,5.3,0,16+f*3.2);else M==="hivis"?(a(l,10.4,13.9,2,d,0,0,19),a(l,10.4,13.9,2,d,0,0,24),a(l,10.4,2,10,d,0,4,22),a(l,10.4,2,10,d,0,-4,22)):M==="falcon"?(a(l,1,9,7,d,5.3,0,23),a(l,1,3,3,15788248,5.6,0,25)):M==="suit"?(a(l,1,4,12,15657696,5.3,0,22),a(l,1.2,1.6,8,d,5.7,0,22.5)):M==="hoodie"?(a(l,1,8,4,d,5.3,0,17),a(l,6,15,4,h,-3,0,29.5)):M==="stripe2"?(a(l,10.4,13.9,2,d,0,0,20),a(l,10.4,13.9,2,d,0,0,24)):M==="vest"||M==="open"||v||b||M==="belt"||M==="sash"?a(l,1,4.5,13,d,5.3,0,21.5):a(l,1,8,4,d,5.3,0,25);a(l,10.6,14.1,1.6,M==="belt"||M==="sash"?d:2761760,0,0,14.5),n.cp&&a(l,1.6,13,17,Yn(n.cp),-5.8,0,20)}i.armL=o(0,8.8,28),i.armR=o(0,-8.8,28);let w=n.w==="fist"&&g;for(let f of[i.armL,i.armR])a(f,4.4,4.4,12,h,0,0,-6),a(f,4,4,3,w?g:c,0,0,-13.4);let p=i.head=o(0,0,29.5);if(t&&t.head)i.chibi=1,i.headTilt=ud,s||p.add(cr(i,pl(t.head)));else{let f=n.hs==="bald",_=n.m==="void";a(p,13.5,13.5,12.5,_?c||1381918:c,0,0,6.2);let A=n.hat==="hood"||n.hat==="helm"||n.hat==="riot"||n.hat==="falcon"||n.hat==="fire";!f&&!A&&(a(p,13.9,13.9,2.2,u,-.2,0,12),a(p,5,13.9,7,u,-4.4,0,7.5),(n.hs==="long"||n.hs==="pony"||n.hs==="bun"||n.hs==="bob")&&a(p,4,n.hs==="bob"?14:9,n.hs==="long"?11:8,u,-7.6,0,n.hs==="long"?2:3.5));let E=I=>{a(p,1,2.2,2.6,I,6.85,3,7),a(p,1,2.2,2.6,I,6.85,-3,7)};if(n.m==="skull"){a(p,1,3.2,3.2,1381918,6.85,3,6.8),a(p,1,3.2,3.2,1381918,6.85,-3,6.8),a(p,1,1.6,1.6,1381918,6.85,0,3.6);for(let I=-1;I<=1;I++)a(p,1,1.4,1.6,2763314,6.85,I*2.6,1.2)}else if(n.m==="void"){let I=m||d||10506456;a(p,1,2.6,1.8,I,6.85,3,7,1),a(p,1,2.6,1.8,I,6.85,-3,7,1)}else n.m==="goggles"?(a(p,1.6,13.8,3.2,2763314,6.4,0,7.4),a(p,1.2,3.4,2.4,m||7329535,7.2,3,7.4,1),a(p,1.2,3.4,2.4,m||7329535,7.2,-3,7.4,1)):n.m==="glasses"?(E(1844272),a(p,1.2,11,1,2763314,7.1,0,8.4),a(p,1.2,3.2,3,10146024,7.2,3,7,1),a(p,1.2,3.2,3,10146024,7.2,-3,7,1)):n.m==="shade"?a(p,1.4,12,2.6,1052692,7,0,7.2):n.m==="falcon"?(a(p,1.4,12,3,1381918,7,0,7.4),a(p,1.2,2.2,2.6,m||7334143,7.6,2.6,7.4,1),a(p,1.2,2.2,2.6,m||7334143,7.6,-2.6,7.4,1),a(p,1.2,2,2,m||7334143,7.6,0,6,1)):n.m==="domino"?(a(p,1.2,11,2.6,m||2105900,7,0,7.2),E(15657696)):E(1844272);n.m==="bandana"&&a(p,1.2,13.8,4,m||2105900,6.6,0,2.6);let T=n.hat;if(T==="hood")a(p,15,15.5,4,S,-1,0,13.6),a(p,6,15.5,13,S,-5.4,0,6.4),a(p,9,2,11,S,1.8,7.3,6.2),a(p,9,2,11,S,1.8,-7.3,6.2);else if(T==="helm"||T==="riot")a(p,14.8,14.8,8,S,-.4,0,10.4),a(p,2,14.8,2,S,7,0,7),T==="riot"&&a(p,1,12,5,6976648,7.6,0,5.4);else if(T==="fire")a(p,15,15,5,S,-.4,0,14.6),a(p,4,16.4,1.6,S,-8,0,12.4),a(p,17,17,1.4,S,-.4,0,12.2),a(p,1,5,4,15251498,7.6,0,15);else if(T==="falcon")a(p,14.8,14.8,9,S,-.4,0,10.6),a(p,6,2,9,15657696,-3,7.8,15),a(p,6,2,9,15657696,-3,-7.8,15),a(p,4,2,5,15657696,-6.5,8.4,20),a(p,4,2,5,15657696,-6.5,-8.4,20);else if(T==="horn")a(p,3,3,6,S,0,5.6,15),a(p,3,3,6,S,0,-5.6,15),a(p,2.2,2.2,4,S,1.5,6.5,19.5),a(p,2.2,2.2,4,S,1.5,-6.5,19.5);else if(T==="antler")for(let I of[1,-1])a(p,2,2,7,S,-1,I*5,16),a(p,2,4,2,S,-1,I*7,19),a(p,2,2,5,S,-1,I*8.5,21.5),a(p,2,2,4,S,1.6,I*4.8,20);else T==="band"?a(p,14.2,14.2,2,S,0,0,10.6):T==="fedora"||T==="bowler"||T==="top"?(a(p,17,17,1.6,S,-1,0,13.2),a(p,11.6,11.6,T==="top"?10:6,S,-1,0,T==="top"?18.8:16.8),n.hb&&a(p,12,12,1.6,Yn(n.hb),-1,0,14.8)):T&&(a(p,14.6,14.6,4,S,-.5,0,14),(T==="cap"||T==="police"||T==="flat")&&a(p,6,12,1.2,S,6,0,12.4))}return s?(r.own(n.w,n.wv||n.w,n.w==="fist"?"fists":n.w),s(i,r),t&&t.head&&r.hull(p,pl(t.head),i.eyeCols),i.join(),i):(ed[e]&&ed[e](i,(f,..._)=>f===i.head&&i.chibi?null:a(f,..._),{S:c,T1:h,T2:d,HC:S,MC:m,WC:g}),ml(i,n.w,g),i)}var ed={Patriot:(n,e,t)=>{e(n.inner,4,15,3,12066346,1,0,29.6),e(n.inner,1.4,6,3,14166570,5.4,0,27)},Cyborg:(n,e)=>{e(n.armR,5,5,6,10134702,0,0,-3),e(n.armL,5,5,6,10134702,0,0,-3),e(n.inner,1,4,4,7329535,5.4,0,24,1),e(n.head,1,2.6,2.6,16728128,7.1,-3,7.4,1)},Guardian:(n,e,t)=>{e(n.head,2,2,5,t.T2,-1,0,18.5),e(n.inner,4,16,3,t.T2,0,0,29.6)},Ranger:(n,e)=>{e(n.inner,3,4,13,6965802,-6.4,-3,24);for(let t=0;t<3;t++)e(n.inner,1,1,3,15261904,-6.4,-4.4+t*1.4,32)},Inventor:(n,e)=>{e(n.inner,4,10,10,6965802,-7,0,23),e(n.inner,2,2,6,10134702,-8,3,31)},Firefighter:(n,e)=>{e(n.inner,3,8,11,12103840,-6.6,0,23)},Exorcist:(n,e)=>{e(n.inner,1,1.6,8,15255900,5.5,0,23),e(n.inner,1,5,1.6,15255900,5.5,0,25)},Beastmaster:(n,e)=>{e(n.inner,6,15.5,3,9071178,0,0,29.5)},Sage:(n,e)=>{e(n.head,1.6,9,5,12105904,7,0,2)},Chronomancer:(n,e)=>{e(n.inner,1,4.4,4.4,15255900,5.5,0,25),e(n.inner,1.2,.6,1.8,2105900,5.8,0,25.6)},"Gravity Mage":(n,e)=>{e(n.inner,3,3,3,10506456,0,10,36,1),e(n.inner,3,3,3,10506456,0,-10,34,1)},Pyromancer:(n,e)=>{e(n.armL,3,3,3,16747050,0,0,-16.4,1),e(n.armR,3,3,3,16747050,0,0,-16.4,1)},Phantom:(n,e)=>{e(n.inner,1,6,6,7332e3,5.4,0,23,1)},Voidwalker:(n,e)=>{e(n.inner,1,6,6,6965976,5.4,0,23,1)},Illusionist:(n,e)=>{e(n.inner,1,1.6,3,10491928,5.7,0,27)},Gunslinger:(n,e)=>{for(let t of[-1,1])for(let i=0;i<5;i++)e(n.inner,1.2,2.2,2.2,3810840,5.2,t*(3.6-i*1.8),25.5-i*2.4),e(n.inner,1.3,1,1,13145642,5.8,t*(3.6-i*1.8),25.5-i*2.4);e(n.head,1.4,3,6,8010416,-6.4,1.5,8)}},hl=2760986,td=62,nd=n=>[[18,9,4,3811868,0,-23,0],[18,9,4,3811868,0,23,0],[6,6,60,5914664,0,-23,2],[6,6,60,5914664,0,23,2],[6.4,2,60,8018490,0,-25.2,2],[6.4,2,60,8018490,0,20.8,2],[7,7,4,4876874,0,-23,7],[7,7,4,4876874,0,23,10],[3,3,14,5914664,6,-23,4],[3,3,14,5914664,6,23,4],[3,3,14,5914664,-6,-23,4],[3,3,14,5914664,-6,23,4],[8,60,6,6965806,0,0,61],[20,62,3,9069632,0,0,67],[12,62,3,4863008,0,0,70],[3,3,9,2760986,0,0,54,"swing"],[9,9,4,"bellDk",0,0,51,"swing",n],[13,13,5,"bell",0,0,46,"swing",n],[16,12,12,"bell",0,0,34,"swing",n],[12,16,12,"bell",0,0,34,"swing",n],[20,14,7,"bell",0,0,27,"swing",n],[14,20,7,"bell",0,0,27,"swing",n],[26,18,4,"bellDk",0,0,23,"swing",n],[18,26,4,"bellDk",0,0,23,"swing",n],[16.6,3,18,"bellLt",0,-3,29,"swing",n],[3,16.6,18,"bellLt",3,0,29,"swing",n],[5,5,7,2760986,0,0,17,"swing"]],t2={sheep:[[4,3,6,hl,-7,4,0,"walk"],[4,3,6,hl,-7,-4,0,"walk2"],[4,3,6,hl,7,4,0,"walk2"],[4,3,6,hl,7,-4,0,"walk"],[22,13,11,15789280,0,0,6],[16,11,3,14867660,-2,0,17],[9,9,8,15789280,12,0,11],[1,2,2,1709606,16.6,2.4,15],[1,2,2,1709606,16.6,-2.4,15],[3,2,4,14209216,10,5.5,15],[3,2,4,14209216,10,-5.5,15]],hound:[[3,3,7,5913120,-7,3,0,"walk"],[3,3,7,5913120,-7,-3,0,"walk2"],[3,3,7,5913120,7,3,0,"walk2"],[3,3,7,5913120,7,-3,0,"walk"],[22,9,9,9070656,0,0,6],[9,8,8,9070656,12,0,11],[5,5,4,6965800,17.5,0,11],[1.6,2,2,1709606,20.2,0,13],[1,1.6,1.6,1709606,15.6,2.4,16],[1,1.6,1.6,1709606,15.6,-2.4,16],[3,2,5,5913120,10,4,17],[3,2,5,5913120,10,-4,17],[9,2.5,2.5,9070656,-15,0,13]],parcel:[[18,14,14,9070656,0,0,0],[18.4,2,14.4,13142576,0,0,-.2],[2,14.4,14.4,13142576,0,0,-.2],[18.6,14.6,1,4863268,0,0,14]],flag:[[3,3,40,4863268,0,0,0],[16,1.6,10,11022378,9.5,0,30,"glow"]],item:[[10,10,10,15778364,0,0,6,"bob"],[3.4,10.4,3.4,16774848,0,0,9,"bob",1]],totem:[[18,18,5,3814980,0,0,0],[14,14,34,5130842,0,0,0],[5,14.4,34,6972788,-4.6,0,0],[1,6,6,"rune",7.3,0,24,"bob",1],[1,6,6,"rune",-7.3,0,24,"bob",1]],shrine:[[32,22,14,6972788,0,0,0],[24,16,16,9078392,0,0,14],[12,12,3,3813424,0,0,30],[7,7,10,16747056,0,0,33,"flame",1],[3,3,7,16769152,0,0,35,"flame",1]],brazier:[[6,6,24,3814960,0,0,0],[16,16,5,5591114,0,0,24],[12,12,2,2761760,0,0,29],[9,9,8,16747056,0,0,30,"flame",1],[4,4,8,16769152,0,0,31,"flame",1]],canister:[[12,12,16,9426687,0,0,0],[12.4,12.4,3,2837091,0,0,5],[4,4,3,14217983,0,0,16]],purifier:[[14,14,19,12119154,0,0,0],[14.4,14.4,3,3164972,0,0,6],[4,4,3,15335384,0,0,19,0,1]],generator:[[44,30,30,"gen",0,0,0],[1,14,8,"genlight",22.2,0,12,"glow",1],[46,32,2,3423288,0,0,30]],egg:[[2,2,22,10924195,-19,0,0],[2,2,22,10924195,19,0,0],[40,1.4,1.4,10924195,0,0,20],[40,1.4,1.4,10924195,0,1,6],[9,9,14,15132360,-9,0,0,"glow"],[10,10,18,15658708,0,-1,2,"glow"],[9,9,14,15132360,9,0,0,"glow"],[4,4,4,13685944,0,0,20]],pillar:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1]],pillarCracked:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1],[1,2,20,16769658,7.6,0,18,0,1]],pillarDone:[[18,18,4,3099226,0,0,0],[10,12,5,5929612,-2,1,4],[4,5,3,9426687,5,-4,0]],bell:nd(0),bellRung:nd(1),sporeVent:[[24,16,10,6001265,0,0,0],[3,12,2,1522727,-8,0,10],[3,12,2,1522727,0,0,10],[3,12,2,1522727,8,0,10]],vent:[[28,18,13,"vent",0,0,0],[3,14,2,2505512,-9,0,13],[3,14,2,2505512,-3,0,13],[3,14,2,2505512,3,0,13],[3,14,2,2505512,9,0,13]],coil:[[28,20,14,"coil",0,0,0],[8,8,14,"coil",0,0,14],[12,12,2,5917240,0,0,28]],coilReady:[[28,20,14,13957375,0,0,0],[8,8,14,13957375,0,0,14],[12,12,4,10808063,0,0,28,"glow",1]],scrap:[[20,14,14,10191460,0,0,0],[21,1,1.6,16764800,0,-7.2,4],[21,1,1.6,16764800,0,-7.2,10],[3,3,3,6969928,-6,0,14],[4,2,2,16764800,4,2,14]],spring:[[36,20,3,3828346,0,0,0],[30,15,1,9431295,0,0,3,"glow",1],[6,6,4,5929600,-17,-8,0],[5,5,3,5929600,16,7,0]],lootGold:[[8,8,2,13146666,0,0,0,"bob"],[8,8,2,15255900,1,1,2,"bob"],[8,8,2,16178296,-1,0,4,"bob",1],[3,3,1,16774848,0,0,6,"bob",1]],lootPotion:[[7,7,8,14170682,0,0,2,"bob",1],[8,8,2,11020842,0,0,1,"bob"],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootFast:[[9,4,4,4885216,0,0,4,"bob",1],[4.6,4.4,4.4,15266047,2.4,0,3.8,"bob"]],lootMagic:[[9,4,4,10115800,0,0,4,"bob",1],[4.6,4.4,4.4,15788287,2.4,0,3.8,"bob"]],lootStamina:[[7,7,8,8110666,0,0,2,"bob",1],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootGem:[[6,6,6,"gem",0,0,6,"bob",1],[8,8,3,"gem",0,0,7.5,"bob",1],[4,4,3,"gem",0,0,12,"bob",1],[3,3,3,"gem",0,0,3,"bob",1]],plate:[[48,24,2,"plate",0,0,0],[50,1.4,2.4,14602922,0,-12,0],[50,1.4,2.4,14602922,0,12,0],[1.4,24,2.4,14602922,-24.5,0,0],[1.4,24,2.4,14602922,24.5,0,0]]};function n2(){let n=hr(),{part:e,inner:t}=n;n.prop=1,n.sheep=1,n.inner.position.z=0,n.body.position.z=0,n.face=null,n.ph=0,n.last=null,n.lastT=null;let i=15789280,s=16315626,r=14735558,a=3812904,o=1314832;n.legs=[];for(let[c,u,h]of[[6,4,0],[6,-4,Math.PI],[-6,4,Math.PI],[-6,-4,0]]){let d=new Je;d.position.set(c,u,8),t.add(d),e(d,3,3,7,a,0,0,-3.5),e(d,3.4,3.4,1.6,o,0,0,-7.2),n.legs.push({g:d,ph:h})}let l=new Je;t.add(l),n.wool=l,e(l,22,14,10,i,0,0,13),e(l,18,15,3,s,0,0,19),e(l,20,12,2,r,0,0,8.4);for(let[c,u,h,d]of[[-7,-5,18,5],[0,5,19,5],[7,-4,18.5,5],[-3,0,20.5,6],[5,3,20,4],[-9,4,15,5],[9,5,15,4],[-9,-6,13,4],[8,-7,13,4],[0,-7.5,14,5],[0,7.5,13,5]])e(l,d,d,d*.8,(c+u)%2?s:i,c,u,h);n.tail=new Je,n.tail.position.set(-11.5,0,15),l.add(n.tail),e(n.tail,4,4,4,s,-1.5,0,0),n.head=new Je,n.head.position.set(11,0,15),t.add(n.head),e(n.head,8,8,8,a,4,0,1),e(n.head,8,9,3.4,i,2.6,0,5.6),e(n.head,4,6,2,s,1,0,7.6),n.ears=[];for(let c of[1,-1]){let u=new Je;u.position.set(2,c*4.6,3.5),n.head.add(u),e(u,2,4,1.6,a,0,c*1.8,0),e(u,1.2,2.4,.6,12094074,.4,c*1.8,.6),n.ears.push({e:u,sy:c})}for(let c of[1,-1])e(n.head,1,1.8,1.8,1052688,8.2,c*2.2,2.6),e(n.head,.6,.8,.8,16777215,8.6,c*2.6,3.2,1);return e(n.head,1,3.4,1.6,6965824,8.3,0,-1.4),n}function i2(n,e,t){let i=n.lastT===null?0:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=n.last?Math.hypot(e.x-n.last.x,e.y-n.last.y)/Math.max(i,.001):0;n.last={x:e.x,y:e.y};let r=e.moving&&s>2,a=e.face||0;n.face===null&&(n.face=a);let o=a-n.face;o=Math.atan2(Math.sin(o),Math.cos(o)),n.face+=o*Math.min(1,i*8),n.root.position.set(e.x,e.y,e.z||0),n.root.rotation.z=n.face,n.root.scale.setScalar(e.size||1),n.ph+=i*(r?Math.min(16,4+s*.12):0);let l=n.ph,c=r?Math.sin(l):0;for(let x of n.legs)x.g.rotation.y=r?Math.sin(l+x.ph)*.75:0;n.wool.position.z=r?Math.abs(Math.sin(l))*1.4:Math.sin(t*2.2)*.25,n.wool.rotation.x=r?Math.sin(l)*.04:0;let u=!r&&Math.sin(t*.55+e.x*.01)>.35,h=u?Math.sin(t*9)*.06:0,d=r?Math.sin(l*2)*.08:u?.75+h:Math.sin(t*1.3)*.05;n.head.rotation.y+=(d-n.head.rotation.y)*Math.min(1,i*6),n.head.position.z=15+(u?-2:0),n.head.rotation.z=r?0:Math.sin(t*.8+e.y*.01)*.25,n.tail.rotation.z=Math.sin(t*(r?14:5))*(r?.6:.3);for(let{e:x,sy:y}of n.ears)x.rotation.x=y*(.25+Math.max(0,Math.sin(t*3.1+y))*.25)}function s2(n){let e=new Je,t={root:e,lootWpn:1,vmeshes:[],vmats:[],dispose(){t.vmeshes.forEach(i=>{i.material.dispose(),i.dispose()})}};if(n){let i=Zi.get(n);i||(i=ch(n),Zi.set(n,i));let s=new Je;s.rotation.x=Math.PI/2,s.position.z=12;let r=cr(t,i);s.add(r),e.add(s),t.spin=s}return t}function r2(n,e){if(n==="sheep")return n2();let t=hr(),i=[];t.prop=1,t.inner.position.z=0,t.body.position.z=0;for(let s of t2[n]||[]){let r=typeof s[3]=="string"?e&&e[s[3]]||8947848:s[3];if(s[7]==="swing"){t.swing||(t.swing=new Je,t.swing.position.z=td,t.inner.add(t.swing)),t.part(t.swing,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2-td,s[8]);continue}let a=t.part(t.inner,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2,s[8]);s[7]&&i.push([a,s[7],a.position.z,a.rotation.z])}return t.anims=i,t}function a2(n,e,t){if(n.sheep){i2(n,e,t);return}n.root.position.set(e.x,e.y,e.z||0),n.root.rotation.z=e.face||0,n.root.scale.setScalar(e.size||1),n.swing&&(n.swing.rotation.y=e.swing||0);for(let[i,s,r]of n.anims)if(s==="bob")i.position.z=r+Math.sin(t*3+e.x)*2.5,i.rotation.z=t*1.6;else if(s==="flame")i.scale.set(1,1,.8+.35*Math.abs(Math.sin(t*14+e.x)));else if(s==="glow"){let a=.85+.15*Math.sin(t*4);i.scale.set(a,a,a)}else(s==="walk"||s==="walk2")&&(i.rotation.y=e.moving?Math.sin(t*12)*(s==="walk"?.6:-.6):0)}var bs={w:210,d:170,wall:54,course:6,doorW:56,doorH:42,stations:[{k:"shop",x:62,y:-22,label:"Shop",col:14700602},{k:"weapons",x:-62,y:26,label:"Weapons",col:13160664},{k:"gym",x:70,y:56,label:"Training",col:7327855},{k:"save",x:22,y:-56,label:"Save progress",col:4885216}],spawn:{x:60,y:30},bed:{x:-78,y:-50},hearth:-34},o2={shop:[[7,7,8,14170682,0,0,0,1],[8,8,2,11020842,0,0,-4],[3,3,4,15261904,0,0,6],[3.6,3.6,1.6,9071168,0,0,8.6],[2,7.4,2,16751242,0,0,1,1]],weapons:[[2.4,1.4,16,13160664,0,0,3,1],[1,1.6,13,16777215,0,0,4,1],[9,2.4,1.8,14262826,0,0,-5.6],[2,2,5,6965802,0,0,-9],[2.8,2.8,2,14262826,0,0,-12.4]],gym:[[14,1.8,1.8,11055288,0,0,0],[3,6,6,3816004,-6,0,0],[3,6,6,3816004,6,0,0],[1.6,7,7,5592414,-8.4,0,0],[1.6,7,7,5592414,8.4,0,0]],save:[[12,2,12,2775712,0,0,0],[6,2.2,4,13160664,0,0,3.6],[2,2.4,3,2775712,1.4,0,3.6],[8,2.2,4.4,15789280,0,0,-3.2],[6,2.4,.8,6982320,0,0,-2.6],[1.6,2.2,1.6,1718896,-5,0,5]]};function l2(){let n=hr(),{part:e,inner:t}=n;n.house=1,n.inner.position.z=0,n.body.position.z=0,n.doorA=0,n.roofK=0,n.lastT=null;let{w:i,d:s,wall:r,course:a,doorW:o,doorH:l}=bs,c=i/2,u=s/2,h=[8016944,6965802,8543286],d=4861984,x=new Je,y=new Je,S=new Je,m=new Je;t.add(x,y,S),n.front=y,n.roof=S,n.door=m;for(let p=0;p<8;p++)e(t,i-4,(s-4)/8,1,p%2?10122312:9071168,0,-u+2+(p+.5)*(s-4)/8,.5);e(t,64,44,.6,9056304,0,8,1.3),e(t,54,34,.7,13148240,0,8,1.6),e(t,44,24,.8,9056304,0,8,1.9);for(let p=0;p<r/a;p++){let f=p*a+a/2,_=h[p%3];if(e(x,i,4,a-.4,_,0,-u+2,f),e(x,4,s,a-.4,_,-c+2,0,f),e(y,4,s,a-.4,_,c-2,0,f),f>l)e(y,i,4,a-.4,_,0,u-2,f);else{let A=(i-o)/2;e(y,A,4,a-.4,_,-c+A/2,u-2,f),e(y,A,4,a-.4,_,c-A/2,u-2,f)}}for(let[p,f,_]of[[-c,-u,x],[c,-u,x],[-c,u,x],[c,u,y]])e(_,7,7,r+2,d,p+(p<0?3.5:-3.5),f+(f<0?3.5:-3.5),(r+2)/2);e(y,4,6,l+2,d,-o/2-2,u-2,(l+2)/2),e(y,4,6,l+2,d,o/2+2,u-2,(l+2)/2),e(y,o+8,6,3,d,0,u-2,l+1.5);for(let[p,f,_,A,E]of[[-56,-u,18,1.2,x],[64,-u,18,1.2,x],[-c,-6,1.2,16,x],[c,-50,1.2,16,y],[c,14,1.2,16,y]])E&&(e(E,_,A,12,16769184,p+(A>_?p<0?.2:-.2:0),f+(_>A?.2:0),26,1),e(E,_?_+4:2,A?A+4:2,2,4861984,p,f,19));m.position.set(-o/2,u-2,0),y.add(m),e(m,o,2.4,l,5913118,o/2,0,l/2);for(let p=0;p<Math.floor(o/7)-1;p++)e(m,1,2.8,l-2,4861462,6+p*7,0,l/2);e(m,o-2,2.8,1.6,3810322,o/2,0,l*.3),e(m,o-2,2.8,1.6,3810322,o/2,0,l*.75),e(m,2,3.6,2.4,14262826,o-4,0,l/2),e(y,o+16,1.6,9,6045218,0,u+.4,l+8),e(y,o+18,1.8,1.4,8016948,0,u+.5,l+13),e(y,4,4,5,16765056,o/2+8,u+2,l-2,1),e(y,4,4,5,16765056,-o/2-8,u+2,l-2,1);let g=bs.hearth;e(t,26,10,20,6974064,g,-u+9,10),e(t,14,4,6,16747056,g,-u+12,3.5,1),e(t,30,12,3,5592412,g,-u+9,21.5),e(x,12,9,r+18,6974064,g,-u+4.5,20+(r+18)/2-20),e(x,14,11,3,5592412,g,-u+4.5,r+19.5);let M=bs.bed;e(t,22,36,7,6965802,M.x,M.y,3.5),e(t,22,26,3.5,11024954,M.x,M.y+4,8.5),e(t,18,8,4.5,15657696,M.x,M.y-12,9),e(t,24,2,12,5914148,M.x,M.y-18,6),e(t,7,7,8,8016944,M.x+16,M.y-14,4),e(t,3,3,4,16765056,M.x+16,M.y-14,10,1);let b={};for(let p of bs.stations)b[p.k]=p;{let p=b.shop;e(t,12,34,14,8016944,p.x+12,p.y,7),e(t,13,35,2,10122312,p.x+12,p.y,15),e(t,4,4,5,14170682,p.x+12,p.y-9,18.5,1),e(t,4,4,5,3852378,p.x+12,p.y,18.5,1),e(t,4,4,5,4885216,p.x+12,p.y+9,18.5,1),e(t,9,9,12,6965802,p.x+14,p.y+24,6)}{let p=b.weapons;e(t,4,30,22,5914148,p.x-16,p.y,11);for(let f=0;f<3;f++)e(t,1.6,1.6,20,[13160664,11542560,11055288][f],p.x-13,p.y-9+f*9,13);e(t,10,6,4,3816004,p.x-2,p.y-14,10),e(t,6,4,8,3816004,p.x-2,p.y-14,4)}{let p=b.gym;e(t,3,3,22,6965802,p.x+14,p.y+4,11),e(t,9,9,12,13148272,p.x+14,p.y+4,17),e(t,6,6,6,13148272,p.x+14,p.y+4,26),e(t,14,2,2,6965802,p.x+14,p.y+4,19);for(let[f,_]of[[0,-14],[-6,-14]])e(t,5,5,4,3816004,p.x+f,p.y+_,2)}{let p=b.save;e(t,12,12,4,9078392,p.x,p.y,2),e(t,8,8,14,10131082,p.x,p.y,11),e(t,12,12,3,9078392,p.x,p.y,19.5)}for(let p of bs.stations)e(t,18,18,.5,p.col,p.x,p.y,2.3,1);n.icons=[];for(let p of bs.stations){let f=new Je;f.position.set(p.x,p.y,40),t.add(f);for(let _ of o2[p.k])e(f,_[0],_[1],_[2],_[3],_[4],_[5],_[6],_[7]);n.icons.push({g:f,s:p})}e(x,40,6,2,8016948,66,-u+5,32);for(let p=0;p<4;p++)e(x,5,4,6,[14170682,15255900,3852378,10123992][p],52+p*9,-u+5,36);e(t,10,10,14,6965802,c-12,u-12,7),e(t,10.4,10.4,1.4,3811866,c-12,u-12,11),e(t,10,10,14,6965802,-c+12,u-12,7);let v=[9058858,8007716],w=Math.ceil((s+16)/16);for(let p=0;p<w;p++)e(S,i+16,s+16-p*16,5,v[p%2],0,0,r+2.5+p*5);return e(S,i+16.4,4,3,5909022,0,0,r+2.5+w*5),S.traverse(p=>{p.isMesh&&(p.material=p.material.clone(),p.material.transparent=!0,n.mats.set("roof"+n.mats.size,p.material))}),n}function c2(n,e,t){n.root.position.set(e.x,e.y,0),n.root.rotation.z=0,n.root.scale.setScalar(1),n.root.visible=!0;let i=n.lastT===null?1:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=a=>Math.min(1,i*a);n.doorA+=((e.door||0)-n.doorA)*s(5),n.door.rotation.z=-n.doorA*1.7,n.roofK+=((e.inside?1:0)-n.roofK)*s(7);let r=n.roofK;n.roof.position.z=r*20,n.roof.visible=r<.98,n.roof.traverse(a=>{a.isMesh&&(a.material.opacity=1-r,a.material.depthWrite=r<.05,a.castShadow=r<.5)}),n.front.scale.z=1-.75*r;for(let{g:a,s:o}of n.icons){let l=e.station===o.k,c=l?1.9:1.4;a.visible=r>.3,a.position.z=40+Math.sin(t*2.2+o.x)*2.5,a.rotation.z=t*(l?2.4:1.1),a.scale.setScalar(a.scale.x+(c-a.scale.x)*s(8))}}var fl=Math.PI/2,$t=n=>n-fl,id={punch:{f:[2.8,2.6,-.05,.25,.9],b:[1.2,1.4,2.4,2.2,1.9],lean:1},shoot:{f:[.7,.5,-.05,.08,.4],b:[2.07,2.07,2.07,2.07,2.07],lean:.4},swing:{f:[-2.6,-2.3,-.5,.75,1.1],b:[2.07,2.07,2.3,2.2,2.07],lean:1},heavy:{f:[-3,-2.95,-.6,.95,1.25],b:[-2.8,-2.75,-.4,.9,1.6],lean:1.5},thrust:{f:[2.3,2.5,-.02,.02,.8],b:[1.9,2,2.4,2.3,2.07],lean:1.3,reach:5},throw:{f:[-2.2,-2.6,-.4,.6,1],b:[.4,.3,2.2,2.1,2.07],lean:1.1},cast:{f:[.6,-.4,-1.1,-1,.2],b:[.9,-.2,-1,-.9,.6],lean:.3},bow:{f:[-.05,-.05,-.05,0,.3],b:[-.05,.5,1,.6,.9],lean:.2},bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2},guardsword:{f:[-2.75,-2.5,-.55,.8,1.15],b:[.2,.1,.35,.3,.7],lean:1.25}},h2=[-3,-2,4,4,1],u2=[3,5,6,5,3],ul=(n,e)=>{let t=Math.max(0,Math.min(4,e*5-.5)),i=Math.min(3,Math.floor(t)),s=t-i,r=s*s*(3-2*s);return n[i]+(n[i+1]-n[i])*r},sd=new Ne(1838380),f2=11.6;function d2(n){if(!(n.smoked&&n.smokeW===n.wpnG)){if(!n.smoked&&n.head)for(let e of[1,-1]){let t=new lt(Xi(1.4,3.4,2.4),hh(13671167));t.position.set(f2,e*4.3,6.6),t.material.userData.smoked=1,t.dispose=()=>t.geometry.dispose(),n.head.add(t),(n.vmeshes||(n.vmeshes=[])).push(t)}n.smoked=1,n.smokeW=n.wpnG,n.flash=void 0,n.root.traverse(e=>{let t=e.isMesh&&e.material;!t||t.userData.smoked||!t.color||(t.userData.smoked=1,t.color.lerp(sd,.82),t.userData.base&&t.userData.base.lerp(sd,.82))})}}function dd(n,e){if(n.alpha===e)return;n.alpha=e;let t=e<.99;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material;s.userData.solid===void 0&&(s.userData.solid=!s.transparent),s.userData.solid&&(s.transparent=t,s.opacity=e,s.depthWrite=!t,s.needsUpdate=!0)})}var pd=n=>{let e=Math.max(0,Math.min(1,n)),t=1-Math.pow(1-e,2.1);return{tilt:Math.PI*2*t,lift:Math.sin(Math.min(1,e*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(e*Math.PI)*1.5)}},p2=24,rh=n=>n.jump>=0?Math.sin(Math.min(1,n.jump)*Math.PI)*p2:0;function m2(n,e,t){let i=e.anim,s=e.size||md,r=e.ph!==void 0?e.ph:(e.walk||0)/4*Math.PI*2,a=i==="run",o=0,l=-24,c=0,u=0,h=0,d=0,x=n.headTilt||0,y=24,S=0,m=0,g=0,M=0,b=0,v=0,w=0,p=1;if(i==="walk"||a){let f=Math.cos(r),_=Math.sin(r),A=Math.abs(_),E=a?1+.07*((e.tier||1)-1):1,T=(a?1.08:.72)*E,I=(a?1.15:.6)*E;h=f*T,d=-f*T,b=Math.max(0,_)*(a?4.4:2.2),v=Math.max(0,-_)*(a?4.4:2.2),u=-f*I,c=f*I,w=a?.16:.06,g=f*(a?.2:.1),M=_*(a?.045:.035),l+=A*(a?3:1.3)-(a?1:0),o=a?.2+.05*((e.tier||1)-1)+.03*A:.045,x-=a?.1:0,p=1-(1-A)*(a?.05:.025)}else if(i==="idle"){let f=Math.sin(t*2.4+(n.phase||0));l+=f*.5,u=f*.04,c=-f*.04}else if(i==="attack"){let f=id[e.mk]||id.swing,_=Math.max(0,Math.min(1,e.q||0));c=$t(ul(f.f,_)),u=$t(ul(f.b,_)),o=ul(h2,_)*.035*f.lean;let A=ul(u2,_)*.05;h=-A,d=A,f.reach&&(S=f.reach*Math.sin(Math.min(1,_*1.6)*Math.PI))}else if(i==="jump"){let f=Math.max(0,Math.min(1,e.jump||0)),_=Math.sin(f*Math.PI),A=f<.5?1:1-(f-.5)*1.6;h=-1.25*_*A,d=.55*_-.9*Math.max(0,f-.5),b=3.4*_,v=2.2*_,u=-1.7*_,c=-1.35*_,w=.55*_,o=.22*(1-f*1.5),p=1-.07*Math.cos(f*Math.PI*2)*-1,x-=.08*_}else if(i==="charge")c=$t(2.3),u=$t(2.45),o=-.07,l-=1,h=-.15,d=.15,m=(e.chg||0)*.04;else if(i==="beam")c=$t(-.05),u=$t(.08),o=.07,h=-.2,d=.2,m=.02;else if(i==="cast")c=$t(-1.25),u=$t(-1.9),l+=e.f?1:0,o=-.05;else if(i==="fly"){let f=e.moving?1:0;o=.1+.3*f,h=.22+.3*f+Math.sin(t*2.3)*.07,d=.36+.3*f-Math.sin(t*2.1)*.07,u=-.5-.2*f,c=-.25,w=.3,x-=.2*f}else if(i==="guard")c=$t(-.15),u=$t(-.25),l-=1,h=-.2,d=.2;else if(i==="hit"){let f=Math.min(1,(e.hit||.2)*5);o=-.45*f,c=$t(-.6)*f,u=$t(-2.5)*f,x-=.3*f,h=-.1,d=.1}else i==="pickup"&&((e.f||0)<2?(l-=6,o=.35,c=$t(1.2),u=$t(1.9),h=-.5,d=.4):(c=$t(-1.45),u=$t(fl)));if(e.moving&&(i==="attack"||i==="charge"||i==="guard"||i==="cast")){let f=Math.cos(r),_=Math.sin(r);h=f*.6,d=-f*.6,b=Math.max(0,_)*2,v=Math.max(0,-_)*2,l+=Math.abs(_)}if(m){let f=Math.sin(t*47)*m;o+=f,c+=f,u-=f}if(e.dash>=0){let f=pd(e.dash);o=f.tilt,y+=f.lift,h=d=-1.5*f.tuck,b=v=3*f.tuck,u=c=-1.9*f.tuck,x+=.5*f.tuck,p=1-.1*f.tuck}if(e.dead&&(o=-fl,y=7,c=$t(.4),u=$t(2.7),h=-.2,d=.2),e.getup>0&&e.getup<1){let f=e.getup;o=-fl*(1-f)*(1-f),y=7+17*f}e.offArt&&e.weapon!=="shield"&&!e.dead&&e.atk&&(u=c),n.inner.position.z=l,n.inner.rotation.set(M,0,g),n.body.position.z=y,n.body.rotation.y=o,n.body.scale.set(1+(1-p)*.6,1+(1-p)*.6,p),n.legZ===void 0&&(n.legZ=n.legL.position.z),n.legL.position.z=n.legZ+b,n.legR.position.z=n.legZ+v,n.legL.rotation.y=h,n.legR.rotation.y=d,n.armL.rotation.set(w,u,0),n.armR.rotation.set(-w,c,0),n.armR.position.x=S,n.head.rotation.set(0,x,-g),e.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.root.position.z=(e.z||0)+rh(e)+(e.sink?-12:0)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0),n.root.visible=!0,dd(n,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1))}var md=1.55,g2=new Ne(1,1,1),rd=new rs(1,1);function x2(n,e,t){if(n.house){c2(n,e,t);return}if(n.lootWpn){n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+Math.sin(t*3+e.x)*2),n.root.rotation.z=t*1.6,n.root.scale.setScalar(e.size||1.6);return}if(n.prop){a2(n,e,t);return}if(n.form){n.root.visible=!e.blink,n.root.position.set(e.x,e.y,(e.z||0)+rh(e)+(e.sink?-6:0)),n.root.rotation.z=e.face,n.root.scale.setScalar(e.size||1);let a=e.art&&jx(n,e.art);n.frames.forEach(l=>{l.visible=l===a});let o=e.hit>0?Math.min(.9,e.hit*4):0;n.vmats.forEach(l=>{l.userData.flash.value=o});return}if(n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+rh(e)+(e.sink?-6:0)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0)),e.weapon!==void 0&&n.armR){let a=n.own&&(!e.weapon||n.own.includes(e.weapon));n.own&&n.grips.forEach(o=>{o.G.visible=a}),ml(n,a?null:e.weapon,a?void 0:e.wc,a?void 0:e.wart)}if(n.armL&&Kx(n,e.offArt||null),e.shade&&d2(n),!n.grips&&(e.foe||n.foe)&&(n.foe!==!!e.foe||n.foeW!==n.wpnG)&&(n.foe=!!e.foe,n.foeW=n.wpnG,eh(n,n.foe)),n.root.rotation.z=e.face,n.root.scale.setScalar(e.size||md),dd(n,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1)),e.anim&&n.armR){m2(n,e,t),n.tick&&n.tick(e,t),ad(n,e,t);return}let i=t*(e.sprint||n.lean?16:11)+(n.phase||0),s=e.moving?Math.sin(i):0;n.inner.position.z=-24+(e.moving?Math.abs(Math.sin(i))*1.6:Math.sin(t*2.4*Math.PI+(n.phase||0))*.5),n.legL.rotation.y=s*.7,n.legR.rotation.y=-s*.7,n.armL.rotation.set(0,-s*.6,0),n.armR.rotation.set(0,s*.6,0),n.head.rotation.set(0,n.headTilt||0,0);let r=(e.sprint&&e.moving?.16:0)+(n.lean||0);if(n.armR.position.x=0,n.armL.position.x=0,e.atk)if(n.lean){let a=Math.sin(t*18);n.armR.rotation.set(0,-1.2-a*.6,0),n.armL.rotation.set(0,-1.2+a*.6,0),r+=.1}else{let a=Math.max(0,Math.min(1,e.q===void 0?.5:e.q)),o=1-(1-a)*(1-a),l=Math.sin(a*Math.PI),c=e.mk||"swing";if(c==="shoot"||c==="bow")n.armR.rotation.set(0,-Math.PI/2-.55*Math.max(0,1-a*3),0),n.armL.rotation.set(0,c==="bow"?-1.45:-.6,0),r-=.06*Math.max(0,1-a*3);else if(c==="thrust"||c==="punch")n.armR.rotation.set(0,-Math.PI/2,0),n.armR.position.x=l*7,n.armL.rotation.set(0,c==="punch"?.5-l*.6:-.4,0),r+=.14*l;else if(c==="cast")n.armR.rotation.set(0,-Math.PI/2-.45*l,0),n.armL.rotation.set(0,-Math.PI/2-.45*l,0),n.armR.position.x=n.armL.position.x=l*3;else if(c==="bash")n.armL.rotation.set(0,-Math.PI/2,0),n.armL.position.x=l*7,n.armR.rotation.set(0,.4,0),r+=.12*l;else{let u=-2.8+3.7*o;n.armR.rotation.set(0,u,0),n.armL.rotation.set(0,c==="heavy"?u:-.5,0),r+=(c==="heavy"?.24:.16)*l}}if(e.guard&&(n.armL.rotation.set(0,-1.3,0),n.armR.rotation.set(0,-1.3,0)),e.hit>0){let a=Math.min(1,e.hit*5);r=-.45*a,n.armL.rotation.set(.9*a,-.6*a,0),n.armR.rotation.set(-.9*a,-.6*a,0),n.head.rotation.y=(n.headTilt||0)-.3*a}if(n.body.position.z=24,e.dash>=0){let a=pd(e.dash);r=a.tilt,n.body.position.z+=a.lift}e.dead&&(r=-Math.PI/2,n.body.position.z=7),n.body.rotation.y=r,e.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.tick&&n.tick(e,t),ad(n,e,t)}function ad(n,e,t){if(e.dome){n.dome||(n.dome=new lt(rd,new Ot({color:e.dome.col,transparent:!0,opacity:.2,depthWrite:!1,side:2})),n.dome.add(new lt(rd,new Ot({color:e.dome.col,wireframe:!0,transparent:!0,opacity:.55,depthWrite:!1}))),n.root.add(n.dome)),n.dome.visible=!0,n.dome.material.color.setHex(e.dome.col),n.dome.children[0].material.color.setHex(e.dome.col);let s=e.dome.r/(e.size||1);n.dome.scale.set(s,s,s*.75),n.dome.material.opacity=.1+.05*Math.sin(t*4),n.dome.children[0].material.opacity=.45+.2*Math.sin(t*4)}else n.dome&&(n.dome.visible=!1);let i=e.hit>0?Math.min(.9,e.hit*4):0;i!==n.flash&&(n.flash=i,n.mats.forEach(s=>{let r=s.userData.base;r?s.emissive.copy(r).lerp(g2,i):s.emissive.setRGB(i,i,i)}),(n.vmats||[]).forEach(s=>{s.userData.flash.value=i}),n.wpnMat&&(n.wpnMat.userData.flash.value=i))}var ih=3e3;function fh(n){let e=a=>{let o=a?new Ot({color:16777215}):new Ut({color:16777215}),l=new Pn(uh,o,ih),c=new Ne(1,1,1);for(let u=0;u<ih;u++)l.setColorAt(u,c);return l.count=0,l.frustumCulled=!1,l.castShadow=!1,n.add(l),l},t=e(!1),i=e(!0),s=new bt,r=new Ne;return{update(a){let o=0,l=0;for(let c=0;c+5<a.length;c+=6){let u=a[c+5],h=u?i:t,d=u?l:o;if(d>=ih)continue;let x=a[c+3];s.position.set(a[c],a[c+1],a[c+2]+x/2),s.scale.setScalar(x),s.updateMatrix(),h.setMatrixAt(d,s.matrix),r.setHex(a[c+4]),h.setColorAt(d,r),u?l++:o++}t.count=o,i.count=l;for(let c of[t,i])c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)},dispose(){for(let a of[t,i])n.remove(a),a.material.dispose(),a.dispose()}}}var gd=17*Math.PI/180,od=Math.sin(gd),sh=Math.cos(gd),or=15,dl=-78,lr=92,na=96;function _2(n,e,t,i,s=2e3){let r=2*i/e,a=2*i/t;return[r,0,0,0,0,-a*od,a*sh,-a*sh*n,0,-sh/s,-od/s,0,0,0,0,1]}var y2=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function ld(n,e){let t=Xi(1,1,1),i=e?new Ot({color:16777215}):new Ut({color:16777215}),s=n.length/7,r=new Pn(t,i,Math.max(1,s)),a=new bt,o=new Ne;for(let l=0;l<s;l++){let c=l*7;a.position.set(n[c],n[c+1],n[c+2]),a.scale.set(n[c+3],n[c+4],n[c+5]),a.updateMatrix(),r.setMatrixAt(l,a.matrix),o.setHex(n[c+6]),r.setColorAt(l,o)}return r.count=s,r.castShadow=!e,r.receiveShadow=!e,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.userData.dispose=()=>{t.dispose(),i.dispose(),r.dispose()},r}function v2(){let n=[],e=[],t=(l,c,u,h,d,x,y,S)=>(S?e:n).push(l,c,u,h,d,x,y),i=(l,c)=>l[Math.floor(y2(c)*l.length)],s=dl;t(0,10,-5,420,300,2,1840400);let r=[7232070,6640193,7823948,6179900,6968900];for(let l=s;l<150;l+=22)for(let c=-210;c<210;c+=22){let u=((l-s)/22&1)*11;t(c+u+11,l+11,-2,20.6,20.6,4,i(r,c*7+l*13))}for(let l=34;l<160;l+=8)t(0,l,.6,30,8,1.2,8003106),t(-16,l,.7,3,8,1.4,13146682),t(16,l,.7,3,8,1.4,13146682);let a=[8024164,7366491,8747628,6840404,7760732,8286818];for(let l=0;l<20;l++){let c=l*10+5,u=(l&1)*13;for(let h=-208;h<=208;h+=26)t(h+u,s-7,c,25,14,9.4,i(a,l*31+h))}for(let l=-208;l<=208;l+=26)t(l,s+3,4,26,6,8,4077618);for(let l of[-lr,lr]){t(l,s+8,4,28,22,8,4866875);for(let c=0;c<17;c++)t(l,s+8,13+c*10,20,16,9.4,i([9668728,9010798,10260608],l+c*17));t(l,s+8,184,28,22,8,4866875)}for(let l of[-lr,lr])t(l,s+19,na-12,4,6,4,2760728),t(l,s+22,na-6,5,5,14,6965802),t(l,s+22,na+2,7,7,3,3811866);t(-150,s+30,12,22,22,24,8016948),t(-150,s+30,6,23,23,2,3816e3),t(-150,s+30,19,23,23,2,3816e3),t(150,s+30,11,24,22,22,9071168),t(150,s+30,22.5,25,23,2,5914660);let o=(l,c,u,h,d)=>{for(let x=-l;x<=l;x+=d)for(let y=-l;y<=l;y+=d)Math.hypot(y,x)<=l&&t(y,x,c+u/2,d,d,u,i(h,y*3+x*5))};o(48,0,7,[5129790,5655876,4603704],6),o(40,7,6,[9076850,9734780,8287334],6);for(let l=0;l<40;l++){let c=l*Math.PI*2/40;t(Math.cos(c)*38,Math.sin(c)*38,or-.6,5,5,1.4,l%2?15253600:13146682)}return o(26,or-1.4,1.6,[7103062,7629148],6),{lit:ld(n,!1),glow:e.length?ld(e,!0):null}}function M2(){nt.enabled=!1;let n=document.createElement("canvas");n.width=n.height=8;let e=new Qs({canvas:n,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,stencil:!1,powerPreference:"low-power"});e.outputColorSpace=gi,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=Ur;let t=new xi,i=new Si;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=new os(16771276,4864040,Math.PI*.6);s.position.set(0,0,1),t.add(s);let r=new hs(16773336,Math.PI*.62),a=new bt;t.add(a),r.target=a,r.position.set(-90,220,300),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.002,r.shadow.normalBias=.6,Object.assign(r.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900}),t.add(r);let o=[-lr,lr].map(p=>{let f=new ls(16751176,0,260,1.2);return f.position.set(p,dl+40,na+10),t.add(f),f}),l=v2();t.add(l.lit),l.glow&&t.add(l.glow);let c=new Ut({color:8006186}),u=new Ut({color:3806228}),h=new Ut({color:14727248}),d=new Ut({color:5913122}),x=[],y=(p,f,_,A,E,T,I)=>{let U=Xi(p,f,_);x.push(U);let P=new lt(U,A);return P.position.set(E,T,I),P.castShadow=!0,P.receiveShadow=!0,t.add(P),P},S=dl+2,m=72;for(let p of[-50,50])y(42,3,3,d,p,S,m+48),y(4,4,4,h,p-22,S,m+48),y(4,4,4,h,p+22,S,m+48),y(32,2,76,u,p,S-1,m+8),y(27,2.4,70,c,p,S-1.4,m+10),y(11,2.4,10,c,p-8,S-1.4,m-30),y(11,2.4,10,c,p+8,S-1.4,m-30),y(9,2,9,h,p,S-3,m+20),y(3.6,2,18,h,p,S-3.2,m+20),y(18,2,3.6,h,p,S-3.2,m+20);let g=new Je;t.add(g);let M=dh(g),b=fh(t),v=new Ne,w=-1;return{canvas:n,render(p,f){let _=Math.max(16,f.W|0),A=Math.max(16,f.H|0),E=f.t||0;(n.width!==_||n.height!==A)&&e.setSize(_,A,!1);let T=Math.min(A/(_>A*1.1?150:132),_/(_>420?170:150));i.projectionMatrix.fromArray(_2(62,_,A,T)).transpose(),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),f.banner!==void 0&&f.banner!==w&&(w=f.banner,c.color.setHex(w),u.color.copy(v.setHex(w).multiplyScalar(.45)));let I=Array.isArray(p)?p:p?[p]:[];M.update(I.map(N=>Object.assign({},N,{x:N.x||0,y:N.y||0,z:or+(N.z||0)})),E);let U=[];o.forEach((N,L)=>{let O=.8+.2*Math.sin(E*11+L*2.1)*Math.sin(E*7.3+L);N.intensity=Math.PI*2.2*O;let H=N.position.x;for(let F=0;F<7;F++){let Y=(E*1.6+F/7+L*.37)%1;U.push(H+Math.sin(F*2.3+E*5)*2.5*(1-Y),dl+22,na+4+Y*16,4.5*(1-Y)+1,Y<.35?16773280:Y<.7?16752704:13647904,1)}});for(let N=0;N<14;N++){let L=(E*.12+N/14)%1,O=Math.sin(N*12.9898)*110,H=-30+Math.cos(N*4.1)*40;U.push(O+Math.sin(E+N)*6,H,10+L*170,1.6*(1-L)+.4,N%3?16756832:16769184,1)}let P=f.fx;if(P&&P.k>0){let N=P.col||16765040,L=Math.min(1,P.k);for(let O=0;O<32;O++){let H=O*Math.PI*2/32+E*(1.5+2*L),F=44+(P.burst||0)*40;U.push(Math.cos(H)*F,Math.sin(H)*F,or+2+Math.max(0,Math.sin(H*3+E*7))*10*L,(2+2*L)*(1-.6*(P.burst||0)),O%3?N:16777215,1)}for(let O=0;O<16;O++){let H=(E*1.4+O/16)%1,F=O*2.4+E*2;U.push(Math.cos(F)*(20+H*14),Math.sin(F)*(20+H*14),or+H*110*L,3*(1-H)+.6,O%2?N:16777215,1)}if(P.core&&I[0]){let O=I[0].face||0,H=Math.cos(O)*22,F=Math.sin(O)*22,Y=or+38,$=3+9*P.core.k+Math.sin(E*18)*1.2,ue=P.core.col;U.push(H,F,Y-$*.3,$*.6,16777215,1),U.push(H,F,Y-$*.5,$,ue,1);for(let he=0;he<8;he++){let W=(E*3+he/8)%1,ee=he*2.1+E,ye=34*(1-W)+5;U.push(H+Math.cos(ee)*ye,F+Math.sin(ee)*ye,Y+(1-W)*8*Math.sin(he),1.4+W,ue,1)}}}return b.update(U),e.setRenderTarget(null),e.setClearColor(1182728,1),e.clear(),e.render(t,i),n},dispose(){M.dispose(),b.dispose(),l.lit.userData.dispose(),l.glow&&l.glow.userData.dispose(),x.forEach(p=>p.dispose()),[c,u,h,d].forEach(p=>p.dispose()),e.dispose()}}}function dh(n){let e=new Map,t=new Map,i=new Map,s=0,r=0,a=o=>{let l=o.kind==="wpn"?s2(o.wart):o.kind==="house"?l2():o.kind==="prop"?r2(o.prop,o.cols):o.kind==="form"?Qx():o.kind==="wolf"?Jx():o.kind==="rig"?e2(o.spec||{},o.name,o.art):$x(o.art);return l.phase=s++*1.7,n.add(l.root),l};return{update(o,l){r++;let c=new Map;for(let u of o)if(u.uid){let h=t.get(u.uid);h&&h.key===(u.key||u.kind||"det")&&h.used!==r&&(h.used=r,c.set(u,h))}for(let u of o){let h=u.key||u.kind||"det",d=e.get(h)||(e.set(h,[]),e.get(h)),x=c.get(u);x||(x=d.find(y=>y.used!==r),x||(x=a(u),x.key=h,d.push(x),x.head&&u.kind==="rig"&&!i.has(h)&&(x.root.updateMatrixWorld(!0),i.set(h,new In().setFromObject(x.head).max.z))),x.used=r,x.uid!==u.uid&&(t.delete(x.uid),x.uid=u.uid,x.lt=void 0,u.uid&&t.set(u.uid,x))),x.root.visible=!0,x2(x,u,l)}e.forEach(u=>{for(let h of u)h.used!==r&&(h.root.visible=!1)})},top:o=>i.get(o),dispose(){e.forEach(o=>o.forEach(l=>{n.remove(l.root),l.dispose()}))}}}function S2(n){let e=new Array(Kr.length).fill(1),t=i=>{e[nl(tl(i))]=1.15};return[...n.canopy,...n.shrub,...n.grass,...n.flower,n.trunk,n.gnd,n.glow,n.water.deep,n.water.shallow].forEach(t),e}var gl=4e3,xd=1;function b2(n,e,t,i,s=xd,r=gl){return[2/t,0,0,-2*n/t,0,-2/i,2*s/i,2*e/i,0,-1/r,-.01/r,e/r,0,0,0,1]}function jM(n,e,t,i,s,r,a,o){return{x:r/2+(n-i)*o,y:a/2+(e-t*xd-s)*o}}function JM(n){nt.enabled=!1;let e=new Qs({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.outputColorSpace=gi,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=Ur;let t=new xi,i=new Si;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=_f(e),r=vf(t),a=Mf(t),o=Uf(t),l=Of(t,o),c=null,u=document.createElement("canvas");u.width=u.height=4;let h=new Ln(u);h.minFilter=h.magFilter=gt,h.colorSpace=Yt,h.flipY=!1,h.generateMipmaps=!1;let d=new Mn(1,1);{let L=d.index.array;for(let O=0;O<L.length;O+=3){let H=L[O+1];L[O+1]=L[O+2],L[O+2]=H}}let x=new Ot({map:h,transparent:!0,depthWrite:!1,blending:Jn,blendEquation:pn,blendSrc:Gn,blendDst:bi,blendSrcAlpha:ei,blendDstAlpha:Dn}),y=[0,0],S=new lt(d,x);S.frustumCulled=!1,S.renderOrder=1,t.add(S);let m=null,g=null,M=er[0],b=null,v=null,w=!1,p=!1,f=new Je;t.add(f);let _=dh(f),A=fh(f),E=()=>{v&&(!!v.userData.light!==p||v.userData.pixel===w)&&(t.remove(v),v.userData.dispose(),v=null),!v&&b&&(v=Pf(b,M,p,!w),m=null,t.add(v)),f.visible=w},T=new ut,I=new Ne,U=new Ne,P=new Ne,N=(L,O,H)=>"#"+U.set(L).lerp(P.set(O),H).getHexString();return{underCanvas:u,underCtx:u.getContext("2d"),overCanvas:s.overCanvas,overCtx:s.overCtx,post:s,vegKinds:Hc,setStage(L){for(let H of[g,v])H&&(t.remove(H),H.userData.dispose());v=null,b=L,M=L.story?er[[0,2,5][L.ci||0]||0]:Yc(L.stage),I.set(L.edge),g=Lf(L,M,1.2),g?t.add(g):g=null,o.setWeather(M.weather);let O=s.uniforms;return O.grade.value.set(...M.grade),O.lift.value.set(...M.lift),O.sat.value=M.sat,O.ink.value.set(...U.set(M.ink).toArray()),s.setLut(S2(M)),E(),M},theme:()=>M,setVoxel(L,O){return w=!!L,O!==void 0&&(p=!!O),E(),w},voxInfo:()=>({on:w,light:p,blocks:v?v.userData.blocks:0,...v?v.userData.info():{}}),voxTop:L=>_.top(L),debug:()=>({scene:t,vox:v,light:r,heroRoot:f,renderer:e}),frame(L){let O=Math.round(L.W*L.dpr),H=Math.round(L.H*L.dpr);(n.width!==O||n.height!==H)&&e.setSize(O,H,!1);let F=!!(L.iso&&w&&v);s.size(F?L.rw:L.iw,F?L.rh:L.ih),(u.width!==L.iw||u.height!==L.ih)&&(u.width=L.iw,u.height=L.ih),(u.width!==y[0]||u.height!==y[1])&&(y[0]=u.width,y[1]=u.height,h.dispose()),T.set(...F?cd(L.cx,L.cy,L.W,L.H,L.s,gl):b2(L.cx,L.cy,L.vw,L.vh)),i.projectionMatrix.copy(T),i.projectionMatrixInverse.copy(T).invert();let Y=c===null?0:Math.min(.1,Math.max(0,(L.time||0)-c));c=L.time||0;let $=l.update(Y,L);o.update(Y,L);let ue=(v&&v.userData.glows||[]).filter(ee=>Math.abs(ee.x-L.cx)<L.vw*.7&&Math.abs(ee.y-L.cy)<L.vh*.7).map(ee=>({x:ee.x,y:ee.y,z:ee.z,col:ee.col,r:120,i:.25+.5*(L.night||0)}));r.update({cx:L.cx,cy:L.cy,vw:L.vw,vh:L.vh,sun:{dir:L.sun.dir,col:N(L.sun.col,M.sun,.35),i:L.sun.i},amb:{sky:N(L.amb.sky,M.sky,.25),ground:N(L.amb.ground,M.gnd,.5),i:L.amb.i},lights:L.lights.concat(ue,$)});let he=L.wx||{};mn.time.value=L.time||0,mn.snow.value=he.snow||0,mn.wet.value=he.wet||0,mn.rain.value=he.rain||0,mn.wind.value=L.reduced?.1:he.wind===void 0?.3:he.wind,g&&g.userData.update(L.time||0,(L.dayLight===void 0?1:L.dayLight)*(1-.22*(he.gloom||0)),F);{let ee=v,ye=(F?"v":"p")+Math.round(L.vw/40);ee&&ee.userData.update&&(!m||m.S!==ee||m.key!==ye||Math.hypot(m.x-L.cx,m.y-L.cy)>90)&&(m={S:ee,key:ye,x:L.cx,y:L.cy},ee.userData.update(F?(Ue,pe)=>lh(Ue,pe,L.cx,L.cy,L.W,L.H,L.s,160*L.s):(Ue,pe)=>Math.abs(Ue-L.cx)<L.vw/2+170&&pe>L.cy-L.vh/2-130&&pe<L.cy+L.vh/2+210))}S.position.set(L.cx,L.cy,2),S.scale.set(L.vw,L.vh,1),S.updateMatrix(),h.needsUpdate=!0,v&&v.userData.tide(L.tide||0),F||(xs.on.value=0),F&&(_.update(L.heroes||[],L.time||0),A.update(L.blocks||[]),xs.on.value=L.fade===!1?0:1,L.hero?xs.hero.value.set(L.hero.x,L.hero.y):xs.hero.value.set(-1e6,-1e6)),a.begin(L.cy,gl,L.cardLight,F?{cx:L.cx,cy:L.cy,R:En,V:hd,depth:oh}:null);for(let ee of L.cards)a.add(ee.canvas,ee.q,ee.footY,ee.dynamic,ee.sink);a.end();let W=s.uniforms;W.tint.value.set(L.tint[0],L.tint[1],L.tint[2],L.tint[3]),W.edge.value=14*.5/gl,L.opts&&(W.usePal.value=L.opts.pal?1:0,W.useInk.value=L.opts.ink?1:0,W.useDither.value=L.opts.dither?1:0),W.charInk.value=F&&L.outline!==!1?Math.max(1,Math.round(L.rw/L.W*1.2)):0,W.dark.value=F&&L.dark||0;{let ee=F&&L.lamp;W.lampOn.value=ee?ee.on:0,ee&&(W.lamp.value.set(ee.u,ee.v,ee.ax,ee.ay),W.lampS.value.set(ee.sx,ee.sy))}e.setRenderTarget(s.rt),e.setClearColor(I,1),e.clear(),e.render(t,i),s.render()},stats:()=>o.counts(),dispose(){for(let L of[g,v])L&&L.userData.dispose();_.dispose(),A.dispose(),o.dispose(),l.dispose(),s.dispose(),r.dispose(),a.dispose(),d.dispose(),x.dispose(),h.dispose(),e.dispose()}}}export{Kr as DAYRIM64,gl as DEPTH_R,ax as EXTRA_KINDS,bs as HOUSE,ah as ISO_ELEV,En as ISO_R,Bx as ISO_TURN,en as ISO_U,xd as SHEAR,er as STAGE_THEMES,Ex as THEME_KEYS,ox as TREE_KINDS,Hc as VEG_KINDS,Nf as WEATHER,il as buildLut,M2 as createPreview,JM as createWorld,oh as isoDepth,lh as isoInView,kx as isoProject,zx as isoScale,Vx as isoSpan,Gx as isoUnproject,Zg as lutLookup,nl as nearest,b2 as obliqueMatrix,jM as project,Xc as scatterExtras,Yc as themeFor,S2 as themeWeights};
