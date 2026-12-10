var kd=0,yh=1,Od=2;var kr=0,Or=1,zd=2,Va=3,Ps=0,Bn=1,fi=2,na=0,Ha=1,_h=2,vh=3,bh=4,di=5;var An=100,Bd=101,Gd=102,Vd=103,Hd=104,ui=200,Xn=201,Wd=202,Xd=203,ei=204,Ai=205,jd=206,qd=207,Yd=208,Zd=209,Kd=210,$d=211,Qd=212,Jd=213,eu=214,Go=0,Vo=1,Ho=2,Na=3,Wo=4,Xo=5,Ua=6,jo=7,xc=0,tu=1,nu=2,Oi=0,wh=1,Mh=2,Sh=3,Ah=4,Eh=5,Th=6,Rh=7;var Ch=300,ia=301,Wa=302,yc=303,_c=304,qo=1e3,ri=1001,Yo=1002,Mt=1003,iu=1004;var zr=1005;var Ht=1006,vc=1007;var Ei=1008;var fn=1009,Ih=1010,Lh=1011,Xa=1012,bc=1013,Gn=1014,pi=1015,Ti=1016,wc=1017,Mc=1018,sa=1020,Ph=35902,Dh=35899,Nh=1021,Uh=1022,ti=1023,ns=1026,cs=1027,aa=1028,Sc=1029,Ds=1030,Ac=1031;var Ec=1033,Br=33776,Gr=33777,Vr=33778,Hr=33779,Tc=35840,Rc=35841,Cc=35842,Ic=35843,Lc=36196,Pc=37492,Dc=37496,Nc=37488,Uc=37489,Wr=37490,Fc=37491,kc=37808,Oc=37809,zc=37810,Bc=37811,Gc=37812,Vc=37813,Hc=37814,Wc=37815,Xc=37816,jc=37817,qc=37818,Yc=37819,Zc=37820,Kc=37821,$c=36492,Qc=36494,Jc=36495,el=36283,tl=36284,Xr=36285,nl=36286;var br=2300,Zo=2301,zo=2302,lh=2303,hh=2400,fh=2401,dh=2402;var su=3200;var il=0,au=1,vn="",Kn="srgb",is="srgb-linear",wr="linear",Pt="srgb";var Bo=7680;var ru=519,ou=512,cu=513,lu=514,Fh=515,hu=516,fu=517,kh=518,Oh=519,du=35044;var zh="300 es",oi=2e3,Fa=2001;function Np(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Up(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uu(){let n=Mr("canvas");return n.style.display="block",n}var hd={},ka=null;function Bh(...n){let e="THREE."+n.shift();ka?ka("log",e,...n):console.log(e,...n)}function pu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=pu(n);let e="THREE."+n.shift();if(ka)ka("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function at(...n){n=pu(n);let e="THREE."+n.shift();if(ka)ka("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vr(...n){let e=n.join(" ");e in hd||(hd[e]=!0,st(...n))}function mu(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var gu={[Go]:Go,[Ho]:Ua,[Wo]:Wo,[Na]:Xo,[Vo]:Vo,[Ua]:Ho,[jo]:jo,[Xo]:Na},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,Ko=180/Math.PI;function jr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function St(n,e,t){return Math.max(e,Math.min(t,n))}function Fp(n,e){return(n%e+e)%e}function Vl(n,e,t){return(1-t)*n+t*e}function xu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(n,e){if(e.constructor===Float32Array)return n;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Op(n,e){if(e.constructor===Float32Array)return n;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var jh=class jh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jh.prototype.isVector2=!0;var nt=jh,Dt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],m=a[r+0],x=a[r+1],v=a[r+2],S=a[r+3];if(d!==S||c!==m||l!==x||h!==v){let p=c*m+l*x+h*v+d*S;p<0&&(m=-m,x=-x,v=-v,S=-S,p=-p);let y=1-o;if(p<.9995){let b=Math.acos(p),M=Math.sin(b);y=Math.sin(y*b)/M,o=Math.sin(o*b)/M,c=c*y+m*o,l=l*y+x*o,h=h*y+v*o,d=d*y+S*o}else{c=c*y+m*o,l=l*y+x*o,h=h*y+v*o,d=d*y+S*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=a[r],m=a[r+1],x=a[r+2],v=a[r+3];return e[t]=o*v+h*d+c*x-l*m,e[t+1]=c*v+h*m+l*d-o*x,e[t+2]=l*v+h*x+o*m-c*d,e[t+3]=h*v-o*d-c*m-l*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(a/2),m=c(i/2),x=c(s/2),v=c(a/2);switch(r){case"XYZ":this._x=m*h*d+l*x*v,this._y=l*x*d-m*h*v,this._z=l*h*v+m*x*d,this._w=l*h*d-m*x*v;break;case"YXZ":this._x=m*h*d+l*x*v,this._y=l*x*d-m*h*v,this._z=l*h*v-m*x*d,this._w=l*h*d+m*x*v;break;case"ZXY":this._x=m*h*d-l*x*v,this._y=l*x*d+m*h*v,this._z=l*h*v+m*x*d,this._w=l*h*d-m*x*v;break;case"ZYX":this._x=m*h*d-l*x*v,this._y=l*x*d+m*h*v,this._z=l*h*v-m*x*d,this._w=l*h*d+m*x*v;break;case"YZX":this._x=m*h*d+l*x*v,this._y=l*x*d+m*h*v,this._z=l*h*v-m*x*d,this._w=l*h*d-m*x*v;break;case"XZY":this._x=m*h*d-l*x*v,this._y=l*x*d-m*h*v,this._z=l*h*v+m*x*d,this._w=l*h*d+m*x*v;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],m=i+o+d;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(h-c)*x,this._y=(a-l)*x,this._z=(r-s)*x}else if(i>o&&i>d){let x=2*Math.sqrt(1+i-o-d);this._w=(h-c)/x,this._x=.25*x,this._y=(s+r)/x,this._z=(a+l)/x}else if(o>d){let x=2*Math.sqrt(1+o-i-d);this._w=(a-l)/x,this._x=(s+r)/x,this._y=.25*x,this._z=(c+h)/x}else{let x=2*Math.sqrt(1+d-i-o);this._w=(r-s)/x,this._x=(a+l)/x,this._y=(c+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-s*o,this._w=r*h-i*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qh=class qh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*i),h=2*(o*t-a*s),d=2*(a*i-r*t);return this.x=t+c*l+r*d-o*h,this.y=i+c*h+o*l-a*d,this.z=s+c*d+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-i*c,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;var q=qh,Hl=new q,fd=new Dt,Yh=class Yh{constructor(e,t,i,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l)}set(e,t,i,s,a,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],m=i[2],x=i[5],v=i[8],S=s[0],p=s[3],y=s[6],b=s[1],M=s[4],g=s[7],w=s[2],f=s[5],u=s[8];return a[0]=r*S+o*b+c*w,a[3]=r*p+o*M+c*f,a[6]=r*y+o*g+c*u,a[1]=l*S+h*b+d*w,a[4]=l*p+h*M+d*f,a[7]=l*y+h*g+d*u,a[2]=m*S+x*b+v*w,a[5]=m*p+x*M+v*f,a[8]=m*y+x*g+v*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-i*a*h+i*o*c+s*a*l-s*r*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*r-o*l,m=o*c-h*a,x=l*a-r*c,v=t*d+i*m+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=d*S,e[1]=(s*l-h*i)*S,e[2]=(o*i-s*r)*S,e[3]=m*S,e[4]=(h*t-s*c)*S,e[5]=(s*a-o*t)*S,e[6]=x*S,e[7]=(i*c-l*t)*S,e[8]=(r*t-i*a)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yh.prototype.isMatrix3=!0;var ot=Yh,Wl=new ot,dd=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){let n={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Pt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Pt&&(s.r=Da(s.r),s.g=Da(s.g),s.b=Da(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[is]:{primaries:e,whitePoint:i,transfer:wr,toXYZ:dd,fromXYZ:ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:dd,fromXYZ:ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),n}var yt=zp();function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _a,$o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_a===void 0&&(_a=Mr("canvas")),_a.width=e.width,_a.height=e.height;let s=_a.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_a}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ts(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bp=0,Oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Xl(s[r].image)):a.push(Xl(s[r]))}else a=Xl(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var Gp=0,jl=new q,kn=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ri,s=ri,a=Ht,r=Ei,o=ti,c=fn,l=n.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=jr(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Ch;kn.DEFAULT_ANISOTROPY=1;var Zh=class Zh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,c=e.elements,l=c[0],h=c[4],d=c[8],m=c[1],x=c[5],v=c[9],S=c[2],p=c[6],y=c[10];if(Math.abs(h-m)<.01&&Math.abs(d-S)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+S)<.1&&Math.abs(v+p)<.1&&Math.abs(l+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,g=(x+1)/2,w=(y+1)/2,f=(h+m)/4,u=(d+S)/4,_=(v+p)/4;return M>g&&M>w?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=f/i,a=u/i):g>w?g<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(g),i=f/s,a=_/s):w<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),i=u/a,s=_/a),this.set(i,s,a,t),this}let b=Math.sqrt((p-v)*(p-v)+(d-S)*(d-S)+(m-h)*(m-h));return Math.abs(b)<.001&&(b=1),this.x=(p-v)/b,this.y=(d-S)/b,this.z=(m-h)/b,this.w=Math.acos((l+x+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zh.prototype.isVector4=!0;var dt=Zh,Qo=class extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new kn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Qo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sr=class extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jo=class extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gc=class gc{constructor(e,t,i,s,a,r,o,c,l,h,d,m,x,v,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,c,l,h,d,m,x,v,S,p)}set(e,t,i,s,a,r,o,c,l,h,d,m,x,v,S,p){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=a,y[5]=r,y[9]=o,y[13]=c,y[2]=l,y[6]=h,y[10]=d,y[14]=m,y[3]=x,y[7]=v,y[11]=S,y[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/va.setFromMatrixColumn(e,0).length(),a=1/va.setFromMatrixColumn(e,1).length(),r=1/va.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let m=r*h,x=r*d,v=o*h,S=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=x+v*l,t[5]=m-S*l,t[9]=-o*c,t[2]=S-m*l,t[6]=v+x*l,t[10]=r*c}else if(e.order==="YXZ"){let m=c*h,x=c*d,v=l*h,S=l*d;t[0]=m+S*o,t[4]=v*o-x,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=x*o-v,t[6]=S+m*o,t[10]=r*c}else if(e.order==="ZXY"){let m=c*h,x=c*d,v=l*h,S=l*d;t[0]=m-S*o,t[4]=-r*d,t[8]=v+x*o,t[1]=x+v*o,t[5]=r*h,t[9]=S-m*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let m=r*h,x=r*d,v=o*h,S=o*d;t[0]=c*h,t[4]=v*l-x,t[8]=m*l+S,t[1]=c*d,t[5]=S*l+m,t[9]=x*l-v,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let m=r*c,x=r*l,v=o*c,S=o*l;t[0]=c*h,t[4]=S-m*d,t[8]=v*d+x,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=x*d+v,t[10]=m-S*d}else if(e.order==="XZY"){let m=r*c,x=r*l,v=o*c,S=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=m*d+S,t[5]=r*h,t[9]=x*d-v,t[2]=v*d-x,t[6]=o*h,t[10]=S*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Hp)}lookAt(e,t,i){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),vs.crossVectors(i,Yn),vs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),vs.crossVectors(i,Yn)),vs.normalize(),go.crossVectors(Yn,vs),s[0]=vs.x,s[4]=go.x,s[8]=Yn.x,s[1]=vs.y,s[5]=go.y,s[9]=Yn.y,s[2]=vs.z,s[6]=go.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],m=i[9],x=i[13],v=i[2],S=i[6],p=i[10],y=i[14],b=i[3],M=i[7],g=i[11],w=i[15],f=s[0],u=s[4],_=s[8],A=s[12],E=s[1],T=s[5],R=s[9],I=s[13],C=s[2],P=s[6],F=s[10],O=s[14],z=s[3],N=s[7],G=s[11],H=s[15];return a[0]=r*f+o*E+c*C+l*z,a[4]=r*u+o*T+c*P+l*N,a[8]=r*_+o*R+c*F+l*G,a[12]=r*A+o*I+c*O+l*H,a[1]=h*f+d*E+m*C+x*z,a[5]=h*u+d*T+m*P+x*N,a[9]=h*_+d*R+m*F+x*G,a[13]=h*A+d*I+m*O+x*H,a[2]=v*f+S*E+p*C+y*z,a[6]=v*u+S*T+p*P+y*N,a[10]=v*_+S*R+p*F+y*G,a[14]=v*A+S*I+p*O+y*H,a[3]=b*f+M*E+g*C+w*z,a[7]=b*u+M*T+g*P+w*N,a[11]=b*_+M*R+g*F+w*G,a[15]=b*A+M*I+g*O+w*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],m=e[10],x=e[14],v=e[3],S=e[7],p=e[11],y=e[15],b=c*x-l*m,M=o*x-l*d,g=o*m-c*d,w=r*x-l*h,f=r*m-c*h,u=r*d-o*h;return t*(S*b-p*M+y*g)-i*(v*b-p*w+y*f)+s*(v*M-S*w+y*u)-a*(v*g-S*f+p*u)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-i*(a*h-o*c)+s*(a*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],m=e[10],x=e[11],v=e[12],S=e[13],p=e[14],y=e[15],b=t*o-i*r,M=t*c-s*r,g=t*l-a*r,w=i*c-s*o,f=i*l-a*o,u=s*l-a*c,_=h*S-d*v,A=h*p-m*v,E=h*y-x*v,T=d*p-m*S,R=d*y-x*S,I=m*y-x*p,C=b*I-M*R+g*T+w*E-f*A+u*_;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=(o*I-c*R+l*T)*P,e[1]=(s*R-i*I-a*T)*P,e[2]=(S*u-p*f+y*w)*P,e[3]=(m*f-d*u-x*w)*P,e[4]=(c*E-r*I-l*A)*P,e[5]=(t*I-s*E+a*A)*P,e[6]=(p*g-v*u-y*M)*P,e[7]=(h*u-m*g+x*M)*P,e[8]=(r*R-o*E+l*_)*P,e[9]=(i*E-t*R-a*_)*P,e[10]=(v*f-S*g+y*b)*P,e[11]=(d*g-h*f-x*b)*P,e[12]=(o*A-r*T-c*_)*P,e[13]=(t*T-i*A+s*_)*P,e[14]=(S*M-v*w-p*b)*P,e[15]=(h*w-d*M+m*b)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,d=o+o,m=a*l,x=a*h,v=a*d,S=r*h,p=r*d,y=o*d,b=c*l,M=c*h,g=c*d,w=i.x,f=i.y,u=i.z;return s[0]=(1-(S+y))*w,s[1]=(x+g)*w,s[2]=(v-M)*w,s[3]=0,s[4]=(x-g)*f,s[5]=(1-(m+y))*f,s[6]=(p+b)*f,s[7]=0,s[8]=(v+M)*u,s[9]=(p-b)*u,s[10]=(1-(m+S))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=va.set(s[0],s[1],s[2]).length(),o=va.set(s[4],s[5],s[6]).length(),c=va.set(s[8],s[9],s[10]).length();a<0&&(r=-r),vi.copy(this);let l=1/r,h=1/o,d=1/c;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=c,this}makePerspective(e,t,i,s,a,r,o=oi,c=!1){let l=this.elements,h=2*a/(t-e),d=2*a/(i-s),m=(t+e)/(t-e),x=(i+s)/(i-s),v,S;if(c)v=a/(r-a),S=r*a/(r-a);else if(o===oi)v=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Fa)v=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=d,l[9]=x,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=oi,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),m=-(t+e)/(t-e),x=-(i+s)/(i-s),v,S;if(c)v=1/(r-a),S=r/(r-a);else if(o===oi)v=-2/(r-a),S=-(r+a)/(r-a);else if(o===Fa)v=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=d,l[9]=0,l[13]=x,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};gc.prototype.isMatrix4=!0;var pt=gc,va=new q,vi=new pt,Vp=new q(0,0,0),Hp=new q(1,1,1),vs=new q,go=new q,Yn=new q,pd=new pt,md=new Dt,_n=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],m=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(St(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-St(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,x),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wp=0,gd=new q,ba=new Dt,Ki=new pt,xo=new q,pr=new q,Xp=new q,jp=new Dt,xd=new q(1,0,0),yd=new q(0,1,0),_d=new q(0,0,1),vd={type:"added"},qp={type:"removed"},wa={type:"childadded",child:null},ql={type:"childremoved",child:null},Ft=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new _n,i=new Dt,s=new q(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new ot}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(_d,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(_d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xo.copy(e):xo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(pr,xo,this.up):Ki.lookAt(xo,pr,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),ba.setFromRotationMatrix(Ki),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vd),wa.child=e,this.dispatchEvent(wa),wa.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vd),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,Xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),d=r(e.shapes),m=r(e.skeletons),x=r(e.animations),v=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),m.length>0&&(i.skeletons=m),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ft.DEFAULT_UP=new q(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,i),y=this._getHandJoint(l,S);p!==null&&(y.matrix.fromArray(p.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=p.radius),y.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=h.position.distanceTo(d.position),x=.02,v=.005;l.inputState.pinching&&m>x+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=x-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Yl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Fp(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Yl(r,a,e+1/3),this.g=Yl(r,a,e),this.b=Yl(r,a,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kn){function i(a){a!==void 0&&parseFloat(a)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){let i=yu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return yt.workingToColorSpace(Ln.copy(this),e),Math.round(St(Ln.r*255,0,255))*65536+Math.round(St(Ln.g*255,0,255))*256+Math.round(St(Ln.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,s=Ln.g,a=Ln.b,r=Math.max(i,s,a),o=Math.min(i,s,a),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case i:c=(s-a)/d+(s<a?6:0);break;case s:c=(a-i)/d+2;break;case a:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Kn){yt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,s=Ln.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(yo);let i=Vl(bs.h,yo.h,t),s=Vl(bs.s,yo.s,t),a=Vl(bs.l,yo.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new ze;ze.NAMES=yu;var $n=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new q,$i=new q,Zl=new q,Qi=new q,Ma=new q,Sa=new q,bd=new q,Kl=new q,$l=new q,Ql=new q,Jl=new dt,eh=new dt,th=new dt,As=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){bi.subVectors(s,t),$i.subVectors(i,t),Zl.subVectors(e,t);let r=bi.dot(bi),o=bi.dot($i),c=bi.dot(Zl),l=$i.dot($i),h=$i.dot(Zl),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;let m=1/d,x=(l*c-o*h)*m,v=(r*h-o*c)*m;return a.set(1-x-v,v,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,a,r,o,c){return this.getBarycoord(e,t,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Qi.x),c.addScaledVector(r,Qi.y),c.addScaledVector(o,Qi.z),c)}static getInterpolatedAttribute(e,t,i,s,a,r){return Jl.setScalar(0),eh.setScalar(0),th.setScalar(0),Jl.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,i),th.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Jl,a.x),r.addScaledVector(eh,a.y),r.addScaledVector(th,a.z),r}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),$i.subVectors(e,t),bi.cross($i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),bi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Ma.subVectors(s,i),Sa.subVectors(a,i),Kl.subVectors(e,i);let c=Ma.dot(Kl),l=Sa.dot(Kl);if(c<=0&&l<=0)return t.copy(i);$l.subVectors(e,s);let h=Ma.dot($l),d=Sa.dot($l);if(h>=0&&d<=h)return t.copy(s);let m=c*d-h*l;if(m<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(i).addScaledVector(Ma,r);Ql.subVectors(e,a);let x=Ma.dot(Ql),v=Sa.dot(Ql);if(v>=0&&x<=v)return t.copy(a);let S=x*l-c*v;if(S<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(Sa,o);let p=h*v-x*d;if(p<=0&&d-h>=0&&x-v>=0)return bd.subVectors(a,s),o=(d-h)/(d-h+(x-v)),t.copy(s).addScaledVector(bd,o);let y=1/(p+S+m);return r=S*y,o=m*y,t.copy(i).addScaledVector(Ma,r).addScaledVector(Sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,wi):wi.fromBufferAttribute(a,r),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),vo.subVectors(this.max,mr),Aa.subVectors(e.a,mr),Ea.subVectors(e.b,mr),Ta.subVectors(e.c,mr),ws.subVectors(Ea,Aa),Ms.subVectors(Ta,Ea),js.subVectors(Aa,Ta);let t=[0,-ws.z,ws.y,0,-Ms.z,Ms.y,0,-js.z,js.y,ws.z,0,-ws.x,Ms.z,0,-Ms.x,js.z,0,-js.x,-ws.y,ws.x,0,-Ms.y,Ms.x,0,-js.y,js.x,0];return!nh(t,Aa,Ea,Ta,vo)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,Aa,Ea,Ta,vo))?!1:(bo.crossVectors(ws,Ms),t=[bo.x,bo.y,bo.z],nh(t,Aa,Ea,Ta,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new q,new q,new q,new q,new q,new q,new q,new q],wi=new q,_o=new ci,Aa=new q,Ea=new q,Ta=new q,ws=new q,Ms=new q,js=new q,mr=new q,vo=new q,bo=new q,qs=new q;function nh(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){qs.fromArray(n,a);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=e.dot(qs),l=t.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var an=new q,wo=new nt,Zp=0,Sn=class extends Fi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=du,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?Gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Op(e,this.array)}};var Er=class extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Es=class extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Kp=new ci,gr=new q,ih=new q,ss=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kp.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(ih)),this.expandByPoint(gr.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$p=0,ai=new pt,sh=new Ft,Ra=new q,Zn=new ci,xr=new ci,yn=new q,Ct=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Np(e)?Es:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ot().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Zn.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Zn.min,xr.min),Zn.expandByPoint(yn),yn.addVectors(Zn.max,xr.max),Zn.expandByPoint(yn)):(Zn.expandByPoint(xr.min),Zn.expandByPoint(xr.max))}Zn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)yn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)yn.fromBufferAttribute(o,l),c&&(Ra.fromBufferAttribute(e,l),yn.add(Ra)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],c=[],l=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new q,c[A]=new q;let h=new q,d=new q,m=new q,x=new nt,v=new nt,S=new nt,p=new q,y=new q;function b(A,E,T){l[A]=l[E]=l[T]=1,h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,E),m.fromBufferAttribute(i,T),x.fromBufferAttribute(a,A),v.fromBufferAttribute(a,E),S.fromBufferAttribute(a,T),d.sub(h),m.sub(h),v.sub(x),S.sub(x);let R=1/(v.x*S.y-S.x*v.y);isFinite(R)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(m,-v.y).multiplyScalar(R),y.copy(m).multiplyScalar(v.x).addScaledVector(d,-S.x).multiplyScalar(R),o[A].add(p),o[E].add(p),o[T].add(p),c[A].add(y),c[E].add(y),c[T].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,E=M.length;A<E;++A){let T=M[A],R=T.start,I=T.count;for(let C=R,P=R+I;C<P;C+=3)b(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let g=new q,w=new q,f=new q,u=new q;function _(A){f.fromBufferAttribute(s,A),u.copy(f);let E=o[A];g.copy(E),g.sub(f.multiplyScalar(f.dot(E))).normalize(),w.crossVectors(u,E);let R=w.dot(c[A])<0?-1:1;r.setXYZW(A,g.x,g.y,g.z,R)}for(let A=0,E=i.count;A<E;++A)l[A]&&_(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,x=i.count;m<x;m++)i.setXYZ(m,0,0,0);let s=new q,a=new q,r=new q,o=new q,c=new q,l=new q,h=new q,d=new q;if(e)for(let m=0,x=e.count;m<x;m+=3){let v=e.getX(m+0),S=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,S),r.fromBufferAttribute(t,p),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,x=t.count;m<x;m+=3)s.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),r.fromBufferAttribute(t,m+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,m=new l.constructor(c.length*h),x=0,v=0;for(let S=0,p=c.length;S<p;S++){o.isInterleavedBufferAttribute?x=c[S]*o.data.stride+o.offset:x=c[S]*h;for(let y=0;y<h;y++)m[v++]=l[x++]}return new Sn(m,h,d)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){let m=l[h],x=e(m,i);c.push(x)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,m=l.length;d<m;d++){let x=l[d];h.push(x.toJSON(e.data))}h.length>0&&(s[c]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],d=a[l];for(let m=0,x=d.length;m<x;m++)h.push(d[m].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new q,Qp=new q,Jp=new ot,Mi=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ah.subVectors(i,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ah),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jp.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},e1=0,as=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=jr(),this.name="",this.type="Material",this.blending=Ha,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ei,this.blendDst=Ai,this.blendEquation=An,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let c=a[o];delete c.metadata,r.push(c)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var es=new q,rh=new q,Mo=new q,So=new q,Tr=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rh.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(rh);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Mo),o=So.dot(this.direction),c=-So.dot(Mo),l=So.lengthSq(),h=Math.abs(1-r*r),d,m,x,v;if(h>0)if(d=r*c-o,m=r*o-c,v=a*h,d>=0)if(m>=-v)if(m<=v){let S=1/h;d*=S,m*=S,x=d*(d+r*m+2*o)+m*(r*d+m+2*c)+l}else m=a,d=Math.max(0,-(r*m+o)),x=-d*d+m*(m+2*c)+l;else m=-a,d=Math.max(0,-(r*m+o)),x=-d*d+m*(m+2*c)+l;else m<=-v?(d=Math.max(0,-(-r*a+o)),m=d>0?-a:Math.min(Math.max(-a,-c),a),x=-d*d+m*(m+2*c)+l):m<=v?(d=0,m=Math.min(Math.max(-a,-c),a),x=m*(m+2*c)+l):(d=Math.max(0,-(r*a+o)),m=d>0?a:Math.min(Math.max(-a,-c),a),x=-d*d+m*(m+2*c)+l);else m=r>0?-a:a,d=Math.max(0,-(r*m+o)),x=-d*d+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rh).addScaledVector(Mo,m),x}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),h>=0?(a=(e.min.y-m.y)*h,r=(e.max.y-m.y)*h):(a=(e.max.y-m.y)*h,r=(e.min.y-m.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(o=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-r.x,m=e.y-r.y,x=e.z-r.z,v=t.x-r.x,S=t.y-r.y,p=t.z-r.z,y=i.x-r.x,b=i.y-r.y,M=i.z-r.z,g=Math.abs(c),w=Math.abs(l),f=Math.abs(h),u,_,A,E,T,R,I,C,P,F,O,z;if(g>=w&&g>=f?(A=c,R=d,P=v,z=y,c>=0?(u=l,_=h,E=m,T=x,I=S,C=p,F=b,O=M):(u=h,_=l,E=x,T=m,I=p,C=S,F=M,O=b)):w>=f?(A=l,R=m,P=S,z=b,l>=0?(u=h,_=c,E=x,T=d,I=p,C=v,F=M,O=y):(u=c,_=h,E=d,T=x,I=v,C=p,F=y,O=M)):(A=h,R=x,P=p,z=M,h>=0?(u=c,_=l,E=d,T=m,I=v,C=S,F=y,O=b):(u=l,_=c,E=m,T=d,I=S,C=v,F=b,O=y)),A===0)return null;let N=u/A,G=_/A,H=1/A,$=E-N*R,K=T-G*R,V=I-N*P,ie=C-G*P,ne=F-N*z,ge=O-G*z,se=ne*ie-ge*V,pe=$*ge-K*ne,Se=V*K-ie*$;if(s){if(se<0||pe<0||Se<0)return null}else if((se<0||pe<0||Se<0)&&(se>0||pe>0||Se>0))return null;let B=se+pe+Se;if(B===0)return null;let D=H*(se*R+pe*P+Se*z);return(B>0?D<0:D>0)?null:this.at(D/B,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wd=new pt,Ys=new Tr,Ao=new ss,Md=new q,Eo=new q,To=new q,Ro=new q,oh=new q,Co=new q,Sd=new q,Io=new q,lt=class extends Ft{constructor(e=new Ct,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Co.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],d=a[c];h!==0&&(oh.fromBufferAttribute(d,e),r?Co.addScaledVector(oh,h):Co.addScaledVector(oh.sub(t),h))}t.add(Co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(a),Ys.copy(e.ray).recast(e.near),!(Ao.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Ao,Md)===null||Ys.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(wd.copy(a).invert(),Ys.copy(e.ray).applyMatrix4(wd),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,m=a.groups,x=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,S=m.length;v<S;v++){let p=m[v],y=r[p.materialIndex],b=Math.max(p.start,x.start),M=Math.min(o.count,Math.min(p.start+p.count,x.start+x.count));for(let g=b,w=M;g<w;g+=3){let f=o.getX(g),u=o.getX(g+1),_=o.getX(g+2);s=Lo(this,y,e,i,l,h,d,f,u,_),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let p=v,y=S;p<y;p+=3){let b=o.getX(p),M=o.getX(p+1),g=o.getX(p+2);s=Lo(this,r,e,i,l,h,d,b,M,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,S=m.length;v<S;v++){let p=m[v],y=r[p.materialIndex],b=Math.max(p.start,x.start),M=Math.min(c.count,Math.min(p.start+p.count,x.start+x.count));for(let g=b,w=M;g<w;g+=3){let f=g,u=g+1,_=g+2;s=Lo(this,y,e,i,l,h,d,f,u,_),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),S=Math.min(c.count,x.start+x.count);for(let p=v,y=S;p<y;p+=3){let b=p,M=p+1,g=p+2;s=Lo(this,r,e,i,l,h,d,b,M,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function t1(n,e,t,i,s,a,r,o){let c;if(e.side===Bn?c=i.intersectTriangle(r,a,s,!0,o):c=i.intersectTriangle(s,a,r,e.side===Ps,o),c===null)return null;Io.copy(o),Io.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Io);return l<t.near||l>t.far?null:{distance:l,point:Io.clone(),object:n}}function Lo(n,e,t,i,s,a,r,o,c,l){n.getVertexPosition(o,Eo),n.getVertexPosition(c,To),n.getVertexPosition(l,Ro);let h=t1(n,e,t,i,Eo,To,Ro,Sd);if(h){let d=new q;As.getBarycoord(Sd,Eo,To,Ro,d),s&&(h.uv=As.getInterpolatedAttribute(s,o,c,l,d,new nt)),a&&(h.uv1=As.getInterpolatedAttribute(a,o,c,l,d,new nt)),r&&(h.normal=As.getInterpolatedAttribute(r,o,c,l,d,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:c,c:l,normal:new q,materialIndex:0};As.getNormal(Eo,To,Ro,m.normal),h.face=m,h.barycoord=d}return h}var ki=class extends kn{constructor(e=null,t=1,i=1,s,a,r,o,c,l=Mt,h=Mt,d,m){super(null,r,o,c,l,h,s,a,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Sn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new pt,Ad=new pt,Po=[],Ed=new ci,n1=new pt,yr=new lt,_r=new ss,On=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),Ed.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(Ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),_r.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(i),e.ray.intersectsSphere(_r)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ca),Ad.multiplyMatrices(i,Ca),yr.matrixWorld=Ad,yr.raycast(e,Po);for(let r=0,o=Po.length;r<o;r++){let c=Po[r];c.instanceId=a,c.object=this,t.push(c)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,aa,pi));let a=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zs=new ss,i1=new nt(.5,.5),Do=new q,Ts=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,a=new Mi,r=new Mi){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],m=a[6],x=a[7],v=a[8],S=a[9],p=a[10],y=a[11],b=a[12],M=a[13],g=a[14],w=a[15];if(s[0].setComponents(l-r,x-h,y-v,w-b).normalize(),s[1].setComponents(l+r,x+h,y+v,w+b).normalize(),s[2].setComponents(l+o,x+d,y+S,w+M).normalize(),s[3].setComponents(l-o,x-d,y-S,w-M).normalize(),i)s[4].setComponents(c,m,p,g).normalize(),s[5].setComponents(l-c,x-m,y-p,w-g).normalize();else if(s[4].setComponents(l-c,x-m,y-p,w-g).normalize(),t===oi)s[5].setComponents(l+c,x+m,y+p,w+g).normalize();else if(t===Fa)s[5].setComponents(c,m,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=i1.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new pt,ec=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Td.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ts),i[s].setFromProjectionMatrix(Td,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var tc=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rd=new pt,uh=new Tr,No=new ss,Uo=new q,Ks=class extends Ft{constructor(e=new Ct,t=new tc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=a,e.ray.intersectsSphere(No)===!1)return;Rd.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Rd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let m=Math.max(0,r.start),x=Math.min(l.count,r.start+r.count);for(let v=m,S=x;v<S;v++){let p=l.getX(v);Uo.fromBufferAttribute(d,p),Cd(Uo,p,c,s,e,t,this)}}else{let m=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let v=m,S=x;v<S;v++)Uo.fromBufferAttribute(d,v),Cd(Uo,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Cd(n,e,t,i,s,a,r){let o=uh.distanceSqToPoint(n);if(o<t){let c=new q;uh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Cr=class extends kn{constructor(e=[],t=ia,i,s,a,r,o,c,l,h){super(e,t,i,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends kn{constructor(e,t,i,s,a,r,o,c,l){super(e,t,i,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends kn{constructor(e,t,i=Gn,s,a,r,o=Mt,c=Mt,l,h=ns,d=1){if(h!==ns&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:d};super(m,s,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ir=class extends Qn{constructor(e,t=Gn,i=ia,s,a,r=Mt,o=Mt,c,l=ns){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,a,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lr=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class n extends Ct{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let c=[],l=[],h=[],d=[],m=0,x=0;v("z","y","x",-1,-1,i,t,e,r,a,0),v("z","y","x",1,-1,i,t,-e,r,a,1),v("x","z","y",1,1,e,i,t,s,r,2),v("x","z","y",1,-1,e,i,-t,s,r,3),v("x","y","z",1,-1,e,t,i,s,a,4),v("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2));function v(S,p,y,b,M,g,w,f,u,_,A){let E=g/u,T=w/_,R=g/2,I=w/2,C=f/2,P=u+1,F=_+1,O=0,z=0,N=new q;for(let G=0;G<F;G++){let H=G*T-I;for(let $=0;$<P;$++){let K=$*E-R;N[S]=K*b,N[p]=H*M,N[y]=C,l.push(N.x,N.y,N.z),N[S]=0,N[p]=0,N[y]=f>0?1:-1,h.push(N.x,N.y,N.z),d.push($/u),d.push(1-G/_),O+=1}}for(let G=0;G<_;G++)for(let H=0;H<u;H++){let $=m+H+P*G,K=m+H+P*(G+1),V=m+(H+1)+P*(G+1),ie=m+(H+1)+P*G;c.push($,K,ie),c.push(K,V,ie),z+=6}o.addGroup(x,z,A),x+=z,m+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rs=class n extends Ct{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),a=Math.floor(a);let h=[],d=[],m=[],x=[],v=0,S=[],p=i/2,y=0;b(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(x,2));function b(){let g=new q,w=new q,f=0,u=(t-e)/i;for(let _=0;_<=a;_++){let A=[],E=_/a,T=E*(t-e)+e;for(let R=0;R<=s;R++){let I=R/s,C=I*c+o,P=Math.sin(C),F=Math.cos(C);w.x=T*P,w.y=-E*i+p,w.z=T*F,d.push(w.x,w.y,w.z),g.set(P,u,F).normalize(),m.push(g.x,g.y,g.z),x.push(I,1-E),A.push(v++)}S.push(A)}for(let _=0;_<s;_++)for(let A=0;A<a;A++){let E=S[A][_],T=S[A+1][_],R=S[A+1][_+1],I=S[A][_+1];(e>0||A!==0)&&(h.push(E,T,I),f+=3),(t>0||A!==a-1)&&(h.push(T,R,I),f+=3)}l.addGroup(y,f,0),y+=f}function M(g){let w=v,f=new nt,u=new q,_=0,A=g===!0?e:t,E=g===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,p*E,0),m.push(0,E,0),x.push(.5,.5),v++;let T=v;for(let R=0;R<=s;R++){let C=R/s*c+o,P=Math.cos(C),F=Math.sin(C);u.x=A*F,u.y=p*E,u.z=A*P,d.push(u.x,u.y,u.z),m.push(0,E,0),f.x=P*.5+.5,f.y=F*.5*E+.5,x.push(f.x,f.y),v++}for(let R=0;R<s;R++){let I=w+R,C=T+R;g===!0?h.push(C,C+1,I):h.push(C+1,C,I),_+=3}l.addGroup(y,_,g===!0?1:2),y+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$s=class n extends rs{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class n extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],r=[];o(s),l(i),h(),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(a.slice(),3)),this.setAttribute("uv",new Je(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new q,g=new q,w=new q;for(let f=0;f<t.length;f+=3)x(t[f+0],M),x(t[f+1],g),x(t[f+2],w),c(M,g,w,b)}function c(b,M,g,w){let f=w+1,u=[];for(let _=0;_<=f;_++){u[_]=[];let A=b.clone().lerp(g,_/f),E=M.clone().lerp(g,_/f),T=f-_;for(let R=0;R<=T;R++)R===0&&_===f?u[_][R]=A:u[_][R]=A.clone().lerp(E,R/T)}for(let _=0;_<f;_++)for(let A=0;A<2*(f-_)-1;A++){let E=Math.floor(A/2);A%2===0?(m(u[_][E+1]),m(u[_+1][E]),m(u[_][E])):(m(u[_][E+1]),m(u[_+1][E+1]),m(u[_+1][E]))}}function l(b){let M=new q;for(let g=0;g<a.length;g+=3)M.x=a[g+0],M.y=a[g+1],M.z=a[g+2],M.normalize().multiplyScalar(b),a[g+0]=M.x,a[g+1]=M.y,a[g+2]=M.z}function h(){let b=new q;for(let M=0;M<a.length;M+=3){b.x=a[M+0],b.y=a[M+1],b.z=a[M+2];let g=p(b)/2/Math.PI+.5,w=y(b)/Math.PI+.5;r.push(g,1-w)}v(),d()}function d(){for(let b=0;b<r.length;b+=6){let M=r[b+0],g=r[b+2],w=r[b+4],f=Math.max(M,g,w),u=Math.min(M,g,w);f>.9&&u<.1&&(M<.2&&(r[b+0]+=1),g<.2&&(r[b+2]+=1),w<.2&&(r[b+4]+=1))}}function m(b){a.push(b.x,b.y,b.z)}function x(b,M){let g=b*3;M.x=e[g+0],M.y=e[g+1],M.z=e[g+2]}function v(){let b=new q,M=new q,g=new q,w=new q,f=new nt,u=new nt,_=new nt;for(let A=0,E=0;A<a.length;A+=9,E+=6){b.set(a[A+0],a[A+1],a[A+2]),M.set(a[A+3],a[A+4],a[A+5]),g.set(a[A+6],a[A+7],a[A+8]),f.set(r[E+0],r[E+1]),u.set(r[E+2],r[E+3]),_.set(r[E+4],r[E+5]),w.copy(b).add(M).add(g).divideScalar(3);let T=p(w);S(f,E+0,b,T),S(u,E+2,M,T),S(_,E+4,g,T)}}function S(b,M,g,w){w<0&&b.x===1&&(r[M]=b.x-1),g.x===0&&g.z===0&&(r[M]=w/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function y(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Qs=class n extends Pr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Dr=class n extends Pr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zn=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,m=t/c,x=[],v=[],S=[],p=[];for(let y=0;y<h;y++){let b=y*m-r;for(let M=0;M<l;M++){let g=M*d-a;v.push(g,-b,0),S.push(0,0,1),p.push(M/o),p.push(1-y/c)}}for(let y=0;y<c;y++)for(let b=0;b<o;b++){let M=b+l*y,g=b+l*(y+1),w=b+1+l*(y+1),f=b+1+l*y;x.push(M,g,f),x.push(g,w,f)}this.setIndex(x),this.setAttribute("position",new Je(v,3)),this.setAttribute("normal",new Je(S,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nr=class n extends Ct{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(r+o,Math.PI),l=0,h=[],d=new q,m=new q,x=[],v=[],S=[],p=[];for(let y=0;y<=i;y++){let b=[],M=y/i,g=r+M*o,w=e*Math.cos(g),f=Math.sqrt(e*e-w*w),u=0;y===0&&r===0?u=.5/t:y===i&&c===Math.PI&&(u=-.5/t);for(let _=0;_<=t;_++){let A=_/t,E=s+A*a;d.x=-f*Math.cos(E),d.y=w,d.z=f*Math.sin(E),v.push(d.x,d.y,d.z),m.copy(d).normalize(),S.push(m.x,m.y,m.z),p.push(A+u,1-M),b.push(l++)}h.push(b)}for(let y=0;y<i;y++)for(let b=0;b<t;b++){let M=h[y][b+1],g=h[y][b],w=h[y+1][b],f=h[y+1][b+1];(y!==0||r>0)&&x.push(M,g,f),(y!==i-1||c<Math.PI)&&x.push(g,w,f)}this.setIndex(x),this.setAttribute("position",new Je(v,3)),this.setAttribute("normal",new Je(S,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rs=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],d=[],m=new q,x=new q,v=new q;for(let S=0;S<=i;S++){let p=r+S/i*o;for(let y=0;y<=s;y++){let b=y/s*a;x.x=(e+t*Math.cos(p))*Math.cos(b),x.y=(e+t*Math.cos(p))*Math.sin(b),x.z=t*Math.sin(p),l.push(x.x,x.y,x.z),m.x=e*Math.cos(b),m.y=e*Math.sin(b),v.subVectors(x,m).normalize(),h.push(v.x,v.y,v.z),d.push(y/s),d.push(S/i)}}for(let S=1;S<=i;S++)for(let p=1;p<=s;p++){let y=(s+1)*S+p-1,b=(s+1)*(S-1)+p-1,M=(s+1)*(S-1)+p,g=(s+1)*S+p;c.push(y,b,g),c.push(b,M,g)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ra(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Id(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Pn(n){let e={};for(let t=0;t<n.length;t++){let i=ra(n[t]);for(let s in i)e[s]=i[s]}return e}function Id(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function s1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var _u={clone:ra,merge:Pn},a1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a1,this.fragmentShader=r1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=s1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var kt=class extends as{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ic=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ac=class extends Cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case fh:a=e,o=2*t-i;break;case dh:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:r=e,c=2*i-t;break;case dh:r=1,c=i+s[1]-s[0];break;default:r=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,x=this._weightNext,v=(i-t)/(s-t),S=v*v,p=S*v,y=-m*p+2*m*S-m*v,b=(1+m)*p+(-1.5-2*m)*S+(-.5+m)*v+1,M=(-1-x)*p+(1.5+x)*S+.5*v,g=x*p-x*S;for(let w=0;w!==o;++w)a[w]=y*r[h+w]+b*r[l+w]+M*r[c+w]+g*r[d+w];return a}},rc=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let m=0;m!==o;++m)a[m]=r[l+m]*d+r[c+m]*h;return a}},oc=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cc=class extends Cs{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(i-t)/(s-t),S=1-v;for(let p=0;p!==o;++p)a[p]=r[l+p]*S+r[c+p]*v;return a}let m=o*2,x=e-1;for(let v=0;v!==o;++v){let S=r[l+v],p=r[c+v],y=x*m+v*2,b=d[y],M=d[y+1],g=e*m+v*2,w=h[g],f=h[g+1],u=c1(i,t,b,w,s);a[v]=vu(u,S,M,f,p)}return a}};function vu(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function o1(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function c1(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=vu(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=o1(a,e,t,i,s);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}var Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fo(e.settings)&&(i.settings={inTangents:Ia(e.settings.inTangents,Array),outTangents:Ia(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Zo:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break;case lh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return st("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Fo(this.settings)&&(Ld(this.settings.inTangents,e),Ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fo(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){at("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&Up(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zo,a=e.length-1,r=1;for(let o=1;o<a;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,m=d-i,x=d+i;for(let v=0;v!==i;++v){let S=t[d+v];if(S!==t[m+v]||S!==t[x+v]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let d=o*i,m=r*i;for(let x=0;x!==i;++x)t[m+x]=t[d+x]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,c=r*i,l=0;l!==i;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ld(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Zo;var Is=class extends Jn{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=br;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};lc.prototype.ValueTypeName="color";var hc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};hc.prototype.ValueTypeName="number";var fc=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Dt.slerpFlat(a,0,r,l-o,r,l,c);return a}},Ur=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Jn{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=br;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};dc.prototype.ValueTypeName="vector";var uc=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=l.length;d<m;d+=2){let x=l[d],v=l[d+1];if(x.global&&(x.lastIndex=0),x.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bu=new uc,pc=class{constructor(e){this.manager=e!==void 0?e:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Js=class extends Ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new pt,Dd=new q,Nd=new q,Fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new q,Oo=new Dt,Ui=new q,Si=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Oo,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Oo,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ko,Oo,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Oo,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ss=new q,Ud=new nt,Fd=new nt,Wn=class extends Si{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ph=class extends Fr{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},ea=class extends Ba{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},os=class extends Si{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends Fr{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var La=-90,Pa=1,Ga=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(La,Pa,e,t);s.layers=this.layers,this.add(s);let a=new Wn(La,Pa,e,t);a.layers=this.layers,this.add(a);let r=new Wn(La,Pa,e,t);r.layers=this.layers,this.add(r);let o=new Wn(La,Pa,e,t);o.layers=this.layers,this.add(o);let c=new Wn(La,Pa,e,t);c.layers=this.layers,this.add(c);let l=new Wn(La,Pa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,c]=t;for(let l of t)this.remove(l);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,c,l,h]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,m,x),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},mc=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hh="\\[\\]\\.:\\/",l1=new RegExp("["+Hh+"]","g"),Wh="[^"+Hh+"]",h1="[^"+Hh.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",Wh),d1=/(WCOD+)?/.source.replace("WCOD",h1),u1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),p1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),m1=new RegExp("^"+f1+d1+u1+p1+"$"),g1=["material","materials","bones","map"],gh=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l1,"")}static parseTrackName(e){let t=m1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);g1.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=gh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v3=new Float32Array(1);var Ot=class n{constructor(e){this.value=e}clone(){return new n(this.value.clone===void 0?this.value:this.value.clone())}};var Kh=class Kh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};Kh.prototype.isMatrix2=!0;var xh=Kh;function Xh(n,e,t,i){let s=x1(i);switch(t){case Nh:return n*e;case aa:return n*e/s.components*s.byteLength;case Sc:return n*e/s.components*s.byteLength;case Ds:return n*e*2/s.components*s.byteLength;case Ac:return n*e*2/s.components*s.byteLength;case Uh:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case Ec:return n*e*4/s.components*s.byteLength;case Br:case Gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Hr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Ic:return Math.max(n,16)*Math.max(e,8)/4;case Tc:case Cc:return Math.max(n,8)*Math.max(e,8)/2;case Lc:case Pc:case Nc:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Wr:case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $c:case Qc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xr:case nl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x1(n){switch(n){case fn:case Ih:return{byteLength:1,components:1};case Xa:case Lh:case Ti:return{byteLength:2,components:1};case wc:case Mc:return{byteLength:2,components:4};case Gn:case bc:case pi:return{byteLength:4,components:1};case Ph:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hu(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function v1(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,h),o.onUploadCallback();let x;if(l instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)x=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)x=n.SHORT;else if(l instanceof Uint32Array)x=n.UNSIGNED_INT;else if(l instanceof Int32Array)x=n.INT;else if(l instanceof Int8Array)x=n.BYTE;else if(l instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:x,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((x,v)=>x.start-v.start);let m=0;for(let x=1;x<d.length;x++){let v=d[m],S=d[x];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++m,d[m]=S)}d.length=m+1;for(let x=0,v=d.length;x<v;x++){let S=d[x];n.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var b1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w1=`#ifdef USE_ALPHAHASH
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
#endif`,M1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,R1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C1=`#ifdef USE_BATCHING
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
#endif`,I1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N1=`#ifdef USE_IRIDESCENCE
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
#endif`,U1=`#ifdef USE_BUMPMAP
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W1=`#define PI 3.141592653589793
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
} // validated`,X1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K1="gl_FragColor = linearToOutputTexel( gl_FragColor );",$1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,ym=`uniform sampler2D dfgLUT;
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
}`,_m=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a2=`float getShadowMask() {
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
}`,r2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o2=`#ifdef USE_SKINNING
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
#endif`,c2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l2=`#ifdef USE_SKINNING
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
#endif`,h2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p2=`#ifdef USE_TRANSMISSION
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
#endif`,m2=`#ifdef USE_TRANSMISSION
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
#endif`,g2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b2=`uniform sampler2D t2D;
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
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M2=`uniform float backgroundBlurriness;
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
}`,S2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E2=`#include <common>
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
}`,T2=`#if DEPTH_PACKING == 3200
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
}`,R2=`#define DISTANCE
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
}`,C2=`#define DISTANCE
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`uniform float scale;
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
}`,D2=`uniform vec3 diffuse;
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
}`,N2=`#include <common>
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
}`,U2=`uniform vec3 diffuse;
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
}`,F2=`#define LAMBERT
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
}`,k2=`#define LAMBERT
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
}`,O2=`#define MATCAP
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
}`,z2=`#define MATCAP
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
}`,B2=`#define NORMAL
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
}`,G2=`#define NORMAL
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
}`,V2=`#define PHONG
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
}`,H2=`#define PHONG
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
}`,W2=`#define STANDARD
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
}`,X2=`#define STANDARD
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
}`,j2=`#define TOON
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
}`,q2=`#define TOON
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
}`,Y2=`uniform float size;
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
}`,Z2=`uniform vec3 diffuse;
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
}`,K2=`#include <common>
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
}`,$2=`uniform vec3 color;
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
}`,Q2=`uniform float rotation;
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
}`,J2=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:b1,alphahash_pars_fragment:w1,alphamap_fragment:M1,alphamap_pars_fragment:S1,alphatest_fragment:A1,alphatest_pars_fragment:E1,aomap_fragment:T1,aomap_pars_fragment:R1,batching_pars_vertex:C1,batching_vertex:I1,begin_vertex:L1,beginnormal_vertex:P1,bsdfs:D1,iridescence_fragment:N1,bumpmap_pars_fragment:U1,clipping_planes_fragment:F1,clipping_planes_pars_fragment:k1,clipping_planes_pars_vertex:O1,clipping_planes_vertex:z1,color_fragment:B1,color_pars_fragment:G1,color_pars_vertex:V1,color_vertex:H1,common:W1,defaultnormal_vertex:X1,displacementmap_pars_vertex:j1,displacementmap_vertex:q1,emissivemap_fragment:Y1,emissivemap_pars_fragment:Z1,colorspace_fragment:K1,colorspace_pars_fragment:$1,envmap_fragment:Q1,envmap_common_pars_fragment:J1,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:dm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:am,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:cm,lights_lambert_fragment:lm,lights_lambert_pars_fragment:hm,lights_pars_begin:fm,lights_toon_fragment:um,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:ym,lights_fragment_begin:_m,lights_fragment_maps:vm,lights_fragment_end:bm,lightprobes_pars_fragment:wm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Em,map_fragment:Tm,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Dm,morphcolor_vertex:Nm,morphnormal_vertex:Um,morphtarget_pars_vertex:Fm,morphtarget_vertex:km,normal_fragment_begin:Om,normal_fragment_maps:zm,normal_pars_fragment:Bm,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:jm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:Zm,premultiplied_alpha_fragment:Km,project_vertex:$m,dithering_fragment:Qm,dithering_pars_fragment:Jm,roughnessmap_fragment:e2,roughnessmap_pars_fragment:t2,shadowmap_pars_fragment:n2,shadowmap_pars_vertex:i2,shadowmap_vertex:s2,shadowmask_pars_fragment:a2,skinbase_vertex:r2,skinning_pars_vertex:o2,skinning_vertex:c2,skinnormal_vertex:l2,specularmap_fragment:h2,specularmap_pars_fragment:f2,tonemapping_fragment:d2,tonemapping_pars_fragment:u2,transmission_fragment:p2,transmission_pars_fragment:m2,uv_pars_fragment:g2,uv_pars_vertex:x2,uv_vertex:y2,worldpos_vertex:_2,background_vert:v2,background_frag:b2,backgroundCube_vert:w2,backgroundCube_frag:M2,cube_vert:S2,cube_frag:A2,depth_vert:E2,depth_frag:T2,distance_vert:R2,distance_frag:C2,equirect_vert:I2,equirect_frag:L2,linedashed_vert:P2,linedashed_frag:D2,meshbasic_vert:N2,meshbasic_frag:U2,meshlambert_vert:F2,meshlambert_frag:k2,meshmatcap_vert:O2,meshmatcap_frag:z2,meshnormal_vert:B2,meshnormal_frag:G2,meshphong_vert:V2,meshphong_frag:H2,meshphysical_vert:W2,meshphysical_frag:X2,meshtoon_vert:j2,meshtoon_frag:q2,points_vert:Y2,points_frag:Z2,shadow_vert:K2,shadow_frag:$2,sprite_vert:Q2,sprite_frag:J2},Ge={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Bi={basic:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Pn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Pn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Pn([Ge.points,Ge.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Pn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Pn([Ge.common,Ge.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Pn([Ge.sprite,Ge.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Pn([Ge.common,Ge.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Pn([Ge.lights,Ge.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Bi.physical={uniforms:Pn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var sl={r:0,b:0,g:0},eg=new pt,Wu=new ot;Wu.set(-1,0,0,0,1,0,0,0,1);function tg(n,e,t,i,s,a){let r=new ze(0),o=s===!0?0:1,c,l,h=null,d=0,m=null;function x(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let g=b.backgroundBlurriness>0;M=e.get(M,g)}return M}function v(b){let M=!1,g=x(b);g===null?p(r,o):g&&g.isColor&&(p(g,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(b,M){let g=x(M);g&&g.isCubeTexture?(l===void 0&&(l=new lt(new hi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ra(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,f,u){this.matrixWorld.copyPosition(u.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wu),l.material.toneMapped=yt.getTransfer(g.colorSpace)!==Pt,(h!==g||d!==g.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,m=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new lt(new zn(2,2),new jt({name:"BackgroundMaterial",uniforms:ra(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=yt.getTransfer(g.colorSpace)!==Pt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(sl,Vh(n)),t.buffers.color.setClear(sl.r,sl.g,sl.b,M,a)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,M=1){r.set(b),o=M,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,p(r,o)},render:v,addToRenderList:S,dispose:y}}function ng(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),a=s,r=!1;function o(T,R,I,C,P){let F=!1,O=d(T,C,I,R);a!==O&&(a=O,l(a.object)),F=x(T,C,I,P),F&&v(T,C,I,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,g(T,R,I,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function d(T,R,I,C){let P=C.wireframe===!0,F=i[R.id];F===void 0&&(F={},i[R.id]=F);let O=T.isInstancedMesh===!0?T.id:0,z=F[O];z===void 0&&(z={},F[O]=z);let N=z[I.id];N===void 0&&(N={},z[I.id]=N);let G=N[P];return G===void 0&&(G=m(c()),N[P]=G),G}function m(T){let R=[],I=[],C=[];for(let P=0;P<t;P++)R[P]=0,I[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:C,object:T,attributes:{},index:null}}function x(T,R,I,C){let P=a.attributes,F=R.attributes,O=0,z=I.getAttributes();for(let N in z)if(z[N].location>=0){let H=P[N],$=F[N];if($===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),H===void 0||H.attribute!==$||$&&H.data!==$.data)return!0;O++}return a.attributesNum!==O||a.index!==C}function v(T,R,I,C){let P={},F=R.attributes,O=0,z=I.getAttributes();for(let N in z)if(z[N].location>=0){let H=F[N];H===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(H=T.instanceColor));let $={};$.attribute=H,H&&H.data&&($.data=H.data),P[N]=$,O++}a.attributes=P,a.attributesNum=O,a.index=C}function S(){let T=a.newAttributes;for(let R=0,I=T.length;R<I;R++)T[R]=0}function p(T){y(T,0)}function y(T,R){let I=a.newAttributes,C=a.enabledAttributes,P=a.attributeDivisors;I[T]=1,C[T]===0&&(n.enableVertexAttribArray(T),C[T]=1),P[T]!==R&&(n.vertexAttribDivisor(T,R),P[T]=R)}function b(){let T=a.newAttributes,R=a.enabledAttributes;for(let I=0,C=R.length;I<C;I++)R[I]!==T[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function M(T,R,I,C,P,F,O){O===!0?n.vertexAttribIPointer(T,R,I,P,F):n.vertexAttribPointer(T,R,I,C,P,F)}function g(T,R,I,C){S();let P=C.attributes,F=I.getAttributes(),O=R.defaultAttributeValues;for(let z in F){let N=F[z];if(N.location>=0){let G=P[z];if(G===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(G=T.instanceColor)),G!==void 0){let H=G.normalized,$=G.itemSize,K=e.get(G);if(K===void 0)continue;let V=K.buffer,ie=K.type,ne=K.bytesPerElement,ge=ie===n.INT||ie===n.UNSIGNED_INT||G.gpuType===bc;if(G.isInterleavedBufferAttribute){let se=G.data,pe=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Se=G.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let B=0;B<N.locationSize;B++)y(N.location+B,se.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let B=0;B<N.locationSize;B++)p(N.location+B);n.bindBuffer(n.ARRAY_BUFFER,V);for(let B=0;B<N.locationSize;B++)M(N.location+B,$/N.locationSize,ie,H,pe*ne,(Se+$/N.locationSize*B)*ne,ge)}else{if(G.isInstancedBufferAttribute){for(let se=0;se<N.locationSize;se++)y(N.location+se,G.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let se=0;se<N.locationSize;se++)p(N.location+se);n.bindBuffer(n.ARRAY_BUFFER,V);for(let se=0;se<N.locationSize;se++)M(N.location+se,$/N.locationSize,ie,H,$*ne,$/N.locationSize*se*ne,ge)}}else if(O!==void 0){let H=O[z];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(N.location,H);break;case 3:n.vertexAttrib3fv(N.location,H);break;case 4:n.vertexAttrib4fv(N.location,H);break;default:n.vertexAttrib1fv(N.location,H)}}}}b()}function w(){A();for(let T in i){let R=i[T];for(let I in R){let C=R[I];for(let P in C){let F=C[P];for(let O in F)h(F[O].object),delete F[O];delete C[P]}}delete i[T]}}function f(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let I in R){let C=R[I];for(let P in C){let F=C[P];for(let O in F)h(F[O].object),delete F[O];delete C[P]}}delete i[T.id]}function u(T){for(let R in i){let I=i[R];for(let C in I){let P=I[C];if(P[T.id]===void 0)continue;let F=P[T.id];for(let O in F)h(F[O].object),delete F[O];delete P[T.id]}}}function _(T){for(let R in i){let I=i[R],C=T.isInstancedMesh===!0?T.id:0,P=I[C];if(P!==void 0){for(let F in P){let O=P[F];for(let z in O)h(O[z].object),delete O[z];delete P[F]}delete I[C],Object.keys(I).length===0&&delete i[R]}}}function A(){E(),r=!0,a!==s&&(a=s,l(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:f,releaseStatesOfObject:_,releaseStatesOfProgram:u,initAttributes:S,enableAttribute:p,disableUnusedAttributes:b}}function ig(n,e,t){let i;function s(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let m=0;for(let x=0;x<h;x++)m+=l[x];t.update(m,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function sg(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(u){return!(u!==ti&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let _=u===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==fn&&u!==pi&&!_&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(st("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),f=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:p,maxAttributes:y,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:g,maxSamples:w,samples:f}}function ag(n){let e=this,t=null,i=0,s=!1,a=!1,r=new Mi,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let x=d.length!==0||m||i!==0||s;return s=m,i=d.length,x},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,m){t=h(d,m,0)},this.setState=function(d,m,x){let v=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,y=n.get(d);if(!s||v===null||v.length===0||a&&!p)a?h(null):l();else{let b=a?0:i,M=b*4,g=y.clippingState||null;c.value=g,g=h(v,m,M,x);for(let w=0;w!==M;++w)g[w]=t[w];y.clippingState=g,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,m,x,v){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=c.value,v!==!0||p===null){let y=x+S*4,b=m.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<y)&&(p=new Float32Array(y));for(let M=0,g=x;M!==S;++M,g+=4)r.copy(d[M]).applyMatrix4(b,o),r.normal.toArray(p,g),p[g+3]=r.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Zr=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),a=new jt({name:"CubemapFromEquirect",uniforms:ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:na});a.uniforms.tEquirect.value=t;let r=new lt(s,a),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Ht),new Ga(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},wu=256,rg=3,og=20,Xu=256,ju=16,cg=3,lg=new q,hg=new ze,rl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ga(1,10,null),this._boxMesh=new lt(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=lg}=a,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,m=c.autoClearColor,x=c.autoClearDepth,v=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(hg));let p=new Ga(i,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=m,c.autoClearDepth=x,c.autoClearStencil=v,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wu,xu(e))}_fromTexture(e,t){e.mapping===ia||e.mapping===Wa?this._setSize(e.image.length===0?wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mu(e,!1,!1),i=Math.log2(e)-rg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ia||e.mapping===Wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fg(),this._integrationMaterial=dg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ju);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-cg)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Xu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ug());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};function Mu(n,e,t){return new Zr(n,{minFilter:Ei,generateMipmaps:e,type:Ti,colorSpace:is,depthBuffer:t})}function Kr(n,e,t){return new jt({name:n,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Bn,blending:na,depthTest:!1,depthWrite:!1})}function fg(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xu}u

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
	`)}function dg(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ju}},`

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
	`)}function ug(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function Su(){return Kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(){return Kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(m,x=!1){return m==null?null:x?r(m):a(m)}function a(m){if(m&&m.isTexture){let x=m.mapping;if(x===yc||x===_c)if(e.has(m)){let v=e.get(m).texture;return o(v,m.mapping)}else{let v=m.image;if(v&&v.height>0){let S=new Zr(v.height);return S.fromEquirectangularTexture(n,m),e.set(m,S),m.addEventListener("dispose",l),o(S.texture,m.mapping)}else return null}}return m}function r(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,v=x===yc||x===_c,S=x===ia||x===Wa;if(v||S){let p=t.get(m),y=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return i===null&&(i=new rl(n)),p=v?i.fromEquirectangular(m,p):i.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),p.texture;if(p!==void 0)return p.texture;{let b=m.image;return v&&b&&b.height>0||S&&b&&c(b)?(i===null&&(i=new rl(n)),p=v?i.fromEquirectangular(m):i.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),m.addEventListener("dispose",h),p.texture):null}}}return m}function o(m,x){return x===yc?m.mapping=ia:x===_c&&(m.mapping=Wa),m}function c(m){let x=0,v=6;for(let S=0;S<v;S++)m[S]!==void 0&&x++;return x===v}function l(m){let x=m.target;x.removeEventListener("dispose",l);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function h(m){let x=m.target;x.removeEventListener("dispose",h);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function mg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vr("WebGLRenderer: "+i+" extension not supported."),s}}}function gg(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let S=a.get(v);S&&(e.remove(S),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),t.memory.geometries++),S}function h(v){let S=v.attributes;for(let p in S)e.update(S[p],n.ARRAY_BUFFER)}function d(v){let S=v.index,p=v.attributes.position,y=0;if(p===void 0)return;let b=S!==null?S.array.length:p.array.length/3-1,M=p.count>=65535?Es:Er,g=new M(Math.ceil(b/3)*6,1),w=g.array;if(S!==null){let u=S.array;y=S.version;for(let _=0,A=0;_<b;_+=3){let E=u[_+0],T=u[_+1],R=u[_+2];w[A++]=E,w[A++]=T,w[A++]=T,w[A++]=R,w[A++]=R,w[A++]=E}}else{y=p.version;for(let u=0,_=0;u<b;u+=3){let A=u+0,E=u+1,T=u+2;w[_++]=A,w[_++]=E,w[_++]=E,w[_++]=T,w[_++]=T,w[_++]=A}}g.version=y;let f=a.get(v);f&&e.remove(f),a.set(v,g)}function m(v){let S=a.get(v);if(S){let p=v.index;p!==null&&S.version<p.version&&d(v)}else d(v);return a.get(v)}function x(){for(let v in s){let S=s[v].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:m,dispose:x}}function xg(n,e,t){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,m){n.drawElements(i,m,a,d*r),t.update(m,i,1)}function l(d,m,x){x!==0&&(n.drawElementsInstanced(i,m,a,d*r,x),t.update(m,i,x))}function h(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,d,0,x);let S=0;for(let p=0;p<x;p++)S+=m[p];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function yg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:at("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _g(n,e,t){let i=new WeakMap,s=new dt;function a(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,m=i.get(o);if(m===void 0||m.count!==d){let A=function(){u.dispose(),i.delete(o),o.removeEventListener("dispose",A)};m!==void 0&&m.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;x===!0&&(M=1),v===!0&&(M=2),S===!0&&(M=3);let g=o.attributes.position.count*M,w=1;g>e.maxTextureSize&&(w=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let f=new Float32Array(g*w*4*d),u=new Sr(f,g,w,d);u.type=pi,u.needsUpdate=!0;let _=M*4;for(let E=0;E<d;E++){let T=p[E],R=y[E],I=b[E],C=g*w*4*E;for(let P=0;P<T.count;P++){let F=P*_;x===!0&&(s.fromBufferAttribute(T,P),f[C+F+0]=s.x,f[C+F+1]=s.y,f[C+F+2]=s.z,f[C+F+3]=0),v===!0&&(s.fromBufferAttribute(R,P),f[C+F+4]=s.x,f[C+F+5]=s.y,f[C+F+6]=s.z,f[C+F+7]=0),S===!0&&(s.fromBufferAttribute(I,P),f[C+F+8]=s.x,f[C+F+9]=s.y,f[C+F+10]=s.z,f[C+F+11]=I.itemSize===4?s.w:1)}}m={count:d,texture:u,size:new nt(g,w)},i.set(o,m),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let x=0;for(let S=0;S<l.length;S++)x+=l[S];let v=o.morphTargetsRelative?1:1-x;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:a}}function vg(n,e,t,i,s){let a=new WeakMap;function r(l){let h=s.render.frame,d=l.geometry,m=e.get(l,d);if(a.get(m)!==h&&(e.update(m),a.set(m,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let x=l.skeleton;a.get(x)!==h&&(x.update(),a.set(x,h))}return m}function o(){a=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var bg={[wh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function wg(n,e,t,i,s,a){let r=new rn(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ct;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let d=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new lt(h,d),x=new os(-1,1,1,-1,0,1),v=null,S=null,p=!1,y,b=null,M=[],g=!1;this.setSize=function(w,f){r.setSize(w,f),o!==null&&o.setSize(w,f),c!==null&&c.setSize(w,f);for(let u=0;u<M.length;u++){let _=M[u];_.setSize&&_.setSize(w,f)}},this.setEffects=function(w){M=w,g=M.length>0&&M[0].isRenderPass===!0;let f=r.width,u=r.height;M.length>0&&o===null&&(o=new rn(f,u,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),c=new rn(f,u,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&M.some(A=>A.needsDepthTexture===!0);_!==(r.depthTexture!==null)&&(_===!0&&l===null&&(l=new Qn(f,u),a===!0&&(l.format=cs,l.type=sa)),r.dispose(),r.depthTexture=_?l:null,r.resolveDepthBuffer=_,r.storeMultisampledDepthBuffer=_);for(let A=0;A<M.length;A++){let E=M[A];E.setSize&&E.setSize(f,u),_&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(w,f){if(p||w.toneMapping===Oi&&M.length===0)return!1;if(b=f,f!==null){let u=f.width,_=f.height;(r.width!==u||r.height!==_)&&this.setSize(u,_)}return g===!1&&w.setRenderTarget(r),y=w.toneMapping,w.toneMapping=Oi,!0},this.hasRenderPass=function(){return g},this.end=function(w,f){w.toneMapping=y,p=!0;let u=r,_=o;for(let A=0;A<M.length;A++){let E=M[A];E.enabled!==!1&&(E.render(w,_,u,f),E.needsSwap!==!1&&(u=_,_=_===o?c:o))}if(v!==w.outputColorSpace||S!==w.toneMapping){v=w.outputColorSpace,S=w.toneMapping,d.defines={},yt.getTransfer(v)===Pt&&(d.defines.SRGB_TRANSFER="");let A=bg[S];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=u.texture,w.setRenderTarget(b),w.render(m,x),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var qu=new kn,Yu=new Qn(1,1),Zu=new Ir(1),Ku=new Sr,$u=new Jo,Qu=new Cr,Eu=[],Tu=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Iu=new Float32Array(4);function Ya(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Eu[s];if(a===void 0&&(a=new Float32Array(s),Eu[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ol(n,e){let t=Tu[e];t===void 0&&(t=new Int32Array(e),Tu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function Ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function Eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function Tg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(dn(t,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),un(t,i)}}function Rg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(dn(t,i))return;Cu.set(i),n.uniformMatrix3fv(this.addr,!1,Cu),un(t,i)}}function Cg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(dn(t,i))return;Ru.set(i),n.uniformMatrix4fv(this.addr,!1,Ru),un(t,i)}}function Ig(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function Pg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function Dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function Ng(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function Fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function cl(n){return n.version===0&&(n.compareFunction=Oh,n.needsUpdate=!0),n}function Og(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=cl(Yu):a=qu,t.setTexture2D(e||a,s)}function zg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$u,s)}function Bg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=cl(Zu):a=Qu,t.setTextureCube(e||a,s)}function Gg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ku,s)}function Vg(n){switch(n){case 5126:return Mg;case 35664:return Sg;case 35665:return Ag;case 35666:return Eg;case 35674:return Tg;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Pg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Hg(n,e){n.uniform1fv(this.addr,e)}function Wg(n,e){let t=Ya(e,this.size,2);n.uniform2fv(this.addr,t)}function Xg(n,e){let t=Ya(e,this.size,3);n.uniform3fv(this.addr,t)}function jg(n,e){let t=Ya(e,this.size,4);n.uniform4fv(this.addr,t)}function qg(n,e){let t=Ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Yg(n,e){let t=Ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zg(n,e){let t=Ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kg(n,e){n.uniform1iv(this.addr,e)}function $g(n,e){n.uniform2iv(this.addr,e)}function Qg(n,e){n.uniform3iv(this.addr,e)}function Jg(n,e){n.uniform4iv(this.addr,e)}function ex(n,e){n.uniform1uiv(this.addr,e)}function tx(n,e){n.uniform2uiv(this.addr,e)}function nx(n,e){n.uniform3uiv(this.addr,e)}function ix(n,e){n.uniform4uiv(this.addr,e)}function sx(n,e,t){let i=this.cache,s=e.length,a=ol(t,s);dn(i,a)||(n.uniform1iv(this.addr,a),un(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=cl(Yu):r=qu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function ax(n,e,t){let i=this.cache,s=e.length,a=ol(t,s);dn(i,a)||(n.uniform1iv(this.addr,a),un(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||$u,a[r])}function rx(n,e,t){let i=this.cache,s=e.length,a=ol(t,s);dn(i,a)||(n.uniform1iv(this.addr,a),un(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cl(Zu):r=Qu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function ox(n,e,t){let i=this.cache,s=e.length,a=ol(t,s);dn(i,a)||(n.uniform1iv(this.addr,a),un(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Ku,a[r])}function cx(n){switch(n){case 5126:return Hg;case 35664:return Wg;case 35665:return Xg;case 35666:return jg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Kg;case 35667:case 35671:return $g;case 35668:case 35672:return Qg;case 35669:case 35673:return Jg;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var Jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vg(t.type)}},ef=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function Lu(n,e){n.seq.push(e),n.map[e.id]=e}function lx(n,e,t){let i=n.name,s=i.length;for($h.lastIndex=0;;){let a=$h.exec(i),r=$h.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Lu(t,l===void 0?new Jh(o,n,e):new ef(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new tf(o),Lu(t,d)),t=d}}}var ja=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);lx(o,c,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Pu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hx=37297,fx=0;function dx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Du=new ot;function ux(n){yt._getMatrix(Du,yt.workingColorSpace,n);let e=`mat3( ${Du.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case wr:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+dx(n.getShaderSource(e),o)}else return a}function px(n,e){let t=ux(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mx={[wh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[Ah]:"ACESFilmic",[Th]:"AgX",[Rh]:"Neutral",[Eh]:"Custom"};function gx(n,e){let t=mx[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new q;function xx(){yt.getLuminanceCoefficients(al);let n=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function _x(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Yr(n){return n!==""}function Uu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(n){return n.replace(bx,wx)}function wx(n,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nf(t)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(n){return n.replace(Mx,Sx)}function Sx(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ou(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Ax={[Or]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function Ex(n){return Ax[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[Wa]:"ENVMAP_MODE_REFRACTION"};function Rx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cx={[xc]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[nu]:"ENVMAP_BLENDING_ADD"};function Ix(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[n.combine]||"ENVMAP_BLENDING_NONE"}function Lx(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,c=Ex(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rx(t),d=Ix(t),m=yx(t),x=_x(a),v=s.createProgram(),S,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yr).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(S=[Ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[Ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?_t.tonemapping_pars_fragment:"",t.toneMapping!==Oi?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,px("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),r=nf(r),r=Uu(r,t),r=Fu(r,t),o=nf(o),o=Uu(o,t),o=Fu(o,t),r=ku(r),o=ku(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+S+r,M=y+p+o,g=Pu(s,s.VERTEX_SHADER,b),w=Pu(s,s.FRAGMENT_SHADER,M);s.attachShader(v,g),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function f(E){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(g)||"",I=s.getShaderInfoLog(w)||"",C=T.trim(),P=R.trim(),F=I.trim(),O=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,g,w);else{let N=Nu(s,g,"vertex"),G=Nu(s,w,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+N+`
`+G)}else C!==""?st("WebGLProgram: Program Info Log:",C):(P===""||F==="")&&(z=!1);z&&(E.diagnostics={runnable:O,programLog:C,vertexShader:{log:P,prefix:S},fragmentShader:{log:F,prefix:p}})}s.deleteShader(g),s.deleteShader(w),u=new ja(s,v),_=vx(s,v)}let u;this.getUniforms=function(){return u===void 0&&f(this),u};let _;this.getAttributes=function(){return _===void 0&&f(this),_};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,hx)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=g,this.fragmentShader=w,this}var Px=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new af(e),t.set(e,i)),i}},af=class{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}};function Dx(n){return n===Ds||n===Wr||n===Xr}function Nx(n,e,t,i,s,a){let r=new Ar,o=new sf,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(u){return c.add(u),u===0?"uv":`uv${u}`}function v(u,_,A,E,T,R){let I=E.fog,C=T.geometry,P=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?E.environment:null,F=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,O=e.get(u.envMap||P,F),z=m[u.type],N=i.precision;u.precision!==null&&(N=i.getMaxPrecision(u.precision),N!==u.precision&&st("WebGLProgram.getParameters:",u.precision,"not supported, using",N,"instead."));let G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,H=G!==void 0?G.length:0,$=0;C.morphAttributes.position!==void 0&&($=1),C.morphAttributes.normal!==void 0&&($=2),C.morphAttributes.color!==void 0&&($=3);let K,V,ie,ne;if(z){let Be=Bi[z];K=Be.vertexShader,V=Be.fragmentShader}else{K=u.vertexShader,V=u.fragmentShader;let Be=o.getVertexShaderStage(u),Ut=o.getFragmentShaderStage(u);o.update(u,Be,Ut),ie=Be.id,ne=Ut.id}let ge=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),pe=T.isInstancedMesh===!0,Se=T.isBatchedMesh===!0,B=!!u.map,D=!!u.matcap,Z=!!O,X=Z&&O.isPMREMTexture===!0,J=!!u.aoMap,ee=!!u.lightMap,xe=!!u.bumpMap&&u.wireframe===!1,ce=!!u.normalMap,_e=!!u.displacementMap,Me=!!u.emissiveMap,Ae=!!u.metalnessMap,he=!!u.roughnessMap,le=u.anisotropy>0,W=u.clearcoat>0,Pe=u.diffuseRoughness>0,ve=u.dispersion>0,Oe=u.retroreflectivity>0,we=u.iridescence>0,tt=u.sheen>0,Fe=u.transmission>0,Ie=le&&!!u.anisotropyMap,k=W&&!!u.clearcoatMap,L=W&&!!u.clearcoatNormalMap,Q=W&&!!u.clearcoatRoughnessMap,be=Pe&&!!u.diffuseRoughnessMap,ue=we&&!!u.iridescenceMap,Ee=we&&!!u.iridescenceThicknessMap,Te=tt&&!!u.sheenColorMap,fe=tt&&!!u.sheenRoughnessMap,me=!!u.specularMap,De=!!u.specularColorMap,j=!!u.specularIntensityMap,ye=Fe&&!!u.transmissionMap,de=Fe&&!!u.thicknessMap,Ne=!!u.gradientMap,Ce=!!u.alphaMap,Le=u.alphaTest>0,$e=!!u.alphaHash,xt=!!u.extensions,Re=Oi;u.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Re=n.toneMapping);let et=X?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ut={shaderID:z,shaderType:u.type,shaderName:u.name,vertexShader:K,fragmentShader:V,defines:u.defines,customVertexShaderID:ie,customFragmentShaderID:ne,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:N,batching:Se,batchingColor:Se&&T._colorsTexture!==null,instancing:pe,instancingColor:pe&&T.instanceColor!==null,instancingMorph:pe&&T.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:B,matcap:D,envMap:Z,envMapMode:Z&&O.mapping,envMapPMREM:X,envMapMaxLod:X?et.length-1:null,envMapSize:X?et[0].width:null,aoMap:J,lightMap:ee,bumpMap:xe,normalMap:ce,displacementMap:_e,emissiveMap:Me,normalMapObjectSpace:ce&&u.normalMapType===au,normalMapTangentSpace:ce&&u.normalMapType===il,packedNormalMap:ce&&u.normalMapType===il&&Dx(u.normalMap.format),metalnessMap:Ae,roughnessMap:he,anisotropy:le,anisotropyMap:Ie,clearcoat:W,clearcoatMap:k,clearcoatNormalMap:L,clearcoatRoughnessMap:Q,diffuseRoughness:Pe,diffuseRoughnessMap:be,dispersion:ve,retroreflection:Oe,iridescence:we,iridescenceMap:ue,iridescenceThicknessMap:Ee,sheen:tt,sheenColorMap:Te,sheenRoughnessMap:fe,specularMap:me,specularColorMap:De,specularIntensityMap:j,transmission:Fe,transmissionMap:ye,thicknessMap:de,gradientMap:Ne,opaque:u.transparent===!1&&u.blending===Ha&&u.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Le,alphaHash:$e,combine:u.combine,mapUv:B&&x(u.map.channel),aoMapUv:J&&x(u.aoMap.channel),lightMapUv:ee&&x(u.lightMap.channel),bumpMapUv:xe&&x(u.bumpMap.channel),normalMapUv:ce&&x(u.normalMap.channel),displacementMapUv:_e&&x(u.displacementMap.channel),emissiveMapUv:Me&&x(u.emissiveMap.channel),metalnessMapUv:Ae&&x(u.metalnessMap.channel),roughnessMapUv:he&&x(u.roughnessMap.channel),anisotropyMapUv:Ie&&x(u.anisotropyMap.channel),clearcoatMapUv:k&&x(u.clearcoatMap.channel),clearcoatNormalMapUv:L&&x(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&x(u.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&x(u.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&x(u.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(u.sheenColorMap.channel),sheenRoughnessMapUv:fe&&x(u.sheenRoughnessMap.channel),specularMapUv:me&&x(u.specularMap.channel),specularColorMapUv:De&&x(u.specularColorMap.channel),specularIntensityMapUv:j&&x(u.specularIntensityMap.channel),transmissionMapUv:ye&&x(u.transmissionMap.channel),thicknessMapUv:de&&x(u.thicknessMap.channel),alphaMapUv:Ce&&x(u.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ce||le),vertexNormals:!!C.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!C.attributes.uv&&(B||Ce),fog:!!I,useFog:u.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||C.attributes.normal===void 0&&ce===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:$,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:R.filter(Be=>Be.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:u.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:B&&u.map.isVideoTexture===!0&&yt.getTransfer(u.map.colorSpace)===Pt,decodeVideoTextureEmissive:Me&&u.emissiveMap.isVideoTexture===!0&&yt.getTransfer(u.emissiveMap.colorSpace)===Pt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===fi,flipSided:u.side===Bn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:xt&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&u.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function S(u){let _=[];if(u.shaderID?_.push(u.shaderID):(_.push(u.customVertexShaderID),_.push(u.customFragmentShaderID)),u.defines!==void 0)for(let A in u.defines)_.push(A),_.push(u.defines[A]);return u.isRawShaderMaterial===!1&&(p(_,u),y(_,u),_.push(n.outputColorSpace)),_.push(u.customProgramCacheKey),_.join()}function p(u,_){u.push(_.precision),u.push(_.outputColorSpace),u.push(_.envMapMode),u.push(_.envMapPMREM),u.push(_.envMapMaxLod),u.push(_.envMapSize),u.push(_.mapUv),u.push(_.alphaMapUv),u.push(_.lightMapUv),u.push(_.aoMapUv),u.push(_.bumpMapUv),u.push(_.normalMapUv),u.push(_.displacementMapUv),u.push(_.emissiveMapUv),u.push(_.metalnessMapUv),u.push(_.roughnessMapUv),u.push(_.anisotropyMapUv),u.push(_.clearcoatMapUv),u.push(_.clearcoatNormalMapUv),u.push(_.clearcoatRoughnessMapUv),u.push(_.diffuseRoughnessMapUv),u.push(_.iridescenceMapUv),u.push(_.iridescenceThicknessMapUv),u.push(_.sheenColorMapUv),u.push(_.sheenRoughnessMapUv),u.push(_.specularMapUv),u.push(_.specularColorMapUv),u.push(_.specularIntensityMapUv),u.push(_.transmissionMapUv),u.push(_.thicknessMapUv),u.push(_.combine),u.push(_.fogExp2),u.push(_.sizeAttenuation),u.push(_.morphTargetsCount),u.push(_.numSunLights),u.push(_.numDirLights),u.push(_.numPointLights),u.push(_.numSpotLights),u.push(_.numSpotLightMaps),u.push(_.numHemiLights),u.push(_.numRectAreaLights),u.push(_.numSunLightShadows),u.push(_.numDirLightShadows),u.push(_.numPointLightShadows),u.push(_.numSpotLightShadows),u.push(_.numSpotLightShadowsWithMaps),u.push(_.numLightProbes),u.push(_.numLightProbeGrids),u.push(_.shadowMapType),u.push(_.toneMapping),u.push(_.numClippingPlanes),u.push(_.numClipIntersection),u.push(_.depthPacking)}function y(u,_){r.disableAll(),_.instancing&&r.enable(0),_.instancingColor&&r.enable(1),_.instancingMorph&&r.enable(2),_.matcap&&r.enable(3),_.envMap&&r.enable(4),_.normalMapObjectSpace&&r.enable(5),_.normalMapTangentSpace&&r.enable(6),_.clearcoat&&r.enable(7),_.iridescence&&r.enable(8),_.alphaTest&&r.enable(9),_.vertexColors&&r.enable(10),_.vertexAlphas&&r.enable(11),_.vertexUv1s&&r.enable(12),_.vertexUv2s&&r.enable(13),_.vertexUv3s&&r.enable(14),_.vertexTangents&&r.enable(15),_.anisotropy&&r.enable(16),_.alphaHash&&r.enable(17),_.batching&&r.enable(18),_.dispersion&&r.enable(19),_.retroreflection&&r.enable(24),_.diffuseRoughness&&r.enable(25),_.batchingColor&&r.enable(20),_.gradientMap&&r.enable(21),_.packedNormalMap&&r.enable(22),_.vertexNormals&&r.enable(23),u.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),_.numLightProbeGrids>0&&r.enable(22),_.hasPositionAttribute&&r.enable(23),u.push(r.mask)}function b(u){let _=m[u.type],A;if(_){let E=Bi[_];A=_u.clone(E.uniforms)}else A=u.uniforms;return A}function M(u,_){let A=h.get(_);return A!==void 0?++A.usedTimes:(A=new Lx(n,_,u,s),l.push(A),h.set(_,A)),A}function g(u){if(--u.usedTimes===0){let _=l.indexOf(u);l[_]=l[l.length-1],l.pop(),h.delete(u.cacheKey),u.destroy()}}function w(u){o.remove(u)}function f(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:b,acquireProgram:M,releaseProgram:g,releaseShaderCache:w,programs:l,dispose:f}}function Ux(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,c){n.get(r)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Fx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bu(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function o(m,x,v,S,p,y){let b=n[e];return b===void 0?(b={id:m.id,object:m,geometry:x,material:v,materialVariant:r(m),groupOrder:S,renderOrder:m.renderOrder,z:p,group:y},n[e]=b):(b.id=m.id,b.object=m,b.geometry=x,b.material=v,b.materialVariant=r(m),b.groupOrder=S,b.renderOrder=m.renderOrder,b.z=p,b.group=y),e++,b}function c(m,x,v,S,p,y,b){b.reversedDepth===!0&&(p=-p);let M=o(m,x,v,S,p,y);v.transmission>0?i.push(M):v.transparent===!0?s.push(M):t.push(M)}function l(m,x,v,S,p,y){let b=o(m,x,v,S,p,y);v.transmission>0?i.unshift(b):v.transparent===!0?s.unshift(b):t.unshift(b)}function h(m,x){t.length>1&&t.sort(m||Fx),i.length>1&&i.sort(x||zu),s.length>1&&s.sort(x||zu)}function d(){for(let m=e,x=n.length;m<x;m++){let v=n[m];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:c,unshift:l,finish:d,sort:h}}function kx(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new Bu,n.set(i,[r])):s>=a.length?(r=new Bu,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ox(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new ze};break;case"SpotLight":t={position:new q,direction:new q,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Bx=0;function Gx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vx(n){let e=new Ox,t=zx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let s=new q,a=new pt,r=new pt;function o(l){let h=0,d=0,m=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let x=0,v=0,S=0,p=0,y=0,b=0,M=0,g=0,w=0,f=0,u=0,_=0,A=0,E=0;l.sort(Gx);for(let R=0,I=l.length;R<I;R++){let C=l[R],P=C.color,F=C.intensity,O=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ds?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*F,d+=P.g*F,m+=P.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],F);E++}else if(C.isSunLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,H=t.get(C);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[v]=H,i.sunShadowMap[v]=z;let $=G.getViewportCount();for(let K=0;K<$;K++)i.sunShadowMatrix[S+K]=G.getMatrix(K),i.sunShadowCascade[S+K]=G._cascadeData[K];S+=$,v++}i.sun[x]=N,x++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,H=t.get(C);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=C.shadow.matrix,w++}i.directional[p]=N,p++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(P).multiplyScalar(F),N.distance=O,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[b]=N;let G=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,G.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[b]=G.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.spotShadow[b]=H,i.spotShadowMap[b]=z,u++}b++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(P).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=N,M++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let G=C.shadow,H=t.get(C);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,i.pointShadow[y]=H,i.pointShadowMap[y]=z,i.pointShadowMatrix[y]=C.shadow.matrix,f++}i.point[y]=N,y++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[g]=N,g++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=m;let T=i.hash;(T.sunLength!==x||T.directionalLength!==p||T.pointLength!==y||T.spotLength!==b||T.rectAreaLength!==M||T.hemiLength!==g||T.numSunShadows!==v||T.numDirectionalShadows!==w||T.numPointShadows!==f||T.numSpotShadows!==u||T.numSpotMaps!==_||T.numLightProbes!==E)&&(i.sun.length=x,i.directional.length=p,i.spot.length=b,i.rectArea.length=M,i.point.length=y,i.hemi.length=g,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=f,i.pointShadowMap.length=f,i.pointShadowMatrix.length=f,i.spotShadow.length=u,i.spotShadowMap.length=u,i.spotLightMatrix.length=u+_-A,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,T.sunLength=x,T.directionalLength=p,T.pointLength=y,T.spotLength=b,T.rectAreaLength=M,T.hemiLength=g,T.numSunShadows=v,T.numDirectionalShadows=w,T.numPointShadows=f,T.numSpotShadows=u,T.numSpotMaps=_,T.numLightProbes=E,i.version=Bx++)}function c(l,h){let d=0,m=0,x=0,v=0,S=0,p=0,y=h.matrixWorldInverse;for(let b=0,M=l.length;b<M;b++){let g=l[b];if(g.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(g.matrixWorld),w.direction.transformDirection(y),d++}else if(g.isDirectionalLight){let w=i.directional[m];w.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),m++}else if(g.isSpotLight){let w=i.spot[v];w.position.setFromMatrixPosition(g.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),v++}else if(g.isRectAreaLight){let w=i.rectArea[S];w.position.setFromMatrixPosition(g.matrixWorld),w.position.applyMatrix4(y),r.identity(),a.copy(g.matrixWorld),a.premultiply(y),r.extractRotation(a),w.halfWidth.set(g.width*.5,0,0),w.halfHeight.set(0,g.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),S++}else if(g.isPointLight){let w=i.point[x];w.position.setFromMatrixPosition(g.matrixWorld),w.position.applyMatrix4(y),x++}else if(g.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(g.matrixWorld),w.direction.transformDirection(y),p++}}}return{setup:o,setupView:c,state:i}}function Gu(n){let e=new Vx(n),t=[],i=[],s=[];function a(d){h.camera=d,t.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,m)=>d.priority-m.priority||d.id-m.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function Hx(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Gu(n),e.set(s,[o])):a>=r.length?(o=new Gu(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,jx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],qx=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Vu=new pt,qr=new q,Qh=new q;function Yx(n,e,t){let i=new Ts,s=new nt,a=new nt,r=new dt,o=new ic,c=new sc,l={},h=t.maxTextureSize,d={[Ps]:Bn,[Bn]:Ps,[fi]:fi},m=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let v=new Ct;v.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new lt(v,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let y=this.type;this.render=function(f,u,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||f.length===0)return;this.type===zd&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(na),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=y!==this.type;I&&u.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=f.length;C<P;C++){let F=f[C],O=F.shadow;if(O===void 0){st("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),a.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/z.x),s.x=a.x*z.x,O.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/z.y),s.y=a.y*z.y,O.mapSize.y=a.y));let N=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=N,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Va){if(F.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new rn(s.x,s.y,{format:Ds,type:Ti,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new Qn(s.x,s.y,pi),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=ns,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Mt,O.map.depthTexture.magFilter=Mt}else F.isPointLight?(O.map=new Zr(s.x),O.map.depthTexture=new Ir(s.x,Gn)):(O.map=new rn(s.x,s.y),O.map.depthTexture=new Qn(s.x,s.y,Gn)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=ns,this.type===Or?(O.map.depthTexture.compareFunction=N?kh:Fh,O.map.depthTexture.minFilter=Ht,O.map.depthTexture.magFilter=Ht):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Mt,O.map.depthTexture.magFilter=Mt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let G=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,_);let H=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let $=0;$<G;$++){let K=O.getCamera($);if(F.isPointLight){let V=O.camera,ie=O.matrix,ne=F.distance||V.far;ne!==V.far&&(V.far=ne,V.updateProjectionMatrix()),qr.setFromMatrixPosition(F.matrixWorld),V.position.copy(qr),Qh.copy(V.position),Qh.add(jx[$]),V.up.copy(qx[$]),V.lookAt(Qh),V.updateMatrixWorld(),ie.makeTranslation(-qr.x,-qr.y,-qr.z),Vu.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Vu,V.coordinateSystem,V.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,$),n.clear();else{$===0&&(n.setRenderTarget(O.map),n.clear());let V=O.getViewport($);r.set(a.x*V.x,a.y*V.y,a.x*V.z,a.y*V.w),R.viewport(r)}i=O.getFrustum($),g(u,_,K,F,H,this.type)}O.isPointLightShadow!==!0&&this.type===Va&&b(O,_),O.needsUpdate=!1}y=this.type,p.needsUpdate=!1,n.setRenderTarget(A,E,T)};function b(f,u){let _=e.update(S);m.defines.VSM_SAMPLES!==f.blurSamples&&(m.defines.VSM_SAMPLES=f.blurSamples,x.defines.VSM_SAMPLES=f.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),f.mapPass===null?f.mapPass=new rn(s.x,s.y,{format:Ds,type:Ti}):(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)&&f.mapPass.setSize(f.map.width,f.map.height),m.uniforms.shadow_pass.value=f.map.depthTexture,m.uniforms.resolution.value.set(f.map.width,f.map.height),m.uniforms.radius.value=f.radius,n.setRenderTarget(f.mapPass),n.clear(),n.renderBufferDirect(u,null,_,m,S,null),x.uniforms.shadow_pass.value=f.mapPass.texture,x.uniforms.resolution.value.set(f.map.width,f.map.height),x.uniforms.radius.value=f.radius,n.setRenderTarget(f.map),n.clear(),n.renderBufferDirect(u,null,_,x,S,null)}function M(f,u,_,A){let E=null,T=_.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(T!==void 0)E=T;else if(E=_.isPointLight===!0?c:o,n.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let R=E.uuid,I=u.uuid,C=l[R];C===void 0&&(C={},l[R]=C);let P=C[I];P===void 0&&(P=E.clone(),C[I]=P,u.addEventListener("dispose",w)),E=P}if(E.visible=u.visible,E.wireframe=u.wireframe,A===Va?E.side=u.shadowSide!==null?u.shadowSide:u.side:E.side=u.shadowSide!==null?u.shadowSide:d[u.side],E.alphaMap=u.alphaMap,E.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,E.map=u.map,E.clipShadows=u.clipShadows,E.clippingPlanes=u.clippingPlanes,E.clipIntersection=u.clipIntersection,E.displacementMap=u.displacementMap,E.displacementScale=u.displacementScale,E.displacementBias=u.displacementBias,E.wireframeLinewidth=u.wireframeLinewidth,E.linewidth=u.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=_}return E}function g(f,u,_,A,E,T){if(f.visible===!1)return;if(f.layers.test(E)&&(f.isMesh||f.isLine||f.isPoints)&&(f.castShadow||f.receiveShadow&&T===Va)&&(!f.frustumCulled||f.intersectsFrustum(i))){f.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,f.matrixWorld);let C=e.update(f),P=f.material;if(Array.isArray(P)){let F=C.groups;for(let O=0,z=F.length;O<z;O++){let N=F[O],G=P[N.materialIndex];if(G&&G.visible){let H=M(f,G,A,T);f.onBeforeShadow(n,f,u,_,C,H,N),n.renderBufferDirect(_,null,C,H,f,N),f.onAfterShadow(n,f,u,_,C,H,N)}}}else if(P.visible){let F=M(f,P,A,T);f.onBeforeShadow(n,f,u,_,C,F,null),n.renderBufferDirect(_,null,C,F,f,null),f.onAfterShadow(n,f,u,_,C,F,null)}}let I=f.children;for(let C=0,P=I.length;C<P;C++)g(I[C],u,_,A,E,T)}function w(f){f.target.removeEventListener("dispose",w);for(let _ in l){let A=l[_],E=f.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Zx(n,e){function t(){let j=!1,ye=new dt,de=null,Ne=new dt(0,0,0,0);return{setMask:function(Ce){de!==Ce&&!j&&(n.colorMask(Ce,Ce,Ce,Ce),de=Ce)},setLocked:function(Ce){j=Ce},setClear:function(Ce,Le,$e,xt,Re){Re===!0&&(Ce*=xt,Le*=xt,$e*=xt),ye.set(Ce,Le,$e,xt),Ne.equals(ye)===!1&&(n.clearColor(Ce,Le,$e,xt),Ne.copy(ye))},reset:function(){j=!1,de=null,Ne.set(-1,0,0,0)}}}function i(){let j=!1,ye=!1,de=null,Ne=null,Ce=null;return{setReversed:function(Le){if(ye!==Le){let $e=e.get("EXT_clip_control");Le?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ye=Le;let xt=Ce;Ce=null,this.setClear(xt)}},getReversed:function(){return ye},setTest:function(Le){Le?se(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(Le){de!==Le&&!j&&(n.depthMask(Le),de=Le)},setFunc:function(Le){if(ye&&(Le=gu[Le]),Ne!==Le){switch(Le){case Go:n.depthFunc(n.NEVER);break;case Vo:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case Na:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case Xo:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Le}},setLocked:function(Le){j=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,ye&&(Le=1-Le),n.clearDepth(Le))},reset:function(){j=!1,de=null,Ne=null,Ce=null,ye=!1}}}function s(){let j=!1,ye=null,de=null,Ne=null,Ce=null,Le=null,$e=null,xt=null,Re=null;return{setTest:function(et){j||(et?se(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(et){ye!==et&&!j&&(n.stencilMask(et),ye=et)},setFunc:function(et,ut,Be){(de!==et||Ne!==ut||Ce!==Be)&&(n.stencilFunc(et,ut,Be),de=et,Ne=ut,Ce=Be)},setOp:function(et,ut,Be){(Le!==et||$e!==ut||xt!==Be)&&(n.stencilOp(et,ut,Be),Le=et,$e=ut,xt=Be)},setLocked:function(et){j=et},setClear:function(et){Re!==et&&(n.clearStencil(et),Re=et)},reset:function(){j=!1,ye=null,de=null,Ne=null,Ce=null,Le=null,$e=null,xt=null,Re=null}}}let a=new t,r=new i,o=new s,c={},l=new WeakMap,h={},d={},m={},x=new WeakMap,v=[],S=null,p=!1,y=null,b=null,M=null,g=null,w=null,f=null,u=null,_=new ze(0,0,0),A=0,E=!1,T=null,R=null,I=null,C=null,P=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=z>=2);let G=null,H={},$=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),V=new dt().fromArray($),ie=new dt().fromArray(K);function ne(j,ye,de,Ne){let Ce=new Uint8Array(4),Le=n.createTexture();n.bindTexture(j,Le),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<de;$e++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(ye+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Le}let ge={};ge[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(n.DEPTH_TEST),r.setFunc(Na),xe(!1),ce(yh),se(n.CULL_FACE),J(na);function se(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function pe(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function Se(j,ye){return m[j]!==ye?(n.bindFramebuffer(j,ye),m[j]=ye,j===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=ye),j===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function B(j,ye){let de=v,Ne=!1;if(j){de=x.get(ye),de===void 0&&(de=[],x.set(ye,de));let Ce=j.textures;if(de.length!==Ce.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,$e=Ce.length;Le<$e;Le++)de[Le]=n.COLOR_ATTACHMENT0+Le;de.length=Ce.length,Ne=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(de)}function D(j){return S!==j?(n.useProgram(j),S=j,!0):!1}let Z={[An]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};Z[Vd]=n.MIN,Z[Hd]=n.MAX;let X={[ui]:n.ZERO,[Xn]:n.ONE,[Wd]:n.SRC_COLOR,[ei]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[Yd]:n.DST_COLOR,[jd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[Ai]:n.ONE_MINUS_SRC_ALPHA,[Zd]:n.ONE_MINUS_DST_COLOR,[qd]:n.ONE_MINUS_DST_ALPHA,[$d]:n.CONSTANT_COLOR,[Qd]:n.ONE_MINUS_CONSTANT_COLOR,[Jd]:n.CONSTANT_ALPHA,[eu]:n.ONE_MINUS_CONSTANT_ALPHA};function J(j,ye,de,Ne,Ce,Le,$e,xt,Re,et){if(j===na){p===!0&&(pe(n.BLEND),p=!1);return}if(p===!1&&(se(n.BLEND),p=!0),j!==di){if(j!==y||et!==E){if((b!==An||w!==An)&&(n.blendEquation(n.FUNC_ADD),b=An,w=An),et)switch(j){case Ha:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFunc(n.ONE,n.ONE);break;case vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:at("WebGLState: Invalid blending: ",j);break}else switch(j){case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vh:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",j);break}M=null,g=null,f=null,u=null,_.set(0,0,0),A=0,y=j,E=et}return}Ce=Ce||ye,Le=Le||de,$e=$e||Ne,(ye!==b||Ce!==w)&&(n.blendEquationSeparate(Z[ye],Z[Ce]),b=ye,w=Ce),(de!==M||Ne!==g||Le!==f||$e!==u)&&(n.blendFuncSeparate(X[de],X[Ne],X[Le],X[$e]),M=de,g=Ne,f=Le,u=$e),(xt.equals(_)===!1||Re!==A)&&(n.blendColor(xt.r,xt.g,xt.b,Re),_.copy(xt),A=Re),y=j,E=!1}function ee(j,ye){j.side===fi?pe(n.CULL_FACE):se(n.CULL_FACE);let de=j.side===Bn;ye&&(de=!de),xe(de),j.blending===Ha&&j.transparent===!1?J(na):J(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),r.setFunc(j.depthFunc),r.setTest(j.depthTest),r.setMask(j.depthWrite),a.setMask(j.colorWrite);let Ne=j.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Me(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(j){T!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),T=j)}function ce(j){j!==kd?(se(n.CULL_FACE),j!==R&&(j===yh?n.cullFace(n.BACK):j===Od?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),R=j}function _e(j){j!==I&&(O&&n.lineWidth(j),I=j)}function Me(j,ye,de){j?(se(n.POLYGON_OFFSET_FILL),(C!==ye||P!==de)&&(C=ye,P=de,r.getReversed()&&(ye=-ye,de=-de),n.polygonOffset(ye,de))):pe(n.POLYGON_OFFSET_FILL)}function Ae(j){j?se(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function he(j){j===void 0&&(j=n.TEXTURE0+F-1),G!==j&&(n.activeTexture(j),G=j)}function le(j,ye,de){de===void 0&&(G===null?de=n.TEXTURE0+F-1:de=G);let Ne=H[de];Ne===void 0&&(Ne={type:void 0,texture:void 0},H[de]=Ne),(Ne.type!==j||Ne.texture!==ye)&&(G!==de&&(n.activeTexture(de),G=de),n.bindTexture(j,ye||ge[j]),Ne.type=j,Ne.texture=ye)}function W(){let j=H[G];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(j){at("WebGLState:",j)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(j){at("WebGLState:",j)}}function Oe(){try{n.texSubImage2D(...arguments)}catch(j){at("WebGLState:",j)}}function we(){try{n.texSubImage3D(...arguments)}catch(j){at("WebGLState:",j)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(j){at("WebGLState:",j)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(j){at("WebGLState:",j)}}function Ie(){try{n.texStorage2D(...arguments)}catch(j){at("WebGLState:",j)}}function k(){try{n.texStorage3D(...arguments)}catch(j){at("WebGLState:",j)}}function L(){try{n.texImage2D(...arguments)}catch(j){at("WebGLState:",j)}}function Q(){try{n.texImage3D(...arguments)}catch(j){at("WebGLState:",j)}}function be(j){return d[j]!==void 0?d[j]:n.getParameter(j)}function ue(j,ye){d[j]!==ye&&(n.pixelStorei(j,ye),d[j]=ye)}function Ee(j){V.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),V.copy(j))}function Te(j){ie.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),ie.copy(j))}function fe(j,ye){let de=l.get(ye);de===void 0&&(de=new WeakMap,l.set(ye,de));let Ne=de.get(j);Ne===void 0&&(Ne=n.getUniformBlockIndex(ye,j.name),n.uniformBlockBinding(ye,Ne,Ne),de.set(j,Ne))}function me(j,ye,de){let Ce=l.get(ye).get(j);c[Ce]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,de),c[Ce]=de)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,H={},m={},c={},x=new WeakMap,v=[],S=null,p=!1,y=null,b=null,M=null,g=null,w=null,f=null,u=null,_=new ze(0,0,0),A=0,E=!1,T=null,R=null,I=null,C=null,P=null,V.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:se,disable:pe,bindFramebuffer:Se,drawBuffers:B,useProgram:D,setBlending:J,setMaterial:ee,setFlipSided:xe,setCullFace:ce,setLineWidth:_e,setPolygonOffset:Me,setScissorTest:Ae,activeTexture:he,bindTexture:le,unbindTexture:W,compressedTexImage2D:Pe,compressedTexImage3D:ve,texImage2D:L,texImage3D:Q,pixelStorei:ue,getParameter:be,updateUBOMapping:fe,uniformBlockBinding:me,texStorage2D:Ie,texStorage3D:k,texSubImage2D:Oe,texSubImage3D:we,compressedTexSubImage2D:tt,compressedTexSubImage3D:Fe,scissor:Ee,viewport:Te,reset:De}}function Kx(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap,d=new Set,m,x=new WeakMap,v=new Set,S=new FinalizationRegistry(k=>v.delete(k)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(k,L){return p?new OffscreenCanvas(k,L):Mr("canvas")}function b(k,L,Q){let be=1,ue=Ie(k);if((ue.width>Q||ue.height>Q)&&(be=Q/Math.max(ue.width,ue.height)),be<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Ee=Math.floor(be*ue.width),Te=Math.floor(be*ue.height);m===void 0&&(m=y(Ee,Te));let fe=L?y(Ee,Te):m;return fe.width=Ee,fe.height=Te,fe.getContext("2d").drawImage(k,0,0,Ee,Te),st("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ee+"x"+Te+")."),fe}else return"data"in k&&st("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),k;return k}function M(k){return k.generateMipmaps}function g(k){n.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function f(k,L,Q,be,ue,Ee=!1){if(k!==null){if(n[k]!==void 0)return n[k];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Te;be&&(Te=e.get("EXT_texture_norm16"),Te||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=L;if(L===n.RED&&(Q===n.FLOAT&&(fe=n.R32F),Q===n.HALF_FLOAT&&(fe=n.R16F),Q===n.UNSIGNED_BYTE&&(fe=n.R8),Q===n.UNSIGNED_SHORT&&Te&&(fe=Te.R16_EXT),Q===n.SHORT&&Te&&(fe=Te.R16_SNORM_EXT)),L===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(fe=n.R8UI),Q===n.UNSIGNED_SHORT&&(fe=n.R16UI),Q===n.UNSIGNED_INT&&(fe=n.R32UI),Q===n.BYTE&&(fe=n.R8I),Q===n.SHORT&&(fe=n.R16I),Q===n.INT&&(fe=n.R32I)),L===n.RG&&(Q===n.FLOAT&&(fe=n.RG32F),Q===n.HALF_FLOAT&&(fe=n.RG16F),Q===n.UNSIGNED_BYTE&&(fe=n.RG8),Q===n.UNSIGNED_SHORT&&Te&&(fe=Te.RG16_EXT),Q===n.SHORT&&Te&&(fe=Te.RG16_SNORM_EXT)),L===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(fe=n.RG8UI),Q===n.UNSIGNED_SHORT&&(fe=n.RG16UI),Q===n.UNSIGNED_INT&&(fe=n.RG32UI),Q===n.BYTE&&(fe=n.RG8I),Q===n.SHORT&&(fe=n.RG16I),Q===n.INT&&(fe=n.RG32I)),L===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),Q===n.UNSIGNED_INT&&(fe=n.RGB32UI),Q===n.BYTE&&(fe=n.RGB8I),Q===n.SHORT&&(fe=n.RGB16I),Q===n.INT&&(fe=n.RGB32I)),L===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),Q===n.UNSIGNED_INT&&(fe=n.RGBA32UI),Q===n.BYTE&&(fe=n.RGBA8I),Q===n.SHORT&&(fe=n.RGBA16I),Q===n.INT&&(fe=n.RGBA32I)),L===n.RGB&&(Q===n.UNSIGNED_SHORT&&Te&&(fe=Te.RGB16_EXT),Q===n.SHORT&&Te&&(fe=Te.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),L===n.RGBA){let me=Ee?wr:yt.getTransfer(ue);Q===n.FLOAT&&(fe=n.RGBA32F),Q===n.HALF_FLOAT&&(fe=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(fe=me===Pt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Te&&(fe=Te.RGBA16_EXT),Q===n.SHORT&&Te&&(fe=Te.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function u(k,L){let Q;return k?L===null||L===Gn||L===sa?Q=n.DEPTH24_STENCIL8:L===pi?Q=n.DEPTH32F_STENCIL8:L===Xa&&(Q=n.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Gn||L===sa?Q=n.DEPTH_COMPONENT24:L===pi?Q=n.DEPTH_COMPONENT32F:L===Xa&&(Q=n.DEPTH_COMPONENT16),Q}function _(k,L){return M(k)===!0||k.isFramebufferTexture&&k.minFilter!==Mt&&k.minFilter!==Ht?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function A(k){let L=new WeakRef(k);i.get(k).__ref=L,v.add(L),S.register(k,L,L)}function E(k){let L=i.get(k).__ref;L!==void 0&&(v.delete(L),S.unregister(L))}function T(k){I(k.target)}function R(k){C(k.target)}function I(k){k.removeEventListener("dispose",T),E(k),F(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&d.delete(k)}function C(k){k.removeEventListener("dispose",R),E(k),z(k)}function P(){for(let k of v){let L=k.deref();L!==void 0&&(L.isRenderTarget===!0?C(L):I(L))}v.clear(),d.clear()}function F(k){let L=i.get(k);if(L.__webglInit===void 0)return;let Q=k.source,be=x.get(Q);if(be){let ue=be[L.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&O(k),Object.keys(be).length===0&&x.delete(Q)}i.remove(k)}function O(k){let L=i.get(k);n.deleteTexture(L.__webglTexture);let Q=k.source,be=x.get(Q);delete be[L.__cacheKey],r.memory.textures--}function z(k){let L=i.get(k);L.__depthDisposeCallback&&L.__depthDisposeCallback();let Q=k.depthTexture;if(Q&&Q.renderTarget===k&&I(Q),k.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(L.__webglFramebuffer[ue]))for(let Ee=0;Ee<L.__webglFramebuffer[ue].length;Ee++)n.deleteFramebuffer(L.__webglFramebuffer[ue][Ee]);else n.deleteFramebuffer(L.__webglFramebuffer[ue]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[ue])}else{if(Array.isArray(L.__webglFramebuffer))for(let ue=0;ue<L.__webglFramebuffer.length;ue++)n.deleteFramebuffer(L.__webglFramebuffer[ue]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ue=0;ue<L.__webglColorRenderbuffer.length;ue++)L.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[ue]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let be=k.textures;for(let ue=0,Ee=be.length;ue<Ee;ue++){let Te=i.get(be[ue]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),r.memory.textures--),i.remove(be[ue])}i.remove(k)}let N=0;function G(){N=0}function H(){return N}function $(k){N=k}function K(){let k=N;return k>=s.maxTextures&&st("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,k}function V(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.mipmapsAutoUpdate),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function ie(k,L){let Q=i.get(k);if(k.isVideoTexture&&tt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Q.__version!==k.version){let be=k.image;if(be===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Q,k,L);return}}else k.isExternalTexture&&(Q.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+L)}function ne(k,L){let Q=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Q.__version!==k.version){ee(Q,k,L);return}else k.isExternalTexture&&(Q.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+L)}function ge(k,L){let Q=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Q.__version!==k.version){ee(Q,k,L);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+L)}function se(k,L){let Q=i.get(k);if(k.version>0&&Q.__version!==k.version){xe(Q,k,L);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+L)}let pe={[qo]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},Se={[Mt]:n.NEAREST,[iu]:n.NEAREST_MIPMAP_NEAREST,[zr]:n.NEAREST_MIPMAP_LINEAR,[Ht]:n.LINEAR,[vc]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},B={[ou]:n.NEVER,[Oh]:n.ALWAYS,[cu]:n.LESS,[Fh]:n.LEQUAL,[lu]:n.EQUAL,[kh]:n.GEQUAL,[hu]:n.GREATER,[fu]:n.NOTEQUAL};function D(k,L){if(L.type===pi&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Ht||L.magFilter===vc||L.magFilter===zr||L.magFilter===Ei||L.minFilter===Ht||L.minFilter===vc||L.minFilter===zr||L.minFilter===Ei)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,pe[L.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,pe[L.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,pe[L.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,Se[L.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,Se[L.minFilter]),L.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,B[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Mt||L.minFilter!==zr&&L.minFilter!==Ei||L.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function Z(k,L){let Q=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",T),A(L));let be=L.source,ue=x.get(be);ue===void 0&&(ue={},x.set(be,ue));let Ee=V(L);if(Ee!==k.__cacheKey){ue[Ee]===void 0&&(ue[Ee]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Q=!0),ue[Ee].usedTimes++;let Te=ue[k.__cacheKey];Te!==void 0&&(ue[k.__cacheKey].usedTimes--,Te.usedTimes===0&&O(L)),k.__cacheKey=Ee,k.__webglTexture=ue[Ee].texture}return Q}function X(k,L,Q){return Math.floor(Math.floor(k/Q)/L)}function J(k,L,Q,be){let Ee=k.updateRanges;if(Ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,Q,be,L.data);else{Ee.sort((j,ye)=>j.start-ye.start);let Te=0;for(let j=1;j<Ee.length;j++){let ye=Ee[Te],de=Ee[j],Ne=ye.start+ye.count,Ce=X(de.start,L.width,4),Le=X(ye.start,L.width,4);de.start<=Ne+1&&Ce===Le&&X(de.start+de.count-1,L.width,4)===Ce?ye.count=Math.max(ye.count,de.start+de.count-ye.start):(++Te,Ee[Te]=de)}Ee.length=Te+1;let fe=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),De=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let j=0,ye=Ee.length;j<ye;j++){let de=Ee[j],Ne=Math.floor(de.start/4),Ce=Math.ceil(de.count/4),Le=Ne%L.width,$e=Math.floor(Ne/L.width),xt=Ce,Re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(n.TEXTURE_2D,0,Le,$e,xt,Re,Q,be,L.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function ee(k,L,Q){let be=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(be=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(be=n.TEXTURE_3D);let ue=Z(k,L),Ee=L.source;t.bindTexture(be,k.__webglTexture,n.TEXTURE0+Q);let Te=i.get(Ee);if(Ee.version!==Te.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Re=yt.getPrimaries(yt.workingColorSpace),et=L.colorSpace===vn?null:yt.getPrimaries(L.colorSpace),ut=L.colorSpace===vn||Re===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment);let me=b(L.image,!1,s.maxTextureSize);me=Fe(L,me);let De=a.convert(L.format,L.colorSpace),j=a.convert(L.type),ye=f(L.internalFormat,De,j,L.normalized,L.colorSpace,L.isVideoTexture);D(be,L);let de,Ne=L.mipmaps,Ce=L.isVideoTexture!==!0,Le=Te.__version===void 0||ue===!0,$e=Ee.dataReady,xt=_(L,me);if(L.isDepthTexture)ye=u(L.format===cs,L.type),Le&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,ye,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,ye,me.width,me.height,0,De,j,null));else if(L.isDataTexture)if(Ne.length>0){Ce&&Le&&t.texStorage2D(n.TEXTURE_2D,xt,ye,Ne[0].width,Ne[0].height);for(let Re=0,et=Ne.length;Re<et;Re++)de=Ne[Re],Ce?$e&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,de.width,de.height,De,j,de.data):t.texImage2D(n.TEXTURE_2D,Re,ye,de.width,de.height,0,De,j,de.data);L.generateMipmaps=!1}else Ce?(Le&&t.texStorage2D(n.TEXTURE_2D,xt,ye,me.width,me.height),$e&&J(L,me,De,j)):t.texImage2D(n.TEXTURE_2D,0,ye,me.width,me.height,0,De,j,me.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Ce&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,ye,Ne[0].width,Ne[0].height,me.depth);for(let Re=0,et=Ne.length;Re<et;Re++)if(de=Ne[Re],L.format!==ti)if(De!==null)if(Ce){if($e)if(L.layerUpdates.size>0){let ut=Xh(de.width,de.height,L.format,L.type);for(let Be of L.layerUpdates){let Ut=de.data.subarray(Be*ut/de.data.BYTES_PER_ELEMENT,(Be+1)*ut/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,Be,de.width,de.height,1,De,Ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,0,de.width,de.height,me.depth,De,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Re,ye,de.width,de.height,me.depth,0,de.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?$e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,0,de.width,de.height,me.depth,De,j,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Re,ye,de.width,de.height,me.depth,0,De,j,de.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Ce&&Le&&t.texStorage2D(n.TEXTURE_2D,xt,ye,Ne[0].width,Ne[0].height);for(let Re=0,et=Ne.length;Re<et;Re++)de=Ne[Re],L.format!==ti?De!==null?Ce?$e&&t.compressedTexSubImage2D(n.TEXTURE_2D,Re,0,0,de.width,de.height,De,de.data):t.compressedTexImage2D(n.TEXTURE_2D,Re,ye,de.width,de.height,0,de.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?$e&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,de.width,de.height,De,j,de.data):t.texImage2D(n.TEXTURE_2D,Re,ye,de.width,de.height,0,De,j,de.data)}else if(L.isDataArrayTexture)if(Ce){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,ye,me.width,me.height,me.depth),$e)if(L.layerUpdates.size>0){let Re=Xh(me.width,me.height,L.format,L.type);for(let et of L.layerUpdates){let ut=me.data.subarray(et*Re/me.data.BYTES_PER_ELEMENT,(et+1)*Re/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,me.width,me.height,1,De,j,ut)}L.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,De,j,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ye,me.width,me.height,me.depth,0,De,j,me.data);else if(L.isData3DTexture)Ce?(Le&&t.texStorage3D(n.TEXTURE_3D,xt,ye,me.width,me.height,me.depth),$e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,De,j,me.data)):t.texImage3D(n.TEXTURE_3D,0,ye,me.width,me.height,me.depth,0,De,j,me.data);else if(L.isFramebufferTexture){if(Le)if(Ce)t.texStorage2D(n.TEXTURE_2D,xt,ye,me.width,me.height);else{let Re=me.width,et=me.height;for(let ut=0;ut<xt;ut++)t.texImage2D(n.TEXTURE_2D,ut,ye,Re,et,0,De,j,null),Re>>=1,et>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in n){let Re=n.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),me.parentNode!==Re){Re.appendChild(me),d.add(L),Re.onpaint=et=>{let ut=et.changedElements;for(let Be of d)ut.includes(Be.image)&&(Be.needsUpdate=!0)},Re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,me);else{let ut=n.RGBA,Be=n.RGBA,Ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ut,Be,Ut,me)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ce&&Le){let Re=Ie(Ne[0]);t.texStorage2D(n.TEXTURE_2D,xt,ye,Re.width,Re.height)}for(let Re=0,et=Ne.length;Re<et;Re++)de=Ne[Re],Ce?$e&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,De,j,de):t.texImage2D(n.TEXTURE_2D,Re,ye,De,j,de);L.generateMipmaps=!1}else if(Ce){if(Le){let Re=Ie(me);t.texStorage2D(n.TEXTURE_2D,xt,ye,Re.width,Re.height)}$e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,j,me)}else t.texImage2D(n.TEXTURE_2D,0,ye,De,j,me);M(L)&&L.mipmapsAutoUpdate===!0&&g(be),Te.__version=Ee.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function xe(k,L,Q){if(L.image.length!==6)return;let be=Z(k,L),ue=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+Q);let Ee=i.get(ue);if(ue.version!==Ee.__version||be===!0){t.activeTexture(n.TEXTURE0+Q);let Te=yt.getPrimaries(yt.workingColorSpace),fe=L.colorSpace===vn?null:yt.getPrimaries(L.colorSpace),me=L.colorSpace===vn||Te===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let De=L.isCompressedTexture||L.image[0].isCompressedTexture,j=L.image[0]&&L.image[0].isDataTexture,ye=[];for(let Be=0;Be<6;Be++)!De&&!j?ye[Be]=b(L.image[Be],!0,s.maxCubemapSize):ye[Be]=j?L.image[Be].image:L.image[Be],ye[Be]=Fe(L,ye[Be]);let de=ye[0],Ne=a.convert(L.format,L.colorSpace),Ce=a.convert(L.type),Le=f(L.internalFormat,Ne,Ce,L.normalized,L.colorSpace),$e=L.isVideoTexture!==!0,xt=Ee.__version===void 0||be===!0,Re=ue.dataReady,et=_(L,de);D(n.TEXTURE_CUBE_MAP,L);let ut;if(L.isDepthTexture){if(Le=u(L.format===cs,L.type),xt)if($e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Le,de.width,de.height);else for(let Be=0;Be<6;Be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Le,de.width,de.height,0,Ne,Ce,null)}else if(De){$e&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Le,de.width,de.height);for(let Be=0;Be<6;Be++){ut=ye[Be].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){let gn=ut[Ut];L.format!==ti?Ne!==null?$e?Re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ut,0,0,gn.width,gn.height,Ne,gn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ut,Le,gn.width,gn.height,0,gn.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ut,0,0,gn.width,gn.height,Ne,Ce,gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ut,Le,gn.width,gn.height,0,Ne,Ce,gn.data)}}}else{if(ut=L.mipmaps,$e&&xt){ut.length>0&&et++;let Be=Ie(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Le,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(j){$e?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ye[Be].width,ye[Be].height,Ne,Ce,ye[Be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Le,ye[Be].width,ye[Be].height,0,Ne,Ce,ye[Be].data);for(let Ut=0;Ut<ut.length;Ut++){let ys=ut[Ut].image[Be].image;$e?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ut+1,0,0,ys.width,ys.height,Ne,Ce,ys.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ut+1,Le,ys.width,ys.height,0,Ne,Ce,ys.data)}}else{$e?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ne,Ce,ye[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Le,Ne,Ce,ye[Be]);for(let Ut=0;Ut<ut.length;Ut++){let gn=ut[Ut];$e?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ut+1,0,0,Ne,Ce,gn.image[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ut+1,Le,Ne,Ce,gn.image[Be])}}}M(L)&&L.mipmapsAutoUpdate===!0&&g(n.TEXTURE_CUBE_MAP),Ee.__version=ue.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function ce(k,L,Q,be,ue,Ee){let Te=a.convert(Q.format,Q.colorSpace),fe=a.convert(Q.type),me=f(Q.internalFormat,Te,fe,Q.normalized,Q.colorSpace),De=i.get(L),j=i.get(Q);if(j.__renderTarget=L,!De.__hasExternalTextures){let ye=Math.max(1,L.width>>Ee),de=Math.max(1,L.height>>Ee);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ee,me,ye,de,L.depth,0,Te,fe,null):t.texImage2D(ue,Ee,me,ye,de,0,Te,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),we(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ue,j.__webglTexture,0,Oe(L)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,be,ue,j.__webglTexture,Ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(k,L,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,k),L.depthBuffer){let be=L.depthTexture,ue=be&&be.isDepthTexture?be.type:null,Ee=u(L.stencilBuffer,ue),Te=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(L),Ee,L.width,L.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(L),Ee,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,k)}else{let be=L.textures;for(let ue=0;ue<be.length;ue++){let Ee=be[ue],Te=a.convert(Ee.format,Ee.colorSpace),fe=a.convert(Ee.type),me=f(Ee.internalFormat,Te,fe,Ee.normalized,Ee.colorSpace);we(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(L),me,L.width,L.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(L),me,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,me,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(k,L,Q){let be=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(L.depthTexture);ue.__renderTarget=L;let Ee=be?L.depthTexture.image[0]:L.depthTexture.image;(!ue.__webglTexture||Ee.width!==L.width||Ee.height!==L.height)&&(Ee.width=L.width,Ee.height=L.height,L.depthTexture.needsUpdate=!0),be?se(L.depthTexture,0):ie(L.depthTexture,0);let Te=ue.__webglTexture,fe=Oe(L),me=be?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,De=L.depthTexture.format===cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(L.depthTexture.format===ns)we(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,me,Te,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,De,me,Te,0);else if(L.depthTexture.format===cs)we(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,me,Te,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,De,me,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(k){let L=i.get(k),Q=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let be=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),be){let ue=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,be.removeEventListener("dispose",ue)};be.addEventListener("dispose",ue),L.__depthDisposeCallback=ue}L.__boundDepthTexture=be}if(k.depthTexture&&!L.__autoAllocateDepthBuffer)if(Q)for(let be=0;be<6;be++)Me(L.__webglFramebuffer[be],k,be);else k.texture.mipmaps.length>0?Me(L.__webglFramebuffer[0],k,0):Me(L.__webglFramebuffer,k,0);else if(Q){L.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[be]),L.__webglDepthbuffer[be]===void 0)L.__webglDepthbuffer[be]=n.createRenderbuffer(),_e(L.__webglDepthbuffer[be],k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=L.__webglDepthbuffer[be];n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ee)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),_e(L.__webglDepthbuffer,k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(k,L,Q){let be=i.get(k);L!==void 0&&ce(be.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Ae(k)}function le(k){let L=k.texture,Q=i.get(k),be=i.get(L);k.addEventListener("dispose",R),A(k);let ue=k.textures,Ee=k.isWebGLCubeRenderTarget===!0,Te=ue.length>1;if(Te||(be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture()),be.__version=L.version,r.memory.textures++),Ee){Q.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(L.mipmaps.length>0){Q.__webglFramebuffer[fe]=[];for(let me=0;me<L.mipmaps.length;me++)Q.__webglFramebuffer[fe][me]=n.createFramebuffer()}else Q.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(L.mipmaps.length>0){Q.__webglFramebuffer=[];for(let fe=0;fe<L.mipmaps.length;fe++)Q.__webglFramebuffer[fe]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Te)for(let fe=0,me=ue.length;fe<me;fe++){let De=i.get(ue[fe]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),r.memory.textures++)}if(k.samples>0&&we(k)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let fe=0;fe<ue.length;fe++){let me=ue[fe];Q.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[fe]);let De=a.convert(me.format,me.colorSpace),j=a.convert(me.type),ye=f(me.internalFormat,De,j,me.normalized,me.colorSpace,k.isXRRenderTarget===!0),de=Oe(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,ye,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,Q.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(Q.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(n.TEXTURE_CUBE_MAP,be.__webglTexture),D(n.TEXTURE_CUBE_MAP,L);for(let fe=0;fe<6;fe++)if(L.mipmaps.length>0)for(let me=0;me<L.mipmaps.length;me++)ce(Q.__webglFramebuffer[fe][me],k,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,me);else ce(Q.__webglFramebuffer[fe],k,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);M(L)?g(n.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let fe=0,me=ue.length;fe<me;fe++){let De=ue[fe],j=i.get(De),ye=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ye=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,j.__webglTexture),D(ye,De),ce(Q.__webglFramebuffer,k,De,n.COLOR_ATTACHMENT0+fe,ye,0),M(De)&&g(ye)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(fe=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,be.__webglTexture),D(fe,L),L.mipmaps.length>0)for(let me=0;me<L.mipmaps.length;me++)ce(Q.__webglFramebuffer[me],k,L,n.COLOR_ATTACHMENT0,fe,me);else ce(Q.__webglFramebuffer,k,L,n.COLOR_ATTACHMENT0,fe,0);M(L)?g(fe):L.mipmaps.length>0&&n.texParameteri(fe,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Ae(k)}function W(k){let L=k.textures;for(let Q=0,be=L.length;Q<be;Q++){let ue=L[Q];if(M(ue)&&ue.mipmapsAutoUpdate===!0){let Ee=w(k),Te=i.get(ue).__webglTexture;t.bindTexture(Ee,Te),g(Ee),t.unbindTexture()}}}let Pe=[];function ve(k){if(k.samples>0){if(we(k)===!1){let L=k.textures,Q=k.width,be=k.height,ue=n.COLOR_BUFFER_BIT,Ee=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(k),fe=L.length>1;if(fe)for(let De=0;De<L.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let De=0;De<L.length;De++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let j=i.get(L[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,Q,be,0,0,Q,be,ue,n.NEAREST),c===!0&&(Pe.length=0,Pe.push(n.COLOR_ATTACHMENT0+De),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Pe.push(Ee),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let De=0;De<L.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let j=i.get(L[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,j,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){let L=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Oe(k){return Math.min(s.maxSamples,k.samples)}function we(k){let L=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function tt(k){let L=r.render.frame;h.get(k)!==L&&(h.set(k,L),k.update())}function Fe(k,L){let Q=k.colorSpace,be=k.format,ue=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Q!==is&&Q!==vn&&(yt.getTransfer(Q)===Pt?(be!==ti||ue!==fn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Q)),L}function Ie(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=G,this.getTextureUnits=H,this.setTextureUnits=$,this.setTexture2D=ie,this.setTexture2DArray=ne,this.setTexture3D=ge,this.setTextureCube=se,this.rebindTextures=he,this.setupRenderTarget=le,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=we,this.dispose=P}function $x(n,e){function t(i,s=vn){let a,r=yt.getTransfer(s);if(i===fn)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ih)return n.BYTE;if(i===Lh)return n.SHORT;if(i===Xa)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===Nh)return n.ALPHA;if(i===Uh)return n.RGB;if(i===ti)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===aa)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Ec)return n.RGBA_INTEGER;if(i===Br||i===Gr||i===Vr||i===Hr)if(r===Pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Br)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Br)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tc||i===Rc||i===Cc||i===Ic)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Tc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===Pc||i===Dc||i===Nc||i===Uc||i===Wr||i===Fc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Lc||i===Pc)return r===Pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Dc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nc)return a.COMPRESSED_R11_EAC;if(i===Uc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return a.COMPRESSED_RG11_EAC;if(i===Fc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kc||i===Oc||i===zc||i===Bc||i===Gc||i===Vc||i===Hc||i===Wc||i===Xc||i===jc||i===qc||i===Yc||i===Zc||i===Kc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===kc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return r===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$c||i===Qc||i===Jc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===$c)return r===Pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===tl||i===Xr||i===nl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===el)return a.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:Qx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends Fi{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,m=null,x=null,v=null,S=typeof XRWebGLBinding<"u",p=new rf,y={},b=t.getContextAttributes(),M=null,g=null,w=[],f=[],u=new nt,_=null,A=null,E=new Wn;E.viewport=new dt;let T=new Wn;T.viewport=new dt;let R=[E,T],I=new mc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ie=w[V];return ie===void 0&&(ie=new za,w[V]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(V){let ie=w[V];return ie===void 0&&(ie=new za,w[V]=ie),ie.getGripSpace()},this.getHand=function(V){let ie=w[V];return ie===void 0&&(ie=new za,w[V]=ie),ie.getHandSpace()};function F(V){let ie=f.indexOf(V.inputSource);if(ie===-1)return;let ne=w[ie];ne!==void 0&&(ne.update(V.inputSource,V.frame,l||r),ne.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let V=0;V<w.length;V++){let ie=f[V];ie!==null&&(f[V]=null,w[V].disconnect(ie))}C=null,P=null,p.reset();for(let V in y)delete y[V];if(e.setRenderTarget(M),x=null,m=null,d=null,s=null,g=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(u.width,u.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){a=V,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(u),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ge=null,se=null;b.depth&&(se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=b.stencil?cs:ns,ge=b.stencil?sa:Gn);let pe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:a};d=this.getBinding(),m=d.createProjectionLayer(pe),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),g=new rn(m.textureWidth,m.textureHeight,{format:ti,type:fn,depthTexture:new Qn(m.textureWidth,m.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ne={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),g=new rn(x.framebufferWidth,x.framebufferHeight,{format:ti,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(V){for(let ie=0;ie<V.removed.length;ie++){let ne=V.removed[ie],ge=f.indexOf(ne);ge>=0&&(f[ge]=null,w[ge].disconnect(ne))}for(let ie=0;ie<V.added.length;ie++){let ne=V.added[ie],ge=f.indexOf(ne);if(ge===-1){for(let pe=0;pe<w.length;pe++)if(pe>=f.length){f.push(ne),ge=pe;break}else if(f[pe]===null){f[pe]=ne,ge=pe;break}if(ge===-1)break}let se=w[ge];se&&se.connect(ne)}}function N(V,ie){ie===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ie.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ie=V.near,ne=V.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),I.near=T.near=E.near=ie,I.far=T.far=E.far=ne,(C!==I.near||P!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,P=I.far),I.layers.mask=V.layers.mask|6,E.layers.mask=I.layers.mask&-5,T.layers.mask=I.layers.mask&-3;let ge=V.parent,se=I.cameras;N(I,ge);for(let pe=0;pe<se.length;pe++)N(se[pe],ge);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),G(V,I,ge)};function G(V,ie,ne){ne===null?V.matrix.copy(ie.matrixWorld):(V.matrix.copy(ne.matrixWorld),V.matrix.invert(),V.matrix.multiply(ie.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ie.projectionMatrix),V.projectionMatrixInverse.copy(ie.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ko*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(m===null&&x===null))return c},this.setFoveation=function(V){c=V,m!==null&&(m.fixedFoveation=V),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(V){return y[V]};let H=null;function $(V,ie){if(h=ie.getViewerPose(l||r),v=ie,h!==null){let ne=h.views;x!==null&&(e.setRenderTargetFramebuffer(g,x.framebuffer),e.setRenderTarget(g));let ge=!1;ne.length!==I.cameras.length&&(I.cameras.length=0,ge=!0);for(let B=0;B<ne.length;B++){let D=ne[B],Z=null;if(x!==null)Z=x.getViewport(D);else{let J=d.getViewSubImage(m,D);Z=J.viewport,B===0&&(e.setRenderTargetTextures(g,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(g))}let X=R[B];X===void 0&&(X=new Wn,X.layers.enable(B),X.viewport=new dt,R[B]=X),X.matrix.fromArray(D.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(D.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Z.x,Z.y,Z.width,Z.height),B===0&&(I.matrix.copy(X.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ge===!0&&I.cameras.push(X)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let B=d.getDepthInformation(ne[0]);B&&B.isValid&&B.texture&&p.init(B,s.renderState)}if(se&&se.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let B=0;B<ne.length;B++){let D=ne[B].camera;if(D){let Z=y[D];Z||(Z=new Lr,y[D]=Z);let X=d.getCameraImage(D);Z.sourceTexture=X}}}}for(let ne=0;ne<w.length;ne++){let ge=f[ne],se=w[ne];ge!==null&&se!==void 0&&se.update(ge,ie,l||r)}H&&H(V,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),v=null}let K=new Hu;K.setAnimationLoop($),this.setAnimationLoop=function(V){H=V},this.dispose=function(){}}},e4=new pt,Ju=new ot;Ju.set(-1,0,0,0,1,0,0,0,1);function t4(n,e){function t(p,y){p.matrixAutoUpdate===!0&&p.updateMatrix(),y.value.copy(p.matrix)}function i(p,y){y.color.getRGB(p.fogColor.value,Vh(n)),y.isFog?(p.fogNear.value=y.near,p.fogFar.value=y.far):y.isFogExp2&&(p.fogDensity.value=y.density)}function s(p,y,b,M,g){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?a(p,y):y.isMeshLambertMaterial?(a(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(a(p,y),d(p,y)):y.isMeshPhongMaterial?(a(p,y),h(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(a(p,y),m(p,y),y.isMeshPhysicalMaterial&&x(p,y,g)):y.isMeshMatcapMaterial?(a(p,y),v(p,y)):y.isMeshDepthMaterial?a(p,y):y.isMeshDistanceMaterial?(a(p,y),S(p,y)):y.isMeshNormalMaterial?a(p,y):y.isLineBasicMaterial?(r(p,y),y.isLineDashedMaterial&&o(p,y)):y.isPointsMaterial?c(p,y,b,M):y.isSpriteMaterial?l(p,y):y.isShadowMaterial?(p.color.value.copy(y.color),p.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(p,y){p.opacity.value=y.opacity,y.color&&p.diffuse.value.copy(y.color),y.emissive&&p.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(p.map.value=y.map,t(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.bumpMap&&(p.bumpMap.value=y.bumpMap,t(y.bumpMap,p.bumpMapTransform),p.bumpScale.value=y.bumpScale,y.side===Bn&&(p.bumpScale.value*=-1)),y.normalMap&&(p.normalMap.value=y.normalMap,t(y.normalMap,p.normalMapTransform),p.normalScale.value.copy(y.normalScale),y.side===Bn&&p.normalScale.value.negate()),y.displacementMap&&(p.displacementMap.value=y.displacementMap,t(y.displacementMap,p.displacementMapTransform),p.displacementScale.value=y.displacementScale,p.displacementBias.value=y.displacementBias),y.emissiveMap&&(p.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,p.emissiveMapTransform)),y.specularMap&&(p.specularMap.value=y.specularMap,t(y.specularMap,p.specularMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest);let b=e.get(y),M=b.envMap,g=b.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(e4.makeRotationFromEuler(g)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ju),p.reflectivity.value=y.reflectivity,p.ior.value=y.ior,p.refractionRatio.value=y.refractionRatio),y.lightMap&&(p.lightMap.value=y.lightMap,p.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,p.lightMapTransform)),y.aoMap&&(p.aoMap.value=y.aoMap,p.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,p.aoMapTransform))}function r(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,y.map&&(p.map.value=y.map,t(y.map,p.mapTransform))}function o(p,y){p.dashSize.value=y.dashSize,p.totalSize.value=y.dashSize+y.gapSize,p.scale.value=y.scale}function c(p,y,b,M){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.size.value=y.size*b,p.scale.value=M*.5,y.map&&(p.map.value=y.map,t(y.map,p.uvTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function l(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.rotation.value=y.rotation,y.map&&(p.map.value=y.map,t(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function h(p,y){p.specular.value.copy(y.specular),p.shininess.value=Math.max(y.shininess,1e-4)}function d(p,y){y.gradientMap&&(p.gradientMap.value=y.gradientMap)}function m(p,y){p.metalness.value=y.metalness,y.metalnessMap&&(p.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,p.metalnessMapTransform)),p.roughness.value=y.roughness,y.roughnessMap&&(p.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,p.roughnessMapTransform)),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)}function x(p,y,b){p.ior.value=y.ior,y.diffuseRoughness>0&&(p.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),y.sheen>0&&(p.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),p.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(p.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,p.sheenColorMapTransform)),y.sheenRoughnessMap&&(p.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,p.sheenRoughnessMapTransform))),y.clearcoat>0&&(p.clearcoat.value=y.clearcoat,p.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(p.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,p.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(p.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Bn&&p.clearcoatNormalScale.value.negate())),y.dispersion>0&&(p.dispersion.value=y.dispersion),y.retroreflectivity>0&&(p.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(p.iridescence.value=y.iridescence,p.iridescenceIOR.value=y.iridescenceIOR,p.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(p.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,p.iridescenceMapTransform)),y.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),y.transmission>0&&(p.transmission.value=y.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(p.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,p.transmissionMapTransform)),p.thickness.value=y.thickness,y.thicknessMap&&(p.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=y.attenuationDistance,p.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(p.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(p.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=y.specularIntensity,p.specularColor.value.copy(y.specularColor),y.specularColorMap&&(p.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,p.specularColorMapTransform)),y.specularIntensityMap&&(p.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,y){y.matcap&&(p.matcap.value=y.matcap)}function S(p,y){let b=e.get(y).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n4(n,e,t,i){let s={},a={};function r(b,M){let g=M.program;i.uniformBlockBinding(b,g,s[b.id])}function o(b,M){let g=s[b.id];g===void 0&&(v(b),g=c(b),s[b.id]=g,b.addEventListener("dispose",p));let w=M.program;i.updateUBOMapping(b,w);let f=e.render.frame;a[b.id]!==f&&(l(b),a[b.id]=f)}function c(b){let M=n.createBuffer(),g=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,g,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(b){let M=s[b.id],g=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let f=0,u=g.length;f<u;f++){let _=g[f];if(Array.isArray(_))for(let A=0,E=_.length;A<E;A++)h(_[A],f,A,w);else h(_,f,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,M,g,w){if(m(b,M,g,w)===!0){let f=b.__offset,u=b.value;if(Array.isArray(u)){let _=0;for(let A=0;A<u.length;A++){let E=u[A],T=S(E,!0);d(E,b.__data,_),_+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else d(u,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,f,b.__data)}}function d(b,M,g){typeof b=="number"||typeof b=="boolean"?M[g]=b:b.isMatrix3?(M[g]=b.elements[0],M[g+1]=b.elements[1],M[g+2]=b.elements[2],M[g+3]=0,M[g+4]=b.elements[3],M[g+5]=b.elements[4],M[g+6]=b.elements[5],M[g+7]=0,M[g+8]=b.elements[6],M[g+9]=b.elements[7],M[g+10]=b.elements[8],M[g+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-g),g):b.toArray(M,g)}function m(b,M,g,w){let f=b.value,u=M+"_"+g;if(Array.isArray(f)){w[u]===void 0&&(w[u]=[]);let _=w[u],A=!1;for(let E=0;E<f.length;E++)x(f[E],_,E)===!0&&(A=!0);return A}return x(f,w,u)}function x(b,M,g){if(M[g]===void 0)return typeof b=="number"||typeof b=="boolean"?M[g]=b:ArrayBuffer.isView(b)?M[g]=b.slice():M[g]=b.clone(),!0;{let w=M[g];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return M[g]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function v(b){let M=b.uniforms,g=0,w=16;for(let u=0,_=M.length;u<_;u++){let A=Array.isArray(M[u])?M[u]:[M[u]];for(let E=0,T=A.length;E<T;E++){let R=A[E],I=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(M[u])||Array.isArray(R.value),P=g;for(let O=0,z=I.length;O<z;O++){let N=I[O],G=S(N,C),H=g%w,$=H%G.boundary,K=H+$;g+=$,K!==0&&w-K<G.storage&&(g+=w-K),O===0&&(P=g),g+=G.storage}let F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((g-P)/Float32Array.BYTES_PER_ELEMENT),R.__offset=P}}let f=g%w;return f>0&&(g+=w-f),b.__size=g,b.__cache={},this}function S(b,M){let g={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=16,g.storage=48):b.isMatrix4?(g.boundary=16,g.storage=64):b.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(g.boundary=16,g.storage=b.byteLength):st("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function p(b){let M=b.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function y(){for(let b in s)n.deleteBuffer(s[b]);s={},a={}}return{bind:r,update:o,dispose:y}}var i4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function s4(){return zi===null&&(zi=new ki(i4,16,16,Ds,Ti),zi.name="DFG_LUT",zi.minFilter=Ht,zi.magFilter=Ht,zi.wrapS=ri,zi.wrapT=ri,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var qa=class{constructor(e={}){let{canvas:t=uu(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:x=fn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let S=x,p=new Set([Ec,Ac,Sc]),y=new Set([fn,Gn,Xa,sa,wc,Mc]),b=new Uint32Array(4),M=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[]},w=null,f=null,u=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,R=null,I=null,C=null,P=null;this._outputColorSpace=Kn;let F=0,O=0,z=null,N=-1,G=null,H=new dt,$=new dt,K=null,V=new ze(0),ie=0,ne=t.width,ge=t.height,se=1,pe=null,Se=null,B=new dt(0,0,ne,ge),D=new dt(0,0,ne,ge),Z=!1,X=new Ts,J=new ec,ee=!1,xe=!1,ce=new pt,_e=new q,Me=new dt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function le(){return z===null?se:1}let W=i;function Pe(U,Y){return t.getContext(U,Y)}let ve,Oe,we,tt,Fe,Ie,k,L,Q,be,ue,Ee,Te,fe,me,De,j,ye,de,Ne,Ce,Le,$e;try{let U={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Be,!1),W===null){let Y="webgl2";if(W=Pe(Y,U),W===null)throw Pe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(U){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),at("WebGLRenderer: "+U.message),U}function xt(){ve=new mg(W),ve.init(),Ce=new $x(W,ve),Oe=new sg(W,ve,e,Ce),we=new Zx(W,ve),Oe.reversedDepthBuffer&&m&&we.buffers.depth.setReversed(!0),I=W.createFramebuffer(),C=W.createFramebuffer(),P=W.createFramebuffer(),tt=new yg(W),Fe=new Ux,Ie=new Kx(W,ve,we,Fe,Oe,Ce,tt),k=new pg(E),L=new v1(W),Le=new ng(W,L),Q=new gg(W,L,tt,Le),be=new vg(W,Q,L,Le,tt),ye=new _g(W,Oe,Ie),me=new ag(Fe),ue=new Nx(E,k,ve,Oe,Le,me),Ee=new t4(E,Fe),Te=new kx,fe=new Hx(ve),j=new tg(E,k,we,be,v,c),De=new Yx(E,be,Oe),$e=new n4(W,tt,Oe,we),de=new ig(W,ve,tt),Ne=new xg(W,ve,tt),tt.programs=ue.programs,E.capabilities=Oe,E.extensions=ve,E.properties=Fe,E.renderLists=Te,E.shadowMap=De,E.state=we,E.info=tt}S!==fn&&(A=new wg(S,t.width,t.height,o,s,a));let Re=new of(E,W);this.xr=Re,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let U=ve.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ve.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(U){U!==void 0&&(se=U,this.setSize(ne,ge,!1))},this.getSize=function(U){return U.set(ne,ge)},this.setSize=function(U,Y,oe=!0){if(Re.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=U,ge=Y,t.width=Math.floor(U*se),t.height=Math.floor(Y*se),oe===!0&&(t.style.width=U+"px",t.style.height=Y+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,U,Y)},this.getDrawingBufferSize=function(U){return U.set(ne*se,ge*se).floor()},this.setDrawingBufferSize=function(U,Y,oe){ne=U,ge=Y,se=oe,t.width=Math.floor(U*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,U,Y)},this.setEffects=function(U){if(S===fn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let Y=0;Y<U.length;Y++)if(U[Y].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(H)},this.getViewport=function(U){return U.copy(B)},this.setViewport=function(U,Y,oe,te){U.isVector4?B.set(U.x,U.y,U.z,U.w):B.set(U,Y,oe,te),we.viewport(H.copy(B).multiplyScalar(le()).round())},this.getScissor=function(U){return U.copy(D)},this.setScissor=function(U,Y,oe,te){U.isVector4?D.set(U.x,U.y,U.z,U.w):D.set(U,Y,oe,te),we.scissor($.copy(D).multiplyScalar(le()).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(U){we.setScissorTest(Z=U)},this.setOpaqueSort=function(U){pe=U},this.setTransparentSort=function(U){Se=U},this.getClearColor=function(U){return U.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(U=!0,Y=!0,oe=!0){let te=0;if(U){let ae=!1;if(z!==null){let ke=z.texture.format;ae=p.has(ke)}if(ae){let ke=z.texture.type,qe=y.has(ke),Ue=j.getClearColor(),Ve=j.getClearAlpha(),Ke=Ue.r,ht=Ue.g,bt=Ue.b;qe?(b[0]=Ke,b[1]=ht,b[2]=bt,b[3]=Ve,W.clearBufferuiv(W.COLOR,0,b)):(M[0]=Ke,M[1]=ht,M[2]=bt,M[3]=Ve,W.clearBufferiv(W.COLOR,0,M))}else te|=W.COLOR_BUFFER_BIT}Y&&(te|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(te|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&W.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),R=U},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),j.dispose(),Te.dispose(),fe.dispose(),Ie.dispose(),Fe.dispose(),k.dispose(),be.dispose(),Q.dispose(),Le.dispose(),$e.dispose(),ue.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",ed),Re.removeEventListener("sessionend",td),Hs.stop()};function et(U){U.preventDefault(),Bh("WebGLRenderer: Context Lost."),T=!0}function ut(){Bh("WebGLRenderer: Context Restored."),T=!1;let U=tt.autoReset,Y=De.enabled,oe=De.autoUpdate,te=De.needsUpdate,ae=De.type;xt(),tt.autoReset=U,De.enabled=Y,De.autoUpdate=oe,De.needsUpdate=te,De.type=ae}function Be(U){at("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ut(U){let Y=U.target;Y.removeEventListener("dispose",Ut),gn(Y)}function gn(U){ys(U),Fe.remove(U)}function ys(U){let Y=Fe.get(U).programs;Y!==void 0&&(Y.forEach(function(oe){ue.releaseProgram(oe)}),U.isShaderMaterial&&ue.releaseShaderCache(U))}this.renderBufferDirect=function(U,Y,oe,te,ae,ke){Y===null&&(Y=Ae);let qe=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ue=Lp(U,Y,oe,te,ae);we.setMaterial(te,qe);let Ve=oe.index,Ke=1;if(te.wireframe===!0){if(Ve=Q.getWireframeAttribute(oe),Ve===void 0)return;Ke=2}let ht=oe.drawRange,bt=oe.attributes.position,Ye=ht.start*Ke,wt=(ht.start+ht.count)*Ke;ke!==null&&(Ye=Math.max(Ye,ke.start*Ke),wt=Math.min(wt,(ke.start+ke.count)*Ke)),Ve!==null?(Ye=Math.max(Ye,0),wt=Math.min(wt,Ve.count)):bt!=null&&(Ye=Math.max(Ye,0),wt=Math.min(wt,bt.count));let sn=wt-Ye;if(sn<0||sn===1/0)return;Le.setup(ae,te,Ue,oe,Ve);let Vt,Gt=de;if(Ve!==null&&(Vt=L.get(Ve),Gt=Ne,Gt.setIndex(Vt)),ae.isMesh)te.wireframe===!0?(we.setLineWidth(te.wireframeLinewidth*le()),Gt.setMode(W.LINES)):Gt.setMode(W.TRIANGLES);else if(ae.isLine){let Rn=te.linewidth;Rn===void 0&&(Rn=1),we.setLineWidth(Rn*le()),ae.isLineSegments?Gt.setMode(W.LINES):ae.isLineLoop?Gt.setMode(W.LINE_LOOP):Gt.setMode(W.LINE_STRIP)}else ae.isPoints?Gt.setMode(W.POINTS):ae.isSprite&&Gt.setMode(W.TRIANGLES);if(ae.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Gt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Rn=ae._multiDrawStarts,Ze=ae._multiDrawCounts,Fn=ae._multiDrawCount,Rt=Ve?L.get(Ve).bytesPerElement:1,Ws=Fe.get(te).currentProgram.getUniforms();for(let Cn=0;Cn<Fn;Cn++)Ws.setValue(W,"_gl_DrawID",Cn),Gt.render(Rn[Cn]/Rt,Ze[Cn])}else if(ae.isInstancedMesh)Gt.renderInstances(Ye,sn,ae.count);else if(oe.isInstancedBufferGeometry){let Rn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ze=Math.min(oe.instanceCount,Rn);Gt.renderInstances(Ye,sn,Ze)}else Gt.render(Ye,sn)};function Jf(U,Y,oe,te){R!==null&&U.isNodeMaterial&&R.setObject(te,U),ee===!0&&me.setState(U,oe,!1),U.transparent===!0&&U.side===fi&&U.forceSinglePass===!1?(U.side=Bn,U.needsUpdate=!0,ur(U,Y,te),U.side=Ps,U.needsUpdate=!0,ur(U,Y,te),U.side=fi):ur(U,Y,te)}this.compile=function(U,Y,oe=null){oe===null&&(oe=U),R!==null&&R.renderStart(U,Y,oe),f=fe.get(oe),f.init(Y),_.push(f),oe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Y.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),U!==oe&&U.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Y.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),f.setupLights(),R!==null&&R.updateLights(f.state.lightsArray),xe=this.localClippingEnabled,ee=me.init(this.clippingPlanes,xe),ee===!0&&me.setGlobalState(this.clippingPlanes,Y),R!==null&&De.render(f.state.shadowsArray,oe,Y);let te=new Set;return U.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let ke=ae.material;if(ke)if(Array.isArray(ke))for(let qe=0;qe<ke.length;qe++){let Ue=ke[qe];Jf(Ue,oe,Y,ae),te.add(Ue)}else Jf(ke,oe,Y,ae),te.add(ke)}),f=_.pop(),R!==null&&R.renderEnd(),te},this.compileAsync=function(U,Y,oe=null){let te=this.compile(U,Y,oe);return new Promise(ae=>{function ke(){if(te.forEach(function(qe){let Ve=Fe.get(qe).currentProgram;(Ve===void 0||Ve.isReady())&&te.delete(qe)}),te.size===0){ae(U);return}setTimeout(ke,10)}ve.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let zl=null;function Cp(U){zl&&zl(U)}function ed(){Hs.stop()}function td(){Hs.start()}let Hs=new Hu;Hs.setAnimationLoop(Cp),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(U){zl=U,Re.setAnimationLoop(U),U===null?Hs.stop():Hs.start()},Re.addEventListener("sessionstart",ed),Re.addEventListener("sessionend",td),this.render=function(U,Y){if(Y!==void 0&&Y.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(U,Y);let oe=Re.enabled===!0&&Re.isPresenting===!0,te=A!==null&&(z===null||oe)&&A.begin(E,z);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(Y),Y=Re.getCamera()),U.isScene===!0&&U.onBeforeRender(E,U,Y,z),f=fe.get(U,_.length),f.init(Y),f.state.textureUnits=Ie.getTextureUnits(),_.push(f),ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?J.setFromArrayCamera(Y):X.setFromProjectionMatrix(ce,oi,Y.reversedDepth),xe=this.localClippingEnabled,ee=me.init(this.clippingPlanes,xe),w=Te.get(U,u.length),w.init(),u.push(w),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let qe=E.xr.getDepthSensingMesh();qe!==null&&Bl(qe,Y,-1/0,E.sortObjects)}Bl(U,Y,0,E.sortObjects),w.finish(),R!==null&&R.updateLights(f.state.lightsArray),E.sortObjects===!0&&w.sort(pe,Se),he=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,he&&j.addToRenderList(w,U),this.info.autoReset===!0&&this.info.reset(),ee===!0&&me.beginShadows();let ae=f.state.shadowsArray;if(De.render(ae,U,Y),ee===!0&&me.endShadows(),(te&&A.hasRenderPass())===!1){let qe=w.opaque,Ue=w.transmissive;if(f.setupLights(),Y.isArrayCamera){let Ve=Y.cameras;if(Ue.length>0)for(let Ke=0,ht=Ve.length;Ke<ht;Ke++){let bt=Ve[Ke];id(qe,Ue,U,bt)}he&&j.render(U);for(let Ke=0,ht=Ve.length;Ke<ht;Ke++){let bt=Ve[Ke];nd(w,U,bt,bt.viewport)}}else Ue.length>0&&id(qe,Ue,U,Y),he&&j.render(U),nd(w,U,Y)}z!==null&&O===0&&(Ie.updateMultisampleRenderTarget(z),Ie.updateRenderTargetMipmap(z)),te&&A.end(E),U.isScene===!0&&U.onAfterRender(E,U,Y),Le.resetDefaultState(),N=-1,G=null,_.pop(),_.length>0?(f=_[_.length-1],Ie.setTextureUnits(f.state.textureUnits),ee===!0&&me.setGlobalState(E.clippingPlanes,f.state.camera)):f=null,u.pop(),u.length>0?w=u[u.length-1]:w=null,R!==null&&R.renderEnd()};function Bl(U,Y,oe,te){if(U.visible===!1)return;if(U.layers.test(Y.layers)){if(U.isGroup)oe=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Y);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){let qe=Y.isArrayCamera?J:X;if(!U.frustumCulled||U.intersectsFrustum(qe)){te&&Me.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ce);let Ue=be.update(U),Ve=U.material;Ve.visible&&w.push(U,Ue,Ve,oe,Me.z,null,Y)}}else if(U.isMesh||U.isLine||U.isPoints){let qe=Y.isArrayCamera?J:X;if(!U.frustumCulled||U.intersectsFrustum(qe)){let Ue=be.update(U),Ve=U.material;if(te&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Me.copy(U.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Me.copy(Ue.boundingSphere.center)),Me.applyMatrix4(U.matrixWorld).applyMatrix4(ce)),Array.isArray(Ve)){let Ke=Ue.groups;for(let ht=0,bt=Ke.length;ht<bt;ht++){let Ye=Ke[ht],wt=Ve[Ye.materialIndex];wt&&wt.visible&&w.push(U,Ue,wt,oe,Me.z,Ye,Y)}}else Ve.visible&&w.push(U,Ue,Ve,oe,Me.z,null,Y)}}}let ke=U.children;for(let qe=0,Ue=ke.length;qe<Ue;qe++)Bl(ke[qe],Y,oe,te)}function nd(U,Y,oe,te){let{opaque:ae,transmissive:ke,transparent:qe}=U;f.setupLightsView(oe),ee===!0&&me.setGlobalState(E.clippingPlanes,oe),te&&we.viewport(H.copy(te)),ae.length>0&&po(ae,Y,oe),ke.length>0&&po(ke,Y,oe),qe.length>0&&po(qe,Y,oe),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function id(U,Y,oe,te){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[te.id]===void 0){let Ye=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");f.state.transmissionRenderTarget[te.id]=new rn(1,1,{generateMipmaps:!0,type:Ye?Ti:fn,minFilter:Ei,samples:Math.max(4,Oe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let ke=f.state.transmissionRenderTarget[te.id],qe=te.viewport||H;ke.setSize(qe.z*E.transmissionResolutionScale,qe.w*E.transmissionResolutionScale);let Ue=E.getRenderTarget(),Ve=E.getActiveCubeFace(),Ke=E.getActiveMipmapLevel();E.setRenderTarget(ke),E.getClearColor(V),ie=E.getClearAlpha(),ie<1&&E.setClearColor(16777215,.5),E.clear(),he&&j.render(oe);let ht=E.toneMapping;E.toneMapping=Oi;let bt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),f.setupLightsView(te),ee===!0&&me.setGlobalState(E.clippingPlanes,te),po(U,oe,te),Ie.updateMultisampleRenderTarget(ke),Ie.updateRenderTargetMipmap(ke),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let wt=0,sn=Y.length;wt<sn;wt++){let Vt=Y[wt],{object:Gt,geometry:Rn,material:Ze,group:Fn}=Vt;if(Ze.side===fi&&Gt.layers.test(te.layers)){let Rt=Ze.side;Ze.side=Bn,Ze.needsUpdate=!0,sd(Gt,oe,te,Rn,Ze,Fn),Ze.side=Rt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ie.updateMultisampleRenderTarget(ke),Ie.updateRenderTargetMipmap(ke))}E.setRenderTarget(Ue,Ve,Ke),E.setClearColor(V,ie),bt!==void 0&&(te.viewport=bt),E.toneMapping=ht}function po(U,Y,oe){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let ae=0,ke=U.length;ae<ke;ae++){let qe=U[ae],{object:Ue,geometry:Ve,group:Ke}=qe,ht=qe.material;ht.allowOverride===!0&&te!==null&&(ht=te),Ue.layers.test(oe.layers)&&sd(Ue,Y,oe,Ve,ht,Ke)}}function sd(U,Y,oe,te,ae,ke){R!==null&&ae.isNodeMaterial&&R.setObject(U,ae),U.onBeforeRender(E,Y,oe,te,ae,ke),U.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ae.onBeforeRender(E,Y,oe,te,U,ke),ae.transparent===!0&&ae.side===fi&&ae.forceSinglePass===!1?(ae.side=Bn,ae.needsUpdate=!0,E.renderBufferDirect(oe,Y,te,ae,U,ke),ae.side=Ps,ae.needsUpdate=!0,E.renderBufferDirect(oe,Y,te,ae,U,ke),ae.side=fi):E.renderBufferDirect(oe,Y,te,ae,U,ke),U.onAfterRender(E,Y,oe,te,ae,ke)}function ad(U){let Y=0;for(let oe of U)oe.texture!==null&&Y++;return Y}function ur(U,Y,oe){Y.isScene!==!0&&(Y=Ae);let te=Fe.get(U),ae=f.state.lights,ke=f.state.shadowsArray,qe=ae.state.version,Ue=ue.getParameters(U,ae.state,ke,Y,oe,f.state.lightProbeGridArray),Ve=ue.getProgramCacheKey(Ue),Ke=te.programs;te.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?Y.environment:null,te.fog=Y.fog;let ht=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;te.envMap=k.get(U.envMap||te.environment,ht),te.envMapRotation=te.environment!==null&&U.envMap===null?Y.environmentRotation:U.envMapRotation,Ke===void 0&&(U.addEventListener("dispose",Ut),Ke=new Map,te.programs=Ke,te.programVariants=new Map);let bt=Ke.get(Ve);if(bt!==void 0){if(te.currentProgram===bt&&te.lightsStateVersion===qe)return od(U,Ue),bt}else Ue.uniforms=ue.getUniforms(U),R!==null&&U.isNodeMaterial&&R.build(U,oe,Ue),U.onBeforeCompile(Ue,E),bt=ue.acquireProgram(Ue,Ve),Ke.set(Ve,bt),te.uniforms=Ue.uniforms;let Ye=te.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ye.clippingPlanes=me.uniform),od(U,Ue),te.needsLights=Dp(U),te.lightsStateVersion=qe,te.needsLights&&(Ye.ambientLightColor.value=ae.state.ambient,Ye.lightProbe.value=ae.state.probe,Ye.sunLights.value=ae.state.sun,Ye.sunLightShadows.value=ae.state.sunShadow,Ye.directionalLights.value=ae.state.directional,Ye.directionalLightShadows.value=ae.state.directionalShadow,Ye.spotLights.value=ae.state.spot,Ye.spotLightShadows.value=ae.state.spotShadow,Ye.rectAreaLights.value=ae.state.rectArea,Ye.ltc_1.value=ae.state.rectAreaLTC1,Ye.ltc_2.value=ae.state.rectAreaLTC2,Ye.pointLights.value=ae.state.point,Ye.pointLightShadows.value=ae.state.pointShadow,Ye.hemisphereLights.value=ae.state.hemi,Ye.sunShadowMatrix.value=ae.state.sunShadowMatrix,Ye.sunShadowCascade.value=ae.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ae.state.spotLightMatrix,Ye.spotLightMap.value=ae.state.spotLightMap,Ye.pointShadowMatrix.value=ae.state.pointShadowMatrix),te.numLightProbeGrids=ad(f.state.lightProbeGridArray),te.currentProgram=bt,te.uniformsList=null,bt}function Ip(U,Y,oe,te,ae){let ke=Fe.get(U),qe=ke.currentProgram.id+","+te+","+ae,Ue=ke.programVariants.get(qe);return Ue===void 0?(Ue=ur(U,Y,oe),ke.programVariants.set(qe,Ue)):(ke.currentProgram=Ue,ke.uniformsList=null,ke.outputColorSpace=te,ke.toneMapping=ae),Ue}function rd(U){if(U.uniformsList===null){let Y=U.currentProgram.getUniforms();U.uniformsList=ja.seqWithValue(Y.seq,U.uniforms)}return U.uniformsList}function od(U,Y){let oe=Fe.get(U);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function Lp(U,Y,oe,te,ae){Y.isScene!==!0&&(Y=Ae),Ie.resetTextureUnits();let ke=Y.fog,qe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?Y.environment:null,Ue=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:yt.workingColorSpace,Ve=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ke=k.get(te.envMap||qe,Ve),ht=te.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,bt=!!oe.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ye=!!oe.morphAttributes.position,wt=!!oe.morphAttributes.normal,sn=!!oe.morphAttributes.color,Vt=Oi;te.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Vt=E.toneMapping);let Gt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Rn=Gt!==void 0?Gt.length:0,Ze=Fe.get(te),Fn=f.state.lights;if(ee===!0&&(xe===!0||U!==G)){let Qt=U===G&&te.id===N;me.setState(te,U,Qt)}let Rt=!1,Ws=!1;te.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Fn.state.version||ae.isBatchedMesh&&Ze.batching===!1||!ae.isBatchedMesh&&Ze.batching===!0||ae.isBatchedMesh&&Ze.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Ze.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Ze.instancing===!1||!ae.isInstancedMesh&&Ze.instancing===!0||ae.isSkinnedMesh&&Ze.skinning===!1||!ae.isSkinnedMesh&&Ze.skinning===!0||ae.isInstancedMesh&&Ze.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ze.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ze.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ze.instancingMorph===!1&&ae.morphTexture!==null||Ze.envMap!==Ke||te.fog===!0&&Ze.fog!==ke||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==me.numPlanes||Ze.numIntersection!==me.numIntersection)||Ze.vertexAlphas!==ht||Ze.vertexTangents!==bt||Ze.morphTargets!==Ye||Ze.morphNormals!==wt||Ze.morphColors!==sn||Ze.morphTargetsCount!==Rn||Ze.numLightProbeGrids!==ad(f.state.lightProbeGridArray)?Rt=!0:(Ze.outputColorSpace!==Ue||Ze.toneMapping!==Vt)&&(Ws=!0):(Rt=!0,Ze.__version=te.version);let Cn=Ze.currentProgram;(Rt===!0||Ws===!0)&&(Cn=Ws===!0?Ip(te,Y,ae,Ue,Vt):ur(te,Y,ae),R&&te.isNodeMaterial&&R.onUpdateProgram(te,Cn,Ze));let mo=!1,_s=!1,Xs=!1,Et=Cn.getUniforms(),Mn=Ze.uniforms;if(we.useProgram(Cn.program)&&(mo=!0,_s=!0,Xs=!0),te.id!==N&&(N=te.id,_s=!0),mo||G!==U){we.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Et.setValue(W,"projectionMatrix",U.projectionMatrix),Et.setValue(W,"viewMatrix",U.matrixWorldInverse);let xn=Et.map.cameraPosition;xn!==void 0&&xn.setValue(W,_e.setFromMatrixPosition(U.matrixWorld)),Oe.logarithmicDepthBuffer&&Et.setValue(W,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Et.setValue(W,"isOrthographic",U.isOrthographicCamera===!0),G!==U&&(G=U,_s=!0,Xs=!0)}if(Ze.needsLights&&(Fn.state.sunShadowMap.length>0&&Et.setValue(W,"sunShadowMap",Fn.state.sunShadowMap,Ie),Fn.state.directionalShadowMap.length>0&&Et.setValue(W,"directionalShadowMap",Fn.state.directionalShadowMap,Ie),Fn.state.spotShadowMap.length>0&&Et.setValue(W,"spotShadowMap",Fn.state.spotShadowMap,Ie),Fn.state.pointShadowMap.length>0&&Et.setValue(W,"pointShadowMap",Fn.state.pointShadowMap,Ie)),ae.isSkinnedMesh){Et.setOptional(W,ae,"bindMatrix"),Et.setOptional(W,ae,"bindMatrixInverse");let Qt=ae.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Et.setValue(W,"boneTexture",Qt.boneTexture,Ie))}ae.isBatchedMesh&&(Et.setOptional(W,ae,"batchingTexture"),Et.setValue(W,"batchingTexture",ae._matricesTexture,Ie),Et.setOptional(W,ae,"batchingIdTexture"),Et.setValue(W,"batchingIdTexture",ae._indirectTexture,Ie),Et.setOptional(W,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Et.setValue(W,"batchingColorTexture",ae._colorsTexture,Ie));let _i=oe.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&ye.update(ae,oe,Cn),(_s||Ze.receiveShadow!==ae.receiveShadow)&&(Ze.receiveShadow=ae.receiveShadow,Et.setValue(W,"receiveShadow",ae.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&Y.environment!==null&&(Mn.envMapIntensity.value=Y.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=s4()),_s){if(Et.setValue(W,"toneMappingExposure",E.toneMappingExposure),Ze.needsLights&&Pp(Mn,Xs),ke&&te.fog===!0&&Ee.refreshFogUniforms(Mn,ke),Ee.refreshMaterialUniforms(Mn,te,se,ge,f.state.transmissionRenderTarget[U.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Qt=g,xn=0;for(let Zi of f.state.lightProbeGridArray)Zi.texture!==null&&(Qt.textures[xn]=Zi.texture,Qt.min[xn]=Zi.boundingBox.min,Qt.max[xn]=Zi.boundingBox.max,Qt.resolution[xn]=Zi.resolution,xn++);for(let Zi in Qt)Qt[Zi].length=xn;Mn.probesSH.value=Qt.textures,Mn.probesMin.value=Qt.min,Mn.probesMax.value=Qt.max,Mn.probesResolution.value=Qt.resolution}ja.upload(W,rd(Ze),Mn,Ie)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ja.upload(W,rd(Ze),Mn,Ie),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Et.setValue(W,"center",ae.center),Et.setValue(W,"modelViewMatrix",ae.modelViewMatrix),Et.setValue(W,"normalMatrix",ae.normalMatrix),Et.setValue(W,"modelMatrix",ae.matrixWorld),te.uniformsGroups!==void 0){let Qt=te.uniformsGroups;for(let xn=0,Zi=Qt.length;xn<Zi;xn++){let ld=Qt[xn];$e.update(ld,Cn),$e.bind(ld,Cn)}}return Cn}function Pp(U,Y){U.ambientLightColor.needsUpdate=Y,U.lightProbe.needsUpdate=Y,U.sunLights.needsUpdate=Y,U.sunLightShadows.needsUpdate=Y,U.directionalLights.needsUpdate=Y,U.directionalLightShadows.needsUpdate=Y,U.pointLights.needsUpdate=Y,U.pointLightShadows.needsUpdate=Y,U.spotLights.needsUpdate=Y,U.spotLightShadows.needsUpdate=Y,U.rectAreaLights.needsUpdate=Y,U.hemisphereLights.needsUpdate=Y}function Dp(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(U,Y,oe){let te=Fe.get(U);te.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Fe.get(U.texture).__webglTexture=Y,Fe.get(U.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:oe,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Y){let oe=Fe.get(U);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(U,Y=0,oe=0){z=U,F=Y,O=oe;let te=null,ae=!1,ke=!1;if(U){let Ue=Fe.get(U);if(Ue.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(W.FRAMEBUFFER,Ue.__webglFramebuffer),H.copy(U.viewport),$.copy(U.scissor),K=U.scissorTest,we.viewport(H),we.scissor($),we.setScissorTest(K),N=-1;return}else if(Ue.__webglFramebuffer===void 0)Ie.setupRenderTarget(U);else if(Ue.__hasExternalTextures)Ie.rebindTextures(U,Fe.get(U.texture).__webglTexture,Fe.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ht=U.depthTexture;if(Ue.__boundDepthTexture!==ht){if(ht!==null&&Fe.has(ht)&&(U.width!==ht.image.width||U.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(U)}}let Ve=U.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ke=!0);let Ke=Fe.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?te=Ke[Y][oe]:te=Ke[Y],ae=!0):U.samples>0&&Ie.useMultisampledRTT(U)===!1?te=Fe.get(U).__webglMultisampledFramebuffer:Array.isArray(Ke)?te=Ke[oe]:te=Ke,H.copy(U.viewport),$.copy(U.scissor),K=U.scissorTest}else H.copy(B).multiplyScalar(se).floor(),$.copy(D).multiplyScalar(se).floor(),K=Z;if(oe!==0&&(te=I),we.bindFramebuffer(W.FRAMEBUFFER,te)&&we.drawBuffers(U,te),we.viewport(H),we.scissor($),we.setScissorTest(K),ae){let Ue=Fe.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,oe)}else if(ke){let Ue=Y;for(let Ve=0;Ve<U.textures.length;Ve++){let Ke=Fe.get(U.textures[Ve]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ve,Ke.__webglTexture,oe,Ue)}}else if(U!==null&&oe!==0){let Ue=Fe.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ue.__webglTexture,oe)}N=-1};function cd(U){let Y=Fe.get(U);return(Y.__readFormat!==U.format||Y.__readType!==U.type)&&(Y.__readFormat=U.format,Y.__readType=U.type,Y.__formatReadable=Oe.textureFormatReadable(U.format),Y.__typeReadable=Oe.textureTypeReadable(U.type)),Y}this.readRenderTargetPixels=function(U,Y,oe,te,ae,ke,qe,Ue=0){if(!(U&&U.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Fe.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){we.bindFramebuffer(W.FRAMEBUFFER,Ve);try{let Ke=U.textures[Ue],ht=Ke.format,bt=Ke.type;U.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ue);let Ye=cd(Ke);if(Ye.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=U.width-te&&oe>=0&&oe<=U.height-ae&&W.readPixels(Y,oe,te,ae,Ce.convert(ht),Ce.convert(bt),ke)}finally{let Ke=z!==null?Fe.get(z).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(U,Y,oe,te,ae,ke,qe,Ue=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Fe.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(Y>=0&&Y<=U.width-te&&oe>=0&&oe<=U.height-ae){we.bindFramebuffer(W.FRAMEBUFFER,Ve);let Ke=U.textures[Ue],ht=Ke.format,bt=Ke.type;U.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ue);let Ye=cd(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,wt),W.bufferData(W.PIXEL_PACK_BUFFER,ke.byteLength,W.STREAM_READ),W.readPixels(Y,oe,te,ae,Ce.convert(ht),Ce.convert(bt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let sn=z!==null?Fe.get(z).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,sn);let Vt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await mu(W,Vt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,wt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ke),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(wt),W.deleteSync(Vt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Y=null,oe=0){let te=Math.pow(2,-oe),ae=Math.floor(U.image.width*te),ke=Math.floor(U.image.height*te),qe=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;Ie.setTexture2D(U,0),W.copyTexSubImage2D(W.TEXTURE_2D,oe,0,0,qe,Ue,ae,ke),we.unbindTexture()},this.copyTextureToTexture=function(U,Y,oe=null,te=null,ae=0,ke=0){let qe,Ue,Ve,Ke,ht,bt,Ye,wt,sn,Vt=U.isCompressedTexture?U.mipmaps[ke]:U.image;if(oe!==null)qe=oe.max.x-oe.min.x,Ue=oe.max.y-oe.min.y,Ve=oe.isBox3?oe.max.z-oe.min.z:1,Ke=oe.min.x,ht=oe.min.y,bt=oe.isBox3?oe.min.z:0;else{let Et=Math.pow(2,-ae);qe=Math.floor(Vt.width*Et),Ue=Math.floor(Vt.height*Et),U.isDataArrayTexture?Ve=Vt.depth:U.isData3DTexture?Ve=Math.floor(Vt.depth*Et):Ve=1,Ke=0,ht=0,bt=0}te!==null?(Ye=te.x,wt=te.y,sn=te.z):(Ye=0,wt=0,sn=0);let Gt=Ce.convert(Y.format),Rn=Ce.convert(Y.type),Ze;Y.isData3DTexture?(Ie.setTexture3D(Y,0),Ze=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ie.setTexture2DArray(Y,0),Ze=W.TEXTURE_2D_ARRAY):(Ie.setTexture2D(Y,0),Ze=W.TEXTURE_2D),we.activeTexture(W.TEXTURE0),we.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),we.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),we.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);let Fn=we.getParameter(W.UNPACK_ROW_LENGTH),Rt=we.getParameter(W.UNPACK_IMAGE_HEIGHT),Ws=we.getParameter(W.UNPACK_SKIP_PIXELS),Cn=we.getParameter(W.UNPACK_SKIP_ROWS),mo=we.getParameter(W.UNPACK_SKIP_IMAGES);we.pixelStorei(W.UNPACK_ROW_LENGTH,Vt.width),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Vt.height),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Ke),we.pixelStorei(W.UNPACK_SKIP_ROWS,ht),we.pixelStorei(W.UNPACK_SKIP_IMAGES,bt);let _s=U.isDataArrayTexture||U.isData3DTexture,Xs=Y.isDataArrayTexture||Y.isData3DTexture;if(U.isDepthTexture){let Et=Fe.get(U),Mn=Fe.get(Y),_i=Fe.get(Et.__renderTarget),Qt=Fe.get(Mn.__renderTarget);we.bindFramebuffer(W.READ_FRAMEBUFFER,_i.__webglFramebuffer),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let xn=0;xn<Ve;xn++)_s&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,ae,bt+xn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Fe.get(Y).__webglTexture,ke,sn+xn)),W.blitFramebuffer(Ke,ht,Ke+qe,ht+Ue,Ye,wt,Ye+qe,wt+Ue,W.DEPTH_BUFFER_BIT,W.NEAREST);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ae!==0||U.isRenderTargetTexture||Fe.has(U)){let Et=Fe.get(U),Mn=Fe.get(Y);we.bindFramebuffer(W.READ_FRAMEBUFFER,C),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,P);for(let _i=0;_i<Ve;_i++)_s?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Et.__webglTexture,ae,bt+_i):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,ae),Xs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mn.__webglTexture,ke,sn+_i):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mn.__webglTexture,ke),ae!==0?W.blitFramebuffer(Ke,ht,Ke+qe,ht+Ue,Ye,wt,Ye+qe,wt+Ue,W.COLOR_BUFFER_BIT,W.NEAREST):Xs?W.copyTexSubImage3D(Ze,ke,Ye,wt,sn+_i,Ke,ht,qe,Ue):W.copyTexSubImage2D(Ze,ke,Ye,wt,Ke,ht,qe,Ue);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Xs?U.isDataTexture||U.isData3DTexture?W.texSubImage3D(Ze,ke,Ye,wt,sn,qe,Ue,Ve,Gt,Rn,Vt.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(Ze,ke,Ye,wt,sn,qe,Ue,Ve,Gt,Vt.data):W.texSubImage3D(Ze,ke,Ye,wt,sn,qe,Ue,Ve,Gt,Rn,Vt):U.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ke,Ye,wt,qe,Ue,Gt,Rn,Vt.data):U.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ke,Ye,wt,Vt.width,Vt.height,Gt,Vt.data):W.texSubImage2D(W.TEXTURE_2D,ke,Ye,wt,qe,Ue,Gt,Rn,Vt);we.pixelStorei(W.UNPACK_ROW_LENGTH,Fn),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Rt),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Ws),we.pixelStorei(W.UNPACK_SKIP_ROWS,Cn),we.pixelStorei(W.UNPACK_SKIP_IMAGES,mo),ke===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&W.generateMipmap(Ze),we.unbindTexture()},this.initRenderTarget=function(U){Fe.get(U).__webglFramebuffer===void 0&&Ie.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ie.setTextureCube(U,0):U.isData3DTexture?Ie.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ie.setTexture2DArray(U,0):Ie.setTexture2D(U,0),we.unbindTexture()},this.resetState=function(){F=0,O=0,z=null,we.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var $r=["#0d0b14","#1a1626","#2a2438","#3b3350","#4e4a5a","#6a6574","#8a8678","#a89a7c","#c8c4b0","#e8e4d0","#f8f4e4","#1f3e2a","#2a5f38","#2f7a3f","#3f9048","#5a9a48","#4f8a3f","#a8d060","#3e6a48","#20504c","#2f6a60","#3a8a7a","#70c0a8","#1c2a4a","#2c4470","#3d7486","#4a879a","#6aa8c8","#a8dce4","#2c2448","#3a2f5a","#4c3a70","#6a4c9a","#9a7ad8","#c080ff","#443f54","#3a1418","#6e1219","#a8302a","#e8463f","#ff6a5f","#2a211a","#4a3524","#5c4c3c","#7a5a38","#8a6840","#a8682a","#c88a30","#f0a040","#8a7650","#9c8e70","#7a7038","#e8c95c","#f0e070","#fff6c0","#f2c9a0","#d9a07a","#b07a58","#7a4a34","#f08ab0","#ff70a0","#c25a66","#90e040","#70e0c0"],ll=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],cf=n=>(n/=255,n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));function t0(n,e,t){let i=cf(n),s=cf(e),a=cf(t),r=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*a),o=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*a),c=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*a);return[.2104542553*r+.793617785*o-.0040720468*c,1.9779984951*r-2.428592205*o+.4505937099*c,.0259040371*r+.7827717662*o-.808675766*c]}var e0=$r.map(n=>t0(...ll(n)));function hl(n,e){let t=t0(n[0],n[1],n[2]),i=0,s=1e9;for(let a=0;a<e0.length;a++){let r=e0[a],o=((t[0]-r[0])**2+(t[1]-r[1])**2+(t[2]-r[2])**2)/(e&&e[a]||1);o<s&&(s=o,i=a)}return i}var oa=32;function fl(n){let e=oa,t=new Uint8Array(e*e*e*4),i=$r.map(ll);for(let s=0;s<e;s++)for(let a=0;a<e;a++)for(let r=0;r<e;r++){let o=i[hl([r*255/(e-1),s*255/(e-1),a*255/(e-1)],n)],c=(s*e*e+a*e+r)*4;t[c]=o[0],t[c+1]=o[1],t[c+2]=o[2],t[c+3]=255}return t}function a4(n,e){let t=oa,i=a=>Math.round(a/255*(t-1)),s=(i(e[1])*t*t+i(e[2])*t+i(e[0]))*4;return[n[s],n[s+1],n[s+2]]}var n0="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",i0=`// the ray loops read at an explicit level (these targets have no mipmaps, so it is the same texel) so drivers can keep their branches real
float rayZ(vec2 uv){float z=textureLod(tDepth,uv,0.).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float rayAo(vec2 uv,float z){
  vec2 px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float a=float(i)*.7854,step=i<4?2.5:5.;vec2 d=vec2(cos(a),sin(a))*px*step;float dd=z-rayZ(uv+d);
    hit+=smoothstep(3.,14.,dd)*(1.-smoothstep(70.,170.,dd));}
  return hit/8.;
}
float rayShadow(vec2 uv,float z){
  vec2 dir=normalize(raySun.xy),px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float k=float(i+1),step=k*k*.55;float dd=z-rayZ(uv+dir*px*step);
    hit+=smoothstep(5.,18.,dd)*(1.-smoothstep(120.,360.,dd))*(1.-hit);}
  return hit;
}
// world position of a screen point (z is up), and which way its surface faces, from its neighbours, turned to the camera
vec3 wpos(vec2 uv){float d=textureLod(tDepth,uv,0.).x;vec4 p=invM*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
vec3 wview(vec2 uv){vec4 a=invM*vec4(uv*2.-1.,-1.,1.),b=invM*vec4(uv*2.-1.,1.,1.);return normalize(a.xyz/a.w-b.xyz/b.w);}
vec3 wnrm(vec2 uv,vec3 P){vec2 px=1./res;vec3 n=normalize(cross(wpos(uv+vec2(px.x,0.))-P,wpos(uv+vec2(0.,px.y))-P));return dot(n,wview(uv))<0.?-n:n;}
// the baked height map (bake.js): the top of the ground and every block, seen from above
vec2 hmUv(vec2 xy){return (xy-hmBox.xy)/hmBox.zw;}
float hAt(vec2 xy){vec2 uv=hmUv(xy);if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return hmZ.x;return hmZ.x+(1.-textureLod(hmT,uv,0.).x)*(hmZ.y-hmZ.x);}
// a ray from P to a light through the height map: 1 in the open, 0 behind a wall, a house or a tree
float lampVis(vec3 P,vec3 L){float v=1.;for(int k=1;k<12;k++){vec3 q=mix(P,L,float(k)/12.);v=min(v,1.-smoothstep(1.,9.,hAt(q.xy)-q.z));}return v;}
`,r4=`precision highp float;
uniform sampler2D tScene,tDepth,tOver,tLut;uniform vec2 res;uniform vec3 ink,grade,lift;uniform vec4 tint;uniform float spread,edge,usePal,useInk,useDither,sat;
// voxel view: the hero outline, the darker night and the flashlight (lamp: hero on screen and aim, lampS: ground units across the screen)
uniform float charInk,dark,lampOn;uniform vec4 lamp;uniform vec2 lampS;
// voxel light and air (VOXEL_CAMERA_PLAN.md A4): the camera's depth (cam: perspective on, near, far, distance; depthR the
// isometric range), fog (fogCol, fog: amount, start, end beyond the hero), depth of field (dof: amount, sharp half-width, ramp,
// radius in pixels), light shafts (shaft: amount, screen direction, time), a grade for weather and hour, and a small glow
uniform vec4 cam,fog,dof,shaft;uniform vec3 fogCol,grade2,lift2,shaftCol,raySun;uniform float depthR,bloom,ray;
// Voxel: Enhanced (D-69): the effects pass (tFx: light in rgb, shade in a), the switches (fxA: contact shade, detail shadows,
// sky shade, light shadows; fxB: water reflections, wet streets, sun rim, water glint; fxC: more lights, bounce, beams),
// the bake (hmT heights, sunT the sun's shadow heights, over hmBox, heights hmZ), clip to world (invM)
uniform sampler2D tFx,hmT,sunT;uniform mat4 invM;uniform vec4 fxA,fxB,fxC,hmBox;uniform vec3 sunCol,heroW;uniform vec2 hmZ;uniform float fxOn,hmOn,wetAmt,fxTime,fxDbg;
varying vec2 vUv;
// 4x4 Bayer threshold built from the 2x2 one: b2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
float b2(vec2 p){return mod(2.*p.x+3.*p.y,4.);}
float bayer(vec2 p){p=floor(p);return (4.*b2(mod(p,2.))+b2(mod(floor(p/2.),2.))+.5)/16.;}
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${oa}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
// depth beyond the point the view centres on, in world units (negative is nearer the camera)
float relDepth(vec2 uv){float z=texture2D(tDepth,uv).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
${i0}
// the first sample nearer than the water and not water itself is the reflection; the colour is read only for samples that pass the depth test
vec3 rayReflect(vec2 uv,float z,vec3 base){
  vec2 px=1./res;
  for(int i=0;i<18;i++){float k=float(i+1),side=sin(uv.y*70.+k*.7)*.45*k;vec2 q=uv+vec2(side*px.x,k*2.5*px.y);
    if(rayZ(q)<z-8.){vec4 s=textureLod(tScene,q,0.);if(abs(s.a-.34)>.03)return mix(base,s.rgb,.2);}}
  return base;
}
vec3 wetReflect(vec2 uv,float z,vec3 base){
  vec2 px=1./res;
  for(int i=0;i<8;i++){float k=float(i+1);vec2 q=uv+vec2(sin(uv.y*90.+k)*.6*k*px.x,k*4.5*px.y);
    if(rayZ(q)<z-8.){vec4 s=textureLod(tScene,q,0.);if(abs(s.a-.34)>.03&&abs(s.a-.5)>.2)return mix(base,s.rgb,.3);}}
  return base;
}
// the sun's shadow height at a spot (bake.js): a point above it is in sunlight
float sunH(vec2 xy){vec2 uv=hmUv(xy);if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return hmZ.x;vec2 e=textureLod(sunT,uv,0.).rg;return hmZ.x+(e.x+e.y/255.)*(hmZ.y-hmZ.x);}
void main(){
  vec4 s=texture2D(tScene,vUv);vec4 o=texture2D(tOver,vUv);
  bool water=abs(s.a-.34)<.03,card=abs(s.a-.5)<.2&&!water;
  vec3 col=s.rgb;
  float rd=(fog.x>0.||dof.x>0.||ray>0.)?relDepth(vUv):0.;
  // depth of field: sharp round the hero's depth, softer far up the view and near the bottom
  if(dof.x>0.){float b=dof.x*smoothstep(dof.y,dof.y+dof.z,abs(rd));if(b>.03){vec2 px=b*dof.w/res;vec3 acc=col;
    for(int k=0;k<8;k++){float a=float(k)*.7854+.39;acc+=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px*(k<4?1.:.55)).rgb;}col=acc/9.;}}
  // a small glow round bright effects and lamps only
  if(bloom>0.){vec2 px=3./res;vec3 g=vec3(0.);for(int k=0;k<4;k++){float a=float(k)*1.5708+.785;vec3 c=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px).rgb;g+=c*max(0.,dot(c,vec3(.299,.587,.114))-.8);}col+=g*bloom;}
  // Voxel: Enhanced: shade and light from the effects pass, read at its own resolution
  if(ray>0.){if(!card&&fxOn>0.){vec4 F=textureLod(tFx,vUv,0.);col=col*F.a+col*F.rgb*2.;}}
  // the stage's colour grade (sprites keep their own colours)
  if(!card)col=(mix(vec3(dot(col,vec3(.299,.587,.114))),col,sat)*grade+lift)*grade2+lift2;
  // fog beyond the hero: thicker in rain and mist, its colour set by the stage, the weather and the hour
  if(fog.x>0.)col=mix(col,fogCol,fog.x*smoothstep(fog.y,fog.z,rd));
  // light shafts: soft slanting beams by day on forest and ruin stages, drifting slowly
  if(shaft.x>0.){vec2 p=vUv*vec2(res.x/res.y,1.);float a=dot(p,vec2(-shaft.z,shaft.y)),beam=smoothstep(.55,1.,n1(a*7.+shaft.w*.06))*smoothstep(.35,1.,n1(a*2.3-shaft.w*.03+5.));
    col+=shaftCol*beam*shaft.x*(.35+.65*vUv.y)*(1.-smoothstep(200.,900.,rd));}
  // Voxel: Enhanced at full resolution: water reflections and glint, wet streets in rain, and light beams through the bake.
  // (the uniform test stands alone so Standard skips the whole block)
  if(ray>0.){if(!card){vec3 P=wpos(vUv);
    if(water){if(fxB.x>0.)col=rayReflect(vUv,rd,col);
      if(fxB.w>0.){vec2 g=floor(P.xy/3.);float tw=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453),sp=smoothstep(.94,1.,tw)*smoothstep(.5,1.,n1(tw*40.+fxTime*(1.5+tw*2.)));col+=sunCol*sp*.6*raySun.z;}}
    else if(fxB.y>0.&&wetAmt>0.){vec3 N=wnrm(vUv,P);if(N.z>.75){col*=1.-.16*wetAmt;col=mix(col,wetReflect(vUv,rd,col),min(1.,wetAmt*1.5));}}
    if(fxC.z>0.&&hmOn>0.&&raySun.z>0.){vec3 V=wview(vUv);float t=(P.z<260.&&V.z>.05)?(260.-P.z)/V.z:0.,lit=0.;
      for(int k=0;k<10;k++){vec3 q=P+V*t*(float(k)+.5)/10.;lit+=step(sunH(q.xy),q.z);}
      col+=sunCol*(lit/10.-.35)*min(1.,t/700.)*fog.x*.5*raySun.z;}
  }}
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
    if(me&&ray>0.&&fxB.z>0.){float sa=textureLod(tScene,vUv+raySun.xy*px*1.5,0.).a;if(!WHO(sa))col+=sunCol*.2*raySun.z;}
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
      if(ray>0.){if(fxA.w>0.&&hmOn>0.&&lit>.01&&!who)lit*=mix(.2,1.,lampVis(wpos(vUv)+vec3(0.,0.,2.),heroW));if(fxC.z>0.)col+=base*vec3(1.,.96,.82)*cone*lampOn*dark*(.05+fog.x*.3);}
      col*=1.-.3*dark*lampOn*(1.-lit);col=mix(col,base*vec3(1.1,1.02,.84)+vec3(.035,.028,.01),lit*min(1.,dark*1.2));}}
  // Sprites keep their hand-picked colours; the world and the effects go through dither and palette
  if(usePal>.5&&!(card&&o.a<.5)){
    if(useDither>.5)col+=(bayer(vUv*res)-.5)*spread;
    col=lut(col);
  }
  if(ray>0.){if(fxDbg>0.){vec4 F=textureLod(tFx,vUv,0.);vec3 P=wpos(vUv);col=fxDbg<1.5?vec3(F.a):fxDbg<2.5?F.rgb*2.:fxDbg<3.5?vec3(clamp((hAt(P.xy)+40.)/260.,0.,1.)):vec3(step(sunH(P.xy),P.z+1.));}}
  gl_FragColor=vec4(col,1.);
}`,o4=`precision highp float;
uniform sampler2D tScene,tDepth,hmT,skyT;uniform vec2 res;uniform vec4 cam,fxA,fxB,fxC,hmBox;uniform vec3 raySun;uniform vec2 hmZ;uniform mat4 invM;
uniform float depthR,hmOn,nL,nM;uniform vec4 lp[24],lc[24],mp[4],mc[4];varying vec2 vUv;
${i0}
void main(){
  float d=textureLod(tDepth,vUv,0.).x;vec4 s=textureLod(tScene,vUv,0.);bool water=abs(s.a-.34)<.03,card=abs(s.a-.5)<.2&&!water;
  if(d>=1.||card){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  float z=rayZ(vUv),shade=1.;vec3 irr=vec3(0.),P=wpos(vUv),N=wnrm(vUv,P);
  if(fxA.x>0.)shade-=rayAo(vUv,z)*.2;
  if(fxA.y>0.)shade-=rayShadow(vUv,z)*raySun.z*.2;
  // sky shade: the bake's open sky just off the surface, more open the higher the point stands above what is round it
  if(fxA.z>0.&&hmOn>0.){vec3 Q=P+N*6.;float h=hAt(Q.xy),v=textureLod(skyT,hmUv(Q.xy),0.).r;v=mix(v,1.,clamp((P.z-h)/90.,0.,1.));if(P.z<h-6.)v*=.6;shade*=mix(.5,1.,v);}
  // the brightest lights (drawn by the scene itself) are taken back where the bake puts a wall between them and the point
  if(fxA.w>0.&&hmOn>0.){for(int i=0;i<4;i++){if(float(i)>=nM)break;vec4 l=mp[i];vec3 Ld=l.xyz-P;float dist=length(Ld);if(dist>=l.w)continue;
    float c=mc[i].a*pow(1.-dist/l.w,2.)*max(0.,dot(N,Ld/dist));if(c<.02)continue;shade*=1.-(1.-lampVis(P+N*3.,l.xyz))*min(.55,c*.9);}}
  if(fxC.x>0.){for(int i=0;i<24;i++){if(float(i)>=nL)break;vec4 l=lp[i];vec3 Ld=l.xyz-P;float dist=length(Ld);if(dist>=l.w)continue;
    float a=pow(1.-dist/l.w,2.),nd=.35+.65*max(0.,dot(N,Ld/dist)),v=1.;if(fxA.w>0.&&hmOn>0.&&i<2)v=lampVis(P+N*3.,l.xyz);irr+=lc[i].rgb*lc[i].a*a*nd*v*.6;}}
  // bounce: colour from bright neighbours that are brighter than this point (a fire by a wall), never from even ground
  if(fxC.y>0.){vec2 px=1./res;vec3 b=vec3(0.);for(int k=0;k<8;k++){float a=float(k)*.7854+.4;vec2 q=vUv+vec2(cos(a),sin(a))*px*(k<4?12.:26.);vec3 c=textureLod(tScene,q,0.).rgb;
    b+=max(vec3(0.),c-s.rgb-.08)*smoothstep(.55,.95,dot(c,vec3(.299,.587,.114)))*(1.-smoothstep(20.,90.,abs(rayZ(q)-z)));}irr+=min(b*.2,vec3(.25));}
  gl_FragColor=vec4(clamp(irr*.5,0.,1.),clamp(shade,0.,1.));
}`;function s0(n){let e=new rn(4,4,{minFilter:Mt,magFilter:Mt,depthBuffer:!0});e.depthTexture=new Qn(4,4),e.depthTexture.type=Gn,e.depthTexture.minFilter=Mt,e.depthTexture.magFilter=Mt;let t=new ki(fl(),oa*oa,oa,ti,fn);t.minFilter=t.magFilter=Mt,t.needsUpdate=!0;let i=document.createElement("canvas");i.width=i.height=4;let s=new li(i);s.minFilter=s.magFilter=Mt,s.colorSpace=vn,s.flipY=!0;let a=new jt({vertexShader:n0,fragmentShader:r4,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:e.texture},tDepth:{value:e.depthTexture},tOver:{value:s},tLut:{value:t},res:{value:new nt(4,4)},ink:{value:new q(.1,.08,.14)},tint:{value:new dt(0,0,0,0)},spread:{value:.045},edge:{value:.002},usePal:{value:1},useInk:{value:1},useDither:{value:1},grade:{value:new q(1,1,1)},lift:{value:new q(0,0,0)},sat:{value:1},charInk:{value:0},dark:{value:0},lampOn:{value:0},lamp:{value:new dt(0,0,1,0)},lampS:{value:new nt(1,1)},cam:{value:new dt(0,10,4e3,0)},fog:{value:new dt(0,300,1200,0)},dof:{value:new dt(0,160,260,3)},shaft:{value:new dt(0,.6,.8,0)},fogCol:{value:new q(.7,.75,.8)},grade2:{value:new q(1,1,1)},lift2:{value:new q(0,0,0)},shaftCol:{value:new q(1,.92,.7)},depthR:{value:4e3},bloom:{value:0},ray:{value:0},raySun:{value:new q(0,1,0)},tFx:{value:null},hmT:{value:null},sunT:{value:null},invM:{value:new pt},fxA:{value:new dt},fxB:{value:new dt},fxC:{value:new dt},hmBox:{value:new dt(0,0,1,1)},hmZ:{value:new nt(0,1)},sunCol:{value:new q(1,.95,.85)},heroW:{value:new q(-1e6,-1e6,0)},fxOn:{value:0},hmOn:{value:0},wetAmt:{value:0},fxTime:{value:0},fxDbg:{value:0}}}),r=new rn(4,4,{minFilter:Ht,magFilter:Ht,depthBuffer:!1});a.uniforms.tFx.value=r.texture;let o=a.uniforms,c=M=>Array.from({length:M},()=>new dt),l=new jt({vertexShader:n0,fragmentShader:o4,depthTest:!1,depthWrite:!1,uniforms:{tScene:o.tScene,tDepth:o.tDepth,res:o.res,cam:o.cam,depthR:o.depthR,raySun:o.raySun,invM:o.invM,fxA:o.fxA,fxB:o.fxB,fxC:o.fxC,hmT:o.hmT,hmBox:o.hmBox,hmZ:o.hmZ,hmOn:o.hmOn,skyT:{value:null},nL:{value:0},nM:{value:0},lp:{value:c(24)},lc:{value:c(24)},mp:{value:c(4)},mc:{value:c(4)}}}),h=new lt(new zn(2,2),l);h.frustumCulled=!1;let d=new $n;d.add(h);let m=new ze,x=new lt(new zn(2,2),a);x.frustumCulled=!1;let v=new $n;v.add(x);let S=new os(-1,1,1,-1,0,1),p=0,y=0,b=(M,g,w,f)=>{let u=0;for(let _ of M){if(u>=f)break;g[u].set(_.x,_.y,_.z||30,_.r||160),m.set(_.col),w[u].set(m.r,m.g,m.b,_.i),u++}return u};return{rt:e,overCanvas:i,overCtx:i.getContext("2d"),uniforms:a.uniforms,fxUniforms:l.uniforms,fx(M,g,w,f,u){if(o.fxOn.value=M?1:0,!M)return;let _=g?p:Math.ceil(p/2),A=g?y:Math.ceil(y/2);(r.width!==_||r.height!==A)&&r.setSize(_,A);let E=l.uniforms;E.nL.value=b(w||[],E.lp.value,E.lc.value,24),E.nM.value=b(f||[],E.mp.value,E.mc.value,4),E.skyT.value=u||null},size(M,g){M===p&&g===y||(p=M,y=g,e.setSize(M,g),i.width=M,i.height=g,a.uniforms.res.value.set(M,g),s.dispose())},setLut(M){t.image.data.set(fl(M)),t.needsUpdate=!0},render(){s.needsUpdate=!0,o.fxOn.value>0&&o.ray.value>0&&(n.setRenderTarget(r),n.render(d,S)),n.setRenderTarget(null),n.render(v,S)},dispose(){e.dispose(),e.depthTexture.dispose(),t.dispose(),s.dispose(),a.dispose(),x.geometry.dispose(),r.dispose(),l.dispose(),h.geometry.dispose()}}}var Qr=8;function a0(n,{shadowSize:e=1024}={}){let t=new Js(14674175,4866096,1.15);t.position.set(0,0,1),n.add(t);let i=new ta(16773328,1.6),s=new Ft;n.add(s),i.target=s,i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.bias=-.0015,i.shadow.normalBias=1,Object.assign(i.shadow.camera,{near:1,far:4e3}),n.add(i);let a=[];for(let o=0;o<Qr;o++){let c=new ea(16765072,0,160,2);n.add(c),a.push(c)}let r=new ze;return{sun:i,hemi:t,points:a,update(o){let c=o.sun.dir,l=Math.hypot(c[0],c[1],c[2])||1;s.position.set(o.cx,o.cy,0),i.position.set(o.cx+c[0]/l*1500,o.cy+c[1]/l*1500,c[2]/l*1500);let h=Math.max(o.vw,o.vh)*.75,d=i.shadow.camera;d.right!==h&&(d.left=-h,d.right=h,d.top=h,d.bottom=-h,d.updateProjectionMatrix()),i.color.set(o.sun.col),i.intensity=o.sun.i,t.color.set(o.amb.sky),t.groundColor.set(o.amb.ground),t.intensity=o.amb.i;let m=(o.lights||[]).slice().sort((x,v)=>v.i/(1+Math.hypot(v.x-o.cx,v.y-o.cy)*.004)-x.i/(1+Math.hypot(x.x-o.cx,x.y-o.cy)*.004));for(let x=0;x<Qr;x++){let v=a[x],S=m[x];if(!S){v.intensity=0;continue}v.position.set(S.x,S.y,S.z||30),v.color.copy(r.set(S.col)),v.distance=S.r||160,v.intensity=S.i*90}return m},shadowRes(o){i.shadow.mapSize.x!==o&&(i.shadow.mapSize.set(o,o),i.shadow.map&&(i.shadow.map.dispose(),i.shadow.map=null))},dispose(){i.dispose(),t.dispose(),a.forEach(o=>o.dispose())}}}var lf=-200,r0=800,o0="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",c0=`precision highp float;uniform sampler2D hm;uniform vec4 box;uniform vec2 zr;varying vec2 vUv;
float H(vec2 uv){if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return zr.x;return zr.x+(1.-textureLod(hm,uv,0.).x)*(zr.y-zr.x);}
`,c4=c0+`void main(){float h0=H(vUv),vis=0.;
  for(int i=0;i<10;i++){float a=float(i)*.6283+.31,mt=0.;vec2 d=vec2(cos(a),sin(a))/box.zw;
    for(int k=1;k<=9;k++){float t=6.*pow(1.7,float(k));mt=max(mt,(H(vUv+d*t)-h0)/t);}
    vis+=1.-mt/sqrt(1.+mt*mt);}
  gl_FragColor=vec4(vis/10.,0.,0.,1.);}`,l4=c0+`uniform vec3 sunW;void main(){float l=max(length(sunW.xy),1e-3),tanE=max(sunW.z,.02)/l,S=zr.x;vec2 d=sunW.xy/l/box.zw;
  for(int k=1;k<=22;k++){float t=4.*pow(1.3,float(k));S=max(S,H(vUv+d*t)-t*tanE);}
  float n=clamp((S-zr.x)/(zr.y-zr.x),0.,1.)*255.;gl_FragColor=vec4(floor(n)/255.,fract(n),0.,1.);}`;function l0(n){let e=new rn(4,4,{minFilter:Mt,magFilter:Mt,depthBuffer:!0});e.depthTexture=new Qn(4,4),e.depthTexture.type=Gn,e.depthTexture.minFilter=e.depthTexture.magFilter=Mt;let t=new rn(4,4,{minFilter:Ht,magFilter:Ht,depthBuffer:!1}),i=new rn(4,4,{minFilter:Mt,magFilter:Mt,depthBuffer:!1}),s=new dt(0,0,1,1),a=new nt(lf,r0),r=new q(0,0,1),o=()=>({hm:{value:e.depthTexture},box:{value:s},zr:{value:a}}),c=new jt({vertexShader:o0,fragmentShader:c4,uniforms:o(),depthTest:!1,depthWrite:!1}),l=new jt({vertexShader:o0,fragmentShader:l4,uniforms:Object.assign(o(),{sunW:{value:r}}),depthTest:!1,depthWrite:!1}),h=new lt(new zn(2,2),c);h.frustumCulled=!1;let d=new $n;d.add(h);let m=new os(-1,1,1,-1,0,1),x=new Si;x.matrixAutoUpdate=!1,x.matrixWorldAutoUpdate=!1;let v=new Zt({side:fi,colorWrite:!1}),S={of:null,ready:!1,sunAt:null,box:s,zr:a,hm:e.depthTexture,sky:t.texture,sun:i.texture},p=(y,b)=>{h.material=y,n.setRenderTarget(b),n.render(d,m)};return S.build=(y,b,M)=>{let g=Math.round(Math.min(1024,Math.max(128,b/4))),w=Math.round(Math.min(1024,Math.max(128,M/4)));e.setSize(g,w),t.setSize(g,w),i.setSize(g,w),s.set(0,0,b,M);let f=2/(r0-lf);x.projectionMatrix.copy(new pt().set(2/b,0,0,-1,0,2/M,0,-1,0,0,-f,1+lf*f,0,0,0,1)),x.projectionMatrixInverse.copy(x.projectionMatrix).invert(),y.userData.update&&y.userData.update(()=>!0);let u=y.parent,_=new $n;_.add(y),_.overrideMaterial=v;let A=n.getRenderTarget(),E=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,n.setRenderTarget(e),n.setClearColor(0,1),n.clear(),n.render(_,x),n.shadowMap.autoUpdate=E,u?u.add(y):_.remove(y),p(c,t),n.setRenderTarget(A),S.of=y,S.ready=!0,S.sunAt=null},S.sunTo=y=>{if(!S.ready)return;let b=Math.hypot(y[0],y[1],y[2])||1,M=y[0]/b,g=y[1]/b,w=y[2]/b;if(S.sunAt&&Math.abs(S.sunAt[0]-M)+Math.abs(S.sunAt[1]-g)+Math.abs(S.sunAt[2]-w)<.01)return;S.sunAt=[M,g,w],r.set(M,g,w);let f=n.getRenderTarget();p(l,i),n.setRenderTarget(f)},S.forget=()=>{S.of=null,S.ready=!1,S.sunAt=null},S.dispose=()=>{e.dispose(),e.depthTexture.dispose(),t.dispose(),i.dispose(),c.dispose(),l.dispose(),v.dispose(),h.geometry.dispose()},S}var h4=`uniform float footY,bias,camY,depthR;uniform vec4 pz;varying vec2 vUv;varying float vZ;
void main(){vUv=uv;vZ=position.z;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
  // depth comes from the feet, not from each pixel's height
  // the follow camera (pz.x on): the same depth through its perspective; pz.y, pz.z turn distance into depth, pz.w is its distance
  if(pz.x>.5){float zv=max(pz.w-footY-bias,1.);p.z=(pz.y+pz.z/zv)*p.w;}else p.z=(-(footY+bias-camY))/depthR;gl_Position=p;}`,f4=`uniform sampler2D map;uniform vec3 light;uniform float alpha,sink;varying vec2 vUv;varying float vZ;
// sink: wading actors hide everything under the waterline
void main(){vec4 c=texture2D(map,vUv);if(c.a<.5||vZ<sink)discard;gl_FragColor=vec4(c.rgb*light,.5);}`;function h0(n){let e=[],t=new WeakMap,i=new q(1,1,1),s=0,a=0,r=4e3,o=null,c=(h,d)=>{let m=t.get(h);return m?d&&(m.needsUpdate=!0):(m=new li(h),m.minFilter=m.magFilter=Mt,m.colorSpace=vn,m.generateMipmaps=!1,t.set(h,m)),m};function l(){let h=new Ct;h.setAttribute("position",new Je(new Float32Array(12),3)),h.setAttribute("uv",new Je([0,1,1,1,1,0,0,0],2)),h.setIndex([0,2,1,0,3,2]);let d=new jt({vertexShader:h4,fragmentShader:f4,side:2,uniforms:{map:new Ot(null),footY:new Ot(0),bias:new Ot(8),camY:new Ot(0),depthR:new Ot(r),pz:new Ot(new dt(0,0,0,0)),light:new Ot(i),alpha:new Ot(1),sink:new Ot(0)}}),m=new lt(h,d);return m.frustumCulled=!1,m.matrixAutoUpdate=!1,n.add(m),m}return{begin(h,d,m,x){s=0,a=h,r=d,o=x||null,m&&i.set(m[0],m[1],m[2])},add(h,d,m,x,v){let S=e[s]||(e[s]=l());s++,S.visible=!0;let p=S.geometry.attributes.position.array,y=0;if(o){y=(d[0]+d[2]+d[4]+d[6])/4;let g=o.R,w=o.V;for(let f=0;f<4;f++){let u=d[f*2]-y,_=m-d[f*2+1];p[f*3]=y+u*g[0]+_*w[0],p[f*3+1]=m+u*g[1]+_*w[1],p[f*3+2]=_*w[2]}}else for(let g=0;g<4;g++)p[g*3]=d[g*2],p[g*3+1]=m,p[g*3+2]=m-d[g*2+1];S.geometry.attributes.position.needsUpdate=!0;let b=S.material.uniforms;b.map.value=c(h,x),b.footY.value=o?-o.depth(y,m,o.cx,o.cy):m,b.sink.value=v||0,b.camY.value=o?0:a,b.depthR.value=r;let M=o&&o.pz;M?b.pz.value.set(M[0],M[1],M[2],M[3]):b.pz.value.x=0},end(){for(let h=s;h<e.length;h++)e[h].visible=!1},dispose(){e.forEach(h=>{h.geometry.dispose(),h.material.dispose()})}}}var Kt={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0},wdir:{value:new nt(-Math.SQRT1_2,Math.SQRT1_2)},push:{value:Array.from({length:8},()=>new dt(0,0,0,0))},wade:{value:Array.from({length:8},()=>new dt(0,0,0,0))}},on={z:()=>0,stand:()=>0,water:0,wet:()=>!1},Ri={hero:{value:new nt(-1e6,-1e6)},on:{value:1},se:{value:Math.sin(40*Math.PI/180)},ce:{value:Math.cos(40*Math.PI/180)}},hf=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`,dl=Math.SQRT1_2,d4=`vec2(${dl},${-dl})`,u4=`vec2(${-dl},${-dl})`,p4=`{vec2 d=vWx.xy-uHero;float u=dot(d,${u4}),a=abs(dot(d,${d4})),up=u*uFSe+vWx.z*uFCe;
float f=uFadeOn*step(u,-6.)*smoothstep(7.,12.,vWx.z)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*.78)discard;}}`;function ca(n,{sway:e=!1,fade:t=!1,ground:i=!1,grain:s=i,lit:a=!0}={}){return n.onBeforeCompile=r=>{Object.assign(r.uniforms,{uSnow:Kt.snow,uWet:Kt.wet,uRain:Kt.rain,uWind:Kt.wind,uWDir:Kt.wdir,uT:Kt.time,uPush:Kt.push,uHero:Ri.hero,uFadeOn:Ri.on,uFSe:Ri.se,uFCe:Ri.ce}),r.vertexShader=`varying vec3 vWx;uniform float uT,uWind;
`+(e?`attribute float sway;uniform vec4 uPush[8];uniform vec2 uWDir;
`:"")+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e?`#ifdef USE_INSTANCING
vec2 wp=instanceMatrix[3].xy;
#else
vec2 wp=vec2(0.);
#endif
#ifdef USE_INSTANCING
mat3 wxIm=mat3(instanceMatrix);mat3 toL=transpose(wxIm)/max(dot(wxIm[0],wxIm[0]),1e-4);
#else
mat3 toL=mat3(1.);
#endif
/* Wind (2026-12-08). Every plant bends the same way, downwind (uWDir), never each its own way. Gusts roll across the land
   downwind, so a row of trees bends one after another; each plant also rocks back and forth, and its leaves flutter more as
   the wind rises. Calm weather is a gentle rock. sway above 3 marks a short plant (grass, ferns, flowers, reeds): it bends
   from 14 units up rather than 60, so it moves as much as a tree does. */
{float sw=sway,H=60.,HP=60.;if(sw>3.){sw-=4.;H=14.;HP=30.;}
float z=max(transformed.z,0.),wh=min(z/H,H<20.?1.5:9.),prof=(wh*wh+wh*.12)*sw;
vec2 wd=uWDir;float wl=length(wd);vec2 wn=wl>.001?wd/wl:vec2(.7071,-.7071),pp=vec2(-wd.y,wd.x);
float ph=dot(wp,wn)*.011,gu=.5+.5*sin(uT*(1.1+uWind*.9)-ph),g2=.5+.5*sin(uT*(2.3+uWind*1.4)-ph*2.3+wp.x*.004);gu*=gu;
float os=sin(uT*(1.5+uWind*1.8)+wp.x*.031+wp.y*.023)*(.9+uWind*1.3),lean=uWind*(1.+4.*gu+1.*g2)+smoothstep(.4,1.3,uWind)*(3.+6.*gu);
vec2 bw=wd*(lean+os*.55)+pp*os*.25+(1.-wl)*vec2(.7071,-.7071)*os*.6;
vec3 lb=toL*vec3(bw*prof,0.);transformed.xy+=lb.xy;transformed.z-=min(dot(lb.xy,lb.xy)/(2.*max(z,4.)),z*.3);
float fl=sw*smoothstep(.12,.45,wh)*(uWind*uWind*.9+uWind*.35);
if(fl>0.){vec3 q=transformed*.37+vec3(wp*.05,0.);
transformed+=vec3(sin(uT*(5.+uWind*6.)+q.x+q.y*1.3),sin(uT*(5.7+uWind*6.)+q.y+q.z*1.7),.6*sin(uT*(6.3+uWind*5.)+q.z+q.x*1.1))*fl;}
vec2 pw=vec2(0.);for(int i=0;i<8;i++){vec4 q=uPush[i];if(q.w<=0.)continue;vec2 d=wp-q.xy;float l=length(d);if(l<q.z&&l>.001)pw+=d/l*(1.-l/q.z)*q.w;}
if(dot(pw,pw)>0.){vec3 lp=toL*vec3(pw,0.);float hp=z/HP,k=(hp*hp*1.6+hp*.3)*sw*18.;transformed.xy+=lp.xy*k;transformed.z-=length(lp.xy)*k*.25;}}`:"")).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWx=(modelMatrix*w).xyz;}`),r.fragmentShader=`varying vec3 vWx;uniform float uSnow,uWet,uRain,uT,uFadeOn,uFSe,uFCe;uniform vec2 uHero;
`+hf+`
`+r.fragmentShader.replace("void main() {",`void main() {
`+(t?p4:"")),a&&(r.fragmentShader=r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4;
${s?`vec2 gp=vWx.xy+vWx.z*vec2(.63,-.41);float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${i?".87+.26*gr":".48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))"};`:""}
${i?"{float hz=clamp(vWx.z/5.,-1.,1.);diffuseColor.rgb*=hz>0.?mix(vec3(1.),vec3(1.12,1.09,.94),hz):mix(vec3(1.),vec3(.84,.9,.94),-hz);}":""}
diffuseColor.rgb*=1.-uWet*(${i?".24":".14"});
${i?`float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25+smoothstep(-1.,-3.5,vWx.z)*.32)*smoothstep(.15,.8,uWet);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:""}
float sn=uSnow*smoothstep(.28,.62,up${i?"":"*.9"}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${i?s?"mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)":"(.5+.2*n)":".94"});}`))},n.customProgramCacheKey=()=>"land"+(e?1:0)+(t?1:0)+(i?1:0)+(s?1:0)+(a?1:0),n}var m4=new pt().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),eo=new ze,g4=new ze,x4=new ze,Jr=(n,e,t)=>"#"+g4.set(n).lerp(x4.set(e),t).getHexString(),re=(n,e,t=0,i=0,s=0,a={})=>((a.sx||a.sy||a.sz)&&n.scale(a.sx||1,a.sy||1,a.sz||1),(a.rx||a.ry||a.rz)&&n.applyMatrix4(new pt().makeRotationFromEuler(new _n(a.rx||0,a.ry||0,a.rz||0))),n.translate(t,i,s),{geo:n,col:e,glow:!!a.glow,sway:(a.sway!==void 0?a.sway:1)+(a.short?4:0),soft:!!n.userData.soft,lit:a.lit||0,round:a.round?1:0}),It=(n,e,t,i=5)=>new rs(n,e,t,i,1),ff=(n,e,t=6)=>new $s(n,e,t,1);var f0=(n,e,t)=>new hi(n,e,t);function d0(n){if(!n.length)return null;let e=[],t=[],i=[],s=[];for(let r of n){let o=r.geo.index?r.geo.toNonIndexed():r.geo;r.soft||o.computeVertexNormals(),o.applyMatrix4(m4);let c=o.attributes.position.array,l=o.attributes.normal.array;eo.set(r.col);for(let h=0;h<c.length;h+=3){e.push(c[h],c[h+1],c[h+2]),t.push(l[h],l[h+1],l[h+2]);let d=1+r.lit+(r.round?.17*l[h+2]-.04+.09*(ct(Math.round(c[h]),Math.round(c[h+1]*3+c[h+2]))-.5):0);i.push(Math.min(1,eo.r*d),Math.min(1,eo.g*d),Math.min(1,eo.b*d)),s.push(r.sway)}r.geo.dispose()}let a=new Ct;return a.setAttribute("position",new Je(e,3)),a.setAttribute("normal",new Je(t,3)),a.setAttribute("color",new Je(i,3)),a.setAttribute("sway",new Je(s,1)),a}var Ci=0,ct=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7+7.3)*43758.5453;return t-Math.floor(t)};function mt(n,e=0,t=.14,i=2){let s=new Qs(1,Math.max(0,i-Ci)),a=s.attributes.position,r=s.attributes.normal,o=ct(e)*6.28,c=ct(e,2)*6.28;for(let l=0;l<a.count;l++){let h=a.getX(l),d=a.getY(l),m=a.getZ(l),x=1+t*(Math.sin(h*3.1+o)+Math.sin(d*3.7+c)+Math.sin(m*3.3+o+c))*.55+t*.45*Math.sin(h*7+m*6+c)*Math.cos(d*6+o);r.setXYZ(l,h,d,m),a.setXYZ(l,h*x*n,d*x*n,m*x*n)}return s.userData.soft=!0,s}function Vn(n,e=0,t=.3,i=1){let s=mt(n,e,t,i+Ci),a=s.attributes.position;for(let r=0;r<a.count;r++)a.getY(r)<-n*.35&&a.setY(r,-n*.35);return s.userData.soft=!1,s}function zt(n,e,t,{bend:i=0,seed:s=0,flare:a=.7,seg:r=8}={}){let o=new rs(e,n,t,Math.max(5,r-Ci*2),4),c=o.attributes.position,l=ct(s,5)*6.28;for(let h=0;h<c.count;h++){let d=c.getX(h),m=c.getZ(h),x=c.getY(h)+t/2,v=x/t,S=Math.atan2(m,d),p=1+a*Math.exp(-v*9)*(1+.35*Math.cos(S*3+l))+.05*Math.sin(S*5+v*7+l);d=d*p+Math.cos(l)*i*v*v,m=m*p+Math.sin(l)*i*v*v,c.setXYZ(h,d,x,m)}return o.computeVertexNormals(),o.userData.soft=!0,o}function la(n,e,t,i,s=.75){let a=[],r=[],o=Ci?2:3,c=Math.cos(i),l=Math.sin(i),h=(x,v)=>{let S=n*(1-x*x)*.5*v,p=t*x*x,y=e*x*(1-.18*x*Math.min(1,Math.abs(t)/e));return[p*c-S*l,y,p*l+S*c]},d=(x,v,S)=>{for(let p of[x,v,S,x,S,v])a.push(...p),r.push(c*(1-s),s,l*(1-s))};for(let x=0;x<o;x++){let v=x/o,S=(x+1)/o,p=h(v,-1),y=h(v,1),b=h(S,1),M=h(S,-1);d(p,y,b),x<o-1&&d(p,b,M)}let m=new Ct;return m.setAttribute("position",new Je(a,3)),m.setAttribute("normal",new Je(r,3)),m.userData.soft=!0,m}function u0(n,e,t){let i=Math.max(7,13-Ci*4),s=[],a=[];for(let o=0;o<i*2;o++){let c=o/(i*2)*6.283+ct(t)*6,l=(o%2?.74:1)*(1+.12*(ct(t,o)-.5));a.push([Math.cos(c)*n*l,(o%2?.16:0)*e+ct(o,t)*e*.06,Math.sin(c)*n*l])}for(let o=0;o<i*2;o++){let c=a[o],l=a[(o+1)%(i*2)];s.push(0,e,0,...l,...c,0,e*.22,0,...c,...l)}let r=new Ct;return r.setAttribute("position",new Je(s,3)),r.computeVertexNormals(),r}function hs(n,e,t=0,i=.05){let s=new Nr(1,Math.max(8,16-Ci*6),Math.max(4,7-Ci*2),0,Math.PI*2,0,Math.PI*.56),a=s.attributes.position;for(let r=0;r<a.count;r++){let o=a.getX(r),c=a.getY(r),l=a.getZ(r),h=1+i*Math.sin(Math.atan2(l,o)*5+t);a.setXYZ(r,o*n*h,Math.max(-.12,c)*e,l*n*h)}return s.computeVertexNormals(),s.userData.soft=!0,s}var fa=(n,e,t,i,s,a,r,{flat:o=1,size:c=3.6,sway:l=1}={})=>Ci?[]:Array.from({length:n},(h,d)=>{let m=ct(r,d),x=d*2.39996,v=1-1.65*m,S=Math.sqrt(Math.max(0,1-v*v)),p=c*(.7+.7*ct(d,r));return re(new Dr(p,0),a[d%a.length],t+Math.cos(x)*S*e,i+v*e*o,s+Math.sin(x)*S*e,{sy:.55,rz:Math.cos(x)*.7*S,rx:-Math.sin(x)*.7*S,sway:l,lit:.12*v})}),ls=(n,e,t,i={})=>t.flatMap(([s,a,r,o],c)=>[re(mt(s,e*7+c,i.wob||.13),n.canopy[(e+c)%3],a,r,o,{sy:i.sy||.88,sway:i.sway,round:1}),...fa(i.n||Math.round(s*1.1),s*1.02,a,r,o,n.canopy,e*3+c,{flat:i.sy||.88,size:s*.21,sway:i.sway})]),Jt=(n,e,t,i,s,a,r,o,c=0,l={})=>re(zt(n,e,t,{flare:0,bend:l.bend||2,seed:l.seed||t,seg:6}),i,s,a,r,{rz:o,rx:c,sway:l.sway===void 0?.3:l.sway}),pl={oak:(n,e)=>[re(zt(5,3.2,32,{bend:3,seed:e}),n.trunk,0,0,0,{sway:0}),Jt(2,1,17,n.trunk,0,20,0,.8),Jt(1.8,.9,15,n.trunk,0,22,0,-.85,.3),...ls(n,e,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],pine:(n,e)=>{let t=[re(zt(3.8,1.4,56,{bend:1.5,seed:e}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<6;i++){let s=i/5;t.push(re(u0(20-s*14.5,17-s*4,e*9+i),n.canopy[(e+i)%3],Math.sin(i*2+e)*.8,10+i*9.6,Math.cos(i*2+e)*.8,{sway:.35+s*.65,ry:i*.7,lit:-.05+s*.14}))}return t},willow:(n,e)=>{let t=[re(zt(6.4,4,30,{bend:6,seed:e+2}),n.trunk,0,0,0,{sway:0}),Jt(2.4,1.2,18,n.trunk,0,22,0,.9),Jt(2.2,1.1,18,n.trunk,0,22,0,-.9,.4),...ls(n,e,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];for(let i=0;i<26;i++){let s=i*2.39996,a=13+9*ct(i,e),r=20+14*ct(e,i);t.push(re(la(4.2,r,4,s,.4),n.canopy[(e+i)%3],Math.cos(s)*a,43-a*.18,Math.sin(s)*a,{rx:Math.PI,sway:1.2,lit:-.04}))}return t},dead:(n,e)=>{let t=[re(zt(5,2,42,{bend:7,seed:e+1}),n.trunk,0,0,0,{sway:0})],i=ct(e,3)*6;for(let s=0;s<6;s++){let a=i+s*1.9,r=18+s*4.4,o=20-s*1.6,c=Math.cos(a),l=Math.sin(a);t.push(Jt(1.9-s*.2,.6,o,n.canopy[(e+s)%3],0,r,0,-c*.95,l*.95,{bend:4,seed:s+e})),t.push(Jt(.9,.3,o*.55,n.trunk,c*o*.5,r+o*.42,l*o*.5,-c*.2+.5,l*.3,{bend:2,seed:s}))}return t},shroom:(n,e)=>{let t=[re(zt(7.5,5,36,{bend:4,seed:e,flare:.5,seg:10}),n.trunk,0,0,0,{sway:0}),re(hs(26,19,e),n.canopy[e],2,32,1,{sway:.2,round:1}),re(It(22,15,2.5,14),"#e8dcc4",2,31,1,{sway:.2}),re(hs(9,7,e+3),n.canopy[(e+1)%3],-13,13,8,{sway:.1}),re(zt(2.4,1.8,14,{bend:2,flare:.3}),n.trunk,-13,0,8,{sway:0})];for(let i=0;i<9;i++){let s=i*2.4+e,a=6+i*1.9,r=33+19*Math.sqrt(Math.max(0,1-(a/26)**2));t.push(re(mt(2.1+ct(i,e)*1.6,i,0,1),n.glow,2+Math.cos(s)*a,r,1+Math.sin(s)*a,{sy:.4,glow:!0,sway:.2}))}return t},cypress:(n,e)=>[re(zt(3.4,2.4,14,{bend:0,seed:e}),n.trunk,0,0,0,{sway:0}),...[[10.5,0,20,0,1.25],[10,1,36,1,1.4],[8,-.5,52,0,1.5],[5,0,67,0,1.8]].flatMap(([t,i,s,a,r],o)=>[re(mt(t,e*5+o,.12),n.canopy[(e+o)%3],i,s,a,{sy:r,sway:.3+o*.15,round:1}),...fa(9,t,i,s,a,n.canopy,o+e,{flat:r,size:2.2,sway:.3+o*.15})])],maple:(n,e)=>[re(zt(4.4,2.6,32,{bend:4,seed:e+4}),n.trunk,0,0,0,{sway:0}),...[0,1,2,3].map(t=>re(mt(1.5,t,.2,1),"#2a211a",Math.cos(t*2.2)*3.5,6+t*6,Math.sin(t*2.2)*3.5,{sy:.55,sway:0})),Jt(1.8,.8,16,n.trunk,0,20,0,.8),Jt(1.6,.8,15,n.trunk,0,21,0,-.8,-.4),...ls(n,e,[[17,0,45,0],[13,-14,37,3],[12.5,13,39,-5],[11,4,37,11],[10,-2,58,2]],{wob:.17})],root:(n,e)=>{let t=[re(zt(9,5.5,24,{bend:4,seed:e,flare:.9,seg:10}),n.trunk,0,0,0,{sway:0}),...ls(n,e,[[18,0,33,0],[12,-13,29,6],[12,12,30,-6]],{sy:.6,sway:.3})];for(let i=0;i<6;i++){let s=i/6*6.283+ct(e)*2;t.push(re(new Rs(9+i%2*3,1.9,5,Math.max(5,9-Ci*3),Math.PI),n.trunk,Math.cos(s)*12,-1,Math.sin(s)*12,{ry:-s,sway:0}))}for(let i=0;i<4;i++)t.push(re(mt(2,i,0,1),n.glow,Math.cos(i*1.7+e)*11,41-i*1.2,Math.sin(i*1.7+e)*11,{glow:!0,sway:.3}));return t},thorn:(n,e)=>{let t=[re(zt(4.6,2.6,28,{bend:9,seed:e}),n.trunk,0,0,0,{sway:0})],i=ct(e,5)*6.28,s=Math.cos(i)*9,a=Math.sin(i)*9;t.push(re(zt(2.6,1,30,{bend:-12,seed:e,flare:0}),n.trunk,s,27,a,{sway:.3}),Jt(1.9,.6,22,n.trunk,s*.6,20,a*.6,.9),Jt(1.7,.5,20,n.trunk,s*.5,18,a*.5,-.8,.6));for(let r=0;r<16;r++){let o=r*2.4,c=8+r*3,l=Math.min(1,c/28)**2;t.push(re(ff(1.3,8+4*ct(r,e),5),n.canopy[(e+r)%3],s*l*(c>28?1-(c-28)/40:1)+Math.cos(o)*4,c,a*l*(c>28?1-(c-28)/40:1)+Math.sin(o)*4,{rz:-Math.cos(o)*1.25,rx:Math.sin(o)*1.25,sway:.2}))}return t},birch:(n,e)=>{let t="#e8e4d0",i=[Jr(n.canopy[2],n.grass[0],.45),Jr(n.canopy[1],n.grass[0],.3),n.canopy[2]],s=[re(zt(2.6,1.3,50,{bend:2.5,seed:e+7,flare:.4}),t,0,0,0,{sway:0})];for(let a=0;a<8;a++){let r=4+a*5.6,o=2.6-1.3*r/50+.15,c=a*2.1+e;s.push(re(f0(1.9,.6,.5),"#2a2438",Math.cos(c)*o,r,Math.sin(c)*o,{ry:-c+Math.PI/2,sway:0}))}return s.push(Jt(1,.5,14,t,0,30,0,.7,.2,{seed:e}),Jt(.9,.4,12,t,0,34,0,-.8,-.3,{seed:e+1})),s.concat(ls(Object.assign({},n,{canopy:i}),e,[[9,1,52,0],[7,-8,44,4],[7,8,46,-3],[6,2,40,-8],[6.5,-3,59,2]],{sy:.95,n:10,wob:.2,sway:1.1}))},bloom:(n,e)=>{let t=[n.flower[1],"#f8f4e4",n.flower[0]],i=[t[e%3],Jr(t[e%3],"#f8f4e4",.45),t[(e+1)%3]],s="#4a3524";return[re(zt(4,2.4,26,{bend:5,seed:e+3}),s,0,0,0,{sway:0}),Jt(1.8,.8,15,s,0,17,0,.9),Jt(1.6,.7,14,s,0,19,0,-.9,.5),...ls(Object.assign({},n,{canopy:i}),e,[[14,0,36,0],[10,-11,31,4],[10,10,32,-4],[9,2,29,10],[8.5,0,46,0]],{wob:.18,n:18}),...Array.from({length:6},(a,r)=>re(mt(1.3,r,0,1),i[r%3],Math.cos(r*2.3+e)*(11+r),.6,Math.sin(r*2.3+e)*(9+r),{sy:.22,sway:0}))]},poplar:(n,e)=>{let t=[re(zt(3,1.6,22,{bend:1,seed:e+5}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<5;i++){let s=20+i*10.5,a=7.6-Math.abs(i-1.6)*1.25,r=.25+i*.18;t.push(re(mt(a,e*4+i,.16),n.canopy[(e+i)%3],Math.sin(i+e)*.8,s,Math.cos(i*1.3+e)*.8,{sy:1.5,sway:r,round:1}),...fa(8,a,0,s,0,n.canopy,e+i*3,{flat:1.5,size:2,sway:r}))}return t},sapling:(n,e)=>{let t=[Jr(n.canopy[1],n.grass[0],.5),n.canopy[2],Jr(n.canopy[0],n.grass[1],.4)];return[re(zt(1.6,.8,22,{bend:3,seed:e+9,flare:.3}),n.trunk,0,0,0,{sway:.15}),Jt(.6,.3,8,n.trunk,0,14,0,.8,0,{sway:.4}),...ls(Object.assign({},n,{canopy:t}),e,[[7,0,26,0],[5,-5,22,3],[5,5,23,-2]],{sway:1.2,n:8})]},fir:(n,e)=>{let t=[re(zt(3,1,66,{bend:.8,seed:e+2}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<8;i++){let s=i/7;t.push(re(u0(13-s*10,12-s*3,e*7+i),n.canopy[(e+i)%3],0,8+i*7.6,0,{sway:.3+s*.6,ry:i*1.1,lit:-.1+s*.16}))}return t.push(re(ff(1.6,9,5),n.canopy[e],0,71,0,{sway:1})),t},twist:(n,e)=>{let t=ct(e+11,5)*6.28,i=Math.cos(t),s=Math.sin(t);return[re(zt(4.4,2,30,{bend:14,seed:e+11}),n.trunk,0,0,0,{sway:0}),Jt(2,.9,20,n.trunk,i*8,22,s*8,-i*1.1,s*1.1,{bend:5,seed:e}),Jt(1.6,.7,14,n.trunk,i*4,18,s*4,i*1.2,-s*1.2,{bend:3,seed:e+2}),...ls(n,e,[[12,i*20,33,s*20],[9,i*6,40,s*6],[8,-i*10,29,-s*10],[7,i*30,29,s*30]],{sy:.42,wob:.2,n:12})]},mangrove:(n,e)=>{let t=[re(zt(3.4,2.2,26,{bend:2,seed:e,flare:0}),n.trunk,0,8,0,{sway:0})];for(let i=0;i<7;i++){let s=i/7*6.283+ct(e)*2,a=8+3*ct(i,e);t.push(re(new Rs(a,1.1,4,Math.max(4,7-Ci*3),Math.PI/2),n.trunk,0,0,0,{rz:Math.PI/2,ry:s,sway:0}))}return t.concat(ls(n,e,[[15,0,40,0],[10,-11,35,5],[10,11,36,-5],[9,2,46,-6]],{sy:.7,wob:.16}))},stalk:(n,e)=>{let t=ct(e+4,5)*6.28,i=[re(zt(2.6,1.8,48,{bend:6,seed:e+4,flare:.6}),n.trunk,0,0,0,{sway:.1})];for(let s=0;s<3;s++){let a=22+s*12,r=6*(a/48)**2,o=12-s*3.2,c=.2+s*.15;i.push(re(hs(o,o*.55,e+s),n.canopy[(e+s)%3],Math.cos(t)*r,a,Math.sin(t)*r,{sway:c,round:1}),re(It(o*.85,o*.6,1.2,10),n.glow,Math.cos(t)*r,a-.4,Math.sin(t)*r,{glow:!0,sway:c}))}return i},crystal:(n,e)=>{let t=[re(zt(4,1.8,34,{bend:5,seed:e+6}),n.trunk,0,0,0,{sway:0}),Jt(1.6,.6,16,n.trunk,0,22,0,.9,.3,{seed:e}),Jt(1.5,.6,15,n.trunk,0,25,0,-.85,-.4,{seed:e+1})];for(let i=0;i<9;i++){let s=i*2.4+e,a=4+7*ct(i,e),r=26+12*ct(e,i),o=2+2.5*ct(i+3,e);t.push(re(It(0,o*.6,o*2.6,5),i%3?n.glow:"#a8dce4",Math.cos(s)*a,r,Math.sin(s)*a,{rz:-Math.cos(s)*.5,rx:Math.sin(s)*.5,glow:!0,sway:.15}))}return t},ashen:(n,e)=>{let t=[re(zt(5,2.2,36,{bend:4,seed:e+8}),"#1a1626",0,0,0,{sway:0}),Jt(1.8,.5,18,"#2a2438",0,20,0,.9,0,{seed:e}),Jt(1.6,.5,15,"#2a2438",0,26,0,-1,.5,{seed:e+3}),Jt(1.2,.4,10,"#1a1626",0,31,0,.3,-.9,{seed:e+5})];for(let i=0;i<6;i++){let s=i*2.1+e,a=4+i*5,r=4.6-i*.4;t.push(re(f0(.9,2.6,.6),i%2?"#ff6a5f":"#f0a040",Math.cos(s)*r,a,Math.sin(s)*r,{ry:-s,glow:!0,sway:0}))}for(let i=0;i<3;i++)t.push(re(mt(1.2,i,.3,1),"#ff6a5f",Math.cos(i*2+e)*12,1,Math.sin(i*2+e)*10,{sy:.4,glow:!0,sway:0}));return t},spire:(n,e)=>{let t=(i,s,a,r,o,c,l)=>{let h=new $s(i,s,7,4),d=h.attributes.position;for(let m=0;m<d.count;m++){let x=d.getY(m),v=x/s+.5,S=1+.22*(ct(Math.round(x),Math.round(Math.atan2(d.getZ(m),d.getX(m))*3)+l)-.5)*(1-v);d.setX(m,d.getX(m)*S+Math.sin(v*3+l)*i*.2),d.setZ(m,d.getZ(m)*S)}return re(h,c,a,s/2,r,{rz:o,sway:0})};return[t(11,76,0,0,.03,n.canopy[e],e),t(7.5,44,11,4,-.16,n.canopy[(e+1)%3],e+3),t(6,30,-10,6,.2,n.canopy[(e+2)%3],e+5),re(mt(2,1,.3,1),n.glow,-3,24,8.4,{sy:5.5,sx:.5,sz:.5,glow:!0,sway:0,rz:.08}),re(mt(1.6,2,.3,1),n.glow,5,15,9,{sy:4,sx:.5,sz:.5,glow:!0,sway:0,rz:-.2})]}},ul=(n,e,t,i,s,a,r=2.6,o=0)=>Array.from({length:n},(c,l)=>{let h=l/n*6.283;return re(mt(r*.62,l,0,1),t,i+Math.cos(h)*e,s,a+Math.sin(h)*e,{sy:.4,sx:1.25,ry:-h,short:o})}),ha=(n,e,t,i,s,a,r=0,o=0)=>Array.from({length:t},(c,l)=>{let h=l*2.39996+e,d=i*Math.sqrt((l+.4)/t),m=.65+.6*ct(l,e+t);return re(la(a,s*m,s*.45*ct(e+3,l),h),n.grass[(e+l)%3],r+Math.cos(h)*d,0,o+Math.sin(h)*d,{lit:.05*(l%3),short:1})}),p0={shrub:(n,e)=>[...[[8.5,0,7,0],[7,-7,5.5,3],[6.6,7,6,-2],[5.6,1,5,7]].flatMap(([t,i,s,a],r)=>[re(mt(t,e*5+r,.15),n.shrub[(e+r)%3],i,s,a,{sy:.86,sway:.4,round:1}),...fa(8,t,i,s,a,n.shrub,e+r,{flat:.86,size:1.9,sway:.4})]),...e===1?[0,1,2,3,4].map(t=>re(mt(1.1,t,0,1),n.flower[t%3],Math.cos(t*2.4)*7,9+t%3*2,Math.sin(t*2.4)*6,{sway:.4})):[]],thicket:(n,e)=>{let t=[];for(let i=0;i<13;i++){let s=i*2.4+e,a=14*Math.sqrt((i+.5)/13),r=28+ct(i,e)*16;t.push(re(la(4.4,r,5+7*ct(e,i),s,.55),n.canopy[(i+e)%3],Math.cos(s)*a,0,Math.sin(s)*a*.7,{sway:1.1}))}return t.concat(ha(n,e,7,13,14,2.4))},grass:(n,e)=>ha(n,e,9,5,11,1.9),fern:(n,e)=>Array.from({length:8},(t,i)=>{let s=i/8*6.283+e*.4,a=9+3*ct(i,e);return re(la(4.2,a,10+2*ct(e,i),s),n.grass[(e+i)%2],0,0,0,{lit:.04*(i%3),short:1})}),flower:(n,e)=>[0,1,2].flatMap(t=>{let i=t*2.1+e,s=Math.cos(i)*3.6,a=Math.sin(i)*3.6,r=7+t*1.6;return[re(It(.4,.5,r,4),n.grass[0],s,r/2,a,{short:1}),re(la(1.8,5,3.4,i),n.grass[1],s,0,a,{short:1}),...ul(5,1.9,n.flower[(e+t)%3],s,r,a,2.3,1),re(mt(1.05,t,0,1),n.flower[(e+t+1)%3],s,r+.4,a,{sy:.7,short:1})]}),mush:(n,e)=>{let t=["#a8302a","#c88a30","#6a4c9a"][e];return[re(zt(1.7,1.1,5.5,{bend:.6,flare:.3}),"#e8e4d0",0,0,0,{sway:0}),re(hs(5.2,4.2,e),t,0,5,0,{sway:0}),re(zt(1.1,.8,3.4,{bend:.4,flare:.3}),"#e8e4d0",5,0,2.5,{sway:0}),re(hs(3.1,2.6,e+1),t,5,3,2.5,{sway:0}),...[0,1,2,3].map(i=>re(mt(.75,i,0,1),"#f8f4e4",Math.cos(i*1.7)*2.6,8.1-i*.3,Math.sin(i*1.7)*2.6,{sy:.5,sway:0}))]},rock:(n,e)=>{let t=["#7c7886","#928e80","#625e6e"][e];return[re(Vn(9,e+1,.2),t,0,2.6,0,{sy:.68,sz:.86,sway:0}),re(Vn(4.6,e+4,.2),t,8.5,1.2,4,{sy:.7,sway:0,lit:.06}),re(Vn(3,e+7,.2),t,-8,.8,5,{sy:.7,sway:0,lit:-.05}),re(mt(5,e,.2,1),n.grass[0],-2,7.6,-1,{sy:.22,sway:0})]},reed:(n,e)=>[...Array.from({length:6},(t,i)=>{let s=i*2.4+e;return re(la(2,20+8*ct(i,e),5*ct(e,i)+1,s,.5),n.grass[(e+i)%3],Math.cos(s)*3.4,0,Math.sin(s)*3.4,{short:1})}),...[0,1].flatMap(t=>[re(It(.45,.55,23+t*4,4),n.grass[(e+1)%3],t*4-2,11.5+t*2,t*2-1),re(mt(1.5,t,0,1),"#6a4c34",t*4-2,24+t*4,t*2-1,{sy:2})])],lily:(n,e)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([t,i,s],a)=>re(new rs(t,t*.9,.7,12,1,!1,.35+a,5.8),n.grass[(e+a)%3],i,.6,s,{sway:0,lit:.05})),...ul(6,1.9,n.flower[e],1,1.9,.5,2.4),...ul(4,.9,n.flower[e],1,2.8,.5,1.9),re(mt(.9,1,0,1),"#f0e070",1,3.2,.5)],house:null},df="#a67c4e",uf="#c69c66",m0="#7c5836",Ns={stone:(n,e)=>[re(Vn(7.5,e+2,.16,2),["#7c7886","#8f8b7e","#625e6e"][e],0,11,0,{sy:2.1+e*.3,sz:.62,rz:(e-1)*.09,sway:0}),re(mt(4.6,e,.2,1),n.grass[0],2,1,4,{sy:.4,sway:0}),re(Vn(3.2,e+5,.2),"#6e6a78",8,1,2,{sy:.7,sway:0})],flowerbed:(n,e)=>[0,1,2,3,4,5,6].flatMap(t=>{let i=t*2.4,s=2.6*Math.sqrt(t)+1,a=Math.cos(i)*s*1.5,r=Math.sin(i)*s*1.3,o=5+3*ct(t,e);return[re(It(.35,.45,o,3),n.grass[0],a,o/2,r,{short:1}),...ul(5,1.6,n.flower[(e+t)%3],a,o,r,2,1),re(mt(.9,t,0,1),"#f0e070",a,o+.3,r,{sy:.7,short:1})]}).concat(ha(n,e,8,10,7,1.6)),stump:(n,e)=>[re(zt(7.6,6.2,9,{seed:e,flare:.45,seg:12}),n.trunk,0,0,0,{sway:0}),re(It(6.1,6.1,.5,14),"#d09a50",0,9.1,0,{sway:0}),re(It(3.9,3.9,.5,12),"#b8803c",0,9.3,0,{sway:0}),re(It(1.6,1.6,.5,9),"#d8a860",0,9.5,0,{sway:0}),...e?[re(hs(3,1.6,e),"#e0a050",7,4,2,{sway:0})]:[]],log:(n,e)=>[re(It(4.6,5,34,12),n.trunk,0,4.2,0,{rz:Math.PI/2,sway:0}),re(It(4,4,.6,12),"#d09a50",17.2,4.2,0,{rz:Math.PI/2,sway:0}),re(It(4.3,4.3,.6,12),"#d09a50",-17.2,4.2,0,{rz:Math.PI/2,sway:0}),Jt(1.6,.9,7,n.trunk,4,7,0,-.5,.4,{sway:0}),re(mt(5,e,.2,1),n.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],fernbed:(n,e)=>[-8,0,8].flatMap((t,i)=>Array.from({length:6},(s,a)=>{let r=a/6*6.283+i;return re(la(3.6,8,9,r),n.grass[(e+a)%3],t,0,i*5-5,{short:1})})),mound:(n,e)=>[re(hs(27,10,e,.08),n.gnd,0,0,0,{sway:0,round:1}),re(Vn(4.4,e,.2),"#7c7886",4,13,0,{sy:1.7,sway:0}),...ha(n,e,8,20,9,1.8)],web:(n,e)=>[re(zt(1.5,.9,25,{bend:3,seed:e}),"#4a3524",-13,0,0,{sway:0}),re(zt(1.5,.9,25,{bend:3,seed:e+2}),"#4a3524",13,0,0,{sway:0}),...[0,1,2,3].map(t=>re(It(.3,.3,27,4),"#e8e4d0",0,15,0,{rz:Math.PI/2+t*Math.PI/4,sway:.2})),...[4,7.5,11].map(t=>re(new Rs(t,.28,4,10),"#e8e4d0",0,15,0,{sway:.2}))],bones:(n,e)=>[re(mt(3.6,e,.08,2),"#ece6d4",0,3,0,{sway:0}),re(mt(.9,1,0,1),"#2a2430",1.3,3.2,3,{sway:0}),re(mt(.9,1,0,1),"#2a2430",-1.3,3.2,3,{sway:0}),...[[6,2,.5+e,9],[-5,-2,-.4,7]].flatMap(([t,i,s,a])=>[re(It(.7,.7,a,6),"#d4cebc",t,1,i,{rz:Math.PI/2,ry:s,sway:0}),re(mt(1.2,1,0,1),"#d4cebc",t+Math.cos(s)*a/2,1,i-Math.sin(s)*a/2,{sway:0}),re(mt(1.2,1,0,1),"#d4cebc",t-Math.cos(s)*a/2,1,i+Math.sin(s)*a/2,{sway:0})])],glowshroom:(n,e)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([t,i,s,a],r)=>[re(zt(1.7*a/6+.4,1.1*a/6+.3,s,{bend:.8,seed:r+e,flare:.3}),"#e8e4d0",t,0,i,{sway:0}),re(hs(a,a*.75,r+e),r===1?n.flower[e]:n.glow,t,s,i,{glow:!0,sway:0})]),column:(n,e)=>{let t=e===2?40:e===1?28:18,i=[re(It(8,8.6,4,14),"#b8b09c",0,2,0,{sway:0})];for(let s=0;s<Math.round(t/9);s++)i.push(re(It(5.9,6.1,8.4,12),s%2?"#b0a48a":"#a69a80",Math.sin(s*5+e)*.5,8+s*8.8,Math.cos(s*3+e)*.5,{ry:s*.4,sway:0}));return i.push(e===2?re(It(8.4,6.4,4,14),"#c8c0ac",0,t+6,0,{sway:0}):re(Vn(5.8,e,.22),"#b0a48a",0,t+3,0,{sy:.5,sway:0}),re(It(5,5.4,8,12),"#a69a80",13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),re(mt(4.6,e,.2,1),n.shrub[e],-5,2,5,{sy:.6,sway:.1})),i},rubble:(n,e)=>[0,1,2,3,4].map(t=>re(Vn(5-t*.7,t+e*5,.24),["#928e80","#b0a48a","#7a7684"][(e+t)%3],Math.cos(t*2.4)*t*3.2,1,Math.sin(t*2.4)*t*2.6,{sy:.75,ry:t+e,sway:0})),ivy:(n,e)=>[[8,0,0],[6,7,3],[5,-6,4]].flatMap(([t,i,s],a)=>[re(mt(t,e+a,.18),n.shrub[(e+a)%3],i,2,s,{sy:.42,sway:.2,round:1}),...fa(7,t,i,2,s,n.shrub,a+e,{flat:.45,size:1.8,sway:.2})]),leafpile:(n,e)=>[re(mt(10,e,.14),n.canopy[e],0,.6,0,{sy:.32,sway:0,round:1}),re(mt(6,e+2,.14),n.canopy[(e+1)%3],8,.5,3,{sy:.34,sway:0}),...fa(16,10,0,.6,0,n.canopy,e,{flat:.34,size:1.8,sway:0})],gear:(n,e)=>[re(new Rs(7,1.9,6,16),"#b0743a",0,8.6,0,{sway:0}),...Array.from({length:8},(t,i)=>{let s=i/8*6.283;return re(It(1.3,1.6,3.4,5),"#a8682a",Math.cos(s)*9.4,8.6+Math.sin(s)*9.4,0,{rz:s-Math.PI/2,sway:0})}),re(It(2.6,2.6,3.6,10),"#7a5a38",0,8.6,0,{rx:Math.PI/2,sway:0}),...[0,1].map(t=>re(It(.8,.8,13,6),"#9a6632",0,8.6,0,{rz:t*Math.PI/2,sway:0})),re(Vn(5,e,.2),"#6a5848",4,1,5,{sy:.5,sway:0})],crystal:(n,e)=>[0,1,2,3,4].map(t=>{let i=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return re(It(0,s*.62,s*1.5,6),[n.glow,"#a8dce4",n.flower[e]][t%3],Math.cos(i)*t*2,s*3.1,Math.sin(i)*t*2,{rz:-Math.cos(i)*.09*t,rx:Math.sin(i)*.09*t,glow:!0,sway:0})}).concat([0,1,2,3,4].map(t=>{let i=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return re(It(s*.62,s*.5,s*2.4,6),[n.glow,"#a8dce4",n.flower[e]][t%3],Math.cos(i)*t*2,s*1.2,Math.sin(i)*t*2,{rz:-Math.cos(i)*.09*t,rx:Math.sin(i)*.09*t,glow:!0,sway:0,lit:-.14})}),[re(Vn(6.4,e,.22),"#3b3350",0,.6,0,{sy:.4,sway:0})]),burrow:(n,e)=>[re(hs(21,11,e,.1),n.gnd,0,0,0,{sway:0,round:1}),re(mt(8,e,.06),"#0d0b14",0,3,15.5,{sz:.5,sy:.85,sway:0}),...[0,1,2,3,4].map(t=>re(Vn(3,t+e,.2),"#55505e",Math.cos(t*.8-.1)*11,1+Math.sin(t*.8-.1)*7,17,{sway:0})),...ha(n,e,6,14,8,1.8)],voidpool:(n,e)=>[re(It(16,17,.8,20),"#2a2438",0,.5,0,{sway:0}),re(It(13.5,13.5,.9,20),n.glow,0,.8,0,{glow:!0,sway:0}),re(It(8,8,.9,16),"#e0b8ff",1,1,1,{glow:!0,sway:0}),...Array.from({length:9},(t,i)=>{let s=i/9*6.283;return re(Vn(2.6+1.5*ct(i,e),i,.25),"#3a2f5a",Math.cos(s)*16.4,1,Math.sin(s)*16.4,{sway:0})})],thornbush:(n,e)=>[re(mt(8,e,.18),n.shrub[e],0,6,0,{sway:.3,round:1}),re(mt(5.6,e+2,.18),n.shrub[(e+1)%3],7,4,3,{sway:.3}),...Array.from({length:12},(t,i)=>{let s=i*2.4;return re(ff(.95,8+3*ct(i,e),5),n.canopy[(e+i)%3],Math.cos(s)*7,5+i%4*2.2,Math.sin(s)*7,{rz:-Math.cos(s)*1.15,rx:Math.sin(s)*1.15,sway:.3})})],lava:(n,e)=>[re(mt(11,e,.16),"#2a1c20",0,0,0,{sy:.1,sz:.8,sway:0}),...[0,1,2,3,4].map(t=>re(mt(5.2-t*.7,t+e,.22,1),t%2?"#f0a040":n.glow,Math.cos(t*2.1+e)*t*3,1,Math.sin(t*2.1+e)*t*2.2,{sy:.12,sx:1.7,ry:t*.9+e,glow:!0,sway:0}))],spike:(n,e)=>[[4,21,0,0],[2.7,13,6,2],[2.2,10,-5,3]].map(([t,i,s,a],r)=>{let o=new $s(t,i,7,3);return re(o,n.canopy[(e+r)%3],s,i/2,a,{sway:0,rz:(e-1)*.12-s*.02})}).concat([re(Vn(5.5,e,.25),n.canopy[(e+1)%3],0,.4,1,{sy:.4,sway:0})]),rail:(n,e)=>[...[-20,20].flatMap(t=>[re(It(2.3,2.7,16,9),df,t,8,0,{sway:0}),re(mt(2.9,1,0,1),uf,t,16.4,0,{sy:.75,sway:0})]),re(It(1.5,1.5,40,7),uf,0,13,0,{rz:Math.PI/2,sway:0}),re(It(1.2,1.2,40,7),df,0,7.4,0,{rz:Math.PI/2,sway:0}),re(It(.9,.9,12,6),m0,e*8-8,10,0,{rz:.5,sway:0})],shore:(n,e)=>{let t=n.tree==="spire",i=t?["#3b3350","#4a3a48","#2a2438"]:["#8d8a84","#a29d90","#77747c"];return Array.from({length:6},(a,r)=>{let o=3.9+1.7*ct(r,e+2);return re(Vn(o,r+e*6,.15,1),i[(r+e)%3],-17+r*6.9+ct(e,r),2.2,ct(r+3,e)*2.4-1.2,{sy:.95,sx:1.05,ry:r,sway:0,lit:.08*(ct(r,e)-.5)})}).concat(t?[re(mt(2,e,.2,1),n.glow,4,1.2,4.4,{sy:.5,sx:3,glow:!0,sway:0})]:[re(mt(3.4,e,.2,1),n.grass[e],-6+e*7,1.6,-4,{sy:.6,sway:.2}),...ha(n,e,4,4,8,1.7,10-e*9,-5)])}};Ns.bush=(n,e)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([t,i,s,a],r)=>[re(mt(t,e*7+r,.17),n.canopy[(e+r)%3],i,s,a,{sy:.6,sway:.14,round:1}),...fa(r?7:12,t,i,s,a,n.canopy,e*3+r,{flat:.62,size:2.6,sway:.2})]);Ns.crag=(n,e)=>{let t=n.crag||["#8a8678","#5c584e"];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(e===1?1:0).map(([i,s,a,r,o],c)=>re(Vn(i*(.86+.24*ct(c,e)),e*9+c,.26),new ze(t[0]).lerp(new ze(t[1]),(c*.37+e*.2)%1),s,a,r,{sy:o,ry:ct(e,c)*3,rz:(ct(c+4,e)-.5)*.5,sway:0}))};Ns.cobble=(n,e)=>{let t=[],i=new ze(n.gnd).lerp(new ze("#9a958a"),.62);for(let s=0;s<4;s++)for(let a=0;a<4;a++){let r=ct(a+e*5,s),o=ct(s+3,a+e),c=-15+a*10+(s%2?1.6:-1.6)+(r-.5)*1.4,l=-15+s*10+(o-.5)*1.4;t.push(re(mt(5.1+r*.7,a*4+s+e*16,.07,1),i,c,.1,l,{sy:.24,sx:.96+.1*o,sway:0,lit:(r-.5)*.2}))}return t.concat(e===1?[]:ha(n,e,4,1.5,3.4,1.2,e?5:-5,e?-5:5))};Ns.deck=(n,e)=>[-13,13].map(t=>re(It(2,2,40,7),m0,0,.4,t,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(t=>{let i=new rs(3.7,3.7,40.6+ct(t,e)*1.6,8,1);return i.scale(1,1,.36),re(i,[df,uf,"#b48a58","#9a7044"][(t+e*2)%4],-16+t*8,2.5+ct(e,t)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));var pf=["tree","shrub","thicket","grass","fern","flower","mush","rock","reed","lily"],y4=[...Object.keys(Ns),"reed","lily"],_4=Object.keys(pl),v4=new Set(["shroom","root","spire","stalk","crystal","ashen"]),b4=new Set(["tree","bush","thicket","crag","shrub","column","mound","stone","thornbush","web"]),fs=(n,e,t)=>{let i=n*374761393+e*668265263+t*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},mf=n=>{Ci=n?1:0},w4=(n,e,t,i)=>e==="tree"?()=>pl[pl[i]?i:n.tree](n,t):e==="ruin"?()=>Ns.column(n,t):p0[e]?()=>p0[e](n,t):Ns[e]?()=>Ns[e](n,t):null;function g0(n,e,t,{small:i=new Set(["grass","flower","lily"]),tint:s=.1}={}){let a=new Qe,r=new Map,o=[],c=new pt,l=new Dt,h=new q,d=new q,m=new q(0,0,1),x=0,v=0;for(let p of e){let y=((p.v|0)%3+3)%3,b=p.t==="tree"?pl[p.k]?p.k:n.tree:"",M=p.t+"|"+y+"|"+b,g=r.get(M);if(!g){let w=w4(n,p.t,y,b);if(!w)continue;g={kind:p.t,tk:b,v:y,build:w,list:[]},r.set(M,g)}g.list.push(p)}for(let p of r.values()){let y=p.list.length,b=p.build(),M=[[d0(b.filter(g=>!g.glow)),t.solid],[d0(b.filter(g=>g.glow)),t.glow]].filter(g=>g[0]);p.mat=new Float32Array(y*16),p.xy=new Float32Array(y*2),p.col=new Float32Array(y*3),v+=y,p.list.forEach((g,w)=>{let f=fs(g.x|0,g.y|0,7),u=g.sc||.85+fs(g.x|0,g.y|0,3)*.3,_=g.rot===void 0?1+(fs(g.x|0,g.y|0,5)-.5)*2*s:1+(fs(g.x|0,g.y|0,5)-.5)*s;l.setFromAxisAngle(m,g.rot===void 0?f*Math.PI*2:g.rot),h.set(u,u,u),d.set(g.x,g.y,g.z||0),c.compose(d,l,h),p.mat.set(c.elements,w*16),p.xy[w*2]=g.x,p.xy[w*2+1]=g.y,p.col[w*3]=_*(1+(f-.5)*s*.6),p.col[w*3+1]=_,p.col[w*3+2]=_*(1-(f-.5)*s*.6),p.kind==="tree"&&v4.has(p.tk)?o.push({x:g.x,y:g.y,z:30+(g.z||0),col:p.tk==="ashen"?"#ff6a5f":n.glow}):(p.kind==="glowshroom"||p.kind==="crystal"||p.kind==="voidpool"||p.kind==="lava")&&w%2===0&&o.push({x:g.x,y:g.y,z:12,col:n.glow})}),p.list=null,p.ims=M.map(([g,w])=>{let f=new On(g,w,y);return f.castShadow=w===t.solid&&!i.has(p.kind),f.receiveShadow=w===t.solid,b4.has(p.kind)||(f.renderOrder=6),f.frustumCulled=!1,f.count=0,f.setColorAt(0,eo.set("#fff")),x+=y*g.attributes.position.count/3,a.add(f),f})}let S=0;return a.userData.update=p=>{S=0;for(let y of r.values()){let b=y.xy.length/2,[M]=y.ims,g=0,w=M.instanceMatrix.array,f=M.instanceColor.array;for(let u=0;u<b;u++)p(y.xy[u*2],y.xy[u*2+1])&&(w.set(y.mat.subarray(u*16,u*16+16),g*16),f.set(y.col.subarray(u*3,u*3+3),g*3),g++);for(let u of y.ims)u!==M&&(u.instanceMatrix.array.set(w.subarray(0,g*16)),u.instanceColor.array.set(f.subarray(0,g*3))),u.count=g,u.visible=g>0,u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0;S+=g}},a.userData.glows=o,a.userData.count=v,a.userData.tris=x,a.userData.info=()=>({items:v,drawn:S}),a.userData.dispose=()=>{for(let p of r.values())for(let y of p.ims)y.geometry.dispose(),y.dispose()},a}function x0(n,{deck:e=!0}={}){let{map:t,ground:i,MW:s,MH:a,T:r}=n,o=[];if(!i)return o;let c=(d,m)=>d>=0&&m>=0&&d<s&&m<a&&!t[m*s+d],l=(d,m)=>c(d,m)&&i[m*s+d]===3,h=n.deckEW;for(let d=0;d<a;d++)for(let m=0;m<s;m++){if(!c(m,d)||i[d*s+m]===3)continue;let x=i[d*s+m]===4,v=(m+.5)*r,S=(d+.5)*r,p=Math.floor(fs(m,d,31)*3);x&&e&&o.push({t:"deck",x:v,y:S,v:p,sc:r/40,rot:!h||h[d*s+m]?0:Math.PI/2});for(let[y,b,M]of[[0,1,0],[-1,0,Math.PI/2],[0,-1,Math.PI],[1,0,-Math.PI/2]])if(l(m+y,d+b)){let g=x?r/2-1.5:r/2-2.5;o.push({t:x?"rail":"shore",x:v+y*g,y:S+b*g,v:(p+y+2*b+3)%3,sc:r/40,rot:M,dx:y,dy:b})}}return o}function gf(n,e,t=[]){let i=[],{map:s,ground:a,MW:r,MH:o,T:c}=e,l=r*o,h=m=>a&&a[m]===3,d=(m,x)=>t.every(v=>Math.hypot(v.x-m,v.y-x)>v.r);return n.extras.forEach(([m,x],v)=>{let S=m==="reed"||m==="lily",p=0;for(let y=0;y<x*30&&p<x;y++){let b=Math.floor(fs(y,v,r)*l),M=b%r,g=b/r|0;if(s[b])continue;if(S){if(m==="lily"?!h(b):!(h(b)||[b-1,b+1,b-r,b+r].some(u=>u>=0&&u<l&&h(u))))continue}else if(h(b)||a&&(a[b]===2||a[b]===4||a[b]>=5))continue;let w=(M+.2+fs(M,g,v+11)*.6)*c,f=(g+.2+fs(M,g,v+13)*.6)*c;d(w,f)&&(i.push({t:m,x:w,y:f,v:Math.floor(fs(M,g,v)*3)}),p++)}}),i}var cn=(n,e)=>{let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},no=new Float32Array(65536);for(let n=0;n<65536;n++)no[n]=cn(n&255,(n>>8)+911);function jn(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,a=e-i;s=s*s*(3-2*s),a=a*a*(3-2*a);let r=t&255,o=t+1&255,c=(i&255)<<8,l=(i+1&255)<<8,h=no[c+r],d=no[l+r];return(h+(no[c+o]-h)*s)*(1-a)+(d+(no[l+o]-d)*s)*a}function v0(n,e,t){let i=n/t,s=e/t,a=Math.floor(i),r=Math.floor(s),o=9;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=a+l,d=r+c,m=h+.15+.7*cn(h,d)-i,x=d+.15+.7*cn(h+77,d-31)-s,v=m*m+x*x;v<o&&(o=v)}return Math.sqrt(Math.max(0,1-o*.95))}var $t=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Dn=n=>{let e=new ze(n);return[e.r,e.g,e.b]},nn=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],ml={oak:{h:25,lump:24,up:11,rough:2,side:["#6b5238","#8a6a46"],leaf:1,dot:[["shrub",.22],["flower",.12]]},pine:{h:26,lump:20,up:12,rough:3,side:["#4c4a3e","#6a6854"],leaf:1,dot:[["shrub",.2],["fern",.2]]},willow:{h:23,lump:26,up:8,rough:2,side:["#3e3022","#5a4630"],leaf:1,dot:[["reed",.2],["shrub",.14]]},dead:{h:23,lump:30,up:7,rough:7,side:["#4a4654","#6e6a78"],top:["#7a7686","#5c5868"],moss:.25,dot:[["bones",.04],["rock",.14]]},shroom:{h:20,lump:28,up:8,rough:3,side:["#4a3a2a","#6a563c"],top:["#7a7038","#5f6a34"],moss:.5,dot:[["glowshroom",.2],["mush",.16]]},cypress:{h:21,lump:34,up:5,rough:8,side:["#7a7466","#a49c88"],top:["#aaa290","#8a8474"],moss:.45,dot:[["rubble",.16],["ivy",.2]]},maple:{h:25,lump:23,up:11,rough:3,side:["#5c3c26","#8a5a34"],leaf:1,dot:[["leafpile",.16],["shrub",.16]]},root:{h:24,lump:26,up:8,rough:6,side:["#221d30","#3b3350"],top:["#37304a","#274648"],moss:.3,dot:[["crystal",.1],["fern",.12]]},thorn:{h:22,lump:24,up:8,rough:8,side:["#241e34","#3a2f5a"],top:["#45386a","#2e264a"],moss:.2,dot:[["thornbush",.2]]},spire:{h:24,lump:22,up:9,rough:10,side:["#15111e","#2a2438"],top:["#2e273e","#1a1626"],moss:0,dot:[["spike",.16],["lava",.07]]}};function M4(n,e,t=1){let{map:i,MW:s,MH:a,T:r}=n,o=ml[e.tree]||ml.oak,c=(d,m)=>d<0||m<0||d>=s||m>=a||i[m*s+d]?1:0,l=(d,m)=>{let x=d/r-.5,v=m/r-.5,S=Math.floor(x),p=Math.floor(v),y=x-S,b=v-p;return(c(S,p)*(1-y)+c(S+1,p)*y)*(1-b)+(c(S,p+1)*(1-y)+c(S+1,p+1)*y)*b};return{mass:l,height:(d,m,x=l(d,m))=>{if(x<.3)return-3;let v=jn(d*.06,m*.06),S=x+(v-.5)*.1,p=$t(.36,.56,S),y=$t(.44,.72,S);return-3+t*((o.h+3)*p+y*o.up*v0(d,m,o.lump)+(jn(d*.11+40,m*.11)-.5)*o.rough*p+(x>.9?jn(d*.02,m*.02)*5:0))},L:o,k3:t}}var S4=16;function A4(n,e,t,i){let{map:s,ground:a,MW:r,MH:o,T:c}=n,l=t?10:S4,h=r*l,d=o*l,m=document.createElement("canvas");m.width=h,m.height=d;let x=m.getContext("2d"),v=x.createImageData(h,d),S=v.data,p=new Uint8Array(r*o);for(let N=0;N<p.length;N++)p[N]=n.bld&&n.bld[N]?7:s[N]?0:a?a[N]===4?3:a[N]:0;let y=n.chunks.map(N=>({c:N,w:N.canvas.width,h:N.canvas.height,d:N.canvas.getContext("2d").getImageData(0,0,N.canvas.width,N.canvas.height).data,s:N.canvas.width/((N.tx1-N.tx0)*c)})),b=(N,G)=>{let H=N/c,$=G/c;for(let K of y)if(H>=K.c.tx0&&H<K.c.tx1&&$>=K.c.ty0&&$<K.c.ty1){let V=(Math.min(K.h-1,Math.floor((G-K.c.ty0*c)*K.s))*K.w+Math.min(K.w-1,Math.floor((N-K.c.tx0*c)*K.s)))*4;return[K.d[V]/255,K.d[V+1]/255,K.d[V+2]/255]}return[.4,.45,.35]},M={};for(let N=0,G=0;N<p.length;N+=7){if(s[N])continue;let H=p[N],$=M[H]||(M[H]=[0,0,0,0]);if(!($[3]>900))for(let K=0;K<3;K++){let V=b((N%r+.2+.6*cn(N,K))*c,((N/r|0)+.2+.6*cn(K,N))*c);$[0]+=V[0],$[1]+=V[1],$[2]+=V[2],$[3]++}}let g=(N,G)=>{let H=M[N];return H&&H[3]?[H[0]/H[3],H[1]/H[3],H[2]/H[3]]:G},w=g(0,Dn(e.gnd)),f=g(1,nn(Dn(e.gnd),Dn("#8a6a46"),.5)),u=g(2,Dn("#a89a7c")),_=w.map(N=>Math.min(1,N*1.08)),A=nn(w,f,.28),E=w.map(N=>N*.84),T=e.tree==="spire",R=T?Dn("#241a22"):nn(Dn(e.gnd),Dn("#4e3c28"),.6),I=T?Dn("#3a2a30"):nn(f,Dn("#c8b48a"),.45),C=f.map(N=>N*.8),P=nn(f,Dn("#d8c8a0"),.28),F=Dn(e.water.deep).map(N=>N*.7),O=u.map(N=>N*.66),z=new Float32Array(8);for(let N=0;N<d;N++){let G=(N+.5)/l-.5,H=Math.floor(G),$=G-H,K=Math.max(0,H),V=Math.min(o-1,H+1),ie=(N+.5)/l*c;for(let ne=0;ne<h;ne++){let ge=(ne+.5)/l-.5,se=Math.floor(ge),pe=ge-se,Se=Math.max(0,se),B=Math.min(r-1,se+1),D=(ne+.5)/l*c,Z=K*r+Se,X=K*r+B,J=V*r+Se,ee=V*r+B,xe=p[Z],ce=p[X],_e=p[J],Me=p[ee],Ae=xe,he=1,le=xe===3?1:0,W=jn(D*.045,ie*.045),Pe=jn(D*.13+31,ie*.13+9);if(xe!==ce||xe!==_e||xe!==Me){z.fill(0),z[xe]+=(1-pe)*(1-$),z[ce]+=pe*(1-$),z[_e]+=(1-pe)*$,z[Me]+=pe*$,le=z[3];let Fe=-9,Ie=-9;for(let k=0;k<8;k++){if(!z[k])continue;let L=z[k]+(k===3?0:(jn(D*.07+k*37,ie*.07)-.5)*.3);L>Fe?(Ie=Fe,Fe=L,Ae=k):L>Ie&&(Ie=L)}he=Fe-Ie}let ve;if(Ae===0){let Fe=jn(D*.011+5,ie*.011);ve=nn(w,_,$t(.35,.8,W)),ve=nn(ve,E,$t(.52,.85,Fe)*.6),ve=nn(ve,A,$t(.62,.9,Pe)*.7);let Ie=.95+.1*Pe;ve=[ve[0]*Ie,ve[1]*Ie,ve[2]*Ie]}else Ae===1?(ve=nn(f,C,$t(.4,.85,W)*.7),ve=nn(ve,P,$t(.55,.9,Pe)*.7),he<.3&&(ve=nn(ve,C,(1-he/.3)*.45))):Ae===3?ve=le<.62?nn(R,F,$t(.5,.62,le)):F:Ae===2?ve=nn(O,w,$t(.6,.85,W)*.35):ve=b(D,ie);if(Ae!==3&&le>.1){let Fe=$t(.14,.46,le+(Pe-.5)*.12);ve=nn(ve,le>.34?R:I,Fe*.85)}let Oe=s[Z]*(1-pe)*(1-$)+s[X]*pe*(1-$)+s[J]*(1-pe)*$+s[ee]*pe*$,we=1-.36*$t(.04,.45,Oe),tt=(N*h+ne)*4;S[tt]=ve[0]*we*255,S[tt+1]=ve[1]*we*255,S[tt+2]=ve[2]*we*255,S[tt+3]=Ae===0?255:196}}return x.putImageData(v,0,0),m}var E4=640,Za={hill:.2,hollow:.2,water:.2,share:.2,scale:420};function T4(n,e,t,i){let{map:s,ground:a,MW:r,MH:o,T:c}=n,l=n.bld,h=t.k3,d=t.L.h,m=Math.ceil(r*(i?1.5:3)),x=Math.ceil(o*(i?1.5:3)),v=r*c/m,S=o*c/x,p=-Za.water*d*h,y=Za.hill*d*h,b=Za.hollow*d*h,M=p-4*h,g=r*o,w=new Uint8Array(g),f=new Uint8Array(g),u=new Uint8Array(g);for(let N=0;N<g;N++){if(s[N])continue;let G=a?a[N]:0;w[N]=G===3||G===4?1:0,f[N]=G===4?1:0,u[N]=G===2||l&&l[N]?1:0}let _=(N,G,H)=>{let $=G/c-.5,K=H/c-.5,V=Math.floor($),ie=Math.floor(K),ne=$-V,ge=K-ie,se=(pe,Se)=>pe<0||Se<0||pe>=r||Se>=o?0:N[Se*r+pe];return(se(V,ie)*(1-ne)+se(V+1,ie)*ne)*(1-ge)+(se(V,ie+1)*(1-ne)+se(V+1,ie+1)*ne)*ge},A=(N,G,H)=>{let $=G/c|0,K=H/c|0;return $>=0&&K>=0&&$<r&&K<o&&N[K*r+$]===1},E=Za.scale,T=(N,G)=>jn(N/E+13.7,G/E+5.1)*.62+jn(N/(E*.45)+3.3,G/(E*.45)+71.9)*.38,R=[];for(let N=0;N<4e3;N++){let G=Math.floor(cn(N,77)*g);!s[G]&&!w[G]&&R.push(T((G%r+.5)*c,((G/r|0)+.5)*c))}R.sort((N,G)=>N-G);let I=R.length?R[Math.floor(R.length*Za.share)]:.4,C=R.length?R[Math.floor(R.length*(1-Za.share))]:.6,P=(N,G)=>{let H=t.mass(N,G),$=_(w,N,G),K=_(u,N,G),V=T(N,G),ie=y*$t(C-.012,C+.045,V)-b*$t(I+.012,I-.045,V)+(jn(N/95+8,G/95+2)-.5)*1.8*h;ie*=(1-$t(.04,.3,H))*(1-$t(0,.3,$))*(1-$t(.1,.45,K));let ne=0;if($>.12&&(ne=$<.42?(p+.4)*$t(.12,.42,$):$<.58?p+.4-.8*($-.42)/.16:p-.4+(M-p+.4)*$t(.58,.85,$),!A(w,N,G))){let ge=_(f,N,G);ge>.04&&(ne*=1-$t(.04,.3,ge))}return ie+ne},F=new Float32Array((m+1)*(x+1));for(let N=0;N<=x;N++)for(let G=0;G<=m;G++)F[N*(m+1)+G]=P(G*v,N*S);let O=(N,G)=>{let H=Math.max(0,Math.min(m-1e-6,N/v)),$=Math.max(0,Math.min(x-1e-6,G/S)),K=Math.floor(H),V=Math.floor($),ie=H-K,ne=$-V,ge=V*(m+1)+K;return(F[ge]*(1-ie)+F[ge+1]*ie)*(1-ne)+(F[ge+m+1]*(1-ie)+F[ge+m+2]*ie)*ne},z=(N,G)=>A(w,N,G)&&!A(f,N,G);return{z:O,wet:z,stand:(N,G)=>A(f,N,G)?0:z(N,G)?p:O(N,G),water:p,H:F,nx:m,ny:x,sx:v,sy:S,lo:I,hi:C}}function R4(n,e,t,i){let{MW:s,MH:a,T:r}=n,{H:o,nx:c,ny:l,sx:h,sy:d}=e,m=new Float32Array((c+1)*(l+1)*3),x=new Float32Array(m.length),v=new Float32Array((c+1)*(l+1)*2),S=[];for(let M=0;M<=l;M++)for(let g=0;g<=c;g++){let w=M*(c+1)+g,f=o[w],u=(o[M*(c+1)+Math.min(c,g+1)]-o[M*(c+1)+Math.max(0,g-1)])/(2*h),_=(o[Math.min(l,M+1)*(c+1)+g]-o[Math.max(0,M-1)*(c+1)+g])/(2*d),A=3.2,E=Math.hypot(u*A,_*A,1);m.set([g*h,M*d,f],w*3),x.set([-u*A/E,-_*A/E,1/E],w*3),v.set([g/c,1-M/l],w*2)}let p=(M,g)=>t.mass(M*h,g*d)>.92;for(let M=0;M<l;M++)for(let g=0;g<c;g++){if(p(g,M)&&p(g+1,M)&&p(g,M+1)&&p(g+1,M+1))continue;let w=M*(c+1)+g,f=w+c+1,u=f+1,_=w+1;S.push(w,f,_,f,u,_)}let y=new Ct;y.setAttribute("position",new Je(m,3)),y.setAttribute("normal",new Je(x,3)),y.setAttribute("uv",new Je(v,2)),y.setIndex(new Es(S,1)),y.computeBoundingSphere();let b=new lt(y,i);return b.receiveShadow=!0,b.renderOrder=6,b}function C4(n,e,t,i,s){let{MW:a,MH:r,T:o}=n,{mass:c,height:l,L:h}=i,d=t?o/3:o/5,m=Math.round(a*o/d),x=Math.round(r*o/d),v=new Float32Array((m+1)*(x+1)),S=new Float32Array((m+1)*(x+1)),p=new Qe,y=0;for(let u=0;u<=x;u++)for(let _=0;_<=m;_++){let A=_*d,E=u*d,T=c(A,E),R=u*(m+1)+_;S[R]=T,v[R]=l(A,E,T)}let b=h.side.map(Dn),M=e.canopy.map(Dn),g=(h.top||h.side).map(Dn),w=nn(Dn(e.grass[0]),Dn(e.shrub[0]),.5),f=E4/d|0;for(let u=0;u<x;u+=f)for(let _=0;_<m;_+=f){let A=[],E=[],T=[],R=[],I=new Map,C=(O,z)=>{let N=z*(m+1)+O,G=I.get(N);if(G!==void 0)return G;G=A.length/3,I.set(N,G);let H=O*d,$=z*d,K=v[N],V=(v[Math.min(m,O+1)+z*(m+1)]-v[Math.max(0,O-1)+z*(m+1)])/(2*d),ie=(v[O+Math.min(x,z+1)*(m+1)]-v[O+Math.max(0,z-1)*(m+1)])/(2*d),ne=Math.hypot(V,ie,1);A.push(H,$,K),E.push(-V/ne,-ie/ne,1/ne);let ge=Math.max(0,Math.min(1,K/i.k3/(h.h+h.up*.5))),se=1-1/ne,pe=jn(H*.05+9,$*.05),Se=jn(H*.17,$*.17+60),B=v0(H,$,h.lump),D,Z=.5+.5*Math.sin(K/i.k3*.75+pe*5),X=nn(b[0],b[1],Math.min(1,ge*.75+Z*.3));if(h.leaf){let _e=nn(M[cn(Math.floor(H/h.lump),Math.floor($/h.lump))*3|0],M[0],.45);D=nn(X,_e.map(Me=>Me*(.66+.42*B+.16*(Se-.5))),$t(.34,.62,ge+(Se-.5)*.3))}else{let _e=nn(g[0],g[1],$t(.3,.7,pe)).map(Me=>Me*(.76+.3*B+.2*(Se-.5)));D=nn(X,_e,$t(.5,.85,ge-se*.25+.12)),h.moss&&(D=nn(D,w,h.moss*$t(.45,.8,Se*.5+pe*.5+.1-se*.3)*(ge>.3?1:.4)))}let J=(_e,Me)=>v[Math.max(0,Math.min(x,z+Me))*(m+1)+Math.max(0,Math.min(m,O+_e))],ee=(J(-2,0)+J(2,0)+J(0,-2)+J(0,2)+J(-2,-2)+J(2,2)+J(-2,2)+J(2,-2))/8,xe=Math.max(-1,Math.min(1,(ee-K)/(5*i.k3))),ce=(.7+.3*$t(0,.35,ge))*(xe>0?1-.32*xe:1-.08*xe);return T.push(D[0]*ce,D[1]*ce,D[2]*ce),G};for(let O=u;O<Math.min(x,u+f);O++)for(let z=_;z<Math.min(m,_+f);z++){let N=O*(m+1)+z;if(S[N]<.3&&S[N+1]<.3&&S[N+m+1]<.3&&S[N+m+2]<.3)continue;let G=C(z,O),H=C(z+1,O),$=C(z+1,O+1),K=C(z,O+1);R.push(G,$,H,G,K,$),y++}if(!R.length)continue;let P=new Ct;P.setAttribute("position",new Je(A,3)),P.setAttribute("normal",new Je(E,3)),P.setAttribute("color",new Je(T,3)),P.setIndex(new Es(R,1)),P.computeBoundingSphere(),P.boundingSphere.radius+=60;let F=new lt(P,s);F.castShadow=!0,F.receiveShadow=!0,p.add(F)}return p.userData.quads=y,p.userData.dispose=()=>p.children.forEach(u=>u.geometry.dispose()),p}function I4(n){let{map:e,ground:t,isle:i,MW:s,MH:a,T:r}=n;if(!i)return null;let o=document.createElement("canvas");o.width=s,o.height=a;let c=o.getContext("2d"),l=c.createImageData(s,a);for(let v=0;v<s*a;v++){let S=!i[v]&&t[v]!==2&&t[v]!==4&&t[v]!==3;l.data[v*4]=78,l.data[v*4+1]=142,l.data[v*4+2]=172,l.data[v*4+3]=S||e[v]?255:0}c.putImageData(l,0,0);let h=new li(o);h.magFilter=h.minFilter=Ht,h.generateMipmaps=!1,h.colorSpace=vn;let d=new kt({map:h,transparent:!0,opacity:0,depthWrite:!1}),m=new zn(s*r,a*r).scale(1,-1,1),x=new lt(m,d);return x.position.set(s*r/2,a*r/2,1.4),x.visible=!1,x.receiveShadow=!0,x.userData.set=v=>{x.visible=v>.02,d.opacity=.62*v,x.position.z=.8+1.2*v},x.userData.dispose=()=>{h.dispose(),d.dispose(),m.dispose()},x}function L4(n,e,t,i){let{map:s,MW:a,MH:r,T:o}=n,c=n.ground||[],l=[],h=(f,u)=>f>=0&&u>=0&&f<a&&u<r&&!s[u*a+f],d=(f,u)=>h(f,u)?c[u*a+f]||0:-1,m=n.avoid||[],x=(f,u)=>m.every(_=>Math.hypot(_.x-f,_.y-u)>_.r*.8),v=i.field,S=v?v.water:0,p=v?v.z:()=>0,y=(f,u)=>{let _=i.height(f,u);return _>1?_-1.5:p(f,u)},b=(f,u,_,A,E)=>l.push(Object.assign({t:f,x:u,y:_,v:A,z:f==="lily"?S+.3:f==="reed"?Math.max(p(u,_),S-2.5):y(u,_)},E)),M=e.trees||[[e.tree,1]],g=M.reduce((f,u)=>f+u[1],0),w=(f,u)=>{let _=(jn(f/260+31,u/260+7)*.7+cn(f|0,u|0)*.3)*g*.999;for(let[A,E]of M)if((_-=E)<0)return A;return M[0][0]};for(let f of n.props)f.t!=="lamp"&&b(f.t,f.x,f.y,f.v,f.t==="tree"?{k:w(f.x,f.y)}:void 0);for(let f of gf(e,n,m))b(f.t,f.x,f.y,f.v);for(let f of x0(n))f.t==="shore"&&(f.z=Math.max(S-.4,p(f.x,f.y))),l.push(f);for(let f=0;f<r;f++)for(let u=0;u<a;u++){let _=cn(u*7,f*13),A=cn(f*5+3,u*11),E=u*o,T=f*o,R=A*3|0;if(s[f*a+u]){if(i.L.leaf&&_<(t?.12:.86)&&b("bush",E+o*(.3+.4*A),T+o*(.3+.4*cn(u,f+9)),R,{sc:.8+.45*A}),!i.L.leaf&&_<(t?.1:.5)&&b("crag",E+o*(.3+.4*A),T+o*(.3+.4*cn(u,f+9)),R,{sc:.7+.6*cn(u+5,f)}),t&&_>.5||!(h(u+1,f)||h(u-1,f)||h(u,f+1)||h(u,f-1)))continue;let C=_;for(let[P,F]of i.L.dot){if(C<F){b(P,E+o*(.3+.4*A),T+o*(.3+.4*cn(u,f)),R,{sc:.7+.4*A});break}C-=F}continue}let I=c[f*a+u]||0;if(I===0){if(t)continue;let C=1+(_*3|0);for(let P=0;P<C;P++){let F=cn(u*31+P,f*17-P),O=cn(f*29+P,u*19+P);jn((E+F*o)*.011+5,(T+O*o)*.011)<.34&&P||b("grass",E+F*o,T+O*o,(F*97|0)%3,{sc:.5+.45*O})}A>.965&&b("flower",E+o*.5,T+o*.4,R,{sc:.8}),_<.008&&x(E,T)&&b("log",E+o/2,T+o/2,R)}else if(I===1){if(t)continue;_<.3&&b("rock",E+o*(.15+.7*A),T+o*(.15+.7*cn(u+3,f)),R,{sc:.14+.16*A});for(let[C,P]of[[1,0],[-1,0],[0,1],[0,-1]])d(u+C,f+P)===0&&cn(u*3+C,f*3+P)<.7&&b("grass",E+o*(.5+C*.47+(P?cn(u,f+C)-.5:0)),T+o*(.5+P*.47+(C?cn(f,u+P)-.5:0)),R,{sc:.55+.3*A})}else I===2&&b("cobble",E+o/2,T+o/2,R,{sc:o/40,rot:(_*4|0)*Math.PI/2})}return N4(l,e)}var y0={oak:22,pine:18,willow:24,dead:17,shroom:24,cypress:12,maple:22,root:22,thorn:16,spire:15,birch:14,bloom:20,poplar:11,sapling:10,fir:14,twist:20,mangrove:21,stalk:13,crystal:15,ashen:15},P4={shrub:11,bush:12,thicket:15,crag:12,rock:7,thornbush:10,stone:8,stump:8,mound:12,flowerbed:9,fernbed:12,leafpile:10,column:9,rubble:9,ivy:8,glowshroom:6,crystal:7,burrow:10,voidpool:13,lava:13,spike:7,bones:7,web:9,gear:7,mush:5,fern:6,flower:5,grass:4,ruin:12},_0=new Set(["deck","rail","shore","cobble","log","reed","lily"]),D4=new Set(["grass","fern","flower","mush"]),to={tree:.8,bush:.85,small:.9,under:.6};function N4(n,e){let i=new Map,s=[],a=l=>l.t==="tree"?(y0[l.k]||y0[e.tree]||20)*(l.sc||1):(P4[l.t]||7)*(l.sc&&l.t!=="grass"?Math.max(.6,l.sc):1),r=l=>l.t==="tree"?0:D4.has(l.t)?2:1,o=n.filter(l=>!_0.has(l.t)).map(l=>({p:l,r:a(l),k:r(l)})).sort((l,h)=>l.k-h.k||h.r-l.r),c=(l,h,d)=>{let m=Math.floor((l-90)/48),x=Math.floor((l+90)/48),v=Math.floor((h-90)/48),S=Math.floor((h+90)/48);for(let p=m;p<=x;p++)for(let y=v;y<=S;y++){let b=i.get(p+","+y);if(b){for(let M of b)if(d(M))return!0}}return!1};for(let l of o){let{p:h,r:d,k:m}=l,x=h.x,v=h.y;if(c(x,v,b=>{let M=Math.hypot(b.p.x-x,b.p.y-v);return m===0?b.k===0&&M<(d+b.r)*to.tree:m===1?M<(b.k===0?b.r*to.under+d*.5:(d+b.r)*to.bush):M<(b.k===0?b.r*to.under:b.k===1?(d+b.r)*to.small:(d+b.r)*.5)}))continue;l.x=x;let p=Math.floor(x/48)+","+Math.floor(v/48),y=i.get(p);y||i.set(p,y=[]),y.push(l),s.push(h)}for(let l of n)_0.has(l.t)&&s.push(l);return s}function b0(n,e,t=!1,i=!1){n.bld&&n.bld.some(f=>f)&&(n=Object.assign({},n,{map:n.map.map((f,u)=>f&&!n.bld[u]?1:0)}));let{MW:s,MH:a,T:r}=n,o=new Qe,c=M4(n,e,i?.66:1);mf(t),c.field=T4(n,e,c,t),Object.assign(on,{z:c.field.z,stand:c.field.stand,water:c.field.water,wet:c.field.wet});let l=new li(A4(n,e,t,c));l.magFilter=Ht,l.minFilter=Ei,l.anisotropy=4,l.colorSpace=vn;let h=ca(new kt({map:l}),{ground:!0}),d=R4(n,c.field,c,h),m=d.geometry;o.add(d);let x=new Zt({color:new ze((ml[e.tree]||ml.oak).side[0]).multiplyScalar(.34)}),v=new zn(s*r*3,a*r*3).scale(1,-1,1);new lt(v,x).position.set(s*r/2,a*r/2,c.field.water*2-8);let p=ca(new kt({vertexColors:!0}),{fade:!0,grain:!0}),y=C4(n,e,t,c,p);o.add(y);let b=ca(new kt({vertexColors:!0}),{sway:!0,fade:!0}),M=ca(new Zt({vertexColors:!0}),{sway:!0,fade:!0,lit:!1}),g=g0(Object.assign({},e,{crag:c.L.top||c.L.side}),L4(n,e,t,c),{solid:b,glow:M},{small:new Set(["grass","flower","lily","cobble","deck"])});o.add(g),mf(!1);let w=I4(n);return w&&o.add(w),o.userData.tide=f=>{w&&w.userData.set(f)},o.userData.pixel=!!i,o.userData.light=!!t,o.userData.blocks=g.userData.count+y.userData.quads,o.userData.glows=g.userData.glows,o.userData.info=g.userData.info,o.userData.update=g.userData.update,o.userData.ground=c.field,o.userData.dispose=()=>{on.z===c.field.z&&Object.assign(on,{z:()=>0,stand:()=>0,water:0,wet:()=>!1}),y.userData.dispose(),g.userData.dispose(),w&&w.userData.dispose();for(let f of[m,h,l,v,x,p,b,M])f.dispose()},o}var U4="varying vec2 vW;void main(){vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",F4=`uniform vec3 deep,shallow,foam,hi;uniform float t,light,glow,px,wind,rain,snow;uniform vec2 size;uniform sampler2D field;uniform vec4 wade[8];varying vec2 vW;
${hf}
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
  // anyone wading: a collar of foam round the body and rings spreading from it, bigger while it moves and just after it lands
  for(int k=0;k<8;k++){vec4 q=wade[k];if(q.z<=0.)continue;float dd=length(vW-q.xy);if(dd>60.)continue;
    c=mix(c,foam,smoothstep(2.2,0.,abs(dd-8.5-sin(t*5.+q.x)*.8))*.55*min(1.,q.z));
    for(int j=0;j<2;j++){float ph=fract(t*(.9+.4*q.z)+float(j)*.5+q.x*.013),r=9.+ph*(22.+18.*q.w);c=mix(c,foam,smoothstep(1.8,0.,abs(dd-r))*(1.-ph)*.5*min(1.,q.z+q.w));}}
  // ice creeping in from the shore in snow
  c=mix(c,vec3(.8,.89,.95),snow*(1.-glow)*(1.-smoothstep(.05,.2+.1*n,e))*.7);
  gl_FragColor=vec4(c*mix(light,1.,glow),.34);
}`;function k4(n){let{map:e,ground:t,MW:i,MH:s}=n,a=new Uint8Array(i*s);for(let r=0;r<a.length;r++)a[r]=!e[r]&&t&&(t[r]===3||t[r]===4)?255:0;return a}function w0(n,e,t){let{map:i,ground:s,MW:a,MH:r,T:o}=n;if(!s)return null;let c=k4(n),l=[],h=.8,d=(b,M)=>b>=0&&M>=0&&b<a&&M<r&&c[M*a+b]>0;for(let b=0;b<r;b++)for(let M=0;M<a;M++){let g=!1;for(let A=-1;A<=1&&!g;A++)for(let E=-1;E<=1;E++)if(d(M+E,b+A)){g=!0;break}if(!g)continue;let w=M*o,f=w+o,u=b*o,_=u+o;l.push(w,u,h,f,_,h,f,u,h,w,u,h,w,_,h,f,_,h)}if(!l.length)return null;let m=new Ct;m.setAttribute("position",new Je(l,3));let x=new ki(c,a,r,aa,fn);x.minFilter=x.magFilter=Ht,x.wrapS=x.wrapT=ri,x.unpackAlignment=1,x.needsUpdate=!0;let v=b=>new q(...new ze(b).toArray()),S=e.tree==="spire",p=new jt({vertexShader:U4,fragmentShader:F4,uniforms:{deep:new Ot(v(e.water.deep)),shallow:new Ot(v(e.water.shallow)),foam:new Ot(v(e.water.foam)),hi:new Ot(v(e.water.hi)),t:new Ot(0),light:new Ot(1),glow:new Ot(S?1:0),wade:Kt.wade,px:new Ot(t||0),size:new Ot(new nt(a*o,r*o)),field:new Ot(x),wind:Kt.wind,rain:Kt.rain,snow:Kt.snow}}),y=new lt(m,p);return y.frustumCulled=!1,y.receiveShadow=!1,y.renderOrder=6,y.userData.update=(b,M,g)=>{y.position.z=on.water<0?on.water-.8:0,p.uniforms.t.value=b,p.uniforms.light.value=M,p.uniforms.px.value=g?0:t||0},y.userData.dispose=()=>{m.dispose(),p.dispose(),x.dispose()},y}var O4=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;
void main(){vC=color;vA=alpha;vS=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}`,z4=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`,S0={butterflies:{n:26,cols:["#f0e070","#f08ab0","#e8e4d0","#6aa8c8"],size:[2,3],glow:!1,z:[8,40],move:"flutter"},pollen:{n:120,cols:["#fff6c0","#f0e070"],size:[1,2],glow:!0,z:[4,70],move:"drift",alpha:.55},fireflies:{n:70,cols:["#f0e070","#a8d060"],size:[2,3],glow:!0,z:[4,32],move:"blink",night:!0},dust:{n:90,cols:["#a89a7c","#c8c4b0"],size:[1,2],glow:!1,z:[2,50],move:"drift",alpha:.5},spores:{n:130,cols:["#90e040","#a8d060","#c080ff"],size:[1,3],glow:!0,z:[0,80],move:"rise",alpha:.7},leaves:{n:46,cols:["#2f7a3f","#4f8a3f","#5a9a48"],size:[2,3],glow:!1,z:[0,90],move:"fall"},autumn:{n:80,cols:["#c88a30","#a8682a","#e8463f","#f0a040"],size:[2,3],glow:!1,z:[0,90],move:"fall"},mist:{n:34,cols:["#a8dce4","#e8e4d0"],size:[14,22],glow:!1,z:[0,10],move:"drift",alpha:.13},ash:{n:150,cols:["#6a6574","#8a8678","#c080ff"],size:[1,2],glow:!1,z:[0,90],move:"fall",alpha:.75},embers:{n:150,cols:["#e8463f","#ff6a5f","#f0a040"],size:[1,3],glow:!0,z:[0,90],move:"rise"}},xf=900,ds=(n,e)=>n+Math.random()*(e-n);function M0(n,e){let t=new Ct;t.setAttribute("position",new Je(new Float32Array(n*3),3)),t.setAttribute("color",new Je(new Float32Array(n*3),3)),t.setAttribute("size",new Je(new Float32Array(n),1)),t.setAttribute("alpha",new Je(new Float32Array(n),1));let i=new jt({vertexShader:O4,fragmentShader:z4,transparent:!0,depthWrite:!1,blending:di,blendEquation:An,blendSrc:ei,blendDst:e?Xn:Ai,blendSrcAlpha:ui,blendDstAlpha:Xn}),s=new Ks(t,i);return s.frustumCulled=!1,s.renderOrder=3,s}function A0(n){let e=M0(xf+260,!1),t=M0(xf+260,!0);n.add(e,t);let i=new ze,s=null,a=[],r=[],o=(c,l,h,d,m,x,v,S)=>{let p=c.geometry.attributes;p.position.array.set([h,d,m],l*3),i.set(x),p.color.array.set([i.r,i.g,i.b],l*3),p.size.array[l]=v,p.alpha.array[l]=S};return{setWeather(c){s=S0[c]||null,a=[]},burst(c,l,h,d,{n:m=14,power:x=1,dir:v,up:S=60,life:p=.45,size:y=2,glow:b=!0,grav:M=220}={}){for(let g=0;g<m*x&&r.length<xf;g++){let w=v===void 0?ds(0,Math.PI*2):v+ds(-.9,.9),f=ds(40,150)*x;r.push({x:c,y:l,z:h,fl:Math.min(h,on.wet(c,l)?on.water:on.stand(c,l)),vx:Math.cos(w)*f,vy:Math.sin(w)*f*.7,vz:ds(S*.4,S)*x,t:p*ds(.6,1.2),m:p,c:Array.isArray(d)?d[g%d.length]:d,s:Math.round(ds(y*.6,y+.5)),g:b,grav:M})}},update(c,l){let h=l.vw,d=l.vh,m=l.cx,x=l.cy,v=l.time,S=l.night||0,p=l.reduced,y=0,b=0;if(s){let M=s,g=Math.min(260,Math.round(M.n*(p?.35:1)*Math.min(1.6,h*d/(820*470))));for(;a.length<g;)a.push({ox:Math.random(),oy:Math.random(),z:ds(M.z[0],M.z[1]),ph:Math.random()*6.28,s:Math.round(ds(M.size[0],M.size[1])),c:M.cols[Math.random()*M.cols.length|0],sp:ds(.6,1.4)});for(let w=0;w<g;w++){let f=a[w],u=p?.25:1,_=0,A=0,E=0,T=M.alpha||1;M.move==="flutter"?(_=Math.sin(v*.7*f.sp+f.ph)*60,A=Math.cos(v*.5*f.sp+f.ph)*40,E=Math.sin(v*6+f.ph)*4):M.move==="drift"?(f.ox+=c*.006*f.sp*u,A=Math.sin(v*.3+f.ph)*12,E=Math.sin(v*.8+f.ph)*3):M.move==="blink"?(_=Math.sin(v*.4+f.ph)*30,A=Math.cos(v*.33+f.ph)*24,T=Math.max(0,Math.sin(v*2*f.sp+f.ph))*(M.night?.25+S:1)):M.move==="rise"?(f.z+=c*14*f.sp*u,f.z>M.z[1]&&(f.z=M.z[0],f.ox=Math.random(),f.oy=Math.random()),_=Math.sin(v+f.ph)*6,T*=Math.min(1,(M.z[1]-f.z)/20)):M.move==="fall"&&(f.z-=c*22*f.sp*u,f.ox+=c*.01*u,f.z<M.z[0]&&(f.z=M.z[1],f.ox=Math.random(),f.oy=Math.random()),_=Math.sin(v*1.5+f.ph)*10);let R=m-h/2+((f.ox*h+_)%h+h)%h,I=x-d/2+((f.oy*(d+120)+A)%(d+120)+d+120)%(d+120);M.glow?o(t,b++,R,I,f.z+E,f.c,f.s,T):o(e,y++,R,I,f.z+E,f.c,f.s,T)}}r=r.filter(M=>(M.t-=c)>0);for(let M of r){M.x+=M.vx*c,M.y+=M.vy*c,M.z+=M.vz*c,M.vz-=M.grav*c,M.z<(M.fl||0)&&(M.z=M.fl||0,M.vz*=-.3,M.vx*=.6,M.vy*=.6);let g=Math.min(1,M.t/M.m*1.5);M.g?o(t,b++,M.x,M.y,M.z,M.c,M.s,g):o(e,y++,M.x,M.y,M.z,M.c,M.s,g)}for(let[M,g]of[[e,y],[t,b]]){let w=M.geometry;w.setDrawRange(0,g);for(let f of["position","color","size","alpha"])w.attributes[f].needsUpdate=!0}},counts:()=>({weather:a.length,bursts:r.length}),dispose(){for(let c of[e,t])c.geometry.dispose(),c.material.dispose()}}}var E0={transparent:!0,depthWrite:!1,blending:di,blendEquation:An,blendSrc:ei,blendDst:Xn,blendSrcAlpha:ui,blendDstAlpha:Xn},B4="attribute vec3 color;attribute float size;varying vec3 vC;void main(){vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}",G4="varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=r<.3?.9:r<.6?.45:.18;gl_FragColor=vec4(mix(vec3(1.),vC,smoothstep(.0,.35,r)),a);}",V4="attribute vec2 st;varying vec2 vSt;void main(){vSt=st;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",H4=`uniform vec3 col;uniform float t,power;varying vec2 vSt;
void main(){float w=abs(vSt.y),flick=.85+.15*sin(vSt.x*40.-t*50.);
  float core=step(w,.18),mid=step(w,.5),edge=step(w,1.);
  vec3 c=mix(col,vec3(1.),core);float a=(core*.9+mid*.35+edge*.15)*flick*power*smoothstep(0.,.04,vSt.x)*(1.-smoothstep(.92,1.,vSt.x));
  if(a<.02)discard;gl_FragColor=vec4(c,a);}`,gl=160,W4=6;function T0(n,e){let t=new Ct;t.setAttribute("position",new Je(new Float32Array(gl*3),3)),t.setAttribute("color",new Je(new Float32Array(gl*3),3)),t.setAttribute("size",new Je(new Float32Array(gl),1));let i=new Ks(t,new jt(Object.assign({vertexShader:B4,fragmentShader:G4},E0)));i.frustumCulled=!1,i.renderOrder=4,n.add(i);let s=[];for(let c=0;c<W4;c++){let l=new Ct;l.setAttribute("position",new Je(new Float32Array(18),3)),l.setAttribute("st",new Je([0,-1,1,1,1,-1,0,-1,0,1,1,1],2));let h=new lt(l,new jt(Object.assign({vertexShader:V4,fragmentShader:H4,side:2,uniforms:{col:new Ot(new q(1,1,1)),t:new Ot(0),power:new Ot(1)}},E0)));h.frustumCulled=!1,h.renderOrder=5,h.visible=!1,n.add(h),s.push(h)}let a=new ze,r=[],o=c=>typeof c=="string"&&c[0]!=="#"&&c.indexOf(",")>0&&!c.startsWith("rgb")?"rgb("+c+")":c;return{update(c,l){let h=l.time||0,d=t.attributes,m=0;for(let S of l.shots||[]){if(m>=gl)break;a.set(o(S.col||"255,200,120")),d.position.array.set([S.x,S.y,S.z||18],m*3),d.color.array.set([a.r,a.g,a.b],m*3),d.size.array[m]=S.big?26:13,m++}t.setDrawRange(0,m),d.position.needsUpdate=d.color.needsUpdate=d.size.needsUpdate=!0;let x=l.beams||[];s.forEach((S,p)=>{let y=x[p];if(S.visible=!!y,!y)return;let b=y.z||24,M=Math.cos(y.a),g=Math.sin(y.a),w=y.full?16:11,f=-g*w,u=M*w,_=y.x+M*y.len,A=y.y+g*y.len;S.geometry.attributes.position.array.set([y.x+f,y.y+u,b,_-f,A-u,b,_+f,A+u,b,y.x+f,y.y+u,b,y.x-f,y.y-u,b,_-f,A-u,b]),S.geometry.attributes.st.array.set([0,1,1,-1,1,1,0,1,0,-1,1,-1]),S.geometry.attributes.st.needsUpdate=!0,S.geometry.attributes.position.needsUpdate=!0;let T=S.material.uniforms;a.set(o(y.col||"170,255,210")),T.col.value.set(a.r,a.g,a.b),T.t.value=h,T.power.value=y.full?1:.8,Math.random()<.5&&e&&e.burst(_,A,b,[o(y.col||"170,255,210"),"#fff6c0"],{n:2,power:.6,up:40,life:.3,size:2})});for(let S of l.hits||[]){let p=o(S.col||"255,220,150"),y=S.power||1;e&&e.burst(S.x,S.y,S.z||22,[p,"#fff6c0"],{n:S.k==="bossdie"?60:S.k==="gib"?20:10,power:Math.min(2,y),up:S.k==="bossdie"?160:70,life:S.k==="bossdie"?1:.4,size:S.k==="bossdie"?3:2}),r.push({x:S.x,y:S.y,z:30,col:p,r:S.k==="bossdie"?320:120,i:S.k==="bossdie"?2:.7,t:S.k==="bossdie"?.6:.14,m:S.k==="bossdie"?.6:.14})}r=r.filter(S=>(S.t-=c)>0);let v=r.map(S=>({x:S.x,y:S.y,z:S.z,col:S.col,r:S.r,i:S.i*S.t/S.m}));for(let S of x)v.push({x:S.x+Math.cos(S.a)*S.len*.5,y:S.y+Math.sin(S.a)*S.len*.5,z:30,col:o(S.col||"170,255,210"),r:Math.max(140,S.len*.6),i:S.full?1.4:.9});return v},dispose(){t.dispose(),i.material.dispose(),s.forEach(c=>{c.geometry.dispose(),c.material.dispose()})}}}var X4=["n","grade","sat","lift","ink","sun","sky","gnd","tree","trees","canopy","trunk","shrub","grass","flower","extras","water","weather","glow"],Ka=[{n:"Sunrise Hollow",grade:[1.025,1,.96],sat:1.05,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#f8f4e4",gnd:"#c8c4b0",tree:"oak",trees:[["oak",4],["birch",2],["bloom",2],["poplar",2],["maple",2],["sapling",1]],canopy:["#1f3e2a","#2a5f38","#2f7a3f"],trunk:"#4a3524",shrub:["#3e6a48","#2f6a60","#20504c"],grass:["#a8d060","#90e040","#e8c95c"],flower:["#f0e070","#f08ab0","#e8e4d0"],extras:[["stone",14],["flowerbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"butterflies",glow:"#fff6c0"},{n:"Noonshade Thicket",grade:[1,1.015,.97],sat:1.03,lift:[0,0,0],ink:"#1a1626",sun:"#f8f4e4",sky:"#f8f4e4",gnd:"#9c8e70",tree:"pine",trees:[["pine",4],["fir",3],["oak",2],["birch",2],["twist",1],["sapling",1]],canopy:["#1f3e2a","#20504c","#2a5f38"],trunk:"#5c4c3c",shrub:["#3e6a48","#2f6a60","#7a7038"],grass:["#a8d060","#e8c95c","#90e040"],flower:["#f0e070","#f0a040","#f8f4e4"],extras:[["stump",20],["fernbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f8f4e4",hi:"#a8dce4"},weather:"pollen",glow:"#fff6c0"},{n:"Duskwater Fen",grade:[1.04,.965,.93],sat:.95,lift:[.02,0,0],ink:"#2a2438",sun:"#e8c95c",sky:"#70c0a8",gnd:"#3e6a48",tree:"willow",trees:[["willow",4],["mangrove",3],["cypress",2],["dead",1],["poplar",2]],canopy:["#5a9a48","#4f8a3f","#7a7038"],trunk:"#4a3524",shrub:["#20504c","#1f3e2a","#2c4470"],grass:["#a8d060","#70c0a8","#e8c95c"],flower:["#9a7ad8","#70c0a8","#f0e070"],extras:[["reed",90],["lily",60],["stump",10]],water:{deep:"#20504c",shallow:"#2f6a60",foam:"#70c0a8",hi:"#a8dce4"},weather:"fireflies",glow:"#f0e070"},{n:"Webbed Barrow",grade:[.95,.975,1.04],sat:.72,lift:[0,0,.02],ink:"#0d0b14",sun:"#a8dce4",sky:"#8a8678",gnd:"#4e4a5a",tree:"dead",trees:[["dead",4],["twist",3],["thorn",2],["root",1],["birch",1]],canopy:["#5c4c3c","#4a3524","#6a6574"],trunk:"#4a3524",shrub:["#6a6574","#5c4c3c","#4e4a5a"],grass:["#9c8e70","#a89a7c","#8a8678"],flower:["#9a7ad8","#e8e4d0","#a8dce4"],extras:[["stone",40],["mound",18],["web",22],["bones",16]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#c8c4b0",hi:"#6aa8c8"},weather:"dust",glow:"#a8dce4"},{n:"Sporefall Marsh",grade:[1,1.03,.93],sat:1,lift:[0,.01,0],ink:"#1a1626",sun:"#a8d060",sky:"#c8c4b0",gnd:"#7a7038",tree:"shroom",trees:[["shroom",4],["stalk",3],["willow",2],["mangrove",2],["dead",1]],canopy:["#9a7ad8","#c25a66","#f0a040"],trunk:"#e8e4d0",shrub:["#7a7038","#6a4c9a","#8a7650"],grass:["#90e040","#a8d060","#70e0c0"],flower:["#90e040","#c080ff","#f0a040"],extras:[["glowshroom",70],["reed",40]],water:{deep:"#5c4c3c",shallow:"#7a7038",foam:"#90e040",hi:"#a8d060"},weather:"spores",glow:"#90e040"},{n:"Ruined Vale",grade:[1.01,.995,.97],sat:.88,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#e8e4d0",gnd:"#8a8678",tree:"cypress",trees:[["cypress",4],["poplar",2],["oak",2],["pine",2],["twist",2],["bloom",1]],canopy:["#1f3e2a","#2a5f38","#20504c"],trunk:"#4a3524",shrub:["#3e6a48","#2f6a60","#7a7038"],grass:["#a8d060","#e8c95c","#c8c4b0"],flower:["#e8e4d0","#f08ab0","#f0e070"],extras:[["column",34],["rubble",40],["ivy",20]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"leaves",glow:"#fff6c0"},{n:"Rustleaf Woods",grade:[1.05,.99,.92],sat:1.02,lift:[.01,0,0],ink:"#2a211a",sun:"#f2c9a0",sky:"#f0e070",gnd:"#a8682a",tree:"maple",trees:[["maple",4],["oak",2],["birch",2],["poplar",2],["bloom",1],["sapling",1]],canopy:["#a8302a","#c88a30","#f0a040"],trunk:"#e8e4d0",shrub:["#7a4a34","#a8682a","#5c4c3c"],grass:["#e8c95c","#a8d060","#9c8e70"],flower:["#e8463f","#f0a040","#f0e070"],extras:[["leafpile",50],["gear",16],["stump",14]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f0e070",hi:"#a8dce4"},weather:"autumn",glow:"#f0a040"},{n:"Midnight Warrens",grade:[.92,.96,1.08],sat:.85,lift:[0,0,.03],ink:"#0d0b14",sun:"#6aa8c8",sky:"#2c4470",gnd:"#2a2438",tree:"root",trees:[["root",4],["crystal",3],["stalk",2],["dead",1],["twist",1]],canopy:["#2c4470","#3d7486","#20504c"],trunk:"#2a211a",shrub:["#1c2a4a","#20504c","#2c2448"],grass:["#3a8a7a","#70c0a8","#4a879a"],flower:["#70c0a8","#6aa8c8","#9a7ad8"],extras:[["crystal",46],["burrow",16],["stone",18]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#a8dce4",hi:"#6aa8c8"},weather:"mist",glow:"#70c0a8"},{n:"Blightmoor",grade:[1,.94,1.05],sat:.9,lift:[.01,0,.02],ink:"#0d0b14",sun:"#9a7ad8",sky:"#6a4c9a",gnd:"#3a2f5a",tree:"thorn",trees:[["thorn",4],["dead",2],["twist",2],["ashen",2],["root",1]],canopy:["#6a4c9a","#9a7ad8","#4c3a70"],trunk:"#2a2438",shrub:["#2c2448","#3a1418","#2a2438"],grass:["#8a8678","#9a7ad8","#6a6574"],flower:["#c080ff","#ff70a0","#70e0c0"],extras:[["voidpool",22],["thornbush",40],["bones",14]],water:{deep:"#2c2448",shallow:"#3a2f5a",foam:"#c080ff",hi:"#9a7ad8"},weather:"ash",glow:"#c080ff"},{n:"The Last Night",grade:[1.03,.92,.92],sat:.78,lift:[.03,0,0],ink:"#0d0b14",sun:"#ff6a5f",sky:"#3a1418",gnd:"#1a1626",tree:"spire",trees:[["spire",4],["ashen",3],["thorn",2],["dead",1],["crystal",1]],canopy:["#1a1626","#2a2438","#3b3350"],trunk:"#0d0b14",shrub:["#3a1418","#6e1219","#2a2438"],grass:["#6a6574","#8a8678","#a8302a"],flower:["#e8463f","#ff6a5f","#f0a040"],extras:[["lava",34],["spike",30],["bones",16]],water:{deep:"#3a1418",shallow:"#a8302a",foam:"#f0a040",hi:"#ff6a5f"},weather:"embers",glow:"#e8463f"}];function yf(n,e,t){return e?Ka[[0,1,2,3,6,8][t]??0]:Ka[Math.max(0,Math.min(9,(n||1)-1))]}var Lt=Math.PI/2,j4=new q(0,1,0),R0=new q(0,0,1),C0=new Dt,$a=(n,e,t,i)=>n.setFromAxisAngle(R0,e).multiply(C0.setFromAxisAngle(j4,-(Lt+t))).multiply(C0.setFromAxisAngle(R0,i)),q4=["tw","ln","dz","fx","rx","lx","hy","sp"],ua=n=>[...n.R||[-.2,-1.2,0],...n.L||[.2,-1.2,0],...n.W||n.R||[0,0,0],...q4.map(e=>n[e]||0)].map(e=>e||0),gt=(n,e,t,i,s={})=>({gait:n,wind:ua(e),hit:ua(t),end:ua(i),cast:ua(s.cast||{R:[-.45,1.05,0],L:[.45,1.05,0],ln:-.1,dz:1}),hold:s.hold?ua(s.hold):null,two:[e.two,t.two,i.two],twoCast:(s.cast||{}).two,twoHold:s.hold?s.hold.two:e.two,aim:!!(e.W||t.W),spin:s.spin||0,swap:!!s.swap,throws:!!s.throws}),_f={R:[-.2,1.15,0],W:[0,Lt,0],L:[.55,1.05,0],ln:-.1,dz:1},D0={Necromancer:gt("glide",{R:[-.55,.6,0],W:[-.1,1.95,0],L:[.75,.2,0],ln:-.1},{R:[.1,.15,0],W:[.05,.6,0],L:[.15,.3,0],lx:3,ln:.18,fx:2},{R:[.05,-.05,0],W:[0,.95,0],L:[.35,.1,0],ln:.08},{cast:_f}),"Blood Reaper":gt("prowl",{R:[-1.05,-.1,0],W:[-1.3,.1,-Lt],two:-9,tw:-.4,ln:.04,dz:-1.4,sp:.3},{R:[-.05,-.2,0],W:[.25,-.04,-Lt],two:-9,tw:.35,ln:.14,fx:4,dz:-1.4,sp:.35},{R:[.75,-.2,0],W:[1.6,.04,-Lt],two:-9,tw:.75,ln:.1,fx:3,dz:-1,sp:.3}),"Toxin Alchemist":gt("walk",{R:[-1.15,1.05,0],L:[.35,.25,0],tw:-.25,ln:-.12},{R:[.1,.35,0],L:[.8,-.7,0],tw:.3,ln:.2,fx:2},{R:[.35,-.75,0],L:[.9,-.9,0],tw:.35,ln:.2},{throws:1}),"Soul Stealer":gt("prowl",{R:[-.5,-.75,0],L:[.5,.15,0],tw:-.3,ln:-.08},{R:[0,.5,0],L:[.4,.35,0],rx:3,tw:.2,ln:.14,fx:2},{R:[0,.3,0],L:[.55,.1,0],rx:1,ln:.06}),"Shadow Monarch":gt("stride",{R:[-1.1,.75,0],W:[-1.35,1.1,.8],L:[.7,-.35,0],tw:-.3,ln:-.1,sp:.2},{R:[.1,.05,0],W:[.45,-.12,.8],L:[1,-.6,0],tw:.4,ln:.18,fx:5,sp:.35},{R:[.85,-.55,0],W:[1.45,-.35,.8],L:[1.1,-.8,0],tw:.6,ln:.14,fx:4,sp:.3}),Puppeteer:gt("walk",{R:[-.55,.95,0],L:[.55,.95,0],ln:-.14},{R:[-.1,-.15,0],L:[.1,-.15,0],rx:2,lx:2,ln:.22,fx:2},{R:[-.45,-.1,0],L:[.45,-.1,0],ln:.1}),"Void Empress":gt("glide",{R:[-1.25,.5,0],L:[1.25,.5,0],ln:-.14,dz:1},{R:[-.06,.2,0],L:[.06,.2,0],ln:.14,fx:1},{R:[-.45,.1,0],L:[.45,.1,0],ln:.04}),"Plague Doctor":gt("walk",{R:[-.35,-.5,0],L:[1.1,-.05,0],lx:-3,tw:.55,ln:-.04,sp:-.2},{R:[-.6,-.6,0],L:[-.12,-.02,0],lx:6,tw:-.35,ln:.22,fx:5,sp:-.35},{R:[-.5,-.7,0],L:[-.05,-.25,0],lx:3,tw:-.2,ln:.12,fx:3,sp:-.2},{cast:{R:[-.1,1.15,0],L:[.6,.5,0],ln:-.1}}),"Mad Scientist":gt("walk",{R:[-.3,-.3,0],W:[.14,.02,0],two:11,rx:3,tw:-.14,ln:.2,dz:-2,sp:.4},{R:[-.35,.12,0],W:[.1,.62,0],two:11,rx:-4,ln:-.28,fx:-4,sp:.5},{R:[-.2,-.35,0],W:[.06,.2,0],two:11,rx:-1,ln:-.06,fx:-2,sp:.35}),"Demon Knight":gt("stomp",{R:[-.75,.95,Lt],W:[-1.1,1.3,Lt],two:-4,tw:-.15,ln:-.14,dz:1,sp:.2},{R:[0,-.05,Lt],W:[0,-.18,Lt],two:-4,ln:.32,fx:5,dz:-2,sp:.4},{R:[0,-.4,Lt],W:[.05,-.36,Lt],two:-4,ln:.3,fx:5,dz:-2,sp:.4}),"Gravity Weaver":gt("hover",{R:[-.6,1.1,0],L:[.6,1.1,0],ln:-.12,dz:3},{R:[-.08,.1,0],L:[.08,.1,0],rx:2,lx:2,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08}),"Mecha Tyrant":gt("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1}),"Chrono Thief":gt("prowl",{R:[-.1,.35,0],L:[.9,-.5,0],ln:-.06,tw:-.15},{R:[.02,.15,0],L:[.1,.3,0],rx:3,lx:2,ln:.14,fx:3,tw:.1},{R:[0,0,0],L:[.5,-.1,0],rx:1,ln:.06}),"Swarm Queen":gt("fly",{R:[-.9,1,0],L:[.9,1,0],ln:-.16,dz:2},{R:[-.1,.02,0],L:[.1,.02,0],ln:.28,fx:3},{R:[-.5,-.2,0],L:[.5,-.2,0],ln:.12}),"Ice Archmage":gt("glide",{R:[-.6,.65,0],W:[-.15,1.95,0],L:[.7,.35,0],ln:-.12},{R:[.08,.2,0],W:[.05,.45,0],L:[.2,.3,0],lx:2,ln:.18,fx:2},{R:[.05,0,0],W:[0,.85,0],L:[.4,.1,0],ln:.08},{cast:_f}),"Deep Siren":gt("swim",{R:[-1.1,-.85,0],W:[.45,.03,0],two:15,rx:-6,tw:-.45,ln:-.06},{R:[-.12,-.35,0],W:[-.25,-.02,0],two:9,rx:8,tw:.25,ln:.18,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5}),"Ash Shaman":gt("walk",{R:[-.35,1.2,0],W:[-.15,2,0],two:-9,ln:-.14},{R:[0,.02,0],W:[0,.04,0],two:-9,ln:.26,fx:4,sp:.3},{R:[0,-.25,0],W:[0,-.12,0],two:-9,ln:.22,fx:4,sp:.3},{cast:_f}),"Soul Forger":gt("stomp",{R:[-.8,.75,Lt],W:[-1.25,1.2,Lt],two:-11,tw:-.25,ln:-.1,dz:1,sp:.25},{R:[0,-.3,Lt],W:[0,-.48,Lt],two:-11,ln:.36,fx:5,dz:-3,sp:.45},{R:[0,-.3,Lt],W:[0,-.4,Lt],two:-11,ln:.32,fx:5,dz:-3,sp:.45}),"Mirror Jester":gt("skip",{R:[-1.5,.05,0],L:[1.1,.5,0],tw:-.6,ln:.1,dz:-3,sp:.35},{R:[-.35,.02,0],L:[1.3,.3,0],rx:3,ln:.12,fx:5},{R:[.5,-.1,0],L:[1.3,.4,0],tw:.3,ln:.06,fx:4},{spin:1}),"Cyber Priest":gt("glide",{R:[-.35,.75,0],L:[.6,.3,0],ln:-.1},{R:[.02,.1,0],L:[.35,.25,0],rx:4,ln:.18,fx:3},{R:[-.05,-.05,0],L:[.5,0,0],rx:1,ln:.08},{cast:{R:[-.95,.5,0],L:[.95,.5,0],ln:-.12,dz:1}})},N0={"Wolf Form":gt("prowl",{R:[-.9,1.1,0],L:[.5,-.2,0],tw:-.45,ln:-.08,sp:.3},{R:[.35,-.5,0],L:[.6,-.6,0],tw:.5,ln:.28,fx:7,sp:.4},{R:[.5,-.8,0],L:[.7,-.8,0],tw:.35,ln:.2,fx:5,sp:.35},{hold:{R:[-.35,-.2,0],L:[.35,-.2,0],ln:.38,dz:-4,sp:.5},cast:{R:[-.7,.9,0],L:[.7,.9,0],ln:-.32,hy:-.6,dz:1}})},U0={Detective:gt("stride",{R:[0,.06,0],L:[.55,-.5,0],tw:-.22,ln:-.02},{R:[0,.62,0],L:[.55,-.62,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.14,0],L:[.5,-.6,0],tw:-.16},{hold:{R:[-.02,.05,0],L:[-.3,.02,0],lx:4,tw:-.1,ln:.08,sp:.25},cast:{R:[-.3,-.6,0],L:[.25,.85,0],ln:-.1,hy:-.1}}),Vigilante:gt("prowl",{R:[-1.2,.45,0],L:[.6,-.2,0],tw:-.45,ln:.06,dz:-1.4,sp:.3},{R:[.55,-.02,0],L:[.9,-.4,0],tw:.45,ln:.18,fx:4,dz:-1.4,sp:.35},{R:[1,-.3,0],L:[.9,-.6,0],tw:.5,ln:.12,fx:3,dz:-1},{hold:{R:[-.4,1.25,0],L:[.5,.1,0],tw:-.2,ln:-.04,dz:-1},cast:{R:[-.2,1.35,0],L:[.6,.2,0],ln:-.08}}),Guardian:gt("stomp",{R:[-.75,1.15,0],W:[-1,1.75,0],L:[.3,.12,0],tw:-.3,ln:-.1,dz:1,sp:.2},{R:[.12,-.05,0],W:[.4,-.2,0],L:[.3,.1,0],tw:.3,ln:.22,fx:5,dz:-1,sp:.4},{R:[.6,-.4,0],W:[.95,-.45,0],L:[.3,.08,0],tw:.35,ln:.16,fx:4,sp:.35},{hold:{R:[-1.25,.25,0],W:[-1.6,.35,0],L:[.15,.2,0],tw:-.35,ln:.06,dz:-1.5,sp:.4},cast:{R:[-.35,1.25,0],W:[-.2,1.9,0],L:[.15,.95,0],ln:-.12,dz:1}}),Ranger:gt("prowl",{R:[.05,.08,0],L:[-.25,.1,0],lx:-2,tw:.55,ln:-.02,sp:.25},{R:[.05,.32,0],L:[-.8,-.12,0],lx:-6,tw:.62,ln:-.08,sp:.25},{R:[.1,0,0],L:[-.3,-.35,0],tw:.35,sp:.2},{hold:{R:[.04,.1,0],L:[-.35,.12,0],lx:-7,tw:.6,ln:-.04,dz:-1,sp:.3},cast:{R:[-.45,-.75,0],L:[.45,-.75,0],ln:.2,dz:-3,hy:.3,sp:.3}}),Inventor:gt("walk",{R:[0,.1,0],L:[.45,-.25,0],tw:-.25,ln:-.02},{R:[0,.66,0],L:[.5,-.4,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.18,0],L:[.45,-.45,0],tw:-.18},{hold:{R:[-.02,.08,0],L:[-.25,.05,0],lx:4,tw:-.12,ln:.06,sp:.25},cast:{R:[-.25,.3,0],L:[.4,.55,0],ln:.08,fx:2}}),Firefighter:gt("stomp",{R:[-.6,1.15,Lt],W:[-.95,1.6,Lt],two:-6,tw:-.2,ln:-.12,dz:1,sp:.2},{R:[0,-.08,Lt],W:[0,-.25,Lt],two:-6,ln:.3,fx:5,dz:-2,sp:.4},{R:[0,-.4,Lt],W:[.05,-.4,Lt],two:-6,ln:.28,fx:5,dz:-2,sp:.4},{hold:{R:[-1,.9,Lt],W:[-1.5,1.05,Lt],two:-6,tw:-.4,ln:-.05,sp:.35},cast:{R:[-.3,.4,Lt],W:[-.1,1.4,Lt],two:-6,ln:-.08}}),Gunslinger:gt("stride",{R:[-.3,-.12,0],W:[.02,.02,0],two:9,rx:2,tw:-.3,ln:.06,sp:.3},{R:[-.32,.12,0],W:[.02,.5,0],two:9,rx:-3,tw:-.3,ln:-.16,fx:-3,sp:.35},{R:[-.3,-.08,0],W:[.02,.15,0],two:9,tw:-.25,sp:.3},{hold:{R:[-.2,.02,0],W:[0,.06,0],two:9,rx:4,tw:-.2,ln:.1,dz:-1,sp:.35},cast:{R:[-.35,.2,0],L:[.35,.2,0],ln:.06}}),Prodigy:gt("stride",{R:[-1.3,.55,0],W:[-1.75,.95,-Lt],two:-4,tw:-.6,dz:-1,sp:.35},{R:[-.1,.05,0],W:[.4,0,-Lt],two:-4,tw:.5,ln:.12,fx:3,sp:.4},{R:[.95,.3,0],W:[1.45,.55,-Lt],two:-4,tw:.85,ln:.06,sp:.35},{hold:{R:[-1.4,.7,0],W:[-1.9,1.1,-Lt],two:-4,tw:-.75,dz:-2,sp:.45},cast:{R:[-.4,1.3,0],W:[-.2,1.95,0],two:-4,ln:-.12}}),Sage:gt("walk",{R:[-.15,.25,0],L:[.5,.3,0],ln:-.06},{R:[-.02,.12,0],L:[.2,.2,0],rx:4,lx:2,ln:.14,fx:2},{R:[-.08,.05,0],L:[.4,-.1,0],rx:1,ln:.06},{hold:{R:[-.08,.3,0],L:[.2,.35,0],rx:2,lx:2,ln:-.04},cast:{R:[-.3,1.05,0],L:[.6,1.2,0],ln:-.14,dz:1}}),Patriot:gt("stride",{R:[-.5,-.05,0],L:[.35,.15,0],rx:-6,tw:-.5,sp:.3},{R:[.15,.05,0],L:[.9,-.3,0],rx:9,tw:.45,ln:.22,fx:6,sp:.45},{R:[.1,-.1,0],L:[.8,-.4,0],rx:5,tw:.3,ln:.16,fx:4,sp:.35},{swap:1,hold:{R:[-.6,-.1,0],L:[.3,.2,0],rx:-7,tw:-.6,dz:-1.5,sp:.4},cast:{R:[-.2,1.4,0],L:[.2,1.4,0],ln:-.18,dz:3}}),Phantom:gt("drift",{R:[-.45,.8,0],L:[.45,.6,0],ln:-.1,dz:1},{R:[-.05,.2,0],L:[.1,.15,0],rx:3,lx:3,ln:.22,fx:4},{R:[-.3,0,0],L:[.35,0,0],ln:.08},{hold:{R:[-.1,.3,0],L:[.1,.3,0],rx:2,lx:2,ln:.06},cast:{R:[-.6,-.6,0],L:[.6,-.6,0],ln:.35,fx:3}}),Pyromancer:gt("walk",{R:[-1.05,.95,0],L:[.6,.3,0],tw:-.3,ln:-.1},{R:[.1,.2,0],L:[.7,-.3,0],tw:.3,ln:.2,fx:3},{R:[.25,-.2,0],L:[.7,-.4,0],tw:.3,ln:.14},{hold:{R:[-.12,.25,0],L:[.12,.25,0],rx:2,lx:2,ln:.05},cast:{R:[-.5,1.35,0],L:[.5,1.35,0],ln:-.16,dz:1}}),Chronomancer:gt("walk",{R:[-.2,.6,0],L:[.5,.3,0],ln:-.06},{R:[0,.2,0],L:[.45,.15,0],rx:4,ln:.15,fx:2},{R:[0,.05,0],L:[.5,-.1,0],rx:1,ln:.06},{hold:{R:[-.05,.45,0],L:[.35,.45,0],ln:-.04},cast:{R:[-.1,1.3,0],L:[.75,.6,0],ln:-.12,dz:1}}),Beastmaster:gt("prowl",{R:[-1.1,-.8,0],W:[.45,.04,0],two:14,rx:-6,tw:-.45,ln:-.04},{R:[-.12,-.35,0],W:[-.2,-.02,0],two:9,rx:8,tw:.25,ln:.2,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5},{hold:{R:[-1.2,-.7,0],W:[.4,.08,0],two:14,rx:-8,tw:-.55,dz:-2.4,sp:.4},cast:{R:[-.3,-.5,0],W:[0,.3,0],two:12,ln:.32,dz:-4,sp:.4}}),Voidwalker:gt("drift",{R:[-.35,.75,0],L:[.5,.2,0],ln:-.1,dz:1},{R:[-.02,.2,0],L:[.55,0,0],rx:4,ln:.2,fx:3},{R:[-.2,0,0],L:[.5,-.2,0],rx:1,ln:.08},{hold:{R:[-.1,.55,0],L:[.25,.4,0],ln:-.06,dz:1},cast:{R:[-.6,1.2,0],L:[.6,1.2,0],ln:-.16,dz:2}}),Exorcist:gt("walk",{R:[-.65,-.35,0],L:[.35,.25,0],tw:-.3},{R:[.1,.4,0],L:[.35,.25,0],tw:.25,ln:.12,fx:2},{R:[.2,.15,0],L:[.35,.15,0],tw:.2,ln:.06},{hold:{R:[-.15,.7,0],L:[.35,.3,0],ln:-.04},cast:{R:[-.4,.4,0],L:[.15,1.2,0],ln:-.12,dz:1}}),"Gravity Mage":gt("drift",{R:[-.6,1.05,0],L:[.6,1.05,0],ln:-.12,dz:2},{R:[-.08,.12,0],L:[.08,.12,0],rx:3,lx:3,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08},{hold:{R:[-.5,.6,0],L:[.5,.6,0],ln:-.06,dz:2},cast:{R:[-.3,1.4,0],L:[.3,1.4,0],ln:-.2,dz:3}}),Druid:gt("walk",{R:[-.7,.5,0],L:[.7,.5,0],ln:-.08},{R:[-.1,.12,0],L:[.1,.12,0],rx:3,lx:3,ln:.18,fx:2},{R:[-.35,-.05,0],L:[.35,-.05,0],ln:.08},{hold:{R:[-.25,.35,0],L:[.25,.35,0],ln:-.02},cast:{R:[-.55,-.35,0],L:[.55,-.35,0],ln:.25,dz:-2,hy:.2}}),Cyborg:gt("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1,hold:{R:[-.7,-.05,0],L:[.4,.5,0],rx:-8,tw:-.6,dz:-2,sp:.4},cast:{R:[-.9,.6,0],L:[.9,.6,0],ln:-.1,dz:1,sp:.3}}),Illusionist:gt("stride",{R:[-1.1,.5,0],L:[.5,.4,0],tw:-.35},{R:[.2,.15,0],L:[.5,.3,0],tw:.3,ln:.12,fx:2},{R:[.3,0,0],L:[.5,.1,0],tw:.25,ln:.06},{hold:{R:[-.2,.5,0],L:[.4,.5,0],ln:-.04},cast:{R:[-1.1,.6,0],L:[1.1,.6,0],ln:-.1,dz:1}})},I0=ua({R:[-.25,-1.35,0],L:[.25,-1.35,0],ln:.1,hy:.4,dz:-1}),L0=ua({R:[-.45,1.25,0],L:[.45,1.25,0],ln:-.16,hy:.2,dz:-4,sp:.2}),da=(n,e,t,i)=>{for(let s=0;s<n.length;s++)n[s]=e[s]+(t[s]-e[s])*i},xl=n=>n<0?0:n>1?1:n,P0=n=>n*n*(3-2*n),Gi={land:.14,end:.42,rest:.62};function vf(n,e,t,i,s){if(e==="wind"){let a=xl((t-.5)*2);return da(s,n.wind,n.wind,0),s[10]-=.05*a,s[9]+=Math.sin(i*41)*.025*a,1}if(e==="hit")return t<Gi.land?da(s,n.wind,n.hit,P0(xl(t/Gi.land))):da(s,n.hit,n.end,P0(xl((t-Gi.land)/(Gi.end-Gi.land)))),t<Gi.rest?1:0;if(e==="cast")return da(s,n.cast,n.cast,0),s[11]+=Math.sin(i*5)*.6,1;if(e==="hold"){if(!n.hold)return vf(n,"wind",t,i,s);da(s,n.hold,n.hold,0);let a=xl(t);return s[9]+=Math.sin(i*43)*.03*a,s[11]-=a*.6,1}return e==="stun"?(da(s,I0,I0,0),s[9]=Math.sin(i*2.6)*.22,s[10]+=Math.cos(i*2.1)*.07,1):e==="scared"?(da(s,L0,L0,0),s[9]=Math.sin(i*34)*.05,1):0}var F0={walk(){},stride(n,e){n.body.rotation.y-=.03*e,n.inner.rotation.x*=1.5},prowl(n,e){n.inner.position.z-=1.6*e,n.body.rotation.y+=.13*e,n.head.rotation.y-=.1*e},glide(n,e,t,i){let s=.72*e;n.legL.rotation.y*=1-s,n.legR.rotation.y*=1-s,n.inner.position.z+=(-Math.abs(Math.sin(t))*1.3+Math.sin(i*2.2)*.7)*e,n.inner.rotation.x*=1-.8*e,n.inner.rotation.z*=1-.7*e,n.body.rotation.y+=.1*e},stomp(n,e,t){let i=Math.sin(t),s=Math.abs(i),a=Math.pow(1-s,5);n.legL.position.z+=Math.max(0,i)*2.6*e,n.legR.position.z+=Math.max(0,-i)*2.6*e,n.inner.position.z+=(s*1.5-a*1.8)*e,n.inner.rotation.x+=i*.075*e,n.body.rotation.y+=(.05+a*.06)*e},skip(n,e,t){let i=Math.sin(t),s=Math.abs(i);n.inner.position.z+=s*5*e,n.legL.rotation.y-=Math.max(0,i)*.75*e,n.legR.rotation.y-=Math.max(0,-i)*.75*e,n.inner.rotation.x+=Math.cos(t)*.1*e,n.armL.rotation.x+=.45*e*s,n.armR.rotation.x-=.45*e*s},swim(n,e,t,i){let s=Math.sin(t*.8);n.inner.rotation.z+=s*.2*e,n.inner.rotation.x+=Math.cos(t*.8)*.09*e,n.inner.position.z+=(2.2+Math.sin(i*3)*1.2)*(.4+.6*e),n.body.rotation.y+=.2*e,n.head.rotation.z-=s*.16*e,n.head.rotation.y-=.14*e},fly(n,e,t,i){n.inner.position.z+=4.5+Math.sin(i*5.2)*1.3,n.legL.rotation.y=.28+.4*e+Math.sin(i*2.3)*.06,n.legR.rotation.y=.4+.4*e-Math.sin(i*2.1)*.06,n.body.rotation.y+=.2*e,n.head.rotation.y-=.14*e,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.6*e},drift(n,e,t,i){let s=1-.9*e;n.legL.rotation.y*=s*.3,n.legR.rotation.y*=s*.3,n.legL.position.z=n.legR.position.z=n.legZ||n.legL.position.z,n.body.position.z+=4+Math.sin(i*2.6)*1.2,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.7*e,n.body.rotation.y+=.14*e,n.head.rotation.y-=.08*e},hover(n,e,t,i){n.legL.rotation.y*=1-.8*e,n.legR.rotation.y*=1-.8*e,n.inner.position.z-=Math.abs(Math.sin(t))*1.3*e,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.8*e,n.body.rotation.y+=.16*e,n.head.rotation.y-=.1*e}},io=17;var Hi=(n,e,t)=>new hi(n,e,t).scale(1,-1,1),z0=.75,Y4=.88,Z4=.965,_l=n=>(n.userData.nomark=1,n.userData.mark={value:Z4},n.onBeforeCompile=e=>Us(n,e),n);function Us(n,e){e.uniforms.uMark=n.userData.mark||(n.userData.mark={value:z0}),e.fragmentShader=`uniform float uMark;
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
#ifdef OPAQUE
	gl_FragColor.a=uMark;
#endif`)}function ao(n,e){let t=e?Y4:z0;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material.userData;s.nomark||(s.mark?s.mark.value=t:s.mark={value:t})})}var K4=.28,$4=.55,so=Hi(1,1,1),bf=so.attributes.position.array,Qa=so.attributes.normal.array,Q4=so.index.array,k0=[0,1,2,3,4,5].map(n=>{let e=[Qa[n*12],Qa[n*12+1],Qa[n*12+2]],t=e.findIndex(i=>Math.abs(i)>.5);return t*2+(e[t]<0?1:0)}),O0=new Map,B0=new _n,wf=new Dt,Vi=new q,ma=new ze;function Sf(n,e){let t=0;for(let d of n)for(let m=0;m<6;m++)(d.f===void 0||d.f>>k0[m]&1)&&t++;let i=new Float32Array(t*12),s=new Int8Array(t*12),a=new Uint8Array(t*12),r=new Uint8Array(t*8),o=new Uint32Array(t*6),c=0,l=0;for(let d of n){let m=d.rx||d.ry||d.rz;m&&wf.setFromEuler(B0.set(d.rx,d.ry,d.rz)),ma.setHex(d.c);let x=e&&!d.g?e[d.lit===void 0?0:1]:1,v=ma.r*255*x,S=ma.g*255*x,p=ma.b*255*x,y=(d.lit===void 0?K4:d.lit)*255,b=d.g?255:0;for(let M=0;M<6;M++)if(!(d.f!==void 0&&!(d.f>>k0[M]&1))){for(let g=0;g<4;g++){let w=(M*4+g)*3,f=(c+g)*3;Vi.set(bf[w]*d.w,bf[w+1]*d.d,bf[w+2]*d.h),m&&Vi.applyQuaternion(wf),i[f]=Vi.x+d.x,i[f+1]=Vi.y+d.y,i[f+2]=Vi.z+d.z,Vi.set(Qa[w],Qa[w+1],Qa[w+2]),m&&Vi.applyQuaternion(wf),s[f]=Vi.x*127,s[f+1]=Vi.y*127,s[f+2]=Vi.z*127,a[f]=v,a[f+1]=S,a[f+2]=p,r[(c+g)*2]=y,r[(c+g)*2+1]=b}for(let g=0;g<6;g++)o[l++]=Q4[M*6+g]-M*4+c;c+=4}}let h=new Ct;return h.setAttribute("position",new Sn(i,3)),h.setAttribute("normal",new Sn(s,3,!0)),h.setAttribute("color",new Sn(a,3,!0)),h.setAttribute("lit",new Sn(r,2,!0)),h.setIndex(new Sn(o,1)),h}function Af(){let n=new kt({color:16777215,vertexColors:!0}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{Us(n,t),t.uniforms.uFlash=e,t.vertexShader=`attribute vec2 lit;varying vec2 vLit;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vLit=lit;`),t.fragmentShader=`uniform float uFlash;varying vec2 vLit;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*vLit.x+vec3(uFlash*.5);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLit.y);
#include <opaque_fragment>`)},n}function J4(n){let e=new Zt({color:16777215,vertexColors:!0,transparent:!0,opacity:n,depthWrite:!1,blending:di,blendEquation:An,blendSrc:ei,blendDst:Ai,blendSrcAlpha:ui,blendDstAlpha:Xn});return e.userData.solid=!1,e.userData.nomark=1,e}var us=(n,e,t)=>n+(e-n)*t,yl=(n,e,t)=>Math.max(e,Math.min(t,n)),Mf=n=>n-Math.floor(n),pa=n=>Mf(Math.sin(n*127.1+311.7)*43758.5453),ey={idle:1,walk:.8,run:.5,jump:.25};function G0(n,e){let t=new Map,i=new Map,s=[],a=[],r=[],o=[],c=n.inner,l=Af();s.push(l);let h=(B,D,Z)=>{let X=B.get(D);return X||(X=[],B.set(D,X)),X.push(Z),Z},d=(B,D,Z,X,J,ee,xe,ce,_e,Me,Ae,he)=>h(t,B,{w:D,d:Z,h:X,c:J,x:ee,y:xe,z:ce,g:_e?1:0,rx:Me||0,ry:Ae||0,rz:he||0}),m=(B,D,Z,X,J,ee,xe,ce,_e,Me,Ae)=>h(i,B,{w:D,d:Z,h:X,c:J,x:ee,y:xe,z:ce,g:1,rx:_e||0,ry:Me||0,rz:Ae||0}),x=(B,D)=>{for(let Z of D)d(B,...Z)},v=(B,D,Z,X,J,ee,xe)=>{let ce=new Qe;return ce.position.set(D||0,Z||0,X||0),ce.rotation.set(J||0,ee||0,xe||0),B.add(ce),ce};n.part=d,n.clear=(...B)=>B.forEach(D=>t.delete(D)),n.live=a,n.grips=r,n.own=o,n.flow=0,n.foe=void 0;let S=v(n.root,0,0,0);n.aura=S;let p=(B,D,Z,X)=>{let J=X.k||1,ee=X.d||1,xe=D.length,ce=Math.max(...D.map(Me=>Me.length)),_e=X.back?-1:1;D.forEach((Me,Ae)=>{for(let he=0;he<Me.length;){let le=Me[he],W=1;for(;Me[he+W]===le;)W++;let Pe=Z[le];if(Pe!==void 0&&le!==" "){let ve=Array.isArray(Pe)?Pe:[Pe,0];(X.veil?m:d)(B,ee,W*J,J,ve[0],X.x||0,(X.y||0)+_e*((ce/2-he-W/2)*J),(X.z||0)+(xe/2-Ae-.5)*J,X.veil?0:ve[1])}he+=W}})},y=(B,D,Z)=>{let X=(ee,xe)=>Math.abs((ee>>16)-(xe>>16))+Math.abs((ee>>8&255)-(xe>>8&255))+Math.abs((ee&255)-(xe&255))<70,J=D.seen.length;for(let ee=0;ee<J;ee++){let xe=ee*4,ce=n.headCol?n.headCol(D.list[xe+3]):D.list[xe+3],_e=(Z||[]).some(Me=>X(ce,Me))&&D.list[xe]>2;h(t,B,{w:D.size,d:D.size,h:D.size,c:ce,x:D.list[xe],y:D.list[xe+1],z:D.list[xe+2],g:_e?1:0,lit:$4,f:D.seen[ee],rx:0,ry:0,rz:0})}},b=(B,D)=>{let Z=D.n||5,X=D.len/Z,J=[],ee=v(B,D.x,D.y||0,D.z,D.rx||0,0,0);for(let xe=0;xe<Z;xe++){let ce=us(D.w,D.w2||D.w,Z>1?xe/(Z-1):0),_e=D.th||1.4;if(d(ee,_e,ce,X+.5,xe%2&&D.c2?D.c2:D.c,0,0,-X/2),D.lin!==void 0&&d(ee,.7,ce-1,X+.5,D.lin,_e/2+.3,0,-X/2),D.wrap)for(let Me of[1,-1])d(ee,D.wrap,1.2,X+.5,D.c,D.wrap/2,Me*ce/2,-X/2),D.lin!==void 0&&d(ee,D.wrap-.4,.6,X+.5,D.lin,D.wrap/2,Me*(ce/2-.8),-X/2);if(D.folds)for(let Me=-1;Me<=1;Me++)d(ee,.5,1.1,X+.5,D.folds,-_e/2-.15,Me*ce*.3,-X/2);if(xe===Z-1&&D.rag)for(let Me=0,Ae=Math.max(3,Math.round(ce/3));Me<Ae;Me++){let he=1.4+pa(Me*3+ce)*3.2;d(ee,_e,ce/Ae-.5,he,D.c,0,-ce/2+(Me+.5)*ce/Ae,-X-he/2+.2)}J.push(ee),xe<Z-1&&(ee=v(ee,0,0,-X))}return a.push((xe,ce)=>{let _e=n.flow,Me=D.sway===void 0?1:D.sway;J.forEach((Ae,he)=>{Ae.rotation.y=he?_e*.1*Me+Math.sin(ce*(2+5*_e)-he*.95)*(.035+.07*_e)*Me+(D.curl||0):(D.rest||.06)+_e*.5*Me+Math.sin(ce*1.7)*.02,Ae.rotation.x=Math.sin(ce*1.3-he*.7)*.02*Me+(he?0:D.rx||0)-(n.swS||0)*(he?.1:.38)*Me})}),J},M=B=>{let D=B.n||3,Z=B.len/D,X=[],J=v(c,0,0,B.z);for(let ee=0;ee<D;ee++){let xe=(ee+.5)/D,ce=us(B.a[0],B.b[0],xe),_e=us(B.a[1],B.b[1],xe);d(J,ce,_e,Z+.4,B.c,0,0,-Z/2);let Me=Math.max(2,Math.round(_e/4.6)),Ae=Math.max(2,Math.round(ce/5));for(let he of[1,-1]){for(let le=0;le<Me;le++)B.f!==void 0&&he>0&&Math.abs(-_e/2+(le+.5)*_e/Me)<B.fw/2||d(J,.6,_e/Me*.42,Z+.4,le%2?B.e:B.d,he*(ce/2+.1),-_e/2+(le+.5)*_e/Me,-Z/2);for(let le=0;le<Ae;le++)d(J,ce/Ae*.42,.6,Z+.4,le%2?B.d:B.e,-ce/2+(le+.5)*ce/Ae,he*(_e/2+.1),-Z/2)}if(B.f!==void 0&&(d(J,.8,B.fw,Z+.4,B.f,ce/2+.2,0,-Z/2),B.fe!==void 0))for(let he of[1,-1])d(J,1,.9,Z+.4,B.fe,ce/2+.25,he*(B.fw/2+.3),-Z/2,B.feg);if(ee===D-1&&(B.hem!==void 0&&d(J,ce+.8,_e+.8,1.3,B.hem,0,0,-Z+.5,B.hemg),B.rag))for(let he of[1,-1]){let le=Math.round(_e/2.6),W=Math.round(ce/2.8);for(let Pe=0;Pe<le;Pe++){let ve=.8+pa(Pe*5+he*3+_e)*B.rag;d(J,1.4,_e/le-.5,ve,Pe%2?B.c:B.d,he*(ce/2-.6),-_e/2+(Pe+.5)*_e/le,-Z-ve/2+.2)}for(let Pe=0;Pe<W;Pe++){let ve=.8+pa(Pe*7+he*5+ce)*B.rag;d(J,ce/W-.5,1.4,ve,Pe%2?B.d:B.c,-ce/2+(Pe+.5)*ce/W,he*(_e/2-.6),-Z-ve/2+.2)}}X.push(J),ee<D-1&&(J=v(J,0,0,-Z))}return a.push((ee,xe)=>{let ce=n.flow,_e=Math.abs(n.legL.rotation.y);X.forEach((Me,Ae)=>{Me.rotation.y=ce*.07+Math.sin(xe*(1.6+4*ce)-Ae*.8)*(.012+.03*ce),Me.rotation.x=Math.sin(xe*1.2-Ae*.6)*.012+n.legL.rotation.y*.04-(n.swS||0)*.06*(Ae+1),Me.scale.x=1+(Ae+1)*_e*.05})}),X},g=(B,D,Z={})=>{let X=Z.w||7.4;d(B,X*.82,X*.82,5,D,0,0,-7.6),d(B,X,X,3.6,D,0,0,-10.8),d(B,X+.3,X+.3,.9,Z.e===void 0?D:Z.e,0,0,-12.4,Z.g),d(B,X-1.6,X-1.6,.6,Z.in===void 0?789008:Z.in,0,0,-12.7)},w=(B,D,Z,X={})=>{n.clear(B),d(B,X.w||4.4,X.w||4.4,X.l||12,D,0,0,-(X.l||12)/2),d(B,4,4,3.2,Z,0,0,-13.5),d(B,1.5,1.5,2.2,Z,2.2,0,-12.8)},f=(B,D,Z={})=>{let X=n.head;for(let J of[1,-1])d(X,13.5,1.3,16,B,1.6,J*10.9,7.4),d(X,2.2,2,15,D,8.8,J*10,6.2,Z.g);d(X,2.2,18,2.2,D,9.8,0,14.4,Z.g),d(X,17,19,3,B,-1.6,0,20.2),d(X,10,12,2.6,B,-4,0,22.6),Z.flat||(d(X,6,7,3,B,-7.6,0,24),d(X,5,5,3.4,Z.d===void 0?B:Z.d,-11.4,0,22.6),d(X,3.6,3.6,3.4,Z.d===void 0?B:Z.d,-14,0,19.6))},u=(B,D,Z,X,J=1,ee=1381918,xe=0)=>{d(B,4.4*J,4.6*J,3.6*J,14999496,D,Z,X),d(B,3.6*J,3.4*J,1.5*J,13420202,D+.3*J,Z,X-2.4*J);for(let ce of[-1,1])d(B,.6*J,1.3*J,1.4*J,ee,D+2.1*J,Z+ce*1.1*J,X-.1*J,xe);d(B,.5*J,.7*J,.7*J,2762788,D+2.1*J,Z,X-1.3*J);for(let ce of[-1,0,1])d(B,.4*J,.35*J,1.1*J,4867642,D+2.05*J,Z+ce*.9*J,X-2.6*J)},_=(B,D,Z,X={})=>{let J=_l(new Zt({color:16777215}));s.push(J);let ee=new On(so,J,D),xe=new Ft,ce={x:0,y:0,z:0,s:1,c:16777215};ma.setHex(16777215);for(let _e=0;_e<D;_e++)ee.setColorAt(_e,ma);return ee.frustumCulled=!1,B.add(ee),(n.vmeshes||(n.vmeshes=[])).push(ee),ee.userData.motes=1,a.push((_e,Me)=>{for(let Ae=0;Ae<D;Ae++)ce.sx=ce.sy=ce.sz=0,Z(Ae,Me,ce,_e),xe.position.set(ce.x,ce.y,ce.z),xe.scale.set(ce.sx||ce.s||1e-4,ce.sy||ce.s||1e-4,ce.sz||ce.s||1e-4),xe.updateMatrix(),ee.setMatrixAt(Ae,xe.matrix),ee.setColorAt(Ae,ma.setHex(ce.c));ee.instanceMatrix.needsUpdate=!0,ee.instanceColor.needsUpdate=!0}),ee},A=(B,D,Z,X,J={})=>{let ee=J.n||12,xe=J.r||2,ce=J.h||9,_e=J.s||2.6,Me=J.cols||[16762968,16751152,16737308,12595224],Ae=J.sp||1.7;return _(B,ee,(he,le,W)=>{let Pe=Mf(le*Ae+he/ee+pa(he)*.2),ve=he*2.4+le*2,Oe=xe*(1-Pe)*(.5+pa(he+9)*.7);W.x=D+Math.cos(ve)*Oe+(J.dx||0)*Pe*ce,W.y=Z+Math.sin(ve)*Oe+(J.dy||0)*Pe*ce,W.z=X+Pe*ce,W.s=_e*(1-Pe*.85)*(.6+pa(he+4)*.6),W.c=Me[Math.min(Me.length-1,Math.floor(Pe*Me.length))]})},E=(B,D,Z)=>{let X=_l(Z?new Zt({color:D}):new kt({color:D}));s.push(X);let J=new On(so,X,B),ee=new Ft,xe=new q,ce=new q(0,0,1);J.frustumCulled=!1,n.root.add(J),(n.vmeshes||(n.vmeshes=[])).push(J);for(let _e=0;_e<B;_e++)ee.scale.setScalar(1e-4),ee.updateMatrix(),J.setMatrixAt(_e,ee.matrix);return{m:J,set(_e,Me,Ae,he){xe.subVectors(Ae,Me);let le=xe.length()||1e-4;ee.position.addVectors(Me,Ae).multiplyScalar(.5),ee.quaternion.setFromUnitVectors(ce,xe.divideScalar(le)),ee.scale.set(he,he,le),ee.updateMatrix(),J.setMatrixAt(_e,ee.matrix),J.instanceMatrix.needsUpdate=!0}}},T=(B,D,Z,X,J=new q)=>{for(J.set(D,Z,X);B&&B!==n.root;)B.updateMatrix(),J.applyMatrix4(B.matrix),B=B.parent;return J},R={along:new Dt().setFromEuler(new _n(0,Math.PI,0)),blade:new Dt,scythe:new Dt(Math.SQRT1_2,Math.SQRT1_2,0,0),keep:null},I=(B,D={})=>{let Z=v(B,D.x===void 0?1:D.x,D.y||0,D.z===void 0?-13.6:D.z),X=new Dt().setFromEuler(new _n(...D.carry||[0,0,0]));return r.push({G:Z,a:B,c:X,o:D,k:0,s:R[D.strike||"along"]}),Z},C=(B,D)=>{n.stance={L:B,R:D}},P=new Dt,F=new Dt,O=new Dt,z=new Dt,N=new q,G=new q,H=new q,$=B=>{N.set(B.o.x===void 0?1:B.o.x,B.o.y||0,B.o.z===void 0?-13.6:B.o.z),T(B.a,N.x,N.y,N.z,G),O.copy(B.a.quaternion);for(let J=B.a.parent;J&&J!==n.root;J=J.parent)O.premultiply(J.quaternion);N.set(0,0,B.o.strike==="blade"?-1:1).applyQuaternion(P).applyQuaternion(O);let D=(2.4-G.z)/B.o.reach;if(N.z>=D||D>=.98)return;let Z=Math.hypot(N.x,N.y),X=Math.sqrt(1-D*D);Z<.05?H.set(X,0,D):H.set(N.x/Z*X,N.y/Z*X,D),z.setFromUnitVectors(N,H),P.premultiply(O),P.premultiply(z),P.premultiply(O.invert())},K=D0[e.replace(/-$/,"")]||U0[e.replace(/-$/,"")]||N0[e.replace(/-$/,"")],V=new Array(io).fill(0),ie=new Array(io).fill(0),ne=new Dt,ge=new Dt,se=new Dt;n.mv=0,n.wk=0,n.gather=0,n.burst=0;let pe=(B,D)=>{B.quaternion.slerp(D,n.mv)},Se=(B,D,Z,X,J)=>{let ee=B.act,xe=B.u||0;ee===void 0&&(B.anim==="attack"?(ee=(B.q||0)<.2?"wind":"hit",xe=ee==="wind"?1:((B.q||0)-.2)/.8):B.anim==="cast"?ee="cast":B.anim==="charge"&&(ee="hold",xe=B.chg||0)),(J||!K)&&(ee=null);let ce=ee==="hit",_e=ee?vf(K,ee,xe,D,ie):0;if(K&&K.swap&&(B.n||0)%2===1&&(ee==="wind"||ee==="hit")){for(let Oe=0;Oe<3;Oe++){let we=ie[Oe],tt=ie[3+Oe];ie[Oe]=Oe===1?tt:-tt,ie[3+Oe]=Oe===1?we:-we}ie[9]*=-1;let ve=ie[13];ie[13]=ie[14],ie[14]=ve,ie[16]*=-1}if(_e)if(X||n.mv<.03)for(let ve=0;ve<io;ve++)V[ve]=ie[ve];else{let ve=Z(ce?48:15);for(let Oe=0;Oe<io;Oe++)V[Oe]+=(ie[Oe]-V[Oe])*ve}n.mv=X?_e:n.mv+(_e-n.mv)*Z(_e?ce?40:15:8),n.mv<.004&&(n.mv=0);let Ae=ee==="wind"||ee==="hold";n.gather=X?Ae?xe:0:n.gather+((Ae?Math.min(1,xe*1.4):0)-n.gather)*Z(Ae?12:30),n.burst=ee==="hit"&&!J?Math.sin(Math.min(1,xe/Gi.rest)*Math.PI):0;let he=n.mv;if(n.inner.position.x=V[12]*he,n.armL.position.x=V[14]*he,n.legL.rotation.z=n.legR.rotation.z=0,!he)return null;n.inner.rotation.z=us(n.inner.rotation.z,V[9],he),n.body.rotation.y+=V[10]*he,n.inner.position.z+=V[11]*he,n.armR.position.x+=V[13]*he,n.head.rotation.y+=V[15]*he,n.head.rotation.z=us(n.head.rotation.z,-V[9]*.8,he);let le=-V[9]*.7*he,W=V[16]*he*(B.moving?.3:1);if(n.legL.rotation.z=n.legR.rotation.z=le,n.legL.rotation.y-=W,n.legR.rotation.y+=W,K.spin&&ee==="hit"&&!B.still){let ve=yl(xe/.5,0,1),Oe=(1-(1-ve)*(1-ve))*Math.PI*2;n.inner.rotation.z+=Oe,n.head.rotation.z*=1-Math.sin(ve*Math.PI)}$a(se,V[0],V[1],V[2]),pe(n.armR,se),$a(ne,V[6],V[7],V[8]);let Pe=ee==="hold"?K.twoHold:ee==="wind"?K.two[0]:ee==="hit"?K.two[xe<Gi.land?0:1]:ee==="cast"?K.twoCast:n.lastTwo;if(n.lastTwo=Pe,Pe!==void 0&&ee!=="stun"&&ee!=="scared"){let ve=r.find(we=>we.a===n.armR);N.set(ve&&ve.o.x!==void 0?ve.o.x:1,0,ve&&ve.o.z!==void 0?ve.o.z:-13.6).applyQuaternion(n.armR.quaternion).add(n.armR.position),G.set(0,0,-Pe).applyQuaternion(ne).add(N).sub(n.armL.position);let Oe=Math.hypot(G.x,G.y);n.armL.position.x+=yl(G.length()-13.6,-3,5)*he*G.x/(G.length()||1),$a(se,Math.atan2(G.y,G.x),Math.atan2(G.z,Oe),0)}else $a(se,V[3],V[4],V[5]);return pe(n.armL,se),$a(ge,V[3],V[4],V[5]),ee};return n.tick=(B,D)=>{let Z=n.lt===void 0,X=Z?1:yl(D-n.lt,0,.1);n.lt=D;let J=B.still?0:D,ee=he=>1-Math.exp(-X*he),xe=!!(B.dead||B.dash>=0);(!!B.foe!==n.foe||n.foeW!==n.wpnG)&&(n.foe=!!B.foe,n.foeW=n.wpnG,ao(n,n.foe));{let he=(B.moving&&!B.dead?B.anim==="run"||B.sprint?1:.55:B.dash>=0?.8:0)+(n.swF||0)*.35;Z?(n.flow=he,n.flowV=0):(n.flowV=(n.flowV||0)+(49*(he-n.flow)-7*(n.flowV||0))*X,n.flow=yl(n.flow+n.flowV*X,-.35,1.4))}let ce=B.moving&&!xe&&!(B.jump>=0)&&B.anim!=="hit"?1:0;n.wk=Z?ce:n.wk+(ce-n.wk)*ee(9);let _e=xe?0:ey[B.anim]||0;if(n.sw=Z?_e:(n.sw||0)+(_e-(n.sw||0))*ee(11),n.stance)for(let[he,le]of[[n.armL,n.stance.L],[n.armR,n.stance.R]]){let W=he.rotation;W.set(us(W.x,le[0],n.sw),us(W.y,le[1]+W.y*.3,n.sw),us(0,le[2]||0,n.sw))}K&&!xe&&F0[K.gait](n,n.wk,B.ph!==void 0?B.ph:(B.walk||0)/4*Math.PI*2,J),B.foe&&B.hit>0&&!xe&&(n.body.rotation.y-=Math.min(.2,B.hit)*1.1),Se(B,J,ee,Z,xe);let Me=!K&&!xe&&(B.anim==="attack"||B.anim==="charge"||B.anim==="beam"||B.atk&&!B.anim),Ae=(B.anim==="charge"||B.anim==="beam")&&!B.act;for(let he of r){let le=K&&!xe&&!Ae,W=!!(xe||(K?Ae:Me)&&!(he.o.calm&&(B.mk==="cast"||!B.mk))&&!(he.o.late&&(B.q||0)<he.o.late));if(he.k=Z?+W:he.k+((W?1:0)-he.k)*ee(16),P.copy(he.c),he.o.hang){let Pe=Math.sin(J*2.1)*.1+n.flow*Math.sin(J*9)*.14-n.burst*.5;P.multiply(F.setFromEuler(B0.set(Math.sin(J*1.6)*.12,Pe,0)))}(he.o.up||he.o.hang)&&(F.copy(he.a.quaternion).invert(),P.premultiply(F)),he.s&&P.slerp(he.s,he.k),le&&n.mv&&he.s&&!he.o.hang&&!(B.act==="stun"||B.act==="scared")&&(F.copy(he.a.quaternion).invert().multiply(he.a===n.armR?ne:ge),F.multiply(he.s),P.slerp(F,n.mv)),he.o.reach&&(he.k>.01||n.mv>.01)&&!xe&&$(he),he.G.quaternion.copy(P),le&&K.throws&&he.a===n.armR&&B.act==="hit"&&he.G.visible&&(he.G.visible=(B.u||0)<Gi.land||(B.u||0)>.85)}S.visible=!B.dead;for(let he of a)he(B,J)},n.join=()=>{let B=0,D=(X,J,ee)=>X.forEach((xe,ce)=>{let _e=e+"|"+J+B++,Me=O0.get(_e);Me||(Me=Sf(xe,n.tone),O0.set(_e,Me));let Ae=new lt(Me,ee);Ae.castShadow=J==="s",ce.add(Ae)});if(D(t,"s",l),i.size){let X=J4(n.veilO||.62);s.push(X),D(i,"v",X)}(n.vmats||(n.vmats=[])).push(l),n.boxes=0,t.forEach(X=>{n.boxes+=X.length}),t.clear(),i.clear();let Z=n.dispose;n.dispose=()=>{Z(),s.forEach(X=>X.dispose())}},{M:n,p:d,A:x,g:v,I:c,get H(){return n.head},get L(){return n.armL},get R(){return n.armR},aura:S,live:a,veil:m,pix:p,hull:y,cape:b,robe:M,sleeve:g,arm:w,hood:f,skull:u,motes:_,flame:A,ropes:E,at:T,grip:I,stance:C,own:(...B)=>o.push(...B),eyes:(...B)=>{n.eyeCols=B},lerp:us,fr:Mf,rnd:pa,v3:(B,D,Z)=>new q(B,D,Z)}}var mi=(n,e,t={})=>{let i=t.d||10,s=t.w||13.5;n.p(n.I,i,s,t.h||16,e,0,0,t.z||21)},Fs=(n,e,t,i={})=>{let{p:s,I:a,rnd:r}=n,o=i.w||20,c=i.q||12.6;if(s(a,c,o,4.6,e,0,0,27.2),s(a,c+1.2,o+1.6,1.3,t,0,0,24.8),i.rag)for(let l of[1,-1]){for(let h=0,d=Math.round(o/2.5);h<d;h++){let m=1+r(h*3+l)*i.rag;s(a,1.4,o/d-.4,m,h%2?e:t,l*(c/2+.1),-o/2+(h+.5)*o/d,24.4-m/2)}for(let h=0;h<4;h++){let d=1+r(h*9+l)*i.rag;s(a,2.4,1.4,d,h%2?t:e,-c/2+2+h*2.9,l*(o/2+.3),24.4-d/2)}}},qn=(n,e,t=14.4,i={})=>{let{p:s,I:a}=n,r=i.w||14.4,o=i.d||10.9;s(a,o,r,2.2,e,0,0,t),i.buckle!==void 0&&(s(a,1,3.6,3,i.buckle,o/2+.3,0,t),s(a,1.1,1.8,1.4,e,o/2+.45,0,t))},vl=(n,e,t,i={})=>{for(let s of[n.M.legL,n.M.legR])n.p(s,6.6,6,i.h||4.6,e,.2,0,-8.6),n.p(s,8.4,6.6,3,e,1.1,0,-11.6),n.p(s,8.8,7,.9,t,1.1,0,-12.8),n.p(s,7,6.4,1.1,t,.2,0,-6.6)},En=(n,e)=>{e(n.M.legL,1),e(n.M.legR,-1)},ln=(n,e)=>{e(n.L,1),e(n.R,-1)},bl=(n,e,t,i,s,a,r,o,c)=>{for(let[l,h]of[[1,.42],[.92,.7],[.72,.92],[.42,1]])n.p(e,i,t*2*l,t*2*h,s,a,r,o,c)},Wi=(n,e,t,i,s,a,r,o)=>{for(let[c,l,h]of[[1,.62,.62],[.62,1,.62],[.62,.62,1],[.85,.85,.5],[.85,.5,.85],[.5,.85,.85]])n.p(e,t*2*c,t*2*l,t*2*h,i,s,a,r,o)},ro=(n,e,t,i,s,a,r,o,c,l)=>{n.p(e,t,t,i*.55,s,r,o,c),n.p(e,t*.55,t*1.04,i*.5,a,r+t*.26,o,c,l),n.p(e,t*.62,t*.62,i*.28,a,r,o,c+i*.4,l),n.p(e,t*.3,t*.3,i*.2,16777215,r,o,c+i*.58,1),n.p(e,t*.62,t*.62,i*.22,s,r,o,c-i*.36),n.p(e,t*.3,t*.3,i*.16,a,r,o,c-i*.52,l)},V0={Necromancer(n,e){n.tone=[.82,.8];let{p:t,A:i,g:s,I:a,L:r,R:o,aura:c,live:l}=e,h=2899253,d=1779746,m=4546642,x=3860624,v=12124120,S=5937784;e.eyes(x,v),mi(e,h),i(a,[[1,3.4,14,d,5.2,0,20.5],[1,1.2,14,m,5.4,2.4,20.5],[1,1.2,14,m,5.4,-2.4,20.5]]),Fs(e,3492159,m,{w:21,rag:2}),e.robe({c:h,d,e:m,z:15,len:13.4,a:[11.6,15],b:[16.6,22],n:3,rag:2.4,f:d,fw:4}),qn(e,d,15),e.skull(a,7.2,0,25.4,.95),e.skull(a,6.6,0,19.2,.95),e.hood(3029558,4874838,{d}),ln(e,g=>{e.arm(g,h,S),e.sleeve(g,h,{w:8,e:m})}),e.stance([.75,-1],[-.35,-.75]);let p=e.grip(o,{up:1,calm:1,carry:[.06,.05,0]});i(p,[[1.7,1.7,30,8018486,0,0,3],[1.9,1.9,5,6046246,.5,.3,-9],[2.2,2.2,3,9070656,-.4,0,4],[2,2,6,9070656,.4,-.3,17],[3,3,2,6046246,0,0,20]]),e.skull(p,.4,0,25.4,1.7,x,1),i(p,[[3,5.6,1.2,6046246,-1,0,21.4]]),e.flame(p,-.6,0,28.6,{n:16,r:3.6,h:12,s:3.2,cols:[v,8060858,x,1743454]});let y=s(c,0,0,0);e.pix(y,["  GGG  "," GGGGG ","GGGGGGG","G  G  G","GG GGGG","GGG GGG","GGG GG "," GGGGG ","  GGG  ","   GG  ","    G  "],{G:[5959848,1]},{k:1,d:2.4,veil:1});let b=[[3,18,44,1],[-4,24,20,1.1],[5,-22,21,.8]].map(([g,w,f,u])=>{let _=s(c,g,w,f);return e.skull(_,0,0,0,u,x,1),{q:_,x:g,y:w,z:f}}),M=e.v3(0,0,0);l.push((g,w)=>{e.at(r,2,0,-20,M),y.position.set(M.x+1+n.burst*16,M.y+1,M.z+13+Math.sin(w*2.3)*1.2-n.burst*6),y.rotation.z=Math.sin(w*1.3)*.25,y.scale.setScalar(1+n.gather*.25+n.burst*.4),b.forEach((f,u)=>{f.q.position.set(f.x+Math.sin(w*.9+u*2)*2+n.burst*(18+u*6),(f.y+Math.cos(w*.7+u*2)*2)*(1-n.burst*.45),f.z+Math.sin(w*1.7+u*2.1)*2+(34-f.z)*n.burst*.5),f.q.rotation.z=Math.sin(w*.8+u)*.5})})},"Blood Reaper"(n,e){n.tone=[.64,.6];let{p:t,A:i,g:s,I:a,L:r,R:o}=e,c=9080730,l=6054252,h=3356223,d=9314091,m=6231840;e.eyes(16724016);for(let[b,M]of[[r,10.4],[o,-10.4]])b.position.y=M;i(a,[[10,14.5,15,h,0,0,21],[2,12.6,7.4,c,5.4,0,24.6],[2.4,1,7.4,l,5.5,0,24.6],[2.2,5,1,11844292,5.6,3.2,27],[2.2,5,1,11844292,5.6,-3.2,27]]);for(let b=0;b<3;b++)i(a,[[1.8,10-b*1.2,1.9,b%2?l:c,5.2,0,19.8-b*2.1]]);i(a,[[1.6,13,9,l,-5.4,0,24],[1.8,1.2,9,c,-5.6,0,24]]),qn(e,4862494,14,{w:15.4,buckle:c}),Fs(e,d,m,{w:18,q:13}),i(a,[[6,11,3,d,4.5,0,29.2]]);let x=s(a,6.4,0,13);i(x,[[1,7,5,d,0,0,-2.6],[1,6,5,d,0,0,-7],[1,2,3,m,0,2,-10],[1,2.4,2,d,0,-1.6,-9.8],[1.2,1.2,9,m,.1,0,-4.6]]);let v=s(a,-6.2,0,13);i(v,[[1,8,6,d,0,0,-3],[1,7,4,m,0,0,-7.6]]),e.live.push((b,M)=>{let g=n.legL.rotation.y;x.rotation.y=-Math.abs(g)*.7-.04,v.rotation.y=Math.abs(g)*.7+n.flow*.2+Math.sin(M*2)*.03}),En(e,b=>i(b,[[7,6.4,5,c,.2,0,-2.6],[7.4,6.8,1,l,.2,0,-5],[8,5,3.6,c,.6,0,-6.6],[6.8,6.2,4,l,.2,0,-9.2],[9,6.8,3,c,1.2,0,-11.6],[9.2,3,1.2,l,1.4,0,-10.4]])),ln(e,(b,M)=>{e.arm(b,h,l,{w:5}),i(b,[[6.2,6.2,4.6,c,0,0,-8.6],[6.6,6.6,1,l,0,0,-6.6],[6.6,6.6,1,l,0,0,-10.8],[4.8,4.8,3.4,c,0,0,-13.4]])}),i(r,[[10,10,5,c,0,1.4,0],[10.6,10.6,1.4,l,0,1.4,-2.6],[7,7,2,11844292,0,1.6,3],[3,3,3,c,0,2.4,5],[1.8,1.8,3,13685980,0,2.8,7.6],[2,5,2,c,0,7,.6],[1.2,3,1.2,13685980,0,9.6,.8],[5,2,2,c,5.6,1.4,.6]]),i(o,[[8.6,8.6,4.6,c,0,-1,0],[9,9,1.2,l,0,-1,-2.4],[6,6,1.6,11844292,0,-1.2,2.6]]),e.hood(d,11020854,{d:m}),e.pix(n.head,["  MMM  "," MMMMM "," MBMBM ","  MMM  "],{M:6975612,B:h},{x:9.6,z:2.4,k:1.7,d:1.4}),e.stance([.1,-.72,0],[-.1,-1.05,0]);let S=e.grip(o,{up:1,strike:"scythe",late:.2,carry:[1.02,0,-.16],x:2});i(S,[[1.9,1.9,44,8018488,0,0,-5],[2.4,2.4,3,4862494,0,0,-26],[2.6,2.6,4,h,0,0,15.6],[3.4,3.4,2,c,0,0,18.4]]);let p=18,y=3;for(let b=0;b<=22;b++){let M=-1.62+b*.1190909090909091,g=1-Math.pow(Math.abs(M+.1)/1.75,1.7),w=1.2+4.8*Math.max(0,g),f=Math.sin(M)*p,u=y+Math.cos(M)*p,_=(w-1)/2;t(S,1.7,2.7,w,b%5?4869463:3948360,0,f*(1-_/p),y+(u-y)*(1-_/p),0,-M),t(S,1.9,2.7,1,13159894,0,f*(1+.5/p),y+(u-y)*(1+.5/p),0,-M),t(S,1.8,2.7,.8,16726600,0,f*(1-(w-.2)/p),y+(u-y)*(1-(w-.2)/p),1,-M)}},"Toxin Alchemist"(n,e){n.tone=[.85,.8];let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l}=e,h=6054724,d=4475442,m=7370842,x=4911216,v=11599808;e.eyes(3852378,7331978),mi(e,5919808),i(a,[[1,13.6,1.2,4670002,4.6,0,24],[1,1,12,4670002,5.1,0,21]]),qn(e,6965806,14.6,{buckle:12106948});for(let y=0;y<6;y++)t(a,1.2,2.8,3,6965806,5.5,-5+y*2,27-y*2.1,0,.8);i(a,[[1.4,2,3,x,6.2,-2.6,25,1],[1.4,2,1,14210240,6.2,-2.6,27],[1.4,2,3,11591744,6.2,.8,21.4,1],[1.4,2,1,14210240,6.2,.8,23.4],[3,4,4,6965806,4.6,5.4,12.6],[3.2,4.2,1.4,9069632,4.6,5.4,14.4],[3,3,4.4,x,5.2,-5,12.4,1],[3.2,3.2,1,4862494,5.2,-5,13],[2,2,1.4,14210240,5.2,-5,15.2]]),Fs(e,h,d,{w:20,q:12.4,rag:1.6}),i(a,[[4,6,4,14209208,3.6,7,26.4],[5,16,3.6,m,2.6,0,29.4]]),e.cape(a,{x:-7.4,z:26,len:20,w:19,w2:23,c:h,c2:5659968,lin:d,folds:d,n:5,wrap:4,rag:1});for(let y of[1,-1])i(a,[[5,5,13,10135200,-11,y*3.6,24],[5.3,5.3,1.2,6976622,-11,y*3.6,27],[5.3,5.3,1.2,6976622,-11,y*3.6,20],[3.4,3.4,2,6976622,-11,y*3.6,31.4],[1.4,1.4,2,14263872,-11,y*3.6,33.2],[.8,2,6,x,-13.6,y*3.6,23.6,1]]);i(a,[[2,14,2,3817018,-9,0,30]]),En(e,y=>i(y,[[6,5.6,5,6182980,0,0,-3],[6.4,5.8,1.4,4867382,0,0,-6]])),vl(e,6965806,4862494),ln(e,y=>{e.arm(y,5919808,6965806),i(y,[[5.2,5.2,1.6,4862494,0,0,-9],[4.8,4.8,3,6965806,0,0,-11.2]])}),i(r,[[3,6,5,4146239,10.4,0,3.4],[2,4.4,4,6975594,12.2,0,3.2],[.8,2.8,.8,2764330,13.3,0,4.2],[.8,2.8,.8,2764330,13.3,0,2.6]]);for(let y of[1,-1])i(r,[[4.4,4.4,4,5659734,10.6,y*5.4,1.8],[1,3.4,3.2,9081482,13,y*5.4,1.8],[2,5.4,5.4,3422260,9.8,y*4.4,7.4],[1.4,3.8,3.8,x,10.9,y*4.4,7.4,1],[1,1,1.4,15794164,11.4,y*4.4+.9,8.6,1],[14,1.2,2,4862494,2,y*10.2,7.4]]);e.stance([.35,-.95],[-.4,-.75]);let S=e.grip(c,{up:1,x:2,z:-15.4,strike:"blade"});i(S,[[2.2,2.2,3.6,14217432,0,0,0],[3,3,1,13166792,0,0,1.6],[2,2,1.2,10123850,0,0,2.6],[6.6,6.6,6.2,3124812,0,0,-5,1],[7.8,5,4.2,x,0,0,-5.2,1],[5,7.8,4.2,x,0,0,-5.2,1],[5.2,5.2,1.2,v,0,0,-2,1],[1,1.8,2.2,15794164,3.8,1.2,-3.8,1]]),e.motes(S,7,(y,b,M)=>{let g=e.fr(b*.8+y/7);M.x=Math.sin(y*2.4+b)*1.2,M.y=Math.cos(y*2.4+b)*1.2,M.z=3+g*11,M.s=1.5*(1-g)+.3,M.c=y%2?x:v});let p=s(o,2,0,-17);Wi(e,p,3.2,3820080,0,0,0),i(p,[[1.6,1.6,1.4,9083504,0,0,3.4],[.8,.8,2,14207120,.4,0,4.8],[1,1,1,10137722,2.6,1,1.4]]),e.motes(p,5,(y,b,M)=>{let g=e.fr(b*3+y/5);M.x=.4+Math.sin(y*2.4)*3*g,M.y=Math.cos(y*2.4)*3*g,M.z=6+g*2.5,M.s=1.1*(1-g),M.c=y%2?16769152:10157936})},"Soul Stealer"(n,e){n.tone=[.75,.72];let{p:t,A:i,g:s,I:a,L:r,R:o,aura:c,live:l}=e,h=5784422,d=3812167,m=7691400,x=12615935,v=15784191,S=11045512;e.eyes(13664511,13138687),mi(e,h),i(a,[[1,2.2,10,d,5.2,1.6,21],[1,2,8,m,5.2,-3,22]]),Fs(e,6574202,d,{w:21,rag:4.6}),e.robe({c:h,d,e:m,z:14.4,len:9.6,a:[11.4,15],b:[14.6,19],n:2,rag:5}),qn(e,11047786,15),i(a,[[1.4,1.8,6.6,11047786,6.4,-2.4,11.4],[1.6,2.4,1.6,9074256,6.4,-2.4,8],[4.4,4.6,5,11045978,4.6,6.4,11.6],[4.8,5,1.4,13151352,4.6,6.4,13.6],[1,1.4,1.4,6968372,7,6.4,12]]),En(e,f=>i(f,[[6,5.4,6,d,0,0,-4],[5.2,4.8,3,S,0,0,-8.6],[8,6.2,3,6966336,1,0,-11.6]])),e.hood(h,m,{d}),ln(e,(f,u)=>{e.arm(f,h,S,{l:9}),i(f,[[7,7,4,h,0,0,-6.6],[4,4,3,S,0,0,-10.6]]);for(let _=0;_<4;_++)i(f,[[1.8,1.2,2+e.rnd(_+u)*2.6,_%2?h:d,-2.6+_*1.8,u*3.2,-9.6],[1.2,1.8,2+e.rnd(_*3+u)*2.4,_%2?d:h,_%2?3.2:-3.2,-2.6+_*1.8,-9.6]])}),e.stance([.22,-.18],[-.5,-1.42]);let p=e.grip(o,{hang:1,strike:"blade",x:1,z:-14.6}),y=3947082,b=6052464;for(let f=0;f<4;f++)i(p,[[f%2?.8:2,f%2?2:.8,2,9078936,0,0,-1.4-f*1.8]]);i(p,[[3.4,3.4,1.4,b,0,0,-9],[6.4,6.4,1.6,y,0,0,-10.4],[8.2,8.2,1.4,b,0,0,-11.8],[8.2,8.2,1.4,b,0,0,-20.6],[6,6,1.4,y,0,0,-21.8],[2,2,1.4,b,0,0,-23],[4.6,4.6,7,x,0,0,-16.2,1],[3,3,5,v,0,0,-16.2,1]]);for(let[f,u]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(p,1.1,1.1,8,y,f*3.4,u*3.4,-16.2);e.motes(p,8,(f,u,_)=>{let A=u*2.2+f*.8,E=e.fr(u*.5+f/8);_.x=Math.cos(A)*(4+E*3),_.y=Math.sin(A)*(4+E*3),_.z=-19+E*14,_.s=1.5*(1-E)+.3,_.c=f%2?x:v});let M=["  GGGG  "," GGGGGG ","GGDGGDGG","GGDGGDGG","GGGGGGGG","GGGDDGGG","GGGDDGGG"," GGGGGG "," GGGGGGG","  GGGGGG","   GGGGG","    GGG ","     GG ","      G "],g=[[2,24,36,1],[-9,-15,52,1],[4,-25,10,.72]].map(([f,u,_,A],E)=>{let T=s(c,f,u,_);return e.pix(T,M,{G:[E%2?11571440:10514656,1],D:[3807836,1]},{k:A,d:2.6*A,veil:1}),{q:T,x:f,y:u,z:_}});n.veilO=.78;let w=e.v3(0,0,0);l.push((f,u)=>g.forEach((_,A)=>{let E=u*.8+A*2.1,T=n.gather*.55,R=n.burst;A||e.at(o,1,0,-26,w),_.q.position.set(e.lerp(_.x+Math.sin(E)*3,w.x,T)+R*(26+A*7),e.lerp(_.y+Math.cos(E*.8)*3,w.y,T)*(1-R*.5),e.lerp(_.z+Math.sin(E*1.6)*2.6,w.z,T)+(30-_.z)*R*.5),_.q.rotation.set(Math.sin(E)*.14,0,Math.sin(E*.7)*.45)}))},"Shadow Monarch"(n,e){n.headCol=b=>{let M=b>>16,g=b>>8&255,w=b&255,f=(M+g+w)/3;return Math.max(M,g,w)-Math.min(M,g,w)<26&&f>46&&f<182?f>150?7106170:f>120?3421503:2368814:b};let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,live:l}=e,h=2105644,d=3027006,m=11542058,x=8262688,v=15251514;e.eyes(13639728,16732256),mi(e,h),i(a,[[1.2,5.6,12.6,m,5.1,0,20.6],[1.3,.8,12.6,x,5.3,0,20.6],[1.5,4,3.6,15789284,5.4,0,28],[1.7,2.4,2.2,14209224,5.6,0,25.8],[1.4,2,13,d,5.3,3.8,21],[1.4,2,13,d,5.3,-3.8,21]]);for(let b=0;b<4;b++)t(a,.8,1,1,v,6.1,1.4,24-b*2.6);i(a,[[1.4,11,1.2,v,6,0,30],[1.8,2.6,2.6,v,6.6,0,29.6],[.6,1.4,1.4,13639728,7.6,0,29.6,1]]),En(e,b=>i(b,[[6,5.4,9,2500660,0,0,-5],[8.4,6.2,3,1052696,1.2,0,-11.6],[2,5,1,3816522,4.6,0,-10.4]]));for(let b of[1,-1]){let M=s(a,-1,b*10,29,b*-.42,0,b*-.22);i(M,[[12,1.5,9,h,0,0,3.4],[10.6,.8,8,m,.4,b*-1.1,3.6],[6,1.5,4,h,-2.6,0,9],[5,.8,3.4,m,-2.4,b*-1.1,8.8],[2,1.8,3,h,5.4,0,6.6]])}i(a,[[1.5,20,9,h,-10.2,0,33],[.8,18.6,8,m,-9.2,0,33]]),e.cape(a,{x:-8.4,z:30,len:27,w:22,w2:31,c:h,c2:1842471,lin:m,folds:1316125,n:6,wrap:6,rag:.8,rest:.05}),ln(e,b=>{e.arm(b,h,15789284),i(b,[[5,5,1.4,15789284,0,0,-11.4],[4.8,4.8,1,d,0,0,-10],[.8,1,1,v,2.6,0,-10]])}),e.stance([.45,-1],[-.2,-.35]);let S=e.grip(c,{x:2,carry:[-1.12,-.36,0],strike:"blade",reach:33}),p=2892352,y=4864112;i(S,[[1.9,1.9,6,3811920,0,0,2],[2.6,2.6,1.8,y,0,0,5.6],[2.2,9,1.6,y,0,0,-1.6],[2,2,3,y,0,4.4,-3],[2,2,3,y,0,-4.4,-3],[1.5,4,25,p,0,0,-15],[1.7,1,24,11029232,0,.2,-14.6,1],[1.5,3,3.4,p,0,0,-29],[1.5,1.6,3,y,0,0,-32],[1.5,2,2,p,0,2.6,-9],[1.5,2,2,p,0,-2.6,-14],[1.5,2,2,p,0,2.6,-20],[1.3,.7,25,8022184,.1,-2,-15]]);{let b=[[0,0],[16,24],[44,37],[64,13],[54,-8],[46,-2],[38,-16],[28,-8],[18,-20],[10,-10]],M=.72,g=1.9,w=22,f=(A,E)=>{let T=!1;for(let R=0,I=9;R<10;I=R++){let[C,P]=b[R],[F,O]=b[I];P>E!=O>E&&A<(F-C)*(E-P)/(O-P)+C&&(T=!T)}return T},u=(A,E)=>[[44,37],[64,13],[38,-16],[18,-20]].some(([T,R])=>{let I=Math.max(0,Math.min(1,(A*T+E*R)/(T*T+R*R)));return Math.hypot(A-T*I,E-R*I)<2.4}),_=[1,-1].map(A=>{let E=s(a,-9.4,A*3,28),T=s(E,0,A*w,0);for(let R=-15;R<28;R+=g){let I=null,C=()=>{if(!I)return;let P=I.n*g,F=I.y>=w;t(F?T:E,I.c===1?1.7:1,P+.1,g+.1,I.c===1?10099248:R<-2?4657182:3082259,0,A*(I.y+P/2-(F?w:0)),R),I=null};for(let P=1;P<48;P+=g){let F=(P+g/2)/M,O=R/M,z=f(F,O),N=z&&u(F,O)?1:0;I&&(!z||N!==I.c||I.y<w&&P>=w)&&C(),z&&(I?I.n++:I={y:P,n:1,c:N})}C()}return E.visible=!1,{a:E,b:T,s:A}});l.push((A,E)=>_.forEach(T=>{if(T.a.visible=!!A.bat,!A.bat)return;let R=A.still?.2:Math.sin(E*9),I=A.still?0:Math.sin(E*9-.9);T.a.rotation.set(T.s*(.12+R*.42),0,T.s*(.34-R*.12)),T.b.rotation.set(T.s*(-.1+I*.5),0,T.s*.22)}))}e.motes(o,18,(b,M,g)=>{let w=e.fr(M*.7+b/18),f=b*2.4+M*1.6;g.x=3+Math.cos(f)*(1+w*3.4),g.y=Math.sin(f)*(1+w*3.4),g.z=-17.5-w*15,g.s=3.2*(1-w)+.5,g.c=w<.25?10115808:b%3?2759228:4861040})},Puppeteer(n,e){let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=3419188,m=2367272,x=4997192,v=10506456,S=13668607,p=3815492;e.eyes(10506456,12615920),mi(e,d),i(a,[[1.2,5.4,13,5913644,5.2,0,20],[1.4,3.6,3.4,9058976,5.8,0,27],[1.6,2,2.4,S,6,0,25.2]]);for(let _=0;_<4;_++)t(a,.8,1,1,15245376,6,0,23-_*2.2);for(let _ of[1,-1])i(a,[[1.8,2.6,13,x,5.4,_*4,21],[2,4,3.4,x,5.2,_*4.6,27.6]]);let y=[1,-1].map(_=>{let A=s(a,-1,_*4.4,14,0,0,0);return i(A,[[11,6.4,7,d,-.2,_*.9,-3.2],[9,6.2,5,m,-1.6,_*1,-8.6],[2.2,5,3,d,-5,_*1,-12],[.8,1.4,9,x,5.6,_*-2,-4.4]]),A});h.push((_,A)=>y.forEach((E,T)=>{let R=T?n.legR:n.legL;E.rotation.y=Math.max(-.12,R.rotation.y*.5)+n.flow*.14+Math.sin(A*2+T)*.02,E.rotation.x=-(n.swS||0)*.3})),En(e,_=>i(_,[[5.9,5.3,9,3159624,0,0,-5],[8.2,6,2.8,1315868,1.2,0,-11.6]])),ln(e,_=>{e.arm(_,d,15789284),i(_,[[5.4,5.4,2.4,x,0,0,-9.6],[4.6,4.6,1,15789284,0,0,-11.4]])});let b=s(r,-1.4,0,17,.05,-.06,0);i(b,[[26,27,1.8,p,0,0,0],[27,24,1.2,2894388,0,0,-.6],[17,17.6,13,p,0,0,7],[17.6,18.2,3.2,9058976,0,0,2.4],[18.2,18.8,1.2,p,0,0,13.4],[1,3,10,5657702,8.7,4,8]]),e.stance([1.28,-.42],[-1.28,-.42]);let M=8017464,g=[1,-1].map(_=>{let A=e.grip(_>0?o:c,{up:1,x:0,z:-15.4,strike:"keep",carry:[0,0,_*.3]});i(A,[[9,1.2,1.2,M,0,0,-1],[1.2,8,1.2,M,0,0,-1.2],[1.6,1.6,1.6,14263872,0,0,-1]]);let E=s(l,0,0,0),T=s(E,0,0,0),R=2499630;e.pix(T,[" KKKKK ","KKKKKKK","KWKKKWK","KWKKKWK","KKKKKKK","KWKWKWK"," KWWWK "],{K:R,W:[16047359,1]},{k:1.15,d:6.4,x:0,z:13.4}),i(T,[[4,5,6,3420220,0,0,6],[.6,1.4,4,v,2.2,0,6.6,1]]);let I=[[0,3.4,8.4],[0,-3.4,8.4],[0,1.5,3],[0,-1.5,3]].map(([C,P,F],O)=>{let z=s(T,C,P,F);return i(z,[[1.7,1.7,O<2?5.4:4.6,R,0,0,-2.2],[2.2,2.2,1.6,O<2?R:1315868,.3,0,O<2?-5.4:-4.8]]),z});return{s:_,bar:A,q:E,bo:T,li:I}}),w=e.ropes(8,12611839,1),f=e.v3(0,0,0),u=e.v3(0,0,0);h.push((_,A)=>g.forEach((E,T)=>{e.at(E.bar,0,0,-1.6,f);let R=Math.max(1,f.z-31),I=A*2.6+T*1.9;E.q.position.set(f.x+3+n.burst*17,f.y+E.s*1.5*(1-n.burst),R+Math.abs(Math.sin(I))*2.4+n.burst*9),E.q.rotation.z=Math.sin(I*.5)*.4,E.bo.rotation.x=Math.sin(I)*.12,E.li[0].rotation.x=1.5+Math.sin(I)*.7,E.li[1].rotation.x=-1.5+Math.sin(I+1)*.7,E.li[2].rotation.y=Math.sin(I)*.8,E.li[3].rotation.y=-Math.sin(I)*.8,E.q.visible=E.bar.visible,[[0,0,17,0,0],[0,0,9,4,0],[0,0,9,-4,1],[0,0,3,0,2]].forEach((C,P)=>{e.at(E.bar,P===0?4:P===3?-4:0,P===1?3.6:P===2?-3.6:0,-1.6,f),P===0?e.at(E.bo,0,0,17.4,u):P===3?e.at(E.li[2],0,0,-2,u):e.at(E.li[P-1],0,0,-5,u),E.bar.visible?w.set(T*4+P,f,u,.5):w.set(T*4+P,f,f,.01)})}))},"Void Empress"(n,e){let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=3420234,m=2367802,x=5393522,v=10123984,S=1578e4;e.eyes(10506456,12615920),i(a,[[8.6,11.4,9,d,0,0,23.4],[7.6,9.4,5,m,0,0,17],[1.2,6,4,S,4,0,27.4],[1.4,9.4,1.2,v,4.2,0,25],[1.2,1,8,v,4.4,0,20.6],[1.2,1.2,6,x,4.2,3,20.6],[1.2,1.2,6,x,4.2,-3,20.6],[8.6,10.4,1.4,v,0,0,14.6]]),e.robe({c:d,d:m,e:x,z:14.4,len:13.8,a:[9.6,12],b:[20,25],n:4,f:4472418,fw:5,fe:v,hem:6970520});for(let g of[1,-1]){let w=s(a,0,g*7.6,27.6);for(let f=0;f<5;f++)t(w,2.2,1.6,7.4-f*.7,f%2?6977704:5002884,3.4-f*2.2,g*(1.4+f*.2),2.6,0,g*-(.62+f*.08),(f-2)*.16);for(let f=0;f<4;f++)t(w,2,1.4,5,f%2?5002884:8293564,2.6-f*2,g*3.6,1,0,g*-1.05)}ln(e,g=>{e.arm(g,d,S),i(g,[[4.8,4.8,1,v,0,0,-11.4],[4.7,1.2,9,x,0,0,-6]])});let p=s(r,-.4,0,16.4),y=8027796,b=11054276;i(p,[[20.6,21,2.6,y,0,0,0],[21,21.4,.9,b,0,0,1.2],[1.4,3.4,3.6,13648064,10.6,0,.8,1],[1.6,1.4,1.6,16761076,10.9,0,1.4,1]]);for(let[g,w,f,u]of[[9.6,0,13,2.6],[9,4.8,9.6,2.2],[9,-4.8,9.6,2.2],[7,9,11,2.2],[7,-9,11,2.2],[0,10,8,2.2],[0,-10,8,2.2],[-8,8,9,2.2],[-8,-8,9,2.2],[-10,0,9,2.4]])i(p,[[u,u,f*.55,y,g,w,1.2+f*.27],[u*.66,u*.66,f*.36,b,g*1.02,w*1.02,1.2+f*.7],[u*.36,u*.36,f*.2,15001848,g*1.04,w*1.04,1.2+f*.95]]);e.stance([.62,-1.02],[-.62,-1.02]);let M=[[3,23,38,1],[3,-23,38,1],[6,19,13,.68],[6,-19,13,.68]].map(([g,w,f,u],_)=>{let A=s(l,g,w,f),E=s(A,0,0,0);return Wi(e,E,2.4*u,8005856,0,0,0,1),Wi(e,E,1.2*u,14723327,0,0,.2*u,1),e.flame(A,0,0,-2.2*u,{n:22,r:3.8*u,h:22*u,s:2.6*u,sp:1.5+_*.13,cols:[14192895,11821311,9451760,7085776,4853920,2754664]}),e.flame(A,0,0,-1.2*u,{n:9,r:1.6*u,h:11*u,s:1.9*u,sp:2.3,cols:[16047359,13668607,11030776]}),e.motes(A,8,(T,R,I)=>{let C=e.fr(R*(.45+T*.04)+T/8+_*.3),P=T*2.4+_;I.x=Math.cos(P)*(2+C*6)*u,I.y=Math.sin(P)*(2+C*6)*u+Math.sin(R*5+T)*1.6*u,I.z=(8+C*26)*u,I.s=(1.3-C*1)*u+.2,I.c=C<.3?15251711:T%2?10504440:7348440}),{q:A,r:E,x:g,y:w,z:f}});h.push((g,w)=>{let f=g.atk||g.anim==="cast"?1.25:1;M.forEach((u,_)=>{let A=Math.max(n.gather*.8,n.burst*.9);u.q.position.set(e.lerp(u.x,20,A)+n.burst*16,e.lerp(u.y*(.96+.04*f),u.y*.62,A),e.lerp(u.z+Math.sin(w*1.4+_*1.6)*1.8,_<2?30:17,A)),u.q.scale.setScalar(f+Math.sin(w*3+_)*.04+n.burst*.25),u.r.scale.setScalar(1+Math.sin(w*9+_*1.7)*.12)})})},"Plague Doctor"(n,e){n.tone=[.9,.9];let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,live:l}=e,h=4604728,d=3157542,m=6183498,x=14997684,v=3486510,S=4911216;e.eyes(3852378,7399568),mi(e,h),i(a,[[1,1.2,13,d,5.2,0,21]]);for(let M=0;M<3;M++)t(a,.8,1.2,1.2,11046992,5.8,1.8,22-M*3);Fs(e,h,d,{w:21,q:13.4}),i(a,[[11,17,3,m,0,0,29.6],[14,22,1.2,m,0,0,23.8]]),qn(e,6965806,14.8,{buckle:12633292}),i(a,[[5,4,6,6965806,2,8.6,11.8],[5.4,4.4,1.6,9069632,2,8.6,14.2],[1,1.6,1.6,14263872,4.8,8.6,12.6],[3,3,3.4,9069632,4.8,5,12]]),e.robe({c:h,d,e:m,z:14,len:9,a:[11.4,14.8],b:[14.4,18.4],n:2,rag:3,f:d,fw:3.4}),En(e,M=>i(M,[[5.8,5.2,6,3420714,0,0,-3.4]])),vl(e,6965806,4862494),ln(e,M=>{e.arm(M,h,4862494),i(M,[[5.6,5.6,1.6,d,0,0,-8.4],[5,5,4.4,6965806,0,0,-11],[5.4,5.4,1,9069632,0,0,-9.4]])});for(let M=0;M<9;M++){let g=6.6-M*.62,w=6.2-M*.52,f=10.4+M*1.75,u=6-M*M*.085;if(i(r,[[2.1,g,w,M>6?11048298:M%3===2?13944476:x,f,0,u],[2.1,.7,w+.3,11838586,f,0,u]]),M&&M<8&&M%2)for(let _ of[1,-1])t(r,.8,.5,1,8023114,f,_*(g/2+.1),u-.6)}for(let M of[1,-1])i(r,[[2,6,6,2762786,9.2,M*5,9],[1.6,4,4,3124812,10,M*5,9,1],[1,1.8,1.8,13172692,10.6,M*5+.7,9.6,1],[15,1.2,1.8,4862494,1.6,M*10,8]]);let p=s(r,-.6,0,15.8,.03,-.04,0);i(p,[[27,28,1.8,v,0,0,0],[17.4,18,9.4,v,0,0,5],[18,18.6,2.6,6969922,0,0,2.2],[18,18.6,1,2499615,0,0,9.6],[1.2,3.6,3,14263872,9.2,0,2.4],[1.4,1.8,1.4,6969922,9.4,0,2.4]]),e.stance([.3,-.98],[-.35,-.95]);let y=e.grip(c,{up:1,x:2,z:-15,strike:"blade"});i(y,[[2,2,7,13692120,0,0,1],[2.8,2.8,1,15269872,0,0,4.6],[6.4,6.4,6,3124812,0,0,-5.2,1],[7.4,5,4,S,0,0,-5.4,1],[5,7.4,4,S,0,0,-5.4,1],[5,5,1,11599808,0,0,-2.2,1],[1,1.8,2,15794164,3.6,1.2,-4,1]]),e.motes(y,8,(M,g,w)=>{let f=e.fr(g*.6+M/8);w.x=Math.sin(f*7+M)*1.8,w.y=Math.cos(f*6+M)*2.4,w.z=6+f*12,w.s=2*(1-f)+.4,w.c=M%2?7401616:3124812});let b=e.grip(o,{x:2.4,z:-15.4,carry:[0,1.2,0],strike:"blade"});i(b,[[2.6,2.6,8,12643536,0,0,-2],[2.8,2.8,4.4,3852378,0,0,-3.6,1],[3.4,3.4,1,10134190,0,0,2.2],[1,1,4,10134190,0,0,4.4],[3.2,3.2,1,10134190,0,0,6.4],[1.6,1.6,1.4,10134190,0,0,-6.8],[.7,.7,6,14739184,0,0,-10]])},"Mad Scientist"(n,e){let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=14999768,m=12367530,x=3420730,v=5941472,S=11593983,p=15777840,y=12088378,b=9344414;e.eyes(7329535,10151167),mi(e,4867408),i(a,[[1.2,4,12,15261904,4.9,0,21.4],[1.4,1.8,9,3824266,5.4,0,21.6],[1.4,2.8,2,3824266,5.4,0,26.6]]);for(let C of[1,-1])i(a,[[11.4,4.4,16.4,d,0,C*5.6,21],[1.6,2.8,9,16052972,5.9,C*3.9,24.6],[1,3,3,m,6,C*5.4,17]]);i(a,[[1.4,14.4,16.4,d,-5.6,0,21]]);let M=[1,-1].map(C=>{let P=s(a,0,C*4.6,13.6);return i(P,[[11.8,5.6,9.4,d,0,C*1,-4.2],[11.9,5.8,1.2,m,0,C*1,-8.4],[1,1,9,m,5.9,C*-1.4,-4.2],[1,3,2.6,m,6,C*1.4,-2]]),P}),g=s(a,-5.4,0,13.6);i(g,[[1.6,9,9.4,d,0,0,-4.2],[1.8,1,9.4,m,-.1,0,-4.2]]),h.push((C,P)=>{M.forEach((F,O)=>{let z=O?n.legR:n.legL;F.rotation.y=z.rotation.y*.45+n.flow*.1,F.rotation.x=(O?-1:1)*(.06+n.flow*.08+Math.sin(P*2+O)*.015)-(n.swS||0)*.25}),g.rotation.y=n.flow*.35+Math.sin(P*1.8)*.03,g.rotation.x=-(n.swS||0)*.3}),En(e,C=>i(C,[[5.9,5.3,9,x,0,0,-5],[8.2,6,2.8,2761760,1.2,0,-11.6]])),ln(e,C=>{e.arm(C,d,6965806),i(C,[[5.2,5.2,1.4,m,0,0,-9.6],[4.8,4.8,3.4,6965806,0,0,-11.8]])});for(let[C,P,F,O,z,N,G,H]of[[-2,0,17.4,20,20,4,0,0],[-8.6,0,9,5,21,15,0,0],[2,0,20,8,10,7,0,-.3],[-3,5,21,7,6,9,-.35,-.5],[-3,-5,21,7,6,9,.35,-.5],[-8,0,21,7,8,9,0,-.8],[-9,7,17,6,6,10,-.7,-.7],[-9,-7,17,6,6,10,.7,-.7],[-5,10.6,14,8,5,9,-.8,-.2],[-5,-10.6,14,8,5,9,.8,-.2],[-8,11,8,6,4,8,-1,-.3],[-8,-11,8,6,4,8,1,-.3],[6,5.6,18.6,5,5,5,-.4,.1],[6,-5.6,18.6,5,5,5,.4,.1],[-12,0,13,5,10,9,0,-1]])t(r,O,z,N,(Math.abs(P)+F|0)%3?b:11844290,C,P,F,0,G,H);for(let C of[1,-1])i(r,[[2,5.8,5.8,4864552,9.4,C*4.4,7],[1.4,4,4,v,10.4,C*4.4,7,1],[1,1.4,1.6,15794175,10.9,C*4.4+.8,8,1]]);i(r,[[1.4,3,1.2,4864552,10,0,7]]),i(a,[[5,13,12,5591116,-9,0,22],[1,11,3,3814964,-11.6,0,19],[.8,2,1.6,16732224,-11.9,3,19.2,1],[.8,2,1.6,5308272,-11.9,-3,19.2,1]]);for(let C of[1,-1]){for(let P=0;P<4;P++)t(a,4.4,4.4,1.2,P%2?y:14193740,-9.4,C*4.6,29+P*1.7);i(a,[[2,2,9,3814964,-9.4,C*4.6,31]]),Wi(e,a,2.6,S,-9.4,C*4.6,38,1)}e.stance([-.52,-1.1,0],[-.16,-1.02,0]);let w=e.grip(c,{up:1,strike:"blade",x:2,z:-13,carry:[-.5,-1.42,0],reach:24});i(w,[[4.4,4,11,v,0,0,-4],[4.8,2.4,12,3828376,.2,0,-3],[2.6,2.8,5,6965806,-3.2,0,1],[3.4,3.4,4,3817032,0,0,4],[2.8,2.8,12,6975608,0,0,-14],[1.4,1.4,8,S,2.4,0,-5,1]]);for(let C=0;C<4;C++)t(w,5.4,5.4,1.5,p,0,0,-10.6-C*2.5);i(w,[[4,4,2,16773280,0,0,-20.6,1],[2.4,2.4,2,16777215,0,0,-22,1]]),e.motes(w,8,(C,P,F)=>{let O=1+n.gather*.8+n.burst*3.4,z=e.fr(P*(3.2+n.gather*3)+C/8),N=C*2.4;F.x=Math.cos(N)*z*4.4*O,F.y=Math.sin(N)*z*4.4*O,F.z=-22.6-z*3*O,F.s=1.5*(1-z)*O,F.c=C%2?16769120:16775376});let f=e.ropes(22,9100543,1),u=e.ropes(7,2763828,0),_=e.v3(0,0,0),A=e.v3(0,0,0),E=e.v3(0,0,0),T=[e.v3(0,0,0),e.v3(0,0,0)],R=[[-9.4,4.6,38],[-9.4,-4.6,38]],I=(C,P,F,O,z,N,G)=>{T[0].copy(F);for(let H=0;H<P;H++){let $=(H+1)/P,K=Math.floor(z*14)+H*7+N*31,V=H===P-1?0:G;T[1].copy(F).lerp(O,$),T[1].x+=(e.rnd(K)-.5)*V,T[1].y+=(e.rnd(K+5)-.5)*V,T[1].z+=(e.rnd(K+9)-.5)*V,f.set(C+H,T[0],T[1],.8),T[0].copy(T[1])}};h.push((C,P)=>{let F=Math.floor(P*14),O=z=>e.rnd(F+z*17)>.25;e.at(a,...R[0],_),e.at(a,...R[1],A),I(0,6,_,A,P,0,5);for(let z=0;z<2;z++){e.at(a,...R[z],_);let N=Math.floor(P*5)+z*9;if(E.set(_.x+(e.rnd(N)-.3)*12,_.y+(z?-1:1)*(8+e.rnd(N+3)*9),_.z-6+e.rnd(N+6)*16),O(z))I(6+z*8,8,_,E,P,z+1,5);else for(let G=0;G<8;G++)f.set(6+z*8+G,_,_,.01)}if(e.at(a,-7,-6.6,18,_),e.at(w,0,0,5.4,A),w.visible){T[0].copy(_);for(let z=0;z<7;z++){let N=(z+1)/7;T[1].copy(_).lerp(A,N),T[1].z-=Math.sin(N*Math.PI)*6,T[1].y-=Math.sin(N*Math.PI)*7,u.set(z,T[0],T[1],1.3),T[0].copy(T[1])}}else for(let z=0;z<7;z++)u.set(z,_,_,.01)})},"Demon Knight"(n,e){let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,live:l}=e,h=3947076,d=5591646,m=2499628,x=16742944,v=16760912,S=11035182;e.eyes(16747050,16760928);for(let[b,M]of[[o,10.6],[c,-10.6]])b.position.y=M;i(a,[[10.6,15,15,h,0,0,21],[2,13,7.6,d,5.2,0,24.4],[2.4,1,7.6,S,5.4,0,24.4],[1.6,10,1,S,5.8,0,20.6],[1.8,.8,4,x,6.4,3.6,25,1,.4],[1.8,.8,3,x,6.4,4.8,23,1,-.6],[1.8,.8,5,x,6.4,-4,24.4,1,-.35],[1.8,.8,3,v,6.5,-3,22.6,1,.7],[1.8,9,2.2,d,4.8,0,18.4],[1.8,8,2.2,m,4.8,0,16]]),i(a,[[1.8,13,10,d,-5.4,0,23.6],[2,1,7,x,-5.6,0,24,1,.2],[2,.8,4,x,-5.6,3,22,1,-.5]]),qn(e,m,13.8,{w:16,buckle:S}),i(a,[[1.2,2,1.6,x,6.6,0,13.8,1]]);for(let b of[1,-1]){let M=s(a,0,b*5,12.6);i(M,[[11.6,6,4.6,d,0,b*1,-2],[11.8,6.2,1,S,0,b*1,-4.4],[10.6,5.4,3,h,0,b*1,-5.8]]),l.push(()=>{M.rotation.y=(b>0?n.legL:n.legR).rotation.y*.55,M.rotation.x=b*.06})}let p=s(a,6.4,0,12.6);i(p,[[1.2,4.6,8,6036504,0,0,-4],[1.3,2,2.4,6036504,0,0,-8.6]]),l.push(()=>{p.rotation.y=-Math.abs(n.legL.rotation.y)*.6}),En(e,b=>i(b,[[7,6.4,5,h,.2,0,-3],[8,5.4,3.8,d,.8,0,-6.2],[8.4,2,2,S,1,0,-6.2],[7,6.4,4,h,.2,0,-9.2],[7.4,.8,3,x,.4,1.4,-9.2,1],[9.2,7,3,d,1.2,0,-11.6],[9.4,7.2,.8,S,1.2,0,-12.7]])),ln(e,(b,M)=>{e.arm(b,m,d,{w:5}),i(b,[[6.4,6.4,5,h,0,0,-8.8],[6.8,6.8,1,S,0,0,-6.6],[6.8,6.8,1,S,0,0,-11],[.8,1,4,x,3.4,.8,-8.8,1],[11,10.4,4.6,d,0,M*1.6,0],[9.6,9,2.4,h,0,M*1.8,3],[6.4,6,1.6,d,0,M*2,4.8],[11.4,10.8,1.2,S,0,M*1.6,-2.4],[1,.9,4.4,x,5.4,M*1.6,1,1,M*.5],[1,.9,3,v,5.5,M*3.4,.4,1,M*-.5]]),e.flame(b,-.6,M*2.4,5,{n:16,r:4.2,h:13,s:3.6,dy:M*.12})});for(let b of[1,-1]){let M=s(r,-.6,b*10.2,12,b*-.95,0,0);for(let g=0;g<7;g++){let w=5.4-g*.66;t(M,w,w,3.8,g<2?6964784:g<5?10120262:14203020,0,0,1.6),g<6&&t(M,w+.4,w+.4,.6,5913126,0,0,3),M=s(M,0,0,3.2,b*(g<1?-.1:g<4?.42:.06),-.03,0)}}i(r,[[2,20.8,1.4,S,9.4,0,13.4],[2,1.4,9,S,10,0,15.6]]),e.stance([.2,-.25],[-.25,-.4]);let y=e.grip(c,{x:2,carry:[-1.1,-.4,0],strike:"blade",reach:31});i(y,[[2.2,2.2,7,4862494,0,0,2.4],[3.2,3.2,2,S,0,0,6.6],[2.6,11,2,d,0,0,-1.8],[2.8,2,3.4,S,0,5.4,-2.4],[2.8,2,3.4,S,0,-5.4,-2.4],[1.8,5,24,15751704,0,0,-14.6,1],[2,2.6,24,16756800,0,0,-14.2,1],[2.1,1,20,16773296,0,0,-13,1],[1.8,3.4,3,16747050,0,0,-27.6,1],[1.8,1.6,2.6,16765040,0,0,-30,1]]),e.motes(y,22,(b,M,g)=>{let w=e.fr(M*1.6+b/22+e.rnd(b)*.3),f=-4-e.rnd(b+3)*24;g.x=Math.sin(b*3+M*4)*1.2,g.y=2+w*7,g.z=f-w*2,g.s=3.2*(1-w)*(.5+e.rnd(b+8)*.6)+.3,g.c=w<.3?16769152:w<.65?16748592:14170648})},"Gravity Weaver"(n,e){n.tone=[.82,.8];let{p:t,A:i,g:s,I:a,L:r,R:o,aura:c,live:l}=e,h=4600418,d=3022918,m=6703758,x=10510576,v=14729471,S=14198920;e.eyes(11563263,13672703),n.clear(n.legL,n.legR),mi(e,h),i(a,[[1,4.6,14,d,5.1,0,21],[1.2,.8,14,x,5.4,2.6,21,1],[1.2,.8,14,x,5.4,-2.6,21,1],[1.8,3,3,15259903,6.2,0,24.6,1],[1.6,4.4,1.2,14263872,6,0,27],[1.6,1.4,3,14263872,6.1,0,27.6]]),Fs(e,5586296,m,{w:22,q:13.4}),qn(e,9075352,15.2),e.robe({c:h,d,e:m,z:15,len:17,a:[11.4,14.8],b:[17,23],n:4,f:d,fw:5,fe:x,feg:1,hem:m,rag:2.4}),e.hood(h,m,{d}),ln(e,b=>{e.arm(b,h,S),e.sleeve(b,h,{w:9.4,e:x,g:1}),i(b,[[7,7,3,d,0,0,-9]])}),e.stance([.72,-1.02],[-.72,-1.02]);let p=[];for(let b=0;b<8;b++){let M=s(c,0,0,0),g=1.6+e.rnd(b+2)*2.8;i(M,[[g*1.3,g,g,8022648,0,0,0],[g,g*1.3,g*.7,6049374,0,0,-.2],[g*.8,g*.8,g*1.3,9338506,0,0,0]]),p.push({q:M,a:b*.785,r:21+e.rnd(b)*6,z:8+e.rnd(b+7)*42})}let y=[[4,25,38,14718010,16760928,10510576,-.5],[4,-25,38,5929688,10537215,14708896,.45]].map(([b,M,g,w,f,u,_])=>{let A=s(c,b,M,g,_,0,0),E=s(A,0,0,0,0,.42,0);Wi(e,A,3,w,0,0,0,1),i(A,[[1,2,2,f,2.8,.6,1,1]]);for(let T=0;T<22;T++){let R=T*Math.PI/11;t(E,1.2,2.7,1.2,T%5?u:16777215,Math.sin(R)*4.6,Math.cos(R)*8.6,0,1,0,0,Math.atan2(-Math.sin(R)*8.6,-Math.cos(R)*4.6)+Math.PI/2)}return{q:A,o:E,y:M,z:g,k:_}});l.push((b,M)=>{!b.dead&&!(b.dash>=0)&&(n.root.position.z+=(5+Math.sin(M*1.8)*1.4)*(b.size||1.55)),p.forEach((g,w)=>{let f=g.a+M*.35+n.gather*1.2,u=n.burst,_=n.gather*(1-u);g.q.position.set(Math.cos(f)*g.r*(.7-.3*_)*(1-u*.5)+u*34+_*10,Math.sin(f)*g.r*(1-.5*Math.max(_,u)),e.lerp(e.lerp(g.z+Math.sin(M*1.1+w)*2.4,60+w%3*4,_),30+w%4*3,u)),g.q.rotation.set(M*.6+w,M*.4+w,0)}),y.forEach((g,w)=>{g.q.position.z=g.z+Math.sin(M*1.3+w*2)*1.8,g.q.rotation.x=g.k+Math.sin(M*.7+w)*.1,g.o.rotation.x=Math.sin(M*.9+w)*.18})}),e.motes(c,12,(b,M,g)=>{let w=e.fr(M*.4+b/12),f=b*2.4+M*.6;g.x=Math.cos(f)*(6+b%3*3),g.y=Math.sin(f)*(8+b%4*3),g.z=-4+w*16,g.s=1.6*(1-w)+.3,g.c=b%3?x:v})},"Mecha Tyrant"(n,e){n.tone=[.64,.62];let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,live:l}=e,h=10131084,d=7105124,m=10115636,x=3948100,v=16725028,S=16752768;e.eyes(16719904,16732224),n.clear(o,c,n.legL,n.legR),o.position.set(0,14,28),c.position.set(0,-14,28),n.legL.position.y=5.2,n.legR.position.y=-5.2,i(a,[[13,20,10,h,0,0,25],[13.6,1,10.4,d,0,0,25],[2,8,7.6,h,6.6,5.2,25.6],[2,8,7.6,h,6.6,-5.2,25.6],[2.3,2.6,2.2,m,6.7,6,23.4],[2.3,1.6,3,m,6.7,-7,27],[2.3,1,1,x,6.8,2.4,28.4],[2.3,1,1,x,6.8,-2.4,28.4],[10,12,7,x,0,0,17.6],[12,15.6,4,h,0,0,13.2],[12.4,4,2.4,m,0,4.6,12.6],[14,11,3,d,0,0,30.6]]);for(let y=0;y<4;y++)t(a,1.2,8.6-y*1,1.1,y%2?S:v,5.2,0,20.8-y*1.8,1);Wi(e,a,2.6,v,6.4,0,24.4,1),i(a,[[1.8,6.6,1,x,7.4,0,27.4],[1.8,6.6,1,x,7.4,0,21.4],[1.8,1,6.6,x,7.4,3.2,24.4],[1.8,1,6.6,x,7.4,-3.2,24.4]]);for(let y of[1,-1])i(a,[[2,2,8,12104874,1,y*6.6,18],[2.8,2.8,3,x,1,y*6.6,20.4]]);i(a,[[4.6,4.6,12,d,-5.6,8,35],[5.4,5.4,2,x,-5.6,8,41],[5,5,1.2,m,-5.6,8,36],[9,14,9,d,-8.6,0,25],[1,10,1,v,-13.2,0,27,1],[1,10,1,v,-13.2,0,24.6,1]]),e.motes(a,10,(y,b,M)=>{let g=e.fr(b*.6+y/10);M.x=-5.6-g*8+Math.sin(y*2+b)*1.4,M.y=8+Math.cos(y*3)*2*g,M.z=42+g*15,M.s=2+g*3.4*(1-g*.6),g>.8&&(M.s*=(1-g)*5),M.c=y%2?6052440:7828590}),i(r,[[2,16,3,d,9.4,0,11.6],[3,14,4,8289398,8.8,0,1.6],[1.4,10,1,x,10.6,0,2.2],[3.4,5,5,x,8.2,-4.4,7.2],[1.6,3.4,3.4,v,10.2,-4.4,7.2,1],[4,2,6,d,0,10.8,7],[4,2,6,d,0,-10.8,7],[1.2,1.2,7,x,-4,9.6,20],[1.8,1.8,1.8,v,-4,9.6,24,1]]),i(o,[[14,12,10,h,0,2.4,1.4],[11,9,2.4,h,0,2.6,7.4],[14.6,12.6,1.6,d,0,2.4,-3],[14.4,5,3.4,m,0,4,4],[2,2,5,d,3,5,9.6],[2,2,4,d,-3,5,9],[14.4,1.2,10,d,0,-1,1.4],[6,6,5,x,0,1.4,-6],[2,2,6,12104874,3.4,1.4,-6],[11,11,9,h,.6,1.8,-13.4],[11.6,11.6,1.6,m,.6,1.8,-9.8],[10.6,10.8,7,d,1.2,1.8,-20.6],[1,9.6,1,x,6.7,1.8,-19]]);for(let y=0;y<4;y++)t(o,3,2.2,4.4,h,6,-2.2+y*2.7,-22);i(o,[[4,3,4,h,3,-4.4,-19.4]]),i(c,[[12,10.6,9,h,0,-1.8,1],[9,8,2,h,0,-2,6.4],[12.6,11.2,1.4,d,0,-1.8,-3],[12.4,4,2.6,m,0,-3,-1],[1.8,1.8,5,13157562,2,-3,9],[1.8,1.8,4,13157562,-2,-4,8.4],[5.4,5.4,6,x,0,-1.2,-6],[1.8,1.8,6,12104874,-3,-1.2,-6],[8.6,8.6,6.4,h,0,-1.2,-11.6],[9,9,1.2,m,0,-1.2,-9.4],[6.4,6.4,3,x,.4,-1.2,-15.6]]),Wi(e,c,2.8,v,2.2,-1.2,-17,1);let p=[1,-1].map(y=>{let b=s(c,1,-1.2+y*3.6,-16);return i(b,[[3.6,2.8,5,d,0,y*1.4,-2],[3.2,2.6,5,h,.4,y*2.6,-6.4],[2.8,2.4,4,h,.8,y*1.4,-10],[2.2,2,3,14210250,1,y*-.6,-12.4]]),b});p.push((y=>(i(y,[[3,3,5,d,1.6,0,-2],[2.6,2.8,4,h,2.6,0,-6],[2.2,2,3,14210250,1.6,0,-9]]),y))(s(c,3.6,-1.2,-16))),l.push((y,b)=>{let M=y.anim==="attack"?.5-Math.sin(Math.min(1,y.q||0)*Math.PI)*.75:Math.sin(b*1.6)*.12+.1;p[0].rotation.x=M,p[1].rotation.x=-M,p[2].rotation.y=-M}),En(e,(y,b)=>i(y,[[9,8,5.4,h,0,0,-2],[6,5.4,2.4,x,0,0,-5.6],[2,2,5,12104874,-3.6,0,-6],[10,8.4,5.6,h,0,0,-8.8],[10.4,3.4,2.4,m,0,b*2,-8],[10.2,1,5.6,d,0,0,-8.8],[12.4,9.6,3,d,1.4,0,-11.8],[3,9.8,1.6,h,6.6,0,-11.6]])),e.stance([.2,-.18],[-.22,-.4])},"Chrono Thief"(n,e){n.tone=[.85,.82];let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=3290174,m=2237484,x=4737880,v=16765024,S=16051416;e.eyes(3852378,7401632),mi(e,d),i(a,[[1,1.2,13,m,5.1,0,21],[2,15,3.4,m,3.4,0,29]]);for(let g=0;g<7;g++)t(a,1.4,2.6,2.8,6965806,5.4,-5.4+g*1.8,27.4-g*1.9,0,.78),g<4&&t(a,1.4,2.6,2.8,6965806,5.4,5.4-g*1.8,27.4-g*1.9,0,-.78);i(a,[[1.8,3.6,3.6,14263872,6.1,.2,21.4],[1.9,1.8,1.8,m,6.3,.2,21.4],[1.8,2.6,2.6,14263872,6,5,26.6]]),qn(e,6965806,14.4,{buckle:14263872}),i(a,[[3,3.6,4,6965806,5,-5,13],[3.2,3.8,1.2,9069632,5,-5,14.8],[3,3.6,4,6965806,-1,7.6,12.6],[2,2.6,2.6,14263872,6,5,12.4],[1.4,1.4,1.4,S,7.2,5,12.4]]),En(e,g=>i(g,[[6,5.4,6,2763830,0,0,-3.4],[6.2,5.6,1,4862494,0,0,-4]])),vl(e,6965806,4862494,{h:5.6}),ln(e,(g,w)=>{e.arm(g,d,6965806),i(g,[[5.6,5.6,2.6,x,0,0,-1.4]])}),i(o,[[6.6,6.6,6.4,14263872,0,0,-9.4],[7,7,1.2,11041320,0,0,-6.6],[7,7,1.2,11041320,0,0,-12],[1.2,3.4,3.4,7329535,3.6,0,-9.4,1],[1.4,1.2,1.2,15794175,3.8,.7,-8.6,1],[5.2,5.2,3.4,14263872,.2,0,-13.8],[3.4,1.6,3.4,15779944,0,3.8,-9.4],[2,2,2,11041320,-3.6,0,-9.4]]),i(c,[[5.4,5.4,4,4862494,0,0,-10],[5.7,5.7,1,14263872,0,0,-8.2]]);for(let g of[1,-1])i(r,[[2,5.8,5.8,9071156,9.6,g*4.4,7],[1.4,4,4,3124842,10.6,g*4.4,7,1],[1,1.6,1.6,13696992,11.1,g*4.4+.8,8,1],[14,1.2,2,4862494,2,g*10.2,7]]);i(r,[[1.4,20.4,6,2369070,9.7,0,1.6]]);let p=s(a,-9.4,11.4,33,0,0,0);bl(e,p,8.6,3,11041320,0,0,0),bl(e,p,7.6,3.6,14263872,0,0,0),bl(e,p,6,4.2,S,0,0,0);for(let g=0;g<12;g++){let w=g*Math.PI/6;t(p,4.6,g%3?.7:1.1,g%3?.7:1.4,3812380,0,Math.sin(w)*4.9,Math.cos(w)*4.9)}i(p,[[2,3,2.4,14263872,0,0,9.8],[1.4,4.4,1.2,14263872,0,0,11.4],[6,3,3,4862494,3,-4,-6]]);let y=[[1.2,3.2],[.8,4.6]].map(([g,w],f)=>{let u=s(p,0,0,0);return i(u,[[4.9+f*.3,g,w,2102284,0,0,w/2]]),u});i(p,[[5.6,1.4,1.4,11041320,0,0,0]]),e.stance([.15,-.3],[-.35,-1.15]);let b=e.grip(c,{strike:"keep",up:1,x:2,z:-15}),M=s(b,0,0,0);i(M,[[8.6,8.6,1.6,14263872,0,0,-7.4],[7,7,1,11041320,0,0,-6.2],[8.6,8.6,1.6,14263872,0,0,7.4],[7,7,1,11041320,0,0,6.2],[5.6,5.6,2.2,14218495,0,0,4.6],[4,4,1.8,14218495,0,0,2.6],[2,2,1.6,v,0,0,0,1],[4,4,1.8,v,0,0,-2.6,1],[5.6,5.6,2.2,v,0,0,-4.6,1],[3,3,1.4,16774336,0,0,2,1]]);for(let[g,w]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(M,1,1,13,13146680,g*3.5,w*3.5,0);e.motes(b,12,(g,w,f)=>{let u=w*1.5+g*.524,_=e.fr(w*.4+g/12);f.x=Math.cos(u)*7.4,f.y=Math.sin(u)*7.4,f.z=2+_*22,f.s=1.5*(1-_)+.3,f.c=g%3?v:16774336}),h.push((g,w)=>{y[0].rotation.x=-w*.35,y[1].rotation.x=-w*2.1;let f=e.fr(w/6),u=f>.86?(f-.86)/.14:0;M.position.set(1+n.burst*9,0,12.6+Math.sin(w*2)*1+n.gather*3),M.scale.setScalar(1+n.gather*.2+n.burst*.3);let _=g.act==="hit"?Math.min(1,(g.u||0)/.6):u;M.rotation.set(0,_*_*(3-2*_)*Math.PI,w*.5+n.gather*2)})},"Swarm Queen"(n,e){n.tone=[.62,.6];let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=9067572,m=5912604,x=15253546,v=13145660,S=4876836,p=11591744;e.eyes(7331936,9105520),n.clear(o,c,n.legL,n.legR),n.veilO=.72,i(a,[[9,11.4,9,d,0,0,23.6],[10.4,14,4.6,v,0,0,27.6],[11,12,2,14725216,0,0,29.8],[1.4,7,5,v,4.8,0,24],[1.2,4.4,1.2,x,5,0,20.6],[1.2,4,1.2,m,5,0,19.2],[5.6,6.4,5,m,0,0,17.4],[8.6,10,4,d,0,0,14]]);for(let _=0;_<6;_++)t(a,2,2,2.4,_%2?v:14725216,5.4,-6+_*2.4,25.6);let y=s(a,-3,2,14,0,.62,-.2);[[8,8.6,3.2,x],[10.4,11,3.2,S],[12,12.6,3.4,x],[12,12.4,3.4,S],[10.4,10.6,3.2,x],[7.6,7.6,3,S],[4.4,4.4,3,x],[1.6,1.6,4,2759696]].forEach(([_,A,E,T],R)=>{t(y,_,A,E+.3,T,-R*.5,0,-1.6-R*3.1),R>0&&R<6&&t(y,_+.4,A*.4,1,R%2?p:16773280,-R*.5,0,-1-R*3.1)}),h.push((_,A)=>{y.rotation.y=.62+Math.sin(A*2.2)*.07+n.flow*.2,y.rotation.z=-.2+Math.sin(A*1.3)*.08});let b=[];for(let _ of[1,-1]){let A=s(a,-5.4,_*3.4,28),E=s(a,-5.4,_*3.4,22);[[1,4],[4,5.6],[8,7.4],[12,8.6],[16,9],[20,8.4],[24,6.6],[27,4]].forEach(([R,I])=>e.veil(A,.8,4.2,I,14208188,0,_*R,I*.18)),i(A,[[1.2,28,1.1,9073760,0,_*14,4.8],[1.2,20,.8,11049088,0,_*11,1]]);for(let R=0;R<5;R++)t(A,1.2,.7,5,11049088,0,_*(5+R*4.6),1.6,0,_*.4);[[1,3],[4,4.6],[8,6],[12,6.4],[15.4,4.6]].forEach(([R,I])=>e.veil(E,.8,4.2,I,14734532,0,_*R,0)),i(E,[[1.2,17,1,9073760,0,_*8.6,2.6],[1.2,12,.7,11049088,0,_*7,-.4]]),b.push({w:A,u:E,s:_})}h.push((_,A)=>b.forEach(E=>{let T=Math.sin(A*34),R=.55+n.flow*.3;E.w.rotation.set(E.s*(.34+T*.24*R),0,E.s*(-.34+T*.3*R)),E.u.rotation.set(E.s*(-.24-T*.2*R),0,E.s*(-.3-T*.26*R))}));let M=(_,A,E)=>i(_,[[3.2,3.2,6,A,0,0,-2.6],[4,4,2,m,0,0,-6],[2.6,2.6,6.4,A,.5,0,-9.4],[3.4,2.8,2,m,.8,0,-12.8],[1,1,2.6,2759696,1.8,.9,-14.6],[1,1,2.6,2759696,1.8,-.9,-14.6]]);ln(e,_=>M(_,d));let g=[1,-1].map(_=>{let A=s(a,1.4,_*6,21.4);return M(A,8015402),A.scale.setScalar(.86),{q:A,s:_}});h.push((_,A)=>g.forEach(E=>{let T=E.s>0?n.armL:n.armR;E.q.rotation.set(E.s*(.75+Math.sin(A*1.9)*.05),T.rotation.y*.55-.35,0)})),En(e,_=>i(_,[[4.4,4.2,5.4,d,0,0,-2],[5,4.6,1.6,x,0,0,-4.8],[3,3,5,m,-1,0,-7.6],[3.4,3.2,1.4,d,-1.2,0,-10],[6.4,3.4,2,m,.8,0,-12],[2,1,1,2759696,4.6,1,-12.4],[2,1,1,2759696,4.6,-1,-12.4]]));let w=s(r,-.6,0,17.4);i(w,[[12,12.6,2.4,x,0,0,0],[12.4,13,.8,16773280,0,0,-.8],[1.2,2,2,13641784,6.4,0,.4,1]]);for(let[_,A]of[[6,0],[5.4,5],[5.4,-5],[0,6],[0,-6],[-5.4,5],[-5.4,-5],[-6,0]])i(w,[[1.9,1.9,_===6?5:3.6,x,_,A,_===6?3.4:2.8],[1.2,1.2,1.2,16774320,_,A,_===6?6.4:5]]);let f=[1,-1].map(_=>{let A=s(r,6.4,_*4,16);for(let E=0;E<6;E++)t(A,1.6-E*.1,1.6-E*.1,3.4,m,0,0,1.5),A=s(A,0,0,2.9,_*(E<2?-.22:.34),E<3?.1:.3,0);return i(A,[[2.2,2.2,2.2,3810320,0,0,.6]]),A});for(let _ of[1,-1])i(r,[[2.4,6,8,2775588,9.4,_*5,8.2],[1.8,4.6,6.4,7331936,10.6,_*5,8.6,1],[1,1.8,2,15794160,11.6,_*5+1,10.6,1],[3.4,2.2,4,m,10.6,_*2.2,.4],[2,1.4,2.4,3810320,11.6,_*1.4,-2]]);let u=[];for(let _=0;_<7;_++){let A=s(l,0,0,0),E=s(A,0,0,1.6);i(A,[[4.4,2.8,2.8,x,0,0,0],[1.1,3,3,2761752,.4,0,0],[1.1,3,3,2761752,-1.4,0,0],[1.4,2.2,2.2,2761752,2.6,0,0],[1,.7,.7,2761752,-2.8,0,0]]),i(E,[[1.8,6.4,.5,15267071,0,0,.4]]),u.push({q:A,w:E,i:_})}h.push((_,A)=>u.forEach(E=>{let T=E.i*.9+A*(.7+E.i%3*.14),R=20+E.i%3*5,I=n.burst,C=1-n.gather*.35*(1-I)-I*.6;E.q.position.set(Math.cos(T)*R*.75*C+I*(26+E.i*5),Math.sin(T)*R*C,12+E.i*6.4+Math.sin(A*3+E.i*2)*2.4+(24-E.i*5)*.6*I),E.q.rotation.z=(T+Math.PI/2)*(1-I),E.w.rotation.x=Math.sin(A*50+E.i)*.5})),e.stance([.5,-.55],[-.5,-.55])},"Ice Archmage"(n,e){n.tone=[.96,.92];let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=10931690,m=7315402,x=13953786,v=4881588,S=3826842,p=16055039,y=9099519,b=14214384;e.eyes(5818623,11069695),mi(e,d),i(a,[[1.2,6,14,v,5,0,20.6],[1.4,1,14,S,5.2,0,20.6],[1.6,1.8,14,p,5.4,3.6,21],[1.6,1.8,14,p,5.4,-3.6,21]]),Fs(e,x,p,{w:21,q:13.2}),qn(e,8034488,15,{buckle:p}),e.robe({c:d,d:m,e:x,z:14.6,len:13.4,a:[11.6,15],b:[16.4,21.6],n:3,f:v,fw:6,fe:p,hem:p}),i(a,[[1.6,1,10,y,7.6,1.6,8.4],[1.6,1,10,y,7.6,-1.6,8.4]]),En(e,u=>i(u,[[8.4,6.2,3,S,1,0,-11.6]])),e.hood(d,p,{d:m});for(let u of[1,-1])i(r,[[2,5.4,1.6,p,9.8,u*4.6,10,0,u*.12]]);let M=s(r,9.6,0,3.4,0,.34,0);i(M,[[2.6,13,4,p,0,0,0],[2.8,11.4,4.4,15003898,.2,0,-3.6],[2.8,9.4,4.4,p,.2,0,-7.2]]);let g=s(M,.2,0,-9);i(g,[[2.6,7,4,15003898,0,0,-1.6],[2.4,4.6,4,p,0,0,-5],[2,2.4,3,15003898,0,0,-7.8]]),i(M,[[1,1.2,9,12901614,1.6,2.6,-4],[1,1.2,9,12901614,1.6,-2.6,-4],[1.6,6.4,1.8,p,1.6,3.4,2.4,0,-.3],[1.6,6.4,1.8,p,1.6,-3.4,2.4,0,.3]]),h.push((u,_)=>{M.rotation.y=.34+Math.sin(_*1.8)*.03+n.flow*.12,g.rotation.y=Math.sin(_*1.8-.8)*.07+n.flow*.16}),ln(e,u=>{e.arm(u,d,b),e.sleeve(u,d,{w:8.6,e:p,in:S})}),e.stance([.55,-1],[-.35,-.72]);let w=e.grip(c,{up:1,calm:1,carry:[.05,.05,0]});i(w,[[1.8,1.8,34,13163754,0,0,2],[2.2,2.2,4,10139856,.5,0,-6],[2.2,2.2,4,15003898,-.4,.3,6],[2.6,2.6,3,10139856,0,0,17.6],[1.6,1.6,7,13163754,0,2.6,21,0,-.5],[1.6,1.6,7,13163754,0,-2.6,21,0,.5],[1.4,1.4,6,13163754,0,4,26,0,.1],[1.4,1.4,6,13163754,0,-4,26,0,-.1]]),ro(e,w,4.6,13,8045808,12119295,0,0,28,1),ro(e,w,2.6,7,8045808,12119295,0,4.6,31,1),ro(e,w,2.6,7,8045808,12119295,0,-4.6,31,1),e.motes(w,9,(u,_,A)=>{let E=e.fr(_*.5+u/9),T=u*2.4+_;A.x=Math.cos(T)*(3+E*5),A.y=Math.sin(T)*(3+E*5),A.z=34-E*16,A.s=1.3*(1-E)+.3,A.c=u%2?16777215:y});let f=[[2,23,44,1],[6,20,31,.8],[-4,28,30,1.05],[1,-24,42,.7],[5,25,16,.6],[-8,12,56,.7]].map(([u,_,A,E],T)=>{let R=s(l,u,_,A);return ro(e,R,4*E,12*E,7915764,12644607,0,0,0,1),{q:R,x:u,y:_,z:A,i:T}});h.push((u,_)=>f.forEach(A=>{let E=n.burst,T=Math.max(n.gather,E);A.q.position.set(A.x+T*6+E*(22+A.i*5),A.y*(1-.35*T),A.z+Math.sin(_*1.5+A.i*1.3)*1.8+(36-A.z)*T*.35),A.q.rotation.set(Math.sin(A.i)*.35*(1-T),T*1.5,(_*.7+A.i)*(1-T))})),e.motes(r,10,(u,_,A)=>{let E=e.fr(_*.45+u/10*.4),T=e.fr(_*.45)<.75;A.x=12+E*13,A.y=Math.sin(u*2.4)*(1+E*4),A.z=3.4-E*2+Math.cos(u*3)*(1+E*2),A.s=T?1.6*(1-E)+.2:0,A.c=u%2?15399167:12117247})},"Deep Siren"(n,e){n.tone=[.8,.78];let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=4437146,m=8839360,x=2913416,v=3951744,S=6584496,p=13920432,y=10110088;e.eyes(7331968,10551216),n.clear(o,c,n.legL,n.legR),i(a,[[8,11,10,d,0,0,23],[7.2,9.4,4,d,0,0,17],[1.8,4.6,4,p,4.2,2.8,24.2],[1.8,4.6,4,p,4.2,-2.8,24.2],[1.6,11.2,1.2,y,4,0,25.6],[1.4,5,7,m,3.8,0,18.6]]);for(let A=0;A<3;A++)for(let E of[1,-1])t(a,1,2.4,.8,x,3.2,E*4.6,21-A*1.8);i(a,[[1.4,1.4,1.4,16773280,4.6,0,28.4,1],[1,8,.8,15255664,4.3,0,28.8]]);let b=[];[[0,0,13,10.6,13],[.8,.2,10,11,13.4],[1.4,1.2,7,11,13],[1.2,3.2,4.6,10.6,12],[.2,6.4,3.4,9.8,11],[-1.4,10,3,9,10],[-3.4,13.6,3,8,9],[-5.8,16.8,3.4,7,8],[-8,19.4,4.8,6,6.8],[-9.6,21.2,7.2,5,5.6],[-10.2,22.2,10.4,4,4.4],[-10.2,22.6,13.6,3.2,3.4]].forEach(([A,E,T,R,I],C)=>{let P=s(a,A,E,T),F=C<3?d:C<6?3710100:C<9?x:v;if(t(P,R,I,C<4?4.2:Math.max(4,R*.72),F,0,0,0),t(P,R*.8,I*.8,C<4?4.6:Math.max(4.4,R*.9),F,0,0,0),C<9)for(let O=0;O<4;O++)t(P,1,1.9,1.2,C%2?m:C<5?6605996:5810356,R/2+.15,-I*.38+O*I*.25+C%2*.8,C<4?.6:.4);if(C===0||C===1)for(let O of[1,-1])i(P,[[6,1.2,4,p,-1,O*(I/2+.6),-.4,0,O*-.5],[3.4,1,3,y,-4,O*(I/2+1.4),-1.6,0,O*-.6]]);(C===5||C===8)&&i(P,[[4,1.2,5,p,0,0,R*.5+1.6]]),b.push({q:P,x:A,y:E,z:T})});let g=s(b[11].q,0,0,1.6);for(let A of[1,-1])[[2,6,v],[4.8,8,S],[7.8,9,v],[10.6,7.4,S],[13,4.6,p]].forEach(([E,T,R],I)=>t(g,1.3,2.9,T,R,-I*.2,A*E,T*.36+I*1));i(g,[[1.6,2,5,S,0,0,1]]),h.push((A,E)=>{let T=1+n.flow*2.2,R=1.6+n.flow*5;b.forEach((I,C)=>{let P=Math.max(0,C-2)/9;I.q.position.set(I.x-n.flow*P*9+Math.sin(E*R-C*.5)*P*1.2*T,I.y*(1-n.flow*.45)+Math.sin(E*R*.9-C*.55)*P*2.2*T,I.z+Math.max(0,Math.sin(E*R-C*.6))*P*1.2)}),g.rotation.set(Math.sin(E*R-5)*.3,Math.sin(E*R*.8)*.2-.2,.3)}),ln(e,(A,E)=>{i(A,[[4,4,12.4,d,0,0,-6],[3.8,3.8,3.4,m,0,0,-13.6],[1.4,1.4,2.2,m,2,0,-13],[6,1.1,7,p,-3.6,E*1,-8.6,0,0,.3],[3.4,1,5,y,-6,E*1,-7],[4.3,4.3,1.2,15255664,0,0,-3.4]])});for(let[A,E,T]of[[7,6,p],[3.6,10,y],[0,13,p],[-3.6,11,y],[-7,8,p],[-9.6,5,y]])t(r,3.4,1.8,E,T,A-E*.14,0,16+E/2,0,0,-.12);i(r,[[18,20.4,2.4,3843212,-.4,0,17]]);let w=[1,-1].map(A=>{let E=s(r,-1,A*10,8);[[0,9,p],[2.2,8,S],[4.4,7.4,p],[6.6,5,y]].forEach(([T,R,I],C)=>t(E,1.3,2.5,R,I,-C*.9,A*(1+T),C*1.1));for(let T=0;T<3;T++)t(E,1.6,8,.8,v,-.8,A*4.4,-3+T*3.4,0,A*(.1+T*.16));return{q:E,s:A}});h.push((A,E)=>w.forEach(T=>{T.q.rotation.z=T.s*(-.3+Math.sin(E*2.4)*.12)})),i(r,[[1.6,8,1.4,1854024,9.6,0,2.2],[1.8,1.1,1.8,16777215,9.9,2.4,1.6],[1.8,1.1,1.8,16777215,9.9,-2.4,1.6],[1.8,1.1,1.4,16777215,9.9,0,2.8]]),e.stance([.32,-.35],[-.36,-.78]);let f=e.grip(c,{up:1,late:.2,carry:[.07,.04,0],reach:38}),u=10137800,_=13952244;i(f,[[1.7,1.7,44,8163498,0,0,1],[2.1,2.1,2,u,0,0,-6],[2.1,2.1,2,u,0,0,8],[2.4,2.4,3,u,0,0,21],[2,13.4,1.9,u,0,0,23.4],[1.8,1.8,12,u,0,0,29],[1.8,1.8,9,u,0,5.8,28],[1.8,1.8,9,u,0,-5.8,28],[1.3,3.4,1.8,_,0,0,35],[1.2,1.6,2.6,_,0,0,37],[1.3,3,1.8,_,0,5.8,32.6],[1.2,1.4,2.4,_,0,5.8,34.6],[1.3,3,1.8,_,0,-5.8,32.6],[1.2,1.4,2.4,_,0,-5.8,34.6],[2.4,2.4,2,7332032,0,0,26,1]]),e.motes(l,12,(A,E,T)=>{let R=e.fr(E*.35+A/12),I=A*2.4+E*.9;T.x=Math.cos(I)*(14+A%3*4),T.y=Math.sin(I)*(16+A%4*3),T.z=4+R*40,T.s=1.7*(1-R*.6),T.c=A%3?10154216:14745594})},"Ash Shaman"(n,e){let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=11035966,m=9063982,x=3947072,v=5657436,S=14998724,p=11545632,y=6048314;e.eyes(16724e3,14688288),i(a,[[9.6,13.4,15,d,0,0,21],[1.2,5.4,3.8,12088392,4.6,3.2,25],[1.2,5.4,3.8,12088392,4.6,-3.2,25],[1.2,11.6,.8,m,4.7,0,22.8],[1.3,.8,10,m,4.7,0,20],[1.2,10,.8,m,4.7,0,19.6],[1.5,1,5,p,4.8,4.6,21,0,.5],[1.5,1,5,p,4.8,-4.6,21,0,-.5]]);for(let u=-2;u<=2;u++)i(a,[[1.2,1.1,2.8-Math.abs(u)*.3,S,5.9,u*2,27.4+Math.abs(u)*.5]]);i(a,[[1.3,10.6,.9,4862494,5.6,0,28.9]]);for(let u=0;u<2;u++)for(let _=0;_<18;_++){let A=_*Math.PI/9+u*.17,E=4+e.rnd(_*3+u)*2.6;t(a,3.4,3.4,E,(_+u)%3?x:v,Math.cos(A)*(6.4+u*1.6),Math.sin(A)*(9.4+u*1.4),28.4-u*2.2,0,-Math.sin(A)*.3,Math.cos(A)*.3)}i(a,[[11,17,3,x,0,0,29]]),qn(e,4862494,14.6,{w:14.8,d:11}),e.skull(a,6.8,0,14.2,1.2);for(let u of[1,-1])for(let _=0;_<3;_++)t(a,1.2,1.2,3.4-_*.5,S,5.8-_*.4,u*(4+_*1.5),12.2);let b=s(a,6,0,13);i(b,[[1.1,5.4,5,p,0,0,-2.6],[1.1,1.6,4.6,p,0,1.8,-6.6],[1.1,1.4,6,9052184,0,0,-7],[1.1,1.6,3.4,p,0,-1.8,-6.4]]);let M=s(a,-6,0,13);i(M,[[1.2,9,6,y,0,0,-3],[1.2,2.6,4,p,0,2,-7],[1.2,3,5,y,0,-2,-7.4]]),h.push((u,_)=>{let A=Math.abs(n.legL.rotation.y);b.rotation.y=-A*.7+Math.sin(_*2)*.03,M.rotation.y=A*.6+n.flow*.2});for(let u of[1,-1]){let _=s(a,0,u*5.6,13);for(let A=0;A<4;A++)t(_,2.5,2.4,6+e.rnd(A+u)*3.4,A%2?y:7232070,-4+A*2.6,u*1,-3.6);h.push(()=>{_.rotation.y=(u>0?n.legL:n.legR).rotation.y*.4})}En(e,u=>i(u,[[6,5.4,5,y,0,0,-2.6],[5.4,5,4.4,d,0,0,-7.4],[5.8,5.4,1.2,4862494,0,0,-9.6],[8,6,2.8,m,1,0,-11.8],[2,1.2,1.4,d,5,1.8,-12.2],[2,1.2,1.4,d,5,-1.8,-12.2],[2,1.2,1.4,d,5.2,0,-12.2]])),ln(e,(u,_)=>{e.arm(u,d,m),i(u,[[5.2,5.2,3.4,x,0,0,-9.4],[5,5,1,4862494,0,0,-4.4],[5,1.2,1,p,0,0,-6.4]])});for(let u=0;u<4;u++){for(let _ of[1,-1])for(let A=0;A<4;A++)t(r,3.8,2.4,5+e.rnd(A*7+u*3+_)*3,(A+u)%3?x:v,-8.6+A*3.7,_*(10.5+e.rnd(A+u)*.8),15.4-u*4.4,0,_*.16);for(let _=0;_<6;_++)t(r,2.4,3.9,5+e.rnd(_*5+u)*3,(_+u)%3?x:v,-10.2-e.rnd(_*2+u)*.8,-9.4+_*3.8,15.4-u*4.4,0,0,.16)}for(let u=0;u<5;u++)t(r,17,3.8,2,u%2?x:v,-1.6,-8+u*4,18.2+e.rnd(u)*.8);for(let u of[1,-1]){let _=s(r,-1,u*9.4,13.4,u*-1.15,0,0);for(let A=0;A<7;A++){let E=4.6-A*.54;t(_,E,E,3.6,A<3?3812906:A<5?6048834:9074794,0,0,1.5),A<5&&t(_,E+.4,E+.4,.6,2366490,0,0,2.8),_=s(_,0,0,3,u*(A<2?.16:.36),-.03,0)}}i(r,[[2,15,2.4,S,9.6,0,13.4],[2.4,4,4,S,10,0,3.4],[2.6,1.6,1.6,2761760,10.2,0,4.4]]);for(let u of[1,-1])i(r,[[1.2,4.4,4.2,1840146,10,u*4.6,7],[1.2,2,2,16724e3,10.4,u*4.4,7,1],[1.4,1.2,5,p,10.2,u*1.6,13]]);for(let u=-2;u<=2;u++)t(r,1.6,1.3,2.4,S,10.2,u*1.9,.2);e.stance([.25,-.12],[-.38,-.72]);let g=e.grip(c,{up:1,calm:1,carry:[.06,.04,0]}),w=6966324,f=4994596;i(g,[[1.9,1.9,30,w,0,0,0],[2.3,2.3,5,f,.5,0,-6],[2.3,2.3,4,8544318,-.4,.3,6],[2.8,2.8,3,f,0,0,15],[1.8,1.8,8,w,0,3,18.6,0,-.5],[1.8,1.8,8,w,0,-3,18.6,0,.5],[1.6,1.6,7,f,0,4.4,24.6,0,.35],[1.6,1.6,7,f,0,-4.4,24.6,0,-.35],[1.6,1.6,6,w,2.6,0,19,0,0,.5],[1.4,2.6,1,p,1.6,0,12.6],[1,1,4,S,1.6,1.4,10.6],[1,1,3.4,S,1.6,-1.4,10.8]]),Wi(e,g,2.6,16756800,0,0,23,1),e.flame(g,0,0,22,{n:20,r:4.2,h:16,s:4}),e.motes(l,18,(u,_,A)=>{let E=e.fr(_*.45+u/18+e.rnd(u)*.3),T=u*2.4+_*.3;A.x=Math.cos(T)*(8+u%4*4)+Math.sin(_+u)*2*E,A.y=Math.sin(T)*(10+u%5*3.6),A.z=2+E*56,A.s=u%4===3?3*(1-E)+.6:1.5*(1-E)+.3,A.c=u%4===3?4867144:E<.4?16760912:16738848})},"Soul Forger"(n,e){let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,live:l}=e,h=4211276,d=5658980,m=2632242,x=16751146,v=16766072,S=11037236;e.eyes(16769162,16760928);for(let[b,M]of[[o,11],[c,-11]])b.position.y=M;i(a,[[11,15.6,15,h,0,0,21],[2,14,8,d,5.4,0,24.4]]),e.pix(a,["AAAAAAAAAA ","AAAAAAAAAAA"," AAAAAAA   ","   AAAA    ","   AAAA    ","  AAAAAA   "," AAAAAAAA  "],{A:[x,1]},{x:6.5,y:0,z:23.8,k:1,d:.9}),e.pix(a,[" YYYYYY "],{Y:[v,1]},{x:7,y:.4,z:26.8,k:1,d:.6}),i(a,[[1.8,10,2.2,d,5,0,18.6],[1.9,6,.8,x,5.3,0,18.6,1],[1.8,9,2.2,m,5,0,16.2],[1.8,14,10,d,-5.6,0,23.6]]),e.pix(a,["O   O","OO OO"," OOO ","  O  ","  O  "," OOO "],{O:[x,1]},{x:-6.8,z:24,k:1.3,d:.7}),qn(e,m,14,{w:16.4,d:11.6,buckle:S}),i(a,[[1.2,2,1.6,v,6.7,0,14,1]]);let p=s(a,6.6,0,13);i(p,[[1.4,9,6,4862494,0,0,-3],[1.4,8,3,4862494,0,0,-7],[1.5,9.2,1,S,0,0,-.6]]),e.pix(p,["O O O","OOOOO"],{O:[x,1]},{x:.9,z:-4.6,k:1,d:.5}),l.push(()=>{p.rotation.y=-Math.abs(n.legL.rotation.y)*.65}),En(e,b=>i(b,[[7.2,6.6,5,h,.2,0,-3],[8.4,5.6,3.8,d,.8,0,-6.2],[.8,2.4,2.4,x,5.2,0,-6.2,1],[7.2,6.6,4,h,.2,0,-9.2],[7.6,6.9,.7,x,.2,0,-8,1],[9.6,7.4,3,d,1.2,0,-11.6],[9.8,7.6,.8,m,1.2,0,-12.8]])),ln(e,(b,M)=>{e.arm(b,m,d,{w:5.4}),i(b,[[12,11,5,d,0,M*1.8,.4],[10.4,9.6,2.6,h,0,M*2,3.8],[7,6.4,1.4,d,0,M*2.2,5.6],[12.4,11.4,1,x,0,M*1.8,-2.4,1],[7,7,6,h,0,0,-9.4],[7.4,7.4,.9,x,0,0,-6.8,1],[7.4,7.4,.9,S,0,0,-12],[5.6,5.6,3.6,d,0,0,-14]]),e.pix(b,["O O","OOO"," O ","O O"],{O:[v,1]},{x:6.2,y:M*1.8,z:1.4,k:1,d:.6}),e.pix(b,["OO","O ","OO"],{O:[x,1]},{x:3.7,y:0,z:-9.4,k:1,d:.5})}),i(r,[[2,1.6,8,14193210,10.2,0,15.4],[19,2.2,2.6,14193210,-.4,0,19.6]]),e.stance([.2,-.55],[-.28,-.8]);let y=e.grip(c,{up:1,carry:[.16,-.12,0],reach:34});i(y,[[2.3,2.3,36,5001050,0,0,2],[3,3,2.4,S,0,0,-16],[2.8,2.8,1.4,S,0,0,-4],[2.8,2.8,1.4,S,0,0,4],[3.4,3.4,3,m,0,0,18],[11.4,17,10.4,h,0,0,25],[11.8,2.4,10.8,d,0,6.4,25],[11.8,2.4,10.8,d,0,-6.4,25],[12,5,5,x,0,0,25,1],[12.3,2.4,2.4,v,0,0,25,1],[9.4,1,8.4,x,0,8.7,25,1],[9.4,1,8.4,x,0,-8.7,25,1],[7,1.2,6,v,0,8.8,25,1],[7,1.2,6,v,0,-8.8,25,1],[7,7,1.4,S,0,0,30.6]]),e.motes(y,14,(b,M,g)=>{let w=e.fr(M*1.1+b/14+e.rnd(b)*.2),f=b%2?1:-1;g.x=Math.sin(b*2.4)*4,g.y=f*(8.6+w*3),g.z=26+w*13,g.s=(b%3?1.3:2.2)*(1-w)+.2,g.c=w<.35?16773296:w<.7?x:14176284})},"Mirror Jester"(n,e){let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=3421247,m=2368558,x=12595328,v=9314400,S=15777840,p=15789284;e.eyes(14688304,16732256);for(let f of[1,-1]){let u=f>0?d:x,_=f>0?m:v;i(a,[[10,6.75,16,u,0,f*3.4,21],[1.2,1.8,1.8,f>0?x:d,5.1,f*3.6,24.6,0,.78],[1.2,1.8,1.8,f>0?x:d,5.1,f*3.6,19.4,0,.78],[10.2,1,16,_,0,f*6.5,21]])}for(let f=0;f<3;f++)t(a,1.2,1.5,1.5,S,5.6,0,25-f*3.6);qn(e,m,14.4,{buckle:S});for(let f=0;f<14;f++){let u=f*Math.PI/7,_=Math.cos(u)*7.4,A=Math.sin(u)*10.4,E=f%2?x:d;t(a,3.6,4,3.6,E,_,A,27.6),t(a,2,2,2.2,E,_*1.12,A*1.1,25),f%2===0&&t(a,1.4,1.4,1.4,S,_*1.18,A*1.14,23.4)}i(a,[[10,14,2.6,v,0,0,29.6]]);let y=[];for(let f=0;f<10;f++){let u=f*Math.PI/5+.31,_=s(a,Math.cos(u)*4.6,Math.sin(u)*6.4,13.6),A=f%2?d:x;i(_,[[3.2,3.6,3,A,0,0,-1.4],[2,2.2,2.4,A,0,0,-4],[1.2,1.2,1.2,S,0,0,-5.6]]),y.push({q:_,a:u})}h.push((f,u)=>y.forEach((_,A)=>{let E=n.flow*.3+.16+Math.sin(u*3+A)*.04;_.q.rotation.set(Math.sin(_.a)*E,-Math.cos(_.a)*E,0)})),n.clear(n.legL,n.legR),En(e,(f,u)=>{let _=u>0?d:x;i(f,[[5.6,5.2,11,_,0,0,-5.5],[1,2,2,u>0?x:d,2.6,0,-4,0,.78],[8,5.8,2.8,u>0?x:d,1.2,0,-11.8],[3,3.6,2.6,u>0?x:d,5.6,0,-10.6],[2,2.4,2.4,u>0?x:d,7,0,-8.8],[1.8,1.8,1.8,S,7.4,0,-7]])}),ln(e,(f,u)=>{let _=u>0?d:x;e.arm(f,_,p),i(f,[[6,6,2.6,u>0?x:d,0,0,-1],[5.4,5.4,1.6,u>0?x:d,0,0,-9.8],[4.8,4.8,1,S,0,0,-11.2]])}),i(r,[[21,10.8,4.6,d,-.2,5.3,16.6],[21,10.8,4.6,x,-.2,-5.3,16.6],[16,8.6,3,d,-.4,4.2,20],[16,8.6,3,x,-.4,-4.2,20],[1.6,20,1.6,S,10,0,14.2],[5,21.4,12,m,-8.6,0,8]]);for(let f of[1,-1])i(r,[[10,1.4,10,f>0?d:x,-3.6,f*10.2,9]]);let b=[1,-1].map(f=>{let u=f>0?d:x,_=f>0?4868696:14702752,A=[],E=s(r,-.6,f*5.4,20.4,f*-.5,0,0);for(let T=0;T<7;T++){let R=9.4-T*1.05;t(E,R,R,4,T%2?_:u,0,0,1.4),A.push({q:E,r:f*(T?-.28-T*.035:-.5)}),E=s(E,0,0,3.2)}return Wi(e,E,2.3,S,0,0,1.4),i(E,[[4.8,1,.8,9071128,0,0,.8]]),{s:f,ch:A}});i(r,[[3,3,3,S,10.6,0,17.4]]),h.push((f,u)=>b.forEach(_=>_.ch.forEach((A,E)=>{A.q.rotation.x=A.r+Math.sin(u*(2.2+n.flow*7)-E*.55+_.s)*(.03+n.flow*.09),A.q.rotation.y=-n.flow*.07*E+Math.sin(u*1.7-E*.4)*.02})));let M=(f,u)=>{let _=[" W     ","WWW    ","WLWW   ","WLLWW  ","WWLLWW "," WWLLWW"," WWWLLW","  WWWWW","   WWW ","    W  "];e.pix(f,_,{W:11061468,L:[16055551,1]},{k:u,d:.9})},g=[[4,26,40,1.25],[2,-26,41,1.3],[7,23,12,.9],[7,-23,12,.8],[-6,14,55,.7],[-2,-30,24,.6]].map(([f,u,_,A],E)=>{let T=s(l,f,u,_);return M(T,A),{q:T,x:f,y:u,z:_,i:E}});h.push((f,u)=>g.forEach(_=>{let A=n.burst,E=A*2.4,T=Math.cos(E),R=Math.sin(E),I=1-n.gather*.3*(1-A)+A*.25;_.q.position.set((_.x*T-_.y*R)*I,(_.x*R+_.y*T)*I,_.z+Math.sin(u*1.4+_.i*1.7)*2+(28-_.z)*A*.6),_.q.rotation.set(Math.sin(u*.8+_.i)*.4+_.i*.7,0,Math.sin(u*.9+_.i*1.3)*.8+E)})),e.stance([.62,-.98],[-.5,-.95]);let w=e.grip(c,{up:1,x:2.4,strike:"along",carry:[.2,.25,0],reach:18});i(w,[[1.9,1.9,5,v,0,0,-.4],[2.2,2.2,1.4,S,0,0,-3],[1.8,5,1.2,S,0,0,2.4],[1.1,2.8,9,13950184,0,0,7.4],[1.2,1.2,9,16777215,0,-.9,7.4],[1,1.8,2.6,13950184,0,-.5,13],[.9,.9,1.6,16777215,0,-.9,14.8]])},"Cyber Priest"(n,e){n.tone=[.85,.85];let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,aura:l,live:h}=e,d=2895418,m=1842727,x=4079954,v=14176496,S=5959904,p=14221306;e.eyes(7332056,14745596,10506456,9105638),mi(e,d),i(a,[[1.2,5.4,14,m,5,0,20.6],[1.5,1,14,v,5.4,3.2,20.6,1],[1.5,1,14,v,5.4,-3.2,20.6,1],[1,1,6,S,5.3,0,18,1],[10.3,.8,9,v,0,6.9,21,0],[10.3,.8,9,v,0,-6.9,21,0]]),e.pix(a,[" CCC ","C   C","C W C","C   C"," CCC "],{C:[S,1],W:[p,1]},{x:6,z:25,k:1.1,d:.9}),i(a,[[11,17,3,d,0,0,29],[11.4,17.6,.9,v,0,0,27.4,1]]),qn(e,m,14.2),i(a,[[1,4,1.4,S,5.8,0,14.2,1]]);let y=[1,-1].map(_=>{let A=s(a,0,_*4.4,13.6);return i(A,[[12,6.6,5,d,0,_*1.2,-2.2],[13,7.2,5,d,0,_*1.7,-6.6],[13.4,7.6,1,v,0,_*1.7,-9.2,1],[1.2,1,9.6,v,6.4,_*-2,-4.6,1],[.8,1,5,S,6.8,_*2.6,-5,1],[5,.8,1,S,-1,_*5.5,-5.4,1],[1,.8,3.4,S,1.6,_*5.5,-4,1]]),A});h.push((_,A)=>y.forEach((E,T)=>{let R=T?n.legR:n.legL;E.rotation.y=R.rotation.y*.45+n.flow*.12,E.rotation.x=(T?-1:1)*(.07+n.flow*.1+Math.sin(A*1.8+T)*.015)-(n.swS||0)*.25})),i(a,[[1.2,13,3,d,-5.8,0,22]]),e.pix(a,["N  N  N","N  N  N","NN N NN"," N N N "," NNNNN ","   N   ","   N   "],{N:[S,1]},{x:-6.4,z:20.6,k:1.5,d:.7,back:1}),En(e,_=>i(_,[[5.8,5.2,9,m,0,0,-5],[8.6,6.2,3,x,1.2,0,-11.4],[8.8,6.4,.9,S,1.2,0,-12.6,1],[1,6.4,.9,v,5.4,0,-10.8,1],[.8,1,5,S,3,0,-5.6,1]])),ln(e,_=>{e.arm(_,d,2767428),e.sleeve(_,d,{w:8,e:v,g:1}),i(_,[[.8,1,6,S,2.4,0,-4,1],[4.2,4.2,.8,S,0,0,-14,1]])}),e.hood(d,v,{d:m,g:1}),i(r,[[1.2,1.2,5,S,9.7,2.4,9,1],[1.2,1.2,5,S,9.7,-2.4,9,1],[1.2,5.4,1.2,S,9.7,0,11.6,1],[1.2,1.2,3,S,9.7,0,3.4,1],[1.2,1.2,3,S,9.6,5,4.6,1],[1.2,1.2,3,S,9.6,-5,4.6,1]]),e.stance([.4,-.85],[-.5,-1.15]);let b=(_,A,E)=>{let T=A[0].length+4,R=A.length+4;e.veil(_,.4,T*E,R*E,1862248,-.3,0,0),i(_,[[.8,T*E,E,S,0,0,R*E/2,1],[.8,T*E,E,S,0,0,-R*E/2,1],[.8,E,R*E,S,0,T*E/2,0,1],[.8,E,R*E,S,0,-T*E/2,0,1]]),e.pix(_,A,{C:[S,1],W:[p,1]},{k:E,d:.8})};n.veilO=.5;let M=[[4,25,34,.95,["CC CCCC","       ","CCCC CC","       ","CC CC  ","       ","CCCCCC "]],[4,-25,40,1,["CWC  CC","CCC C  ","     CC","CC CCC ","C C    ","CCC CCC","  C  C "]]].map(([_,A,E,T,R],I)=>{let C=s(l,_,A,E,0,0,I?.35:-.35);return b(C,R,T),{q:C,z:E,i:I}}),g=[[6,23,52,["CCC","C C","C C","C C","CCC"]],[6,18,54,[" C ","CC "," C "," C ","CCC"]],[6,-20,56,[" C ","CC "," C "," C ","CCC"]],[6,24,14,["CCC","C C","C C","C C","CCC"]],[6,-24,18,[" C ","CC "," C "," C ","CCC"]]].map(([_,A,E,T],R)=>{let I=s(l,_,A,E);return e.pix(I,T,{C:[3850424,1]},{k:.9,d:.7}),{q:I,z:E,i:R}}),w=e.grip(c,{up:1,strike:"keep",x:2,z:-15}),f=s(w,0,0,10);i(f,[[2,3.4,10,p,0,0,0,1],[2,10,3.4,p,0,0,0,1],[1.4,4.6,11.2,S,0,0,0,1],[1.4,11.2,4.6,S,0,0,0,1]]);let u=s(f,0,0,0);for(let _=0;_<12;_++){let A=_*Math.PI/6;t(u,1,2.2,.9,_%3?S:v,0,Math.cos(A)*8.6,Math.sin(A)*8.6,1,A+Math.PI/2)}h.push((_,A)=>{let E=n.burst,T=_.act==="cast"||_.anim==="cast"?1:0;n.heal=(n.heal||0)+(T-(n.heal||0))*.12,f.position.set(E*26,0,10+Math.sin(A*2)*1-E*9),f.scale.setScalar(1+n.gather*.25+E*.5+n.heal*.5),f.rotation.z=Math.sin(A*.9)*.5*(1-E),u.rotation.x=A*(1.2+n.gather*4),M.forEach(R=>{R.q.position.z=R.z+Math.sin(A*1.3+R.i*2)*1.6,R.q.scale.setScalar(1+n.heal*.35)}),g.forEach(R=>{R.q.position.z=R.z+e.fr(A*.25+R.i*.3)*9,R.q.visible=e.fr(A*1.7+R.i*.37)>.16})})}},H0={torso:mi,mantle:Fs,belt:qn,boots:vl,legs:En,arms:ln,disc:bl,ball:Wi,shardAt:ro,GOLD:14263872,STEEL:10134190,LEATH:6965806,LEATD:4862494};var{torso:ni,mantle:Ja,belt:wl,boots:gi,legs:xi,arms:hn,disc:Ef,ball:Ml,GOLD:it,STEEL:Ii,LEATD:Hn}=H0,oo=2763828,ty=3948360,ga=9067058,Sl=6044192,ny=15657696,ks=(n,e,t,i={})=>{let{p:s,A:a,g:r,I:o,live:c,M:l}=n,h=i.len||11,d=i.ow||4.4,m=i.btn===void 0?t:i.btn,x=i.tail||0;s(o,10.4,14,16.4,e,0,0,21),i.under!==void 0&&s(o,1,d,14.4,i.under,5.25,0,21.4);for(let p of[1,-1])a(o,[[1.3,2,10,t,5.7,p*(d/2+.8),24.2],[1.2,1.2,1.2,m,5.8,p*(d/2+2.6),20.6],[1.2,1.2,1.2,m,5.8,p*(d/2+2.6),17.4]]);i.collar!==!1&&a(o,[[4,15,3.4,e,-3.6,0,29.8],[1,15.2,3.4,t,-5.5,0,29.8]]);let v=[1,-1].map(p=>{let y=r(o,0,p*3.9,13.4);return a(y,[[11,6.4,h,e,0,p*1.25,-h/2],[11.1,6.6,1.1,t,0,p*1.25,-h+.5],[1,1.2,h,t,5.55,p*-1.1,-h/2]]),y}),S=r(o,-5.2,0,13.4);a(S,[[1.4,13.4,h+x,e,0,0,-(h+x)/2],[1.5,13.6,1.1,t,-.05,0,-h-x+.5],[1.5,.8,(h+x)*.8,t,-.1,0,-(h+x)*.4]]),c.push((p,y)=>{v.forEach((b,M)=>{let g=M?l.legR:l.legL;b.rotation.y=g.rotation.y*.5+l.flow*.12,b.rotation.x=(M?-1:1)*(.04+l.flow*.07)-(l.swS||0)*.2}),S.rotation.y=l.flow*.42+Math.sin(y*1.8)*.02,S.rotation.x=-(l.swS||0)*.3})},Xi=(n,e,t,i={})=>xi(n,s=>{n.A(s,[[5.9,5.4,9.4,e,0,0,-5],[6,5.5,1,i.d===void 0?e:i.d,0,0,-9.6]]),t!==void 0&&n.A(s,[[8.2,6,2.8,t,1.2,0,-11.6],[8.4,6.2,.8,i.sole===void 0?1381391:i.sole,1.2,0,-12.7]])}),W0=(n,e,t,i)=>{let{g:s,A:a,H:r,live:o,M:c}=n,l=s(r,-9.3,0,t);a(l,[[2,3,3,e,0,0,0]]);let h=[1,-1].map(d=>{let m=s(l,-.6,d*1.2,-.6);return a(m,[[1,2.2,6,e,0,0,-3]]),i!==void 0&&a(m,[[1.1,.6,.6,i,0,0,-2]]),m});o.push((d,m)=>{h.forEach((x,v)=>{x.rotation.y=.5+c.flow*.6+Math.sin(m*3+v)*.1,x.rotation.x=(v?-1:1)*.25-(c.swS||0)*.35})})},Tf={Detective(n,e){let{A:t,g:i,I:s,H:a,L:r,R:o}=e,c=10123848,l=7230768,h=7034176,d=3023898,m=1578e4;ks(e,c,l,{under:3420206,ow:5,len:8.6,btn:4864548}),t(s,[[1.1,2.4,6,15262420,5.5,0,25.6],[1.3,1.3,7,2764346,5.8,0,23.4],[1.4,1.8,1.4,2764346,5.9,0,26.8],[10.8,14.4,1.8,l,0,0,15]]);for(let p of[1,-1])t(s,[[2,5,1.6,l,1,p*7.4,27.6]]);Xi(e,3814962,1841688),hn(e,p=>{e.arm(p,c,m),t(p,[[5.2,5.2,1.8,l,0,0,-10.2]])});let x=i(a,-.8,0,15.2,0,-.08,0);t(x,[[25,25,1.4,h,0,0,0],[24,1.4,1.4,5916210,0,12.2,.2],[24,1.4,1.4,5916210,0,-12.2,.2],[15.6,15.6,7.6,h,-.6,0,4.2],[16,16,2.2,d,-.6,0,1.6],[4,16,1.4,5916210,1.6,0,8.6],[3,7,1,5916210,-4.6,0,8.4]]);let v=i(r,2.4,0,-15.2);t(v,[[1.2,4.4,6,3811866,0,0,-.6],[1,3.6,4,it,.5,0,.2],[1.2,1.8,1.8,16770688,.7,0,.6,1]]),e.stance([.2,-.8],[-.15,-1.02]);let S=e.grip(o,{strike:"blade",x:2,z:-14.6,carry:[0,.15,0]});t(S,[[2.4,2,9,oo,.9,0,-4.4],[4.2,2.2,2.8,ty,-1.4,0,.2],[1.6,2.2,2.4,oo,-.2,0,-1.6],[2,2.2,1.6,6965806,-1.5,0,1.8],[1,1,1,9080728,1.9,0,-8.4]])},Vigilante(n,e){let{p:t,A:i,I:s,R:a}=e,r=2763830,o=1842468,c=3422020,l=3814182;e.eyes(15657696),ni(e,r),i(s,[[1,8.4,4.4,c,5.3,0,17],[1.1,.8,13,o,5.5,0,22],[1.2,1.8,17,l,5.7,0,22,0,.62],[1.2,1.8,17,l,5.8,0,22,0,-.62],[1.6,2.6,2.6,9080728,6.2,0,22.8]]),wl(e,2762272,14.6,{buckle:6974064});for(let d of[1,-1])i(s,[[3.4,3.4,3.6,3815988,4.6,d*5,12.6],[3.6,3.6,1,2763302,4.6,d*5,14.2]]);Xi(e,2303279),xi(e,d=>i(d,[[1.8,5.2,3.6,3816518,3.2,0,-6],[2,4,1,4869206,3.4,0,-4.6]])),gi(e,1710624,1052692,{h:5.4}),hn(e,d=>{e.arm(d,r,1381918),i(d,[[5.2,5.2,3,1381918,0,0,-11],[1.2,3,1.2,14857354,2.5,0,-14.8]])}),e.hood(2105900,2895416,{d:1579295}),e.stance([.3,-.9],[-.3,-.9]);let h=e.grip(a,{strike:"blade",x:1.6,z:-14.2,carry:[0,.2,0]});i(h,[[2,2,5,3816516,0,0,-1.6],[1.4,1.4,7,Ii,0,0,-7.4],[1.4,1.4,4,Ii,0,1.6,-12.2],[1.4,3.8,1.4,Ii,0,2.6,-13.8],[1.4,1.4,3.4,Ii,0,3.8,-12.2],[1.2,1.2,1.6,13685980,0,3.8,-10],[1.4,1.4,4,Ii,0,-1.6,-12.2],[1.4,3.8,1.4,Ii,0,-2.6,-13.8],[1.4,1.4,3.4,Ii,0,-3.8,-12.2]]);for(let d=0;d<5;d++)t(s,4.6,1.2,1.2,9075290,-2+d*.2,7.8,12+d*1.1,0,0,.3*d)},Guardian(n,e){n.ownHead=1,n.ownOff=1;let{p:t,A:i,I:s,H:a,L:r,R:o}=e,c=3816520,l=4737624,h=3027e3,d=5263966;ni(e,c),i(s,[[1.6,12.4,10,l,5.4,0,23.8],[1.8,1.6,8,it,6.2,0,23.6],[1.8,6,1.6,it,6.2,0,25.2],[1.7,12.8,.8,it,5.5,0,28.6],[1.6,13,9,l,-5.3,0,24]]);for(let v=0;v<3;v++)t(s,11,14.8,1.8,v%2?3421759:4474452,0,0,17.6-v*1.9);wl(e,2761760,14,{buckle:it});for(let v of[1,-1])i(s,[[10.8,6.6,4.4,c,0,v*3.6,11.4],[11,6.8,.8,it,0,v*3.6,9.4]]);xi(e,v=>i(v,[[6.6,6,6,c,.2,0,-3],[2,5.6,3,d,3,0,-6],[1.4,3,2,it,3.8,0,-6],[6.8,6.2,4,l,.2,0,-9.2]])),gi(e,c,it),hn(e,v=>{e.arm(v,h,c,{w:5}),i(v,[[9,9,5,l,0,0,.4],[9.6,9.6,1.2,it,0,0,-2.2],[7,7,2,d,0,0,3],[5.8,5.8,5,l,0,0,-9],[6,6,.8,it,0,0,-6.6],[4.8,4.8,3.4,c,0,0,-13.4]])}),i(a,[[16,17,15,c,0,0,7.8],[14,15,3,l,-.4,0,16.6],[1.2,15.4,13,l,8.2,0,7.4],[1.4,11,1.8,657934,8.7,0,9.6],[1.4,2.4,6.4,657934,8.7,0,5.8],[1.5,12.6,.8,it,8.8,0,11],[1.5,.8,6.6,it,8.8,1.6,5.8],[1.5,.8,6.6,it,8.8,-1.6,5.8],[16,1.6,2.6,it,-.6,0,18.2],[16.4,17.4,1,it,0,0,.6],[1,1.6,1,16767088,8.95,2.6,9.6,1],[1,1.6,1,16767088,8.95,-2.6,9.6,1]]);for(let v of[1,-1])i(a,[[6,1.4,9,d,4,v*8.6,5.4],[1,1,1,it,7.2,v*9.4,8]]);e.stance([.3,-.75],[-.15,-1.05]);let m=e.grip(r,{up:1,x:4.6,y:2.4,z:-9,strike:"keep"});i(m,[[2,15.6,10,c,0,0,3],[2,13.2,5,c,0,0,-4.4],[2,9.4,4,c,0,0,-8.8],[2,5,3,c,0,0,-12],[2,1.8,2,c,0,0,-14.2],[2.1,16.4,1.2,it,0,0,8.4],[2.1,1.2,11.6,it,0,7.9,1.6],[2.1,1.2,11.6,it,0,-7.9,1.6],[2.1,1.2,5,it,0,5.6,-6.4],[2.1,1.2,5,it,0,-5.6,-6.4],[2.1,1.2,4,it,0,3.2,-10.6],[2.1,1.2,4,it,0,-3.2,-10.6],[2.2,1.6,19,it,.1,0,-2],[2.2,10.4,1.6,it,.1,0,3.4],[1,2.4,2.4,16773280,1.2,0,3.4,1]]);let x=e.grip(o,{strike:"blade",x:1.4,z:-14.2,carry:[0,.25,0]});i(x,[[1.8,1.8,4,4861984,0,0,.4],[2.4,2.4,1.6,it,0,0,2.8],[2.4,7,1.6,it,0,0,-2.2],[2.6,1.2,17,16310416,0,0,-11.6,1],[1,1.4,17,16774336,0,0,-11.6,1],[1.6,.8,2,16775384,0,0,-20.8,1]])},Ranger(n,e){let{A:t,I:i,R:s}=e,a=4869700,r=3103280,o=2378278,c=3828282,l=6965802;ni(e,5917236),t(i,[[1,4,12,a,5.2,0,21.2],[1.2,1.8,17,Hn,5.7,0,22,0,.65],[1.4,2.4,2.4,9080728,6.2,-1.8,24.4]]),wl(e,Hn,14.6,{buckle:10127978}),t(i,[[3,3.4,3.4,l,4.6,5,12.6],[3,3,3,l,4.6,-5.2,12.6]]),Xi(e,4474943),gi(e,l,Hn,{h:6}),hn(e,d=>{e.arm(d,a,4863008),t(d,[[5.4,5.4,5,l,0,0,-10],[5.6,5.6,.8,Hn,0,0,-7.6]])}),Ja(e,r,o,{w:19,q:12.6,rag:1.2}),e.hood(r,c,{d:o}),e.cape(i,{x:-6.4,z:27,len:22,w:17,w2:22,c:r,c2:2773545,lin:1980960,n:5,wrap:3.4,rag:1.4}),t(i,[[3.6,4.4,13,l,-10.2,3,25,0,-.35],[3.8,4.6,1,Hn,-10.2,5.2,30.8,0,-.35]]);for(let d=0;d<4;d++)t(i,[[1,1,5,14209208,-10.2,4.4+d*1.2,34+d*.2,0,-.35],[1.2,1.4,2,d%2?13122090:ny,-10.2,5.2+d*1.2,36.2+d*.2,0,-.35]]);e.stance([.25,-.9],[-.12,-.95]);let h=e.grip(s,{up:1,x:2,z:-14,strike:"keep"});t(h,[[1.8,1.8,4.4,Hn,0,0,0],[1.4,1.6,6,ga,.8,0,4.8],[1.4,1.6,6,ga,-.2,0,10.4],[1.2,1.4,4,Sl,-1.6,0,14.4],[1.4,1.6,6,ga,.8,0,-4.8],[1.4,1.6,6,ga,-.2,0,-10.4],[1.2,1.4,4,Sl,-1.6,0,-14.4],[.4,.4,31,15261904,-2.6,0,0]])},Inventor(n,e){let{A:t,I:i,L:s,R:a}=e,r=6965802,o=5125152,c=9081500,l=5923436,h=13136938,d=3852378;ks(e,r,o,{under:8030832,ow:4.6,len:10}),t(i,[[1.1,4,1.2,5925456,5.6,0,26],[10.8,14.4,1.8,3811866,0,0,14.8],[1.2,2.4,2,12106948,5.9,0,14.8]]),Xi(e,2898522,3811866),e.arm(a,r,1578e4),t(a,[[5.2,5.2,1.6,o,0,0,-10]]),e.arm(s,c,l,{w:4.8}),t(s,[[6,6,4,l,0,0,-.4],[5,5,2,3817028,0,0,-6.4],[1,1.2,9,h,2.8,0,-6],[1.2,1.2,1.2,d,2.8,0,-6.4,1],[4.6,4.6,3.6,10134188,0,0,-12.8],[1.4,1.2,3.4,10134188,2,1.6,-15.6],[1.4,1.2,3.4,10134188,2,-1.6,-15.6],[1.4,1.2,2.8,10134188,-1.2,0,-15.2]]),t(i,[[5,12,12,5917242,-8,0,23],[4,4,13,10134188,-11.2,3.4,24],[4,4,13,10134188,-11.2,-3.4,24],[4.4,4.4,1,h,-11.2,3.4,30.4],[4.4,4.4,1,h,-11.2,-3.4,30.4],[4.4,4.4,1,h,-11.2,3.4,18],[4.4,4.4,1,h,-11.2,-3.4,18],[1.4,1.4,3,l,-11.2,3.4,32],[1.4,1.4,3,l,-11.2,-3.4,32],[1.6,1.6,7,h,-7,7.2,30.4,0,0,.6],[1.6,6,1.6,h,-3,8.4,33],[1.2,1.2,1.2,d,-11.2,0,27,1]]),e.motes(i,4,(x,v,S)=>{let p=e.fr(v*.5+x/4);S.x=-11.2,S.y=(x%2?3.4:-3.4)+Math.sin(v+x)*.8,S.z=34+p*7,S.s=1.6*(1-p)+.2,S.c=13159632}),e.stance([.18,-.95],[-.15,-1]);let m=e.grip(a,{strike:"blade",x:2,z:-14.4,carry:[0,.15,0]});t(m,[[4,2.4,3,8014378,-1.8,0,-.2],[3.4,3,6.4,10134188,.8,0,-3.6],[4.6,4.6,1.4,h,.8,0,-5],[4.6,4.6,1.4,h,.8,0,-7.2],[2,2,4,l,.8,0,-9.4],[2.8,2.8,1.4,d,.8,0,-11.6,1],[1.2,1.2,3,d,2.6,0,-4,1]])},Firefighter(n,e){let{A:t,g:i,I:s,H:a,R:r}=e,o=3025444,c=15259722,l=12633288,h=1842208;ni(e,o),t(s,[[10.6,14.2,5,o,0,0,11.6],[10.8,14.3,2.2,c,0,0,24.6],[10.9,14.4,.8,l,0,0,24.6],[10.8,14.3,2.2,c,0,0,16.6],[10.9,14.4,.8,l,0,0,16.6],[10.8,14.3,2,c,0,0,10.4],[1,1.6,14,c,5.4,4,21],[1,1.6,14,c,5.4,-4,21],[1,.9,14,9077880,5.5,0,20],[4,14.4,3.4,o,-.6,0,29.8]]);for(let x of[1,-1])t(s,[[12,1.6,1.2,2762274,0,x*4.4,29.8],[1.4,2,4,2762274,5.6,x*4.4,26.6]]);t(s,[[5,6.4,14,12103840,-8.8,0,24],[5.2,6.6,1.2,9077880,-8.8,0,30.2],[2.4,2.4,2,6972504,-8.8,0,32],[1,9,1.4,2762274,-6.4,0,27.6],[1,9,1.4,2762274,-6.4,0,19.6]]),xi(e,x=>t(x,[[6,5.4,9.4,o,0,0,-5],[6.1,5.5,1.8,c,0,0,-7.4],[6.2,5.6,.6,l,0,0,-7.4]])),gi(e,h,15251498,{h:5}),hn(e,x=>{e.arm(x,o,h),t(x,[[5.2,5.2,2,c,0,0,-8],[5.3,5.3,.7,l,0,0,-8],[5,5,3.6,h,0,0,-12.8]])});let d=i(a,0,0,13.2);t(d,[[18,17,6,h,-.6,0,2.6],[13.4,12.6,3,h,-.8,0,6.6],[20,18,1.4,h,-1,0,-.2],[9,18.6,1.4,h,-10.4,0,-1.4,0,0,-.15],[15,1.8,1.8,3421242,-.6,0,8.6],[18.2,17.2,1,13146666,-.6,0,.9],[1.6,6.4,7.4,13117480,9,0,3.4],[1.8,4.2,4.8,it,9.2,0,3.6],[1.9,2.2,2.6,13117480,9.3,0,3.8]]),e.stance([.25,-.92],[-.2,-.95]);let m=e.grip(r,{strike:"blade",x:1.4,z:-14,carry:[0,.1,0]});t(m,[[1.9,1.9,19,11542560,0,0,-7.4],[2.2,2.2,2,2763312,0,0,1.2],[6.6,1.6,7.6,Ii,3.3,0,-16.6],[1.2,1.8,7.8,14739182,6.8,0,-16.6],[2.8,2,3,3816e3,-1.6,0,-16.6],[1.4,1.6,2,Ii,-3.6,0,-16.6]])},Gunslinger(n,e){n.ownOff=1;let{p:t,A:i,I:s,L:a,R:r}=e,o=3814448,c=2761760,l=5917246,h=13145642;ks(e,o,c,{under:l,ow:6,len:11.4,btn:h});for(let x of[-1,1])for(let v=0;v<5;v++)t(s,1.2,2.2,2.2,3810840,5.7,x*(3.6-v*1.8),25.6-v*2.4),t(s,1.3,1,1.2,h,6.2,x*(3.6-v*1.8),25.6-v*2.4);i(s,[[11,14.6,2.2,4862496,0,0,14.4],[1.2,3.4,2.6,h,5.8,0,14.4],[3,3,7,3810840,1,-7.6,11.6]]),Xi(e,3814448),gi(e,2760730,1380364,{h:6}),hn(e,x=>{e.arm(x,o,14857354),i(x,[[5.4,5.4,2,c,0,0,-10.4],[4.6,4.6,2.6,2760730,0,0,-12.4]])}),W0(e,8010416,10),e.stance([.2,-.95],[-.25,-1]);let d=x=>i(x,[[2.6,2.2,6,ga,-.8,0,3],[3,2.4,4,oo,0,0,-1],[1.5,1.3,14,oo,.7,.72,-10],[1.5,1.3,14,oo,.7,-.72,-10],[2,2.8,4,ga,-.6,0,-6],[2,2.9,1,9080728,.6,0,-16.4],[1.4,1.4,1.6,h,-.6,0,-2.8]]);d(e.grip(r,{strike:"blade",x:2,z:-13.4,carry:[-.3,-1.25,0],reach:18}));let m=e.grip(a,{strike:"blade",x:2,z:-13.4,carry:[.3,-1.25,0]});d(m),n.offOwn=m},Prodigy(n,e){let{A:t,I:i,R:s}=e,a=3810376,r=3021882;ni(e,5910672);for(let l of[1,-1])t(i,[[10.4,4.6,16.4,a,0,l*4.9,21],[1.1,.6,6,15262940,5.6,l*2.2,24.6]]);t(i,[[1.4,14,16.4,a,-5.2,0,21],[10.6,14.2,1.6,r,0,0,13.4],[5,13,4.6,a,-5.6,0,29.6],[3,10,3,r,-7.8,0,27.2],[1.1,5,4,6963368,5.4,0,23]]),Xi(e,2765384,void 0,{d:2239036}),xi(e,l=>t(l,[[8.4,6.2,2.8,15262940,1.2,0,-11.6],[8.6,6.4,1,13117496,1.2,0,-12.6],[4,6.4,1.6,13117496,2.6,0,-10.6],[1.2,6.4,1,2763312,5.4,0,-11.4]])),hn(e,l=>{e.arm(l,a,1578e4),t(l,[[5,5,1.6,r,0,0,-10.4]])}),W0(e,4860538,11.4,15657696),e.stance([.18,-.9],[-.45,-1.75]);let c=e.grip(s,{up:1,x:1.4,z:-14,carry:[.75,-.55,0]});t(c,[[1.6,1.6,6,Sl,0,0,1],[2.2,2.2,1,Sl,0,0,-2.2],[1.8,1.8,3,2763312,0,0,-.4],[2.6,2.6,9,13146720,0,0,8.4],[3.2,3.2,7,14199408,0,0,14.6],[3,3,1,12094032,0,0,18.4]])},Sage(n,e){let{A:t,I:i,H:s,R:a}=e,r=2763308,o=1842206,c=8014368,l=10506456;ks(e,r,o,{under:c,ow:5.2,len:14}),t(i,[[1.2,3.2,2.6,15262936,5.7,0,27.4],[1.3,1.8,2.6,3811914,6,0,26],[1.2,1,1,it,5.9,0,22.6],[1.2,1,1,it,5.9,0,20.4],[1.2,1,1,it,5.9,0,18.2],[1,.5,4,it,5.85,1.6,20,0,.5]]),Xi(e,2763300,1841688),hn(e,d=>{e.arm(d,r,1578e4),t(d,[[5.2,5.2,1.8,o,0,0,-10.2],[4.6,4.6,.8,15262936,0,0,-11.6]])}),t(s,[[1.4,6.4,1.6,12632252,10.3,0,3.6],[1.4,1.6,2,12632252,10.1,3.6,2.8],[1.4,1.6,2,12632252,10.1,-3.6,2.8]]),e.stance([.15,-.95],[-.05,-1.5]);let h=e.grip(a,{up:1,x:3,z:-14.6,strike:"keep",carry:[0,-.25,0]});t(h,[[5.6,4.6,.9,5911576,0,2.4,0,0,-.28],[5.6,4.6,.9,5911576,0,-2.4,0,0,.28],[5.2,4.2,.8,15260864,0,2.2,.7,0,-.28],[5.2,4.2,.8,15260864,0,-2.2,.7,0,.28],[5.8,1.2,1.4,3809296,0,0,-.2],[1,1,.4,l,0,1.8,1.3,1],[1,1,.4,l,0,-2,1.3,1]]),e.motes(h,9,(d,m,x)=>{let v=e.fr(m*.7+d/9),S=d*2.4+m;x.x=Math.cos(S)*1.6*(1+v),x.y=Math.sin(S)*2.4*(1+v),x.z=1.6+v*12,x.s=1.6*(1-v)+.3,x.c=v<.3?15255807:d%2?l:8007872})},Patriot(n,e){n.ownHead=1;let{p:t,A:i,g:s,I:a,H:r,L:o,R:c,live:l}=e,h=3102152,d=4880616,m=2376606,x=14166570,v=12066346,S=15790320,p=13159638,y=7334143,b=923170;ni(e,h),i(a,[[1.8,13,9.6,p,5.4,0,24.2],[1.6,12.6,9.6,p,-5.4,0,24.2],[1.2,5,4.6,15001840,5.3,0,17.6],[1.2,1.6,4.6,m,5.35,3.4,17.6],[1.2,1.6,4.6,m,5.35,-3.4,17.6],[10.8,14.4,2,15264496,0,0,14.6],[1.2,3.4,2.6,p,5.9,0,14.6],[1.3,1.6,1.4,y,6.1,0,14.6,1]]),e.pix(a,["R         R","RR       RR"," RRR   RRR ","  RRRRRRR  ","    RRR    ","     R     "],{R:x},{x:6.4,z:24.6,k:.85,d:1}),i(a,[[11.6,15.6,2.6,x,0,0,28.8],[1.4,6,3.2,x,6,0,27],[1.5,2.4,2.4,v,6.3,0,26.6]]);let M=s(a,-5.8,4,28.4);i(M,[[1.2,3.2,9,x,0,0,-4.5],[1.3,3.4,1.2,v,0,0,-8.6]]),l.push((w,f)=>{M.rotation.y=.7+n.flow*.8+Math.sin(f*4)*.14,M.rotation.x=-.35+Math.sin(f*2.6)*.08-(n.swS||0)*.45}),e.cape(a,{x:-6.6,z:27.4,len:21,w:16,w2:21,c:x,c2:12854308,lin:9049120,n:5,wrap:2.6}),xi(e,w=>i(w,[[5.9,5.4,6,h,0,0,-3.2],[2.2,5.8,3.4,S,3,0,-6.2],[1.4,3,1.6,x,4.2,0,-6.2],[6.2,5.8,4.4,x,.2,0,-9.4],[1.4,5.9,4,S,3.2,0,-9.8]])),gi(e,S,x,{h:3.6}),hn(e,w=>{e.arm(w,p,S,{w:4.6}),i(w,[[8.6,8.6,4.6,h,0,0,.8],[8.8,8.8,1.2,S,0,0,-1.8],[8,8.4,1.4,d,-.2,0,-3],[7.2,8,1.2,S,-.4,0,-4.2],[6.4,7.4,1.2,h,-.6,0,-5.2],[5.6,5.6,4.6,h,0,0,-9.6],[5.8,5.8,.8,x,0,0,-7.4]])}),i(c,[[5.6,5.6,4.2,x,0,0,-13.4],[5.8,5.8,1,v,0,0,-11.2],[1.2,4.4,1.4,y,2.95,0,-14.4,1]]),i(o,[[5.2,5.2,3.6,S,0,0,-13.4]]),Ef(e,o,3.2,1,p,2.6,0,-10.4),Ml(e,o,2.2,y,3.2,0,-10.4,1),i(r,[[16,17,14,h,-.2,0,8.2],[13,15,3,h,-.6,0,16.4],[10,12,1.6,d,-1,0,18.2],[1.2,15.4,7.4,b,8.2,0,9.2],[1.4,15,4.6,p,8.2,0,3.2],[1.5,1,3.2,6975616,8.95,2.2,3],[1.5,1,3.2,6975616,8.95,0,3],[1.5,1,3.2,6975616,8.95,-2.2,3],[1.4,15.6,1.2,x,8.4,0,13.4],[1.4,1.2,7,x,8.4,7.6,9.6],[1.4,1.2,7,x,8.4,-7.6,9.6],[1.6,2.4,4.4,x,8.2,0,15.6],[13,2.4,1,x,-1.2,0,19.4],[16.4,17.4,1,m,-.2,0,1.4]]),e.pix(r,["CC         CC"," CCC     CCC ","  CCCC CCCC  ","    CCCCC    ","      C      "],{C:[y,1]},{x:8.95,z:9.6,k:.9,d:.8});for(let w of[1,-1]){i(r,[[3,1.2,3,p,1.6,w*8.9,7.4],[2,1.4,2,y,1.6,w*9.3,7.4,1]]);let f=s(r,-2,w*8.4,10.4,0,-.28,0);[[13,S],[14.6,d],[12.4,h],[10,S],[7.6,d]].forEach(([u,_],A)=>{let E=s(f,-A*1.4,0,0,-w*(.08+A*.17),0,0);i(E,[[1.8,3.2,u,_,0,0,u/2],[1.9,2,2.4,A%2?S:d,0,w*.5,u-.6]])}),i(f,[[3.4,3.4,3.4,x,-1.8,w*.6,1]])}e.stance([.35,-.55],[-.25,-1.3]);let g=e.grip(c,{x:1,z:-14,strike:"keep"});e.motes(g,8,(w,f,u)=>{let _=f*9+w*.8,A=e.fr(f*1.4+w/8);u.x=Math.cos(_)*(3.4+A*1.6),u.y=Math.sin(_)*(3.4+A*1.6),u.z=-1+A*4,u.s=1.2*(1-A)+.3,u.c=w%3?y:15268863})},Phantom(n,e){let{A:t,I:i,R:s,aura:a}=e,r=2775624,o=2050618,c=3500630,l=7332e3;e.eyes(7332e3,10485744),n.clear(n.legL,n.legR),ni(e,r),Ja(e,r,o,{w:21,rag:2.6}),e.robe({c:r,d:o,e:c,z:15.4,len:15,a:[11,15],b:[15,21],n:3,rag:3.6,f:o,fw:3.4}),t(i,[[1,1.2,13,l,5.4,0,21,1]]),e.hood(2775624,3832418,{d:o}),hn(e,d=>{e.arm(d,r,l),e.sleeve(d,r,{w:7.6,e:c,in:663576}),t(d,[[4,4,3.4,l,0,0,-13.6,1]])}),e.motes(a,16,(d,m,x)=>{let v=e.fr(m*.35+d/16),S=d*2.4+m*.9+v*3;x.x=Math.cos(S)*(8+v*6),x.y=Math.sin(S)*(9+v*6),x.z=4+v*34,x.s=(2.6-v*2)*(d%3?1:1.4),x.c=v<.25?12582888:d%2?l:3844216}),e.stance([.3,-.7],[-.3,-.7]);let h=e.grip(s,{x:2,z:-16.4,strike:"keep"});Ml(e,h,2.2,10485744,0,0,0,1),e.motes(h,6,(d,m,x)=>{let v=m*4+d;x.x=Math.cos(v)*3.4,x.y=Math.sin(v)*3.4,x.z=Math.sin(m*3+d)*2,x.s=1,x.c=l})},Pyromancer(n,e){let{p:t,A:i,g:s,I:a,L:r,R:o}=e,c=3811876,l=2760218,h=4863534,d=14250026,m=6957596;e.eyes(16747050,16760928),ni(e,c),i(a,[[1,1.2,13,d,5.3,2,21],[1,1.2,13,d,5.3,-2,21]]),Ja(e,m,4857364,{w:20}),e.robe({c,d:l,e:h,z:15,len:11.5,a:[11.4,15],b:[15,20],n:2,rag:2,f:l,fw:3.6,fe:d}),i(a,[[11,14.6,2.4,9054746,0,0,15.6]]);let x=s(a,4,4.6,14.4);i(x,[[1,2,6,9054746,0,0,-3],[1,1.6,1.4,d,0,0,-6.4]]),xi(e,p=>i(p,[[5.8,5.2,5,l,0,0,-6]])),gi(e,Hn,2759184),e.hood(m,9058852,{d:4857364}),hn(e,p=>{e.arm(p,c,2759188),e.sleeve(p,c,{w:7,e:d})});let v={n:22,r:3.4,h:16,s:3.6,cols:[16773280,16762968,16747056,16734748,12593680]};e.flame(r,2,0,-15.6,v),e.stance([.4,-.55],[-.4,-.55]);let S=e.grip(o,{x:2,z:-15.6,strike:"keep"});e.flame(S,0,0,0,v),t(S,2.4,2.4,2.4,16769152,0,0,.6,1)},Chronomancer(n,e){let{A:t,g:i,I:s,R:a,live:r,aura:o}=e,c=2105900,l=1381918,h=6965802,d=7329535;ks(e,c,l,{under:h,ow:5.4,len:13}),t(s,[[1.2,3,2.4,15262936,5.7,0,27.4],[1.3,1.6,4,3832504,6,0,25.6],[1,.6,5,it,5.85,1.2,19.6,0,.6],[1.2,1,1,it,5.9,0,22.4],[1.2,1,1,it,5.9,0,19.6]]),Xi(e,c,1841688),hn(e,v=>{e.arm(v,c,1578e4),t(v,[[5.2,5.2,1.8,l,0,0,-10.2]])});let m=i(o,-10,0,25);for(let v=0;v<36;v++){let S=v/36*Math.PI*2;e.veil(m,.8,v%3?1.6:2.6,v%3?1.6:2.6,v%3?3844320:d,0,Math.cos(S)*19,Math.sin(S)*19)}for(let v=0;v<12;v++){let S=v/12*Math.PI*2;e.veil(m,.8,1.4,3.4,12579071,0,Math.cos(S)*15.6,Math.sin(S)*15.6,S,0,0)}e.veil(m,.8,1.2,11,d,.2,0,4.6),e.veil(m,.8,1.2,8,d,.2,3,-1,1.2,0,0),r.push((v,S)=>{m.rotation.x=S*.25}),e.stance([.2,-.9],[-.12,-1.25]);let x=e.grip(a,{up:1,x:2.6,z:-15.6,strike:"keep"});Ef(e,x,3.8,1.4,it,0,0,0),Ef(e,x,3.1,1.6,15268095,.2,0,0,1),t(x,[[1.7,.5,2.6,l,.6,0,1.1],[1.7,1.8,.5,l,.6,.8,0],[1.6,1.6,1.6,it,0,0,4.4],[2.2,.8,.8,it,0,0,5.6]]),e.motes(x,6,(v,S,p)=>{let y=e.fr(S*.6+v/6),b=v*1.05+S*1.3;p.x=.4,p.y=Math.cos(b)*(4.6+y*3),p.z=Math.sin(b)*(4.6+y*3),p.s=1.2*(1-y)+.2,p.c=d})},Beastmaster(n,e){let{p:t,A:i,I:s,H:a,R:r}=e,o=12882024,c=6965806,l=9077880,h=6972504,d=5913120;ni(e,c),i(s,[[1.2,1.8,17,Hn,5.6,0,22,0,.6],[1.2,1.8,17,Hn,5.7,0,22,0,-.6],[1.6,2.4,2.4,10129536,6.2,0,22.4],[1,6,6,o,5.1,0,26.6]]),wl(e,Hn,14.6,{buckle:10127978}),i(s,[[3,3.4,3.4,c,4.6,5,12.6],[10.8,14.4,4,5913120,0,0,11.6]]),Ja(e,l,h,{w:21,q:13,rag:2.4});for(let x=0;x<6;x++)t(s,3,3,2.4,x%2?l:10130568,-3+x*5%7-3,-8+x*3.2,30);xi(e,x=>i(x,[[5.9,5.4,9,4868676,0,0,-5],[6.2,5.8,1,Hn,0,0,-3.4],[6.2,5.8,1,Hn,0,0,-6.6]])),gi(e,6965802,l,{h:6}),hn(e,x=>{e.arm(x,o,o,{w:4.8}),i(x,[[5.6,5.6,4.6,c,0,0,-10.2],[5.8,5.8,.8,Hn,0,0,-8]])}),i(a,[[3,11,6,d,8.4,0,1.4],[2.4,8,3.4,d,8.8,0,-1.6],[1.6,4,2,d,9.4,0,-3.4],[1.4,5,1.4,d,9.6,0,4.6]]),e.stance([.3,-.95],[-.2,-1.1]);let m=e.grip(r,{up:1,x:1.2,z:-14,carry:[.35,-.2,0],reach:26});i(m,[[1.6,1.6,36,ga,0,0,4],[2,2,2.4,Hn,0,0,20.6],[1.4,3.6,6,Ii,0,0,24.6],[1.2,2.4,3,Ii,0,0,28.6],[1,1,2,13685980,0,0,31]])},Voidwalker(n,e){let{p:t,A:i,g:s,I:a,R:r,live:o,aura:c}=e,l=1315882,h=921120,d=1842232,m=9067248,x=[14207231,16777215,11043071];e.eyes(10506456,12615935),n.clear(n.legL,n.legR),ni(e,l),Ja(e,l,h,{w:21,rag:2});let v=e.robe({c:l,d:h,e:d,z:15.4,len:15,a:[11,15],b:[16,22],n:3,rag:3.2}),S=e.cape(a,{x:-6.2,z:27.6,len:24,w:18,w2:24,c:l,c2:1579066,lin:657944,n:5,rag:2});v.forEach((b,M)=>{for(let g=0;g<4;g++)t(b,.6,.9,.9,x[g%3],e.rnd(M*9+g)>.5?6:-6,(e.rnd(M*5+g)-.5)*14,-1-e.rnd(M*3+g)*4,1)}),S.forEach((b,M)=>{for(let g=0;g<4;g++)t(b,.6,.9,.9,x[g%3],-1,(e.rnd(M*5+g+40)-.5)*16,-1-e.rnd(M*3+g+40)*4,1)});for(let b=0;b<8;b++)t(a,.6,.9,.9,x[b%3],5.3,(e.rnd(b)-.5)*11,15+e.rnd(b+7)*12,1);e.hood(1842228,2763336,{d:h}),hn(e,b=>{e.arm(b,l,2759232),e.sleeve(b,l,{w:7.4,e:d})}),i(r,[[1,1,9,m,2.5,.6,-8.6,1],[1,1,4,m,2.5,-.8,-5.6,1]]),e.motes(c,10,(b,M,g)=>{let w=e.fr(M*.3+b/10);g.x=-4+Math.cos(b*2.4)*6,g.y=Math.sin(b*2.4)*8,g.z=2+w*6,g.s=2.6-w*2,g.c=b%2?2759248:1708080}),e.stance([.3,-.75],[-.15,-1.3]);let p=e.grip(r,{up:1,x:2,z:-19,strike:"keep"});Ml(e,p,2.3,328458,0,0,0);let y=s(p,0,0,0);for(let b=0;b<16;b++){let M=b/16*Math.PI*2;t(y,1,1.6,1.6,b%2?m:13150463,0,Math.cos(M)*4.2,Math.sin(M)*4.2,1)}o.push((b,M)=>{y.rotation.x=M*2.2}),e.motes(p,8,(b,M,g)=>{let w=e.fr(M*1.2+b/8),f=b*.8-M*3;g.x=0,g.y=Math.cos(f)*7*(1-w),g.z=Math.sin(f)*7*(1-w),g.s=1.2*(1-w)+.2,g.c=b%2?m:14733567})},Exorcist(n,e){let{p:t,A:i,g:s,I:a,H:r,L:o,R:c}=e,l=2105900,h=1447711,d=2763832,m=15261896;ni(e,l),e.robe({c:l,d:h,e:d,z:15,len:13.6,a:[11.2,14.6],b:[14.6,18.4],n:3,f:h,fw:2.6}),i(a,[[1.2,3,1.6,16185074,5.6,0,28.2],[1,1,12,h,5.3,0,21]]);for(let S=0;S<5;S++)t(a,1.1,.8,.8,3816520,5.6,0,26-S*2.2);for(let S of[1,-1])i(a,[[1.2,2.6,17,m,5.6,S*3.6,21.4],[1.3,1.6,.6,it,5.8,S*3.6,15.4],[1.3,.6,1.6,it,5.8,S*3.6,15.4],[1.2,2.6,4,m,-5.6,S*3.6,27]]);i(a,[[1.2,1,5,it,6.1,0,21.8],[1.2,3.4,1,it,6.1,0,23],[1,.5,4,12099680,5.9,1,25.4,0,.5],[1,.5,4,12099680,5.9,-1,25.4,0,-.5]]),xi(e,S=>i(S,[[5.8,5.2,5,h,0,0,-6]])),gi(e,1710622,1052690),hn(e,S=>{e.arm(S,l,1578e4),e.sleeve(S,l,{w:6.6,e:h})}),i(r,[[1.2,9.4,3.6,10132118,9.1,0,1.6],[1.2,3,1.2,10132118,9.2,0,3.8]]);let x=s(o,2.4,0,-15.6);i(x,[[4.6,2.6,6.2,1710624,0,0,0],[4.2,2.8,5.6,m,.3,0,0],[.4,2.7,3,it,2.4,0,.4],[.4,2.7,1,it,2.4,0,1.2],[4.8,.6,.8,13117480,-.4,0,-3.6]]),e.stance([.25,-1.15],[-.2,-.95]);let v=e.grip(c,{hang:1,x:1,z:-14});i(v,[[.6,.6,9,12099680,0,0,-4.5],[4.6,4.6,4.4,it,0,0,-11.2],[3.2,3.2,1.4,it,0,0,-8.4],[1.6,1.6,1.4,it,0,0,-7.2],[5,5,1,12092970,0,0,-13.6],[1.2,1.4,2.6,16767072,2.35,0,-11.2,1],[1.4,1.2,2.6,16767072,0,2.35,-11.2,1],[1.4,1.2,2.6,16767072,0,-2.35,-11.2,1]]),e.motes(v,8,(S,p,y)=>{let b=e.fr(p*.8+S/8);y.x=Math.sin(S*2.4)*2*(1+b*2),y.y=Math.cos(S*2.4)*2*(1+b*2),y.z=-10+b*12,y.s=1.2*(1-b)+.2,y.c=b<.4?16773280:16760896})},"Gravity Mage"(n,e){let{p:t,A:i,g:s,I:a,R:r,live:o,aura:c}=e,l=2761784,h=1972778,d=8014552,m=10514687,x=3810400;ks(e,l,h,{under:3813456,ow:3.6,len:10,collar:!1}),i(a,[[1,1.2,15,d,5.6,2.6,21],[1,1.2,15,d,5.6,-2.6,21],[1.4,3,3,m,5.9,0,25.4,1],[1.5,1.4,1.4,14733567,6.1,0,25.6,1],[10.8,14.4,1.8,4860538,0,0,14.8]]);for(let b of[1,-1])i(a,[[6,2,7,l,-1.6,b*7.6,31.6],[6,.6,7,d,-1.6,b*6.7,31.6]]);i(a,[[2,13,7,l,-5.2,0,31.6]]),e.cape(a,{x:-6.4,z:28,len:22,w:18,w2:23,c:x,c2:3416154,lin:5913248,n:5,wrap:3}).forEach((b,M)=>{for(let g=0;g<3;g++)t(b,.6,.9,.9,g%2?16777215:13152511,-1,(e.rnd(M*7+g)-.5)*15,-1-e.rnd(M*3+g)*3,1)}),Xi(e,l),gi(e,4860538,2759242,{h:5}),hn(e,b=>{e.arm(b,l,1578e4),i(b,[[5.4,5.4,2,d,0,0,-10.4]])});let S=[[0,1],[1.6,.8],[3.2,1.1],[4.7,.7]].map(([b,M],g)=>{let w=s(c,0,0,0);return i(w,[[4*M,3.6*M,3.4*M,8022618,0,0,0],[2.6*M,3*M,1.6*M,10127992,.6,0,1.6*M],[2*M,2*M,1.4*M,5917760,-.8,.8,-1.6*M]]),{q:w,a0:b,i:g}});o.push((b,M)=>{S.forEach(g=>{let w=g.a0+M*.55;g.q.position.set(Math.cos(w)*17,Math.sin(w)*17,22+Math.sin(M*1.3+g.i*2)*5+g.i*3),g.q.rotation.set(M*.4+g.i,M*.3,M*.5)})}),e.stance([.35,-.75],[-.25,-1.1]);let p=e.grip(r,{up:1,x:2,z:-17,strike:"keep"});Ml(e,p,2,328458,0,0,0);let y=s(p,0,0,0);for(let b=0;b<14;b++){let M=b/14*Math.PI*2;t(y,1,1.4,1.4,b%2?d:m,Math.cos(M)*3.8,Math.sin(M)*3.8,0,1)}o.push((b,M)=>{y.rotation.z=M*2.6})},Druid(n,e){let{p:t,A:i,I:s,H:a,L:r,R:o}=e,c=3828266,l=2775584,h=4880948,d=6965802,m=9071178,x=9170571;e.eyes(10157936),ni(e,d),i(s,[[1.2,1.8,17,l,5.6,0,22,0,.6],[1,3,3,h,5.6,-2.8,25.6],[1,2.4,2.4,h,5.6,2.4,19.4]]),e.robe({c:5914664,d:4863008,e:d,z:15,len:7.6,a:[11,14.6],b:[13.4,17.4],n:2,rag:2.2}),i(s,[[11,14.6,1.6,9075274,0,0,15.2]]),Ja(e,c,l,{w:21,rag:2.8}),e.cape(s,{x:-6.4,z:27,len:20,w:17,w2:22,c,c2:l,lin:2771486,n:5,wrap:3,rag:2.2}),xi(e,p=>i(p,[[5.8,5.2,9,5914664,0,0,-5],[6,5.4,1,3811864,0,0,-3],[6,5.4,1,3811864,0,0,-7]])),gi(e,d,Hn,{h:4}),hn(e,p=>{e.arm(p,c,8018490),e.sleeve(p,c,{w:7,e:h})}),e.hood(3824168,h,{d:2771486});for(let p of[1,-1])i(a,[[2,2,8,m,-2,p*6,22.4,0,p*.25],[2,2,6,m,-2,p*8.4,28.4,0,p*.5],[2,2,5,m,-2,p*11,31.4,0,p*.9],[1.8,1.8,5,m,.4,p*7,28.6,0,-p*.2,.4],[1.8,1.8,4,m,-2,p*10.4,25.4,0,p*1.2],[1.6,1.6,3.4,11044970,-1.6,p*12.6,33.8,0,p*.4]]);let v={n:20,r:3.2,h:15,s:3.4,cols:[15269848,12124058,x,3852378,1735226]};e.flame(r,2,0,-15.6,v),e.stance([.4,-.6],[-.4,-.6]);let S=e.grip(o,{x:2,z:-15.6,strike:"keep"});e.flame(S,0,0,0,v),t(S,2.2,2.2,2.2,14221256,0,0,.6,1)},Cyborg(n,e){let{A:t,I:i,H:s,L:a,R:r,live:o}=e,c=5922920,l=8028812,h=3817544,d=7329535;ni(e,c),t(i,[[1.6,12,9,l,5.4,0,24.4],[1.2,3.6,3.6,d,6.4,0,24.6,1],[1.4,5,5,h,6,0,24.6]]);for(let y=0;y<3;y++)t(i,[[1.4,4.6,2,l,5.4,2.6,18.6-y*2.3],[1.4,4.6,2,l,5.4,-2.6,18.6-y*2.3]]);t(i,[[11,14.6,2,h,0,0,14.2],[11,15,1.6,l,0,0,28.8],[1.6,12,10,l,-5.4,0,23.6]]),e.arm(r,c,10134702,{w:5}),t(r,[[5.6,5.6,5,l,0,0,-9],[5.8,5.8,4.6,10134702,0,0,-13.4],[1.2,5.8,1,h,2.4,0,-12]]),e.arm(a,6975608,9081500,{w:5}),t(a,[[5.4,5.4,2,h,0,0,-6.4],[1,1,9,d,2.7,0,-8,1],[5.6,5.6,4.4,9081500,0,0,-13.2],[1,1,1,d,2.9,1.6,-13,1],[1,1,1,d,2.9,-1.6,-13,1]]),hn(e,y=>t(y,[[7.6,7.6,4.6,l,0,0,.6],[8,8,1,h,0,0,-1.6]])),xi(e,y=>t(y,[[6.6,6,6,6975608,.2,0,-3],[2,5.6,3,l,3,0,-6.4],[1,1,1,d,4,0,-6.4,1],[6.8,6.2,4.4,c,.2,0,-9.4]])),gi(e,h,6975608);for(let y of[1,-1])t(s,[[4,2,5,h,0,y*9.6,7.4],[2,1.4,2,d,1.4,y*10.4,7.4,1]]);t(s,[[1.2,1.2,6,h,4.6,-9.8,3.6,0,0,.6],[1.6,1.6,1.6,h,7.4,-9.6,1.4]]);let m=e.ropes(10,9100543,1),x=e.v3(0,0,0),v=e.v3(0,0,0),S=e.v3(0,0,0),p=e.v3(0,0,0);o.push((y,b)=>{let M=Math.floor(b*16);for(let g=0;g<2;g++){e.at(a,2,0,-14,x);let w=e.rnd(M+g*13)>.3;p.copy(x);for(let f=0;f<5;f++){if(!w){m.set(g*5+f,x,x,.01);continue}S.set(x.x+(e.rnd(M+f*3+g*7)-.5)*12,x.y+(e.rnd(M+f*5+g)-.5)*12,x.z+(e.rnd(M+f*7+g*3)-.3)*14),v.copy(p).lerp(S,.6),m.set(g*5+f,p,v,.7),p.copy(v)}}}),e.stance([.25,-.8],[-.25,-.8])},Illusionist(n,e){let{A:t,g:i,I:s,H:a,L:r,R:o,aura:c}=e,l=2105900,h=1381918,d=10491928,m=15790320;ks(e,l,h,{under:d,ow:5.4,len:9,tail:6,collar:!1,btn:it}),t(s,[[1.1,2.6,5,m,5.6,0,26.4],[1.3,1.6,1.6,13113368,6,0,28.2],[1.2,1.6,2.2,13113368,6,1.5,28.2],[1.2,1.6,2.2,13113368,6,-1.5,28.2],[1.2,1,1,it,5.9,0,22],[1.2,1,1,it,5.9,0,19.6]]),e.cape(s,{x:-6.6,z:28,len:24,w:19,w2:25,c:h,lin:d,n:5,wrap:3.6});for(let p of[1,-1])t(s,[[2,1.4,9,h,-3.6,p*8.6,32.4,0,p*.2],[2,.6,8,d,-3.4,p*7.8,32.4,0,p*.2]]);t(s,[[1.4,15,8,h,-6,0,32]]),Xi(e,l,1381391),hn(e,p=>{e.arm(p,l,m),t(p,[[5,5,1.6,m,0,0,-11.2]])});let x=i(a,-.5,0,15.8,0,-.06,0);t(x,[[22,22,1.4,h,0,0,0],[14,14,12,l,-.4,0,6.6],[14.4,14.4,2.4,13113368,-.4,0,2.2],[14.6,14.6,.8,2763830,-.4,0,12.4]]),t(a,[[1.4,7,1.6,h,10.3,0,3.4],[1.4,1.6,2.2,h,10.3,4,4.3],[1.4,1.6,2.2,h,10.3,-4,4.3],[1.4,1.2,1.2,h,10.3,5,5.6],[1.4,1.2,1.2,h,10.3,-5,5.6]]);let v=i(r,2,0,-15.6);t(v,[[.5,3.2,4.6,m,0,0,0],[.55,1.2,1.2,13113368,.05,0,.4]]),e.motes(c,8,(p,y,b)=>{let M=e.fr(y*.5+p/8),g=p*2.4+y;b.x=Math.cos(g)*(10+M*4),b.y=Math.sin(g)*(10+M*4),b.z=10+M*30,b.s=1.4*(1-M)+.2,b.c=p%2?13664511:16777215}),e.stance([.3,-.9],[-.2,-1.3]);let S=e.grip(o,{up:1,x:2.4,z:-15,strike:"keep"});for(let p=0;p<4;p++){let y=(p-1.5)*1.3,b=(p-1.5)*.32;t(S,[[.5,3.4,4.8,p%2?m:16183524,-p*.1,y,0,0,b],[.55,1.2,1.2,p%2?13113368:h,.05-p*.1,y+Math.sin(b)*-.6,Math.cos(b)*.6,0,b]])}}},X0={"Wolf Form"(n,e){n.ownHead=1,n.clear(n.head,n.legL,n.legR);let{A:t,g:i,I:s,H:a,live:r}=e,o=2502730,c=1581114,l=3424350,h=4861984,d=9071178,m=2759184,x=3810324,v=15788760,S=16764992,p=14200896;ks(e,o,c,{under:10132104,ow:6,len:10.6,collar:!1,btn:l}),t(s,[[1.1,2.4,5,15920344,5.7,0,26],[1.3,1.4,8,11542560,6,0,23.2],[1.4,2.2,1.6,8392720,6.1,0,19.4],[1.4,2.6,3,p,5.9,4.8,24.6],[1.5,1.2,1.2,16773280,6.1,4.8,25,1],[10.8,14.4,1.8,c,0,0,15],[12,16,3,13148256,-.4,0,29.4],[6,14,4.4,h,-4,0,31.2],[2,12,2,m,-6.8,0,29.6]]);let y=i(s,-5.6,0,14.4,0,.85,0);t(y,[[5.2,5.2,3,m,0,0,-1],[5,5,12,h,0,0,-6.4],[4,4,4.4,d,0,0,-14]]),r.push((M,g)=>{y.rotation.x=Math.sin(g*(3+7*n.flow))*.35-(n.swS||0)*.5,y.rotation.y=.85+n.flow*.35}),xi(e,M=>t(M,[[6.4,6,9.4,2766160,0,0,-5],[6.6,6.2,1.2,c,0,0,-1.2],[9,6.6,3,x,1.6,0,-11.8],[9.2,6.8,.9,1707526,1.6,0,-13],[1.4,1,1.6,v,6.4,1.8,-12],[1.4,1,1.6,v,6.4,-1.8,-12]])),hn(e,M=>{e.arm(M,o,h,{w:5.4,l:12.6}),t(M,[[6.2,6.2,2.2,c,0,0,-10.4],[6.4,6.4,1.6,d,0,0,-12],[5.8,5.8,4.4,h,0,0,-14.2]]);for(let g=-1;g<=1;g++)t(M,[[1.2,1.2,4,v,2.2,g*1.9,-17.8,0,0,-.35]])}),t(a,[[13,14,12,h,-.5,0,6.6],[11,12,3,m,-1,0,13.4],[8,8,6.4,d,9,0,3.6],[6,7,2.4,h,9.4,0,7.2],[2.2,3.2,2.2,1052688,13.3,0,5.8],[7,7.4,1.6,8394776,9.5,0,.4],[1,1,1.6,v,12.6,2.4,1.2],[1,1,1.6,v,12.6,-2.4,1.2],[1,1,1.4,v,12.6,.9,1.4],[1,1,1.4,v,12.6,-.9,1.4],[6,15,3,m,-1,0,-.6],[1,2.4,2,S,6.2,3.2,8.6,1],[1,2.4,2,S,6.2,-3.2,8.6,1],[1.2,3,1,m,6.3,3.2,10.2],[1.2,3,1,m,6.3,-3.2,10.2]]);for(let M of[1,-1])t(a,[[6,2.4,6,h,0,M*7.6,4,0,M*-.2],[3,3,7,h,-2,M*4.8,16,0,M*-.15],[1,1.6,4,d,-.4,M*4.8,15.8,0,M*-.15]]);let b=i(a,0,0,13.6,0,-.1,0);t(b,[[14.6,14.6,4.4,o,-1,0,1.8],[15,15,1.2,c,-1,0,-.2],[6,13,1.2,1052696,6.4,0,-.4],[1,3,3,p,6.2,0,2.4],[1.1,1.6,1.6,16773280,6.3,0,2.4,1]]),e.stance([.35,-.55],[-.35,-.55])}};var ji={"Gloom Eye":{k:1.154,jaw:31,glow:"",pal:[722194,16312799,2363688,3613770,6377086,4929892,7564182,13872040,8481485,10774909,9318197,8868713,5382193,12420498,15913151,16038063],rows:["           feegefffaa           ","         fggggffffgeeca         ","        ggefegggggffffdh        ","      gefffggefeegfeefdcja      ","     efffgggffacaaacfeedcaa     ","     nffggffccljjllaadffddc     ","    ffdggdcflnnppoojmdcdfdcd    ","   efdgedajjoobbbboopjcafddad   ","   fdeefaljbbbbbbbbboonaaddcc   ","  effedaljobbbbbbbbboopnmddcaa  ","  edffdmnpobbbbbbedejpppjaddaa  "," dddffajnooobbbobgeefjophadddaa "," cedfmlnpooobbbobbfeefjppladdac "," cdffcljhooobbdghbaaeedoppcdddd ","hdeffljppoobbbdiaaaacecoopadddcc","dffdflljpoooobdiaaaacidpphaddaca","fffdfdljhppooofgfaaciiappladcjla","eefdfgllhpppoonegdcdiimppjddcmna","eeffcgfljlhppoonfeiifdppnadccdha","egfffceecjnppooomccccppjacdcddca","degfffcdedlnpnppoooppnjjafacddda","ddeeffccdggfajjnohpjjaccffadfdda","fdfffedfeffeefgcalaaeaaffcacfdaa","fdeeddggeeeeeeefceceeeeaacecdddc","feedeeecaaaaececeeffddacmmcladdn","fedfgecmmcmkkmcccmaccmkmmmafafdn","eddfeacccdcmmkkkkkkkkmmcmacdcfda","fceeaahaoaaommmalmclmchcnaddacda","dcdaaaaaoaaomohahlaohoaaaadcaaa ","ddeaaaaaaaaaahhahoabmoaaaddaacaa"," efaaaaaaaaaaaaaaaaaaaaaaaaaana "," eaaaaaaaaaaaaaaaaaaaaaaaaaacnc "," aaaaaaccacaaaaaaaaaaaaaaafddad ","  aaaahaccmmaaaaacaacaaaccdaaa  ","  acahhaaammmacaaccaccaacdfaaa  ","   cclhaahamcmmmmcccccbaddfaa   ","   fccacjhaaolmcccacaaoaafdaa   ","    dakmnnahhaaccmoahcnacada    ","     ecmmkcmhacoclonhcccddc     ","     ceeckkmjcmhfchcnckdfcd     ","      cffcakmkkkkmckccdfaa      ","        fegccccmmcccdddc        ","         eeegeeeeeggfdc         ","           dfdfaaaacc           "]},"Banshee Phantasm":{k:.954,jaw:21,glow:"a",pal:[14743025,461340,1777977,12837857,4345445,5794177,10075332,2831436,9086643,11324624,7308693],rows:["     djbefkechgj    ","    dhcefjjjhbbig   ","   deefjkfdjfebhge  ","  dkfeddjkdggdecgjb ","  dffddiiakjjagcggb "," jekgihhcddddffhcgcb"," jbhebccbdddbbhhcijb","jcbbbbbbbdddbbbcbgjb","jibbcaebbkddbbebbhd ","jbbbddabcgddbkakbhh ","cbbbkddbedddckadchh ","gbfcbcccddhacbcbchj ","kbfdbbcddeckdccbbhh ","fckgcedddcdcdfhdbhg ","bceghjddgjhiddedbig ","cchjhjddbbccjdedbig ","cchefdjebbbbcdhbbgk ","cchefdjbbbbbcdcbbgb ","ccefkdbbbbbbejbbghb ","ccefkgbbbbbbibccfgb ","cchfebbbbbbbibccfgb ","ccffjbbbbbbeibhcfgb ","ccfijbbbbbbfcbehkeb ","cccfhbbbbbbkbbeckec ","cchfjbbbbbbkbbeekec ","cchfjbbbbbbkbbbkkkc "," ccejfbbbbeebbbikec "," ccfjihbgbjbcbbgkefh","  heihiidbcbcbbgkck ","  cefcbccjbchcbgbck ","   chgckdechhhbgbb  ","    cfgjbchhehbgb   ","     cccchhhehcg    ","      ccchheech     "]},"Chitin Horror":{k:1.292,jaw:-1,glow:"abc",pal:[15159632,11801897,13576269,722708,3552082,5596290,6980768,4673133,8498371,1840428,5639963,16241621],rows:["       fghfhhedhideh       ","     hhhffhhedgfiejeed     ","    eeehhhhedfffihfdeje    ","   eeeeeeddhgghhfefgddjd   ","  eeeeejdgggggghfieggedj   "," eeeeedggggggggghfhffghd   "," eeeedgfggiggggghhihfggf   ","hheejhffhgdgigggheihggdhd  ","heedhfhghjaajgggfhihfgdjhd ","heejggffhhbajgggffiffdljhd ","eddhhdfggfdkdigggffigfbjddd","ddhhdbbdhffffffgggfigfeeejd","dhfjkalcdifffhiggghhhggfaed","dhfhkcccdhghfhgggfhghgffkcj","ddhhdcbbjhhghffgggegeffgkjj","dddhfkkdhhgihihggggifggidjj","ddjddhffehhdjiifggfghhiidj "," dheddjeddcbljfifhfeefiedd ","  deeddjedcallkiiffeeghka  ","  djjjeefjaaacdjifhehgdb   ","   hddddfjccccdjgfeehdd    ","     heddfddccddeffeff     ","      eedjgjddhddehhe      ","        jdddhffdjd         "]},"Spore Brute":{k:1,jaw:19,glow:"a",pal:[16110669,788243,4670554,1973549,4151630,3224643,7365501,13422990,9470366,6183778,2956057,11746600,6236453,6988917],rows:["      eeeejeeffffffd      ","     feeeeeccffgjccdd     ","    gffefffffciiggcfdf    ","   gigcffffciiiiiijdddf   ","  ibgiijfjiiiiffdjcfddfd  ","  bbbcgcdcigcbkbbdffddfd  "," dbbabdbbbfbbkalbdfcfdfff "," bbbmbbcbbbbbbbmdggcfdfff ","bbgddcdfiibcfcdciggcfdfeff","bdidjiiiibgjddjiiicfdfnhnb","ddcdcbdibbdgfdffjdfddenhhf","dbccjgffdgccfffddbbddnnnne","dbcjjciiiiccggjdbbdfdnnefn","dbfjcdbbbbbbjgccbbfedneeff","dbdkkjjhhjmebbccfddnnneedd"," bdhhhbhhfhhkjbfffdffeejdb"," bkhjkbbbbnhkbbdcfdbdfnefd","ddbhfbkkbbnkbbbbdcfbdfddfd","ddbjbbmkkbmkmkkkbccbdffbdd"," ddbbbmkkbkbmmkmbfcbdffbbb"," ddbbbmmkmmmlmmmkffbdffdbb"," ddbbkmmmmllllmkbffbddfbbb"," ddbbbmmmllllmkkbdcfddbbbb"," ddbkkkkmlllmefkbdcfddbbb "," dddkhbbklmlkejhbccbbbbdd ","  ddbhibkfdkbhhjbdcbbbdd  ","  ddbnihhkhmbhibbcfbbddd  ","   bbddfigbidbbggfdbbdd   ","    bfcfddddfeejcdbbbd    ","     bbjfnnnjjjddbbbd     ","      bddfffdddbbbbd      ","        bbbbbdbbbb        "]},"Flesh Amalgam/left":{k:1.046,jaw:19,glow:"",pal:[196611,7290449,5516349,10975103,9329772,14266280,1050381,12750993,3940905,11116185,15922675,2885647],rows:["       gggggg        ","     gaddddddeg      ","    aidffffddebc     ","   gbhhfffhdeddee    ","  gbehfhfebggiehed   "," gifeehhhbggjclheee  "," gcdfeddbgglfagdhee  ","gibcehhdbeggcggdheee ","glcgbdffdebgggeddhbb ","gaggadffheeebffdhfcbb","ggdkgddllcffddddhdcbb","gaehgdbbbglfhhbbeecbc","ggggleblcclidhdceebca","gccbdcbalaaaideccebci","gihdegcaaaaalbdbcebcc","ggeegggaaaaalgddceecb"," aiebglgaaaaaageebecc"," gabbgllaaaaaaabdbeci","  ggecglaaaaaaalheec ","   gcbigaaaaaaageeeb ","   ggbbaaaaaaaaaahe  ","    ggbcaaagaglaade  ","    gacbaaaglgcaah   ","    gaabiallcghab    ","    gaabigflecfg     ","     aacecjcidg      ","       geeggi        "]},"Flesh Amalgam/right":{k:1.046,jaw:24,glow:"abc",pal:[5884975,11133814,8767019,656647,5716292,4792362,9990007,11897229,2430487,8147809,13871523,15850184],rows:["         dddddd         ","       dfhhhhhhgj       ","      ighhhkklhhhg      ","     fghhkkllllhhhh     ","    egjhklhhkklklkkh    ","   jggjhhkkghhhkkhkkh   ","   gggjgklkkkkhhkhkhh   ","  egjjjhhgffghkgggkhgg  ","  fggjjjjiaaifkgjgkggg  "," dfegjjeiilbaifhjkhjggd "," deegggjiiaaeiejjgeidid "," jeejjkkeiiiiegkkjddbbd "," jffijkkkgeeehhkhjddaad ","fefiieeghhggghiddggiidd ","eefffffjjgghhddddijgiii ","deeeeiijejgheidfidffakhi","dfeeedijfjhhdldfkdedakhd","ddejjifeeggddldfkdlicjdi","iiejjeffegdddjdiddldaide","ieeejeefgedddfdiddcdedie","ejeejjejgdddddddddaiadfe","geeejhjjjiddddddddcfddee"," eeijhjgfdddddddddcfdie "," eeijhjgdddddfddddcfdfe "," efeejjgdddddfddidcidfe "," fddejjhddhdiidiideidee ","  ddeehhddlddfddjiedde  ","  dfeefhddgddfjdgiedde  ","   dedfgiceiiifdieedd   ","   deeijfccgggcbccedd   ","    edieefaeeiiiceed    ","     iifffaffificed     ","      dfffcffffdci      ","       iffcfiiidc       ","         daeffi         "]},"Flesh Amalgam/middle":{k:1.046,jaw:16,glow:"",pal:[787211,13212570,4137780,2362652,8081763,9791862,6569808,11764360,4065298,14730175],rows:["       dddd       ","     deffffgc     ","    fhhhhhbbhe    ","   ghbbbbbfhhff   ","  chbbbjbcddccee  ","  bbbbhbfggiiidd  "," fjfbbbbhgcdjjdae "," ebfebbbbfcageaag "," gffebbbfffdaaaag ","aacfhbbbhhhgdddefe","aachbfgcccefhefeee","ccgbbidaaadceffege","cefhcfjajafdchffeg","deebagbacafadffffc","ceejgaaaaacaagfefe","ccgfaaaaaaaaacfgfg","caafaaaaaaaaacfcfe"," cafcaaaaaaaccedf "," caegdiiadgeieeaf "," aaeeaiihdgfdfagg ","  adffcdcddefadd  ","  aaghhcdbfgaddc  ","   acaejfgcddcc   ","    aaajaaaccc    ","     dajedccc     ","       bgdd       "]},"Flesh Amalgam/chest":{k:1.046,jaw:16,glow:"a",pal:[8045619,655879,6962253,2950669,4923701,14599111,5833744,9985385,7937070,9640236],rows:["       ccee       ","     cceeedcc     ","    hheegieecc    ","   ehheijiheecc   ","  chhcijiedbdccc  ","  hhccjjibbbdeec  "," hhechhgddjbjbbcc "," hecchddgdfbfbdde "," ecciebdhbfbfdjgd ","ecciebbbfbbbbdicbb","cciibbbbbbbbbbihbe","ccdbbbbbbbbbbbdebb","cbbbbbbbbbbbbbbbbb","bbbbbbbbbbbdbbbhbb","bbgdbbbbbbdgbbbfhd","bdgbddbbdddggbbbhc","bgggdggddggggdddce","bdgdddgggggggggibe"," bdgddggggggggieb "," ddfbdddgggggjibb "," egfbdcdbggggjgbe ","  ccbefibdhggjgd  ","  hcbegifbhdgibd  ","   hhcdifdbbbgb   ","    ccdefhaaag    ","     cebcecaa     ","       eeed       "]},"Rusted Ghoul":{k:1.077,jaw:-1,glow:"abcde",pal:[16601661,13178390,13516323,16744531,14049604,393731,5508365,9115671,5650239,8149082,2954011,13740692],rows:["    gbgghhhgggkgkff    ","  kggbhgggkfkkkkgkffk  ","  fgbhhabdbbhkffghkfk  "," kflghcbchbabbhbgghfkk "," ffllifgbdddhbbghhhggf "," ffjjllighbccgeikkklkf ","ffijijjlllllllllllljfff","ffiiijjjjjjjjjljiiiifff","ffiiijjjjjjjjjljiiiifff","ffiiiijjjjjjjjliiiiifff","ffiiiiijjjjjjjjjiiiifff","fkjiiiiljjjjjjljiiiifff","fkiiijifijlejjljjiifkki","fkiiijiffffjllllffifkki","fiiiijifffffffkfffiffff","fiiiijigkffffffffiiffff","fiiiijihbckffffhcifffff","fiiiiiiihclfffgcciiffff","fiiikiiiicefffhciifffff","ffiiiiiiiccfffaciikffff","ffiiiiiiiccfffhhiifkfff","fffgiiiihehffkhiiifkfff","ifffiiiicdfffkeiiifkfff","ifgkfkjiclfffkccjikikff","ijfhkffccifffkdcjfkikff","kiifgffkclfffkdgffiifff","fijffggfffffffffffikkff","fijlffffffffffffffikfff"," kijjffffffffffffjikff "," kiijjifffffffffkjikkf "," kkiiijlkffffffkjjkkkf ","  ikggjjejjjliijikkik  ","  iikkijjjeeeejikkiik  ","    iikkjeddcikkkki    "]},"Cyber Dread":{k:1.046,jaw:-1,glow:"ab",pal:[13847380,16151910,854037,4736858,6775669,3486020,8487313,2104622,10527149,13225684,4330017,8459046],rows:["         ccccc          ","       eecgghc          ","      iigedgidh cc      ","     gjjijfejiicckk     ","    gdjjjjidiiigckc     ","   dggcjjjjikiiigcc     ","  cheeegijjiljjifcc     ","  dcceiggjjelijgfec     "," diifcgiigjikgiiegfc    "," cdeichgijgjkiiiigfc    "," ccchheggggikeigegfc    ","calccchgggggkkkgggfcc   ","clbkchdegggkgjegeeccec  ","ccaacfdeefcijhheeeccedc ","ccckffeehhggcccedecfeic ","fccchdddcdikklkdidccegcc","fhcedddcdfclaaakhghcfiec","hccchdccficlabblhehcfggc","hccchhhcfeclabblcfhcfegc","ccchccdfhcellbakchhcfeic","cclkccdghcfjkkkfehhhfdec"," llcccdifchfjfhjhhhffdf "," lccccfefchfffcehchhddh "," cccckccfidcfechdchhfdc ","  cckakcfjdcfdfdicffeg  ","  ckalcccidchdcficfddc  ","   lakcccidchechgcfff   ","    cccccgfchechhchh    ","     ccchgfchfchhch     ","      kkhefccdcddc      ","       kchfcccccc       ","         cchffh         "]},"Void Weaver":{k:1.154,jaw:-1,glow:"ab",pal:[15761147,14832096,459797,1905209,9533140,8019635,5914504,11772906,10784226,13418484,14320875,4073572],rows:["        iiiff         ","      eihihiifg       ","    eeiihhihhhhfd     ","   fiiiiijhhijhiic    ","   gfeieeihhhjihhi    ","  ffeeeeeijhhkjjhhf   "," gggeeeeeihihabbhhec  "," gglgfeejjhhabkkkhil  ","lgllggffeihibbkkkiefc ","llldggggeihhbbakeeffc ","llllffffffeikbbkaiffc ","llllgeeihjjeibbbkfied ","dlllgeeiihjjeekkeehii ","cdllggggffehjeefieefl ","cdldlgcdddlfheffeegldc","dclllgcddhfdiiefegggc ","ccdllfdcdlldliiiedllc ","cdcdlgeccdfdcgiidgglc ","llccllffgddcclihdcccc ","llldlllgeggldihhdddgg ","ddddclllgiihfeiifeecd "," ddddclllgfiieeeffcc  "," ddddccllggiieeeffcc  ","  dddccdlggggeefgcc   ","   ddccddggefgggfc    ","   ddcclddlgfieeec    ","    ccdllddggfecc     ","      clglddlcl       ","        glllc         "]}};var j0=Hi(1,1,1),q0=new Map,xa=.55,Wt=Math.PI*2,We=(n,e,t)=>Math.max(e,Math.min(t,n)),He=(n,e,t)=>n+(e-n)*t,Tn=n=>n-Math.floor(n),Xe=n=>Tn(Math.sin(n*127.1+311.7)*43758.5453),yi=new Ft,Li=new pt,si=new pt,sr=new ze,iy=new ze,$0=new q,qi=new Dt,ir=new Dt,qt=new q,Nn=new q,ii=new q,Rf=new q,er=new q,nr=new q,Y0=new q(1,0,0),co=new _n;yi.rotation.order="ZYX";function sy(){let n=new kt({color:16777215}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{Us(n,t),t.uniforms.uFlash=e,t.fragmentShader=`uniform float uFlash;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*.28+vec3(uFlash*.5);`)},n}var ay=(n,e,t,i)=>{let s=We(Math.hypot(t,i),Math.abs(n-e)+.5,n+e-.2),a=Math.atan2(i,t),r=Math.acos(We((n*n+s*s-e*e)/(2*n*s),-1,1)),o=Math.acos(We((n*n+e*e-s*s)/(2*n*e),-1,1));return[r-a,Math.PI-o]};function ry(n){let e=new Map,t=new Map,i=[],s=new Qe,a=new Qe;s.add(a);let r={root:s,inner:a,key:n,boss:1,vmats:[],vmeshes:[],live:[],pieces:[],legs:[],alpha:1,ev:{}},o=()=>{let M=Af();return i.push(M),r.vmats.push(M),M},c=o(),l=(M,g,w,f,u,_,A,E,T,R,I,C,P,F)=>{let O=e.get(M);O||e.set(M,O=[]),O.push({w:g,d:w,h:f,c:u,x:_,y:A,z:E,g:T?1:0,rx:R||0,ry:I||0,rz:C||0,lit:P,f:F})},h=(M,g,w,f,u,_,A)=>{let E=new Qe;return E.position.set(g||0,w||0,f||0),E.rotation.set(u||0,_||0,A||0),M.add(E),E},d=(M,g,w,f,u,_,A,E,T)=>{T=T||Math.max(4,Math.round(A/2.6));let R=2*A/T;for(let I=0;I<T;I++){let C=-1+(I+.5)*2/T,P=Math.sqrt(Math.max(.05,1-C*C)),F=u*P,O=_*P,z=typeof E=="function"?E(C,I):E,N=f+C*A;l(M,2*F,2*O*.62,R+.12,z,g,w,N),l(M,2*F*.86,2*O*.86,R+.12,z,g,w,N),l(M,2*F*.62,2*O,R+.12,z,g,w,N)}},m=(M,g,w,f,u,_,A,E,T,R,I=4)=>{qt.set(0,0,1).applyEuler(co.set(E||0,T||0,0));for(let C=0;C<I;C++){let P=_*(1-C/I*.72),F=(C+.5)*u/I;l(M,P,P,u/I+.5,A[Math.min(A.length-1,C)],g+qt.x*F,w+qt.y*F,f+qt.z*F,R&&C===I-1,E,T,0)}},x=(M,g,w)=>{let f=g.k*(w.s||1),u=g.rows,_=u.length,A=Math.max(...u.map(H=>H.length)),E=A*f/2*1.06,T=_*f/2*1.06,R=w.A,I=w.x||0,C=w.z||0,P=(H,$)=>{let K=u[$];return K&&H>=0&&H<K.length&&K[H]!==" "?K[H]:null},F=w.egg,O=w.sq?4:2,z=(H,$)=>{let K=(A/2-H-.5)*f,V=(_/2-$-.5)*f;return Math.max(.8,R*Math.sqrt(Math.max(0,1-Math.abs(K/E)**O-Math.abs(V/T)**O)),F?F[0]*Math.sqrt(Math.max(0,1-(K/F[1])**2-((C+V-F[3])/F[2])**2))+.8-I:0)},N=g.jaw>=0&&w.jaw!==!1?h(M,I,0,C+(_/2-g.jaw)*f):null,G=N?N.position.z:0;for(let H=0;H<_;H++)for(let $=0;$<A;$++){let K=P($,H);if(!K)continue;let V=z($,H),ie=(B,D)=>!P(B,D)||z(B,D)<V-.05,ne=1;ie($-1,H)&&(ne|=4),ie($+1,H)&&(ne|=8),(ie($,H-1)||N&&H===g.jaw)&&(ne|=16),(ie($,H+1)||N&&H===g.jaw-1)&&(ne|=32);let ge=N&&H>=g.jaw,se=(A/2-$-.5)*f,pe=C+(_/2-H-.5)*f,Se=w.col?w.col(K,$,H):g.pal[K.charCodeAt(0)-97];l(ge?N:M,V,f,f,Se,ge?V/2:I+V/2,se,ge?pe-G:pe,g.glow.includes(K),0,0,0,xa,ne)}if(N){let H=z(A/2,g.jaw)*.72;l(M,H,A*f*.42,f*3.4,w.mouth||1443596,I+H/2,0,G-f*1.7)}return{jaw:N,k:f,at:(H,$)=>({x:I+z(H,$),y:(A/2-H-.5)*f,z:C+(_/2-$-.5)*f})}},v=(M,g)=>(g.hip=h(M,g.x,g.y,g.z,0,0,g.yaw),g.th=h(g.hip),g.kn=h(g.th,g.l1,0,0),g.build&&g.build(g.th,g.kn,g),r.legs.push(g),g),S=(M,g,w,f)=>{let u={pa:M,n:g,col:w,f};return r.pieces.push(u),u},p=(M,g)=>{let w=0,f=0,u=0,_={p:0,yw:0,l:4,w:2,th:2};return S(M,g.n,g.col,(A,E,T,R)=>{A||(w=g.x,f=g.y,u=g.z),g.link(A,E,_,R);let I=Math.cos(_.p),C=I*Math.cos(_.yw),P=I*Math.sin(_.yw),F=-Math.sin(_.p);T.position.set(w+C*_.l/2,f+P*_.l/2,u+F*_.l/2),T.rotation.set(0,_.p,_.yw),T.scale.set(_.l*1.12,_.w,_.th),w+=C*_.l,f+=P*_.l,u+=F*_.l})},y=(M,g,w)=>{let f=_l(new Zt({color:16777215})),u=new On(j0,f,g),_={x:0,y:0,z:0,s:0,c:0};i.push(f),u.frustumCulled=!1,u.userData.motes=1,M.add(u),r.vmeshes.push(u);for(let A=0;A<g;A++)u.setColorAt(A,sr.setHex(16777215));return r.live.push((A,E)=>{for(let T=0;T<g;T++)_.s=0,_.c=16777215,w(T,E,_,A),yi.position.set(_.x,_.y,_.z),yi.rotation.set(0,0,0),yi.scale.setScalar(_.s>0?_.s:1e-4),yi.updateMatrix(),u.setMatrixAt(T,yi.matrix),u.setColorAt(T,sr.setHex(_.c));u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0}),u},b=(...M)=>{let g=o();for(let w of M)t.set(w,g);return g};return r.join=()=>{let M=0;e.forEach((w,f)=>{let u=n+"|"+M++,_=q0.get(u);_||(_=Sf(w),q0.set(u,_));let A=new lt(_,t.get(f)||c);A.castShadow=!0,f.add(A)}),r.boxes=0,e.forEach(w=>{r.boxes+=w.length}),e.clear();let g=r.pieces.reduce((w,f)=>w+f.n,0);if(g){let w=sy();i.push(w),r.vmats.push(w);let f=new On(j0,w,g);f.frustumCulled=!1,f.castShadow=!0,a.add(f),r.pm=f,r.vmeshes.push(f),r.boxes+=g;let u=0;for(let _ of r.pieces)for(let A=0;A<_.n;A++)f.setColorAt(u++,sr.setHex(typeof _.col=="function"?_.col(A):_.col))}ao(r,!0),r.dispose=()=>{i.forEach(w=>w.dispose()),r.vmeshes.forEach(w=>w.dispose())}},r.J={p:l,g:h,blob:d,prism:m,relief:x,leg:v,piece:S,chain:p,motes:y,glow:b},r}function lo(n,e,t){let i=n.inner,s=i.rotation.y;for(let a of n.legs){let r=e.ph+a.ph,o=Math.sin(r)*e.wk,c=Math.max(0,Math.cos(r))*a.lift*e.wk,l=t&&t(a)||{},h=a.z+i.position.z-a.x*Math.sin(s),d=(l.out||0)+(a.fwd?o*a.swing:0),[m,x]=ay(a.l1,a.l2,a.D+d,h-c-(l.up||0));a.hip.rotation.z=a.yaw+(a.fwd?0:o*a.swing)+(l.yaw||0),a.th.rotation.y=-m,a.kn.rotation.y=x}}function Os(n,e,t,i,s,a,r,o,c,l,h){let d=n.inner;si.identity();for(let v=e.parent;v&&v!==d;v=v.parent)v.updateMatrix(),si.premultiply(v.matrix);qt.copy(e.position).applyMatrix4(si),Nn.set(a-qt.x,r-qt.y,o-qt.z);let m=Nn.length()||.001;Nn.divideScalar(m),m=We(m,Math.abs(i-s)+.5,i+s-.2);let x=Math.acos(We((i*i+m*m-s*s)/(2*i*m),-1,1));ii.set(c,l,h),ii.addScaledVector(Nn,-ii.dot(Nn)),ii.lengthSq()<1e-6&&ii.set(0,0,1),ii.normalize(),Rf.copy(Nn).multiplyScalar(Math.cos(x)).addScaledVector(ii,Math.sin(x)),qi.setFromUnitVectors(Y0,Rf),ir.setFromRotationMatrix(si).invert(),e.quaternion.copy(ir).multiply(qi),ii.copy(Nn).multiplyScalar(m).addScaledVector(Rf,-i).normalize(),ir.setFromUnitVectors(Y0,ii),t.quaternion.copy(qi.invert()).multiply(ir)}function Pf(n,e){let t=n.inner;si.identity();for(let i=e.parent;i&&i!==t;i=i.parent)i.updateMatrix(),si.premultiply(i.matrix);return si}function Q0(n,e,t,i,s,a,r,o){Pf(n,e),qt.set(t,i,s).normalize(),Nn.set(a,r,o).addScaledVector(qt,-Nn.dot(qt)),Nn.lengthSq()<1e-6&&Nn.set(0,1,0).addScaledVector(qt,-qt.y),Nn.normalize(),ii.crossVectors(qt,Nn),Li.makeBasis(qt,Nn,ii),qi.setFromRotationMatrix(Li),ir.setFromRotationMatrix(si).invert(),e.quaternion.copy(ir).multiply(qi)}function oy(n,e,t,i,s){Pf(n,e),Li.copy(si).invert(),e.position.set(t,i,s).applyMatrix4(Li)}function El(n,e,t,i,s){return Pf(n,e),e.updateMatrix(),Li.multiplyMatrices(si,e.matrix),$0.set(t,i,s).applyMatrix4(Li)}function Cf(n,e,t,i){let s=n.inner;return s.updateMatrix(),Li.copy(s.matrix).invert(),$0.set(e,t,i).applyMatrix4(Li)}function cy(n,e,t,i,s,a){let r=n.inner;r.updateMatrix();let o=El(n,e,0,0,0).applyMatrix4(r.matrix);if(qi.setFromRotationMatrix(Li.extractRotation(r.matrix)),s.normalize().applyQuaternion(qi),o.z+s.z*t<i){let c=We((i-o.z)/t,-1,1),l=Math.hypot(s.x,s.y),h=Math.sqrt(1-c*c);l>1e-6?s.set(s.x/l*h,s.y/l*h,c):s.set(h,0,c)}return a&&a.copy(o).addScaledVector(s,t),s.applyQuaternion(qi.invert()),nr.set(0,0,1).applyQuaternion(qi),s}var ly=new _n(0,0,0,"ZYX"),J0=(n,e,t)=>(co.setFromQuaternion(qi.setFromEuler(ly.set(n,e,t,"ZYX")),"XYZ"),[co.x,co.y,co.z]),ps=(n,e,t,i,s,a=0)=>({x:(n+a)*Math.cos(s)*Math.cos(i),y:(e+a)*Math.cos(s)*Math.sin(i),z:(t+a)*Math.sin(s)});function ep(n,e,t,i,s,a){let r=e.length,o=l=>l<r?t(l):(h=>({d:h.d*1.1,w:h.w*1.1,x:h.x-1}))(t(r-1)),c=(l,h,d,m=0)=>{let x=o(l),v=o(l+1),S=He(x.d,v.d,d)/2,p=He(x.w,v.w,d)/2,y=He(x.x,v.x,d),b=Math.cos(h),M=Math.sin(h),g=Math.atan2(M/p,b/S),w=(v.x-x.x+(v.d-x.d)/2*b)*Math.cos(g)+(v.w-x.w)/2*M*Math.sin(g),f=Math.atan2(w,i),u=Math.cos(f);return{x:y+S*b+u*Math.cos(g)*m,y:p*M+u*Math.sin(g)*m,z:-d*i+Math.sin(f)*m,r:J0(0,-f,g),ph:f,na:g,d2:S,w2:p,sx:Math.abs(v.x-x.x)}};for(let l=0;l<r;l++)for(let h=0;h<s;h++){let d=-Math.PI+(h+.5)*Wt/s,m=c(l,d,.5,1.2),x=Math.hypot(m.d2*Math.sin(d),m.w2*Math.cos(d))*Wt/s;n(e[l],2.4,x*1.2+m.sx*Math.abs(Math.sin(d)),i/Math.cos(m.ph)*1.06,a(l,h),m.x,m.y,m.z,0,...m.r)}return c}var hy=(n,e)=>{let t=n>>16&255,i=n>>8&255,s=n&255,a=t*.3+i*.59+s*.11;return Math.round(He(t,a,e))<<16|Math.round(He(i,a,e))<<8|Math.round(He(s,a,e))},en={dk:2363964,body:4727930,mid:6829228,light:9457884,pale:12092148,tip:14466303,pink:16735936,pink2:16751320},tr=[en.mid,en.light,en.pale,en.tip],Z0=[[-10,0,40,46,10,0,-.1],[-1,6,40,34,7.5,-.38,.16],[-1,-6,40,34,7.5,.38,.16],[-17,8,40,38,8,-.48,-.26],[-17,-8,40,38,8,.48,-.26],[-5,14,36,26,6.5,-.86,.06],[-5,-14,36,26,6.5,.86,.06],[-27,0,38,30,7.5,0,-.66],[-22,15,34,22,6,-.95,-.4],[-22,-15,34,22,6,.95,-.4],[6,0,38,22,6,0,.4]];function tp(n){let{p:e,g:t,blob:i,prism:s,leg:a,motes:r,glow:o}=n.J,c=n.inner;n.H=88,n.stride=34;let l=t(c);n.body=l,i(l,-10,0,34,22,21,14,m=>m>.45?en.light:m>-.15?en.mid:en.body),i(l,9,0,30,13,15,11,m=>m>.35?en.mid:en.body);for(let m=0;m<10;m++){let x=m%2?1:-1,v=-24+(m>>1)*7;s(l,v,x*19,32,8+Xe(m)*5,3.4,tr,-x*1.2,-.2)}let h=t(l,21,0,28);n.head=h,i(h,0,0,0,8,12,9,m=>m>.25?en.mid:en.dk),e(h,2.4,17,11,en.dk,7,0,-.5);for(let m of[1,-1])e(h,1.6,2.8,2.8,en.pink,8.6,m*3.3,1.6,1,0,0,0,xa),e(h,1.4,1.9,1.9,en.pink2,8.2,m*7,3.2,1,0,0,0,xa),s(h,7,m*4.5,5,7,2.6,tr,-m*.5,.5),s(h,4,m*7.5,7,9,2.8,tr,-m*.7,-.3),s(h,-1,m*3,8,11,3.2,tr,-m*.25,-.55),e(h,1.2,5,1.4,en.light,8.4,m*5,-2.6);n.fang=[1,-1].map(m=>{let x=t(h,7,m*3.6,-5.5);return e(x,3,2.6,6,en.mid,1,0,-2),e(x,2.6,2.2,4.5,en.pale,2,-m*.9,-5.6,0,0,0,m*.35),e(x,2,1.6,2.4,en.tip,2.6,-m*1.9,-8,1),x}),n.cry=Z0.map(([m,x,v,S,p,y,b])=>{let M=t(l,m,x,v,y,b,0);return s(M,0,0,-4,S+4,p,tr,0,0,!0,5),M}),n.cmat=o(...n.cry);let d=(m,x,v)=>{e(m,v.l1,4.6,4.6,en.body,v.l1/2,0,0),e(m,v.l1*.55,3.2,1.6,en.light,v.l1*.5,0,2.6),s(m,v.l1-2,0,2,10,3.2,tr,0,-.45,!0),e(x,v.l2,3.6,3.6,en.body,v.l2/2,0,0),e(x,v.l2*.6,2.4,1.4,en.light,v.l2*.42,0,2.2),e(x,5,2.4,2.4,en.pale,v.l2-2,0,0,1)};for(let m of[1,-1])for(let x=0;x<4;x++)a(l,{x:15-x*9.5,y:m*14,z:28,yaw:m*(.62+x*.58),l1:26,l2:34,D:34,ph:(x+(m>0?0:1))%2*Math.PI+x*.4,lift:7,swing:.22,j:x,s:m,build:d});r(n.root,14,(m,x,v,S)=>{if(S.still||S.act==="die"||S.buried)return;let p=m>>1,y=x*1.6+p/7*Wt;v.x=Math.cos(y)*46,v.y=Math.sin(y)*46,v.z=36+Math.sin(y*2+p)*4+(m&1?2.6:0),v.s=m&1?1.8:2.8,v.c=p%2?12615935:16740512}),n.pose=(m,x)=>{let{t:v,tel:S,act:p,die:y}=x,b=n.ev,M=x.fin===0?x.fq:0,g=x.fin===1?x.fq:0,w=p==="spray"?S:0,f=We(1-(v-b.spray)/.3,0,1),u=p==="slam"?S:0,_=We(1-(v-b.slam)/.4,0,1),A=p==="aim"?S:0,E=p==="charge"?1:0;c.position.z+=Math.abs(Math.sin(x.ph*2))*1.1*x.wk-5*A-4*E+5*u-3*_,c.rotation.y+=-.16*w+.08*f-.44*u+.16*_+.1*A+.14*E-.12*M;let T=Math.max(w,f,u,M,g,x.sg*.5,y>0?.7:0);n.fang.forEach((C,P)=>{C.rotation.z=(P?-1:1)*T*.55,C.rotation.y=-T*.3}),n.cmat.userData.flash.value=Math.max(x.hf,w*.55,M>0?M*.7+Math.sin(v*30)*.15:0,g*.4);let R=x.fin===1?v-b.finTel:-1,I=We((v-b.finEnd)/1.6,0,1);n.cry.forEach((C,P)=>{let[F,O,z,,,N,G]=Z0[P];C.position.set(F,O,z),C.rotation.set(N+(M>0?Math.sin(v*40+P)*.05*M:0),G+f*.1*Math.sin(P),0);let H=I<1?1-Math.pow(1-I,3):1;if(R>=0){let $=Math.max(0,R-P*.03);C.position.z+=$*$*520,C.position.x+=$*40*Math.cos(P*2.4),C.position.y+=$*40*Math.sin(P*2.4),C.rotation.z=$*9,H=$>.55?0:1}if(y>0){let $=We((y-.25)/.75,0,1);C.position.x+=Math.cos(P*2.4)*$*60,C.position.y+=Math.sin(P*2.4)*$*60,C.position.z+=$*40-$*$*90,C.rotation.x+=$*6*(P%2?1:-1)}C.scale.setScalar(Math.max(.001,H)),C.visible=H>.002}),lo(n,x,C=>{let P=C.j<2;if(y>0){let F=We(y/.4,0,1);return{out:-C.D*.62*F,up:(C.z+12)*F}}return{up:P?u*(18+6*C.j)-_*2:0,out:A*5+x.sg*7+(P?u*-6:0),yaw:E*(C.j<2?-.08:.08)*C.s}})}}var bn={body:2760768,mid:3812436,top:4930154,fleck:6968720,cream:15913151,iris:8152780,iris2:5654684,pupil:722194,red:13782622,lid:3944022,tent:3812434,tent2:3023684,tip:6048380},If=[[1.25,.62],[1.8,.22],[2.35,.72],[2.75,.12],[-1.3,.5],[-1.95,.18],[-2.45,.66],[3.14,-.3]];function fy(n){let{p:e,g:t,blob:i,relief:s,piece:a,chain:r,motes:o,glow:c}=n.J,l=n.inner;n.H=96,n.stride=60;let h=t(l,0,0,54);n.body=h;let d=27,m=30,x=30;i(h,0,0,0,d,m,x,_=>_>.55?bn.top:_>-.3?bn.mid:bn.body,14);for(let _=0;_<30;_++){let A=1+Xe(_)*4.28,E=(Xe(_+40)-.5)*2.2,T=ps(d,m,x,A,E,.4);e(h,1.6,1.6+Xe(_+9)*1.6,1.6,_%3?bn.fleck:bn.top,T.x,T.y,T.z)}let v=ji["Gloom Eye"],S=18,p=15.5,y=4.7,b=s(h,v,{x:3,z:3,A:25,egg:[d,m,x,0],col:(_,A,E)=>(A-S)**2+(E-p)**2<y*y&&!"bophnjl".includes(_)?bn.cream:v.pal[_.charCodeAt(0)-97]});n.jaw=b.jaw;let M=b.at(S,p),g=t(h,M.x+.4,M.y,M.z),w=v.k;n.eye=g,n.eye0=M;for(let _=-3;_<=3;_++)for(let A=-3;A<=3;A++){let E=A*A+_*_;E>11||e(g,1,w,w,E<=2?bn.pupil:E<=5?bn.iris2:bn.iris,E<=2?.5:0,A*w,_*w,0,0,0,0,xa)}e(g,1,w,w,16777215,.9,-w,w,1),n.emat=c(g);for(let[_,A]of If){let E=ps(d,m,x,_,A,.6),T=ps(1,1,1,_,A),[R,I,C]=J0(0,-A,_);e(h,2.6,4.6,4.6,bn.cream,E.x,E.y,E.z,0,R,I,C,xa),e(h,1.2,2,2,bn.red,E.x+T.x*1.3,E.y+T.y*1.3,E.z+T.z*1.3,1,R,I,C)}a(h,If.length,bn.lid,(_,A,E)=>{let[T,R]=If[_],I=ps(d,m,x,T,R,1.3),C=n.dead?1:n.wide>.5?0:Tn(A*.21+_*.37)<.035||Tn(A*.13+_*.61)<.02?1:.12,P=.3+4.6*C;E.rotation.set(0,-R,T),qt.set(0,0,2.4-P/2).applyEuler(E.rotation),E.position.set(I.x+qt.x,I.y+qt.y,I.z+qt.z),E.scale.set(2.2,5,P)});let f=t(h,0,0,4);n.back=f;{let _=-d+1;e(f,4,9,9,bn.cream,_,0,0,0,0,0,0,xa),e(f,1.4,5,5,15769632,_-2.2,0,0,1),e(f,1,2,3.4,bn.pupil,_-2.9,0,0,0,0,0,0,xa)}n.bmat=c(f),a(f,2,bn.lid,(_,A,E)=>{let T=_?1:-1,R=4.8*(1-(n.open||0))+.4;E.position.set(-d-1.4,0,T*(4.8-R/2)),E.scale.set(2.6,10,R)});let u=[];for(let _=0;_<12;_++){let A=.7+_/11*(Wt-1.4),E=[.42,-.18,-.62][_%3]+(Xe(_+3)-.5)*.2,T=ps(d,m,x,A,E,-2);u.push({az:A,el:E,q:T,cs:Xe(_+7)<.5?-1:1,ph:Xe(_+11)*Wt})}for(let _ of[1,-1]){let A=_*.42,E=-.82,T=ps(d,m,x,A,E,-2);u.push({az:A,el:E,q:T,cs:_,ph:Xe(_+30)*Wt})}n.tw={up:0,whip:0,spread:0,limp:0};for(let _ of u)r(h,{n:7,x:_.q.x,y:_.q.y,z:_.q.z,col:A=>A===6?bn.tip:A%2?bn.tent2:bn.tent,link:(A,E,T)=>{let R=n.tw,I=Math.sin(E*2.1-A*.7+_.ph)*(.22+.1*R.spread)*(1-R.limp);T.p=He(.18-_.el*.55-A*.13,Math.PI/2*.92,R.limp)-R.up*(.9+A*.1)+R.whip*(.5+A*.05)-R.spread*.3+I,T.yw=_.az+(A*.09*_.cs+Math.sin(E*1.3-A*.5+_.ph)*.18)*(1-R.limp),T.l=5.6,T.w=T.th=6.2-A*.62}});o(n.root,44,(_,A,E,T)=>{if(T.still||T.act==="die")return;if(_<8){let O=_>>1,z=A*.7+O*1.6,N=Math.sin(A*3+O)>.85;if(E.x=Math.cos(z)*58,E.y=Math.sin(z)*58,E.z=54+Math.sin(z*1.3)*16,_&1){if(N)return;E.x+=Math.cos(z)*1.6,E.y+=Math.sin(z)*1.6,E.s=1.4,E.c=12737126}else E.s=N?.6:3,E.c=16315620;return}let R=_-8,I=R/12|0,C=Tn(A*.4+I/3),P=R%12/12*Wt,F=36+C*44;E.x=Math.cos(P)*F,E.y=Math.sin(P)*F,E.z=50,E.s=3.2*(1-C)+.4,E.c=3813210}),n.pose=(_,A)=>{let{t:E,tel:T,act:R,die:I}=A,C=n.ev,P=A.fin===0?A.fq:0,F=A.fin===1?A.fq:0,O=R==="beamAim"?T:0,z=R==="beam"?1:0,N=R==="slam3"?T:0,G=We(1-(E-C.slam3)/.35,0,1),H=R==="pulse"?T:0,$=R==="gaze"?T:0,K=R==="call"?1:0,V=R==="slam"?T:0,ie=We(1-(E-C.slam)/.35,0,1);if(l.position.z+=(I<0?Math.sin(E*1.25)*3:0)+P*8+F*8-V*6-ie*4,l.rotation.y+=-.12*O+.08*z-.1*H+.12*V-.18*ie,I>0){let D=We(I/.45,0,1),Z=Math.abs(Math.sin(We((I-.45)/.3,0,1)*Math.PI))*6;l.position.z-=D*D*24-Z,l.rotation.x+=D*.5}let ne=n.tw,ge=A.ez;ne.up+=(N+H*.6+P*.5-ne.up)*ge(10),ne.whip+=(G+ie-ne.whip)*ge(25),ne.spread+=(H+P+F+z*.5-ne.spread)*ge(8),ne.limp+=((I>0?1:A.sg*.5)-ne.limp)*ge(6),n.wide=Math.max(H,P,F,$,z),n.dead=I>0,n.jaw&&(n.jaw.rotation.y=Math.max(K*.5,H*.45,N*.3,G*.35,P*.55,F*.6,V*.35,A.ht*.2,A.sg*.25,I>0?.5:0));let se=I>0?0:A.sg>.1?Math.cos(E*9)*2.2:$||z||O||A.fin>=0?0:Math.sin(E*.9)*1.6,pe=I>0?3.2:A.sg>.1?Math.sin(E*9)*2.2:$||z||O||A.fin>=0?0:Math.sin(E*.6);n.eye.position.set(n.eye0.x+.4,n.eye0.y+se,n.eye0.z+pe);let Se=1-.35*Math.max(O,$,z,F);n.eye.scale.set(1,Se,Se),n.emat.userData.flash.value=Math.max(A.hf,O*.6,z*.9,$*.5,P*.8,F);let B=_.eyeT>0?1:0;n.open=(n.open||0)+(B-(n.open||0))*ge(B?10:6),n.back.rotation.z=B||n.open>.05?(_.eyeA||0)-(_.face||0):0,n.bmat.userData.flash.value=Math.max(A.hf,n.open*.6)}}var Bt={robe:5663114,robe2:7110816,fold:9676740,dk:3819618,skin:11715284,claw:14871282,hair:9084088,hair2:6847128,hair3:11846874,bone:13161698};function dy(n){let{p:e,g:t,blob:i,relief:s,chain:a,motes:r}=n.J,o=n.inner;n.H=122,n.stride=70;let c=t(o,4,0,78,0,.3,0);n.body=c,i(c,0,0,0,8,12,12,p=>p>.3?Bt.robe2:Bt.robe),e(c,9,26,5,Bt.robe2,0,0,9);let l=t(c,5,0,19);n.head=l,i(l,-4,0,0,8,9,12,p=>p>.25?Bt.hair2:Bt.skin);let h=ji["Banshee Phantasm"],d=s(l,h,{x:0,z:0,A:8.5});n.jaw=d.jaw,e(l,15,21,4,Bt.hair2,-3,0,15),e(l,10,16,3,Bt.hair,-3,0,17.4);for(let p of[1,-1])e(l,13,3,26,Bt.hair,-2.5,p*10.6,0),e(l,6,2,20,Bt.hair2,1.5,p*10.8,-5);e(l,4,18,28,Bt.hair2,-10.5,0,0),n.flow=0;for(let p=0;p<11;p++){let y=(p-5)*1.8,b=8-Math.abs(p-5)*1.4+Xe(p)*3,M=Xe(p+5)*Wt,g=6.4+Xe(p+9)*1.8;a(l,{n:8,x:-11,y,z:b,col:w=>w%3===2?Bt.hair3:p%2?Bt.hair2:Bt.hair,link:(w,f,u)=>{let _=n.flow;u.p=He(.62+w*.1,.12+w*.03,We(_,0,1.5)/1.5)+Math.sin(f*1.6-w*.8+M)*(.08+.06*_),u.yw=Math.PI+y*.05*(1+w*.2)+Math.sin(f*1.1-w*.6+M)*.12*(1+_),u.l=g,u.w=3.6-w*.24,u.th=1.5}})}for(let p of[1,-1])for(let y=0;y<2;y++){let b=Xe(y+p*3+40)*Wt;a(l,{n:5,x:-1-y*3,y:p*(9+y*1.5),z:2,col:M=>(M+y)%2?Bt.hair2:Bt.hair,link:(M,g,w)=>{w.p=1.25+M*.05+Math.sin(g*1.5-M*.7+b)*.08,w.yw=p*(Math.PI/2+.5+y*.5),w.l=6,w.w=3.4-M*.3,w.th=1.6}})}let m=[],x=9,v=6.7,S=t(c,-1,0,-7);for(let p=0;p<x;p++){let y=p/(x-1),b=He(16,40,y),M=He(22,50,y*y*.4+y*.6),g=-y*10,w=(b+M)*.36;e(S,b,M,v+.6,Bt.robe,g,0,-v/2),e(S,w,w,v+.4,Bt.robe2,g,0,-v/2,0,0,0,Math.PI/4);for(let f=0;f<3;f++)e(S,.8,M/3*.3,v+.6,Bt.fold,g+b/2+.2,-M/2+(f+.5)*M/3,-v/2);m.push(S),p<x-1&&(S=t(S,0,0,-v))}n.rings=m;for(let p=0;p<18;p++){let y=p/18*Wt,b=Xe(p)*Wt,M=Math.max(0,-Math.cos(y)),g=5+M*3;a(m[x-1],{n:5,x:Math.cos(y)*18-10,y:Math.sin(y)*23,z:-v+.5,col:w=>(p+w)%2?Bt.robe:Bt.dk,link:(w,f,u)=>{let _=n.flow;u.p=Math.PI/2-.12-M*.35-w*.05-_*.22+Math.sin(f*3-w+b)*.16,u.yw=y,u.l=g,u.w=5.4-w*.8,u.th=1.4}})}n.arm=[1,-1].map(p=>{let y=t(c,2,p*13,5),b=t(y,17,0,0),M=t(b,16,0,0);e(y,17,4.4,4.4,Bt.skin,8.5,0,0),e(y,12,6.6,5.4,Bt.robe2,5,0,0),e(b,16,3.8,3.8,Bt.skin,8,0,0),e(b,8,5.4,4.8,Bt.robe,3.5,0,0),e(M,5,5.6,2.2,Bt.skin,2.4,0,0);for(let g of[-2,0,2])e(M,7.5,1.1,1.1,Bt.claw,8,g,-.8,0,0,.3,0);for(let g=0;g<4;g++){let w=Xe(g+p*7)*Wt;a(g<2?y:b,{n:4,x:3+g%2*6,y:0,z:-2.6,col:f=>f%2?Bt.robe:Bt.robe2,link:(f,u,_)=>{_.p=Math.PI/2-.35+Math.sin(u*2.6-f+w)*.2-n.flow*.4,_.yw=Math.PI,_.l=5.4,_.w=5-f*.8,_.th=1.2}})}return{sh:y,el:b,hd:M,s:p}}),r(n.root,8,(p,y,b,M)=>{if(M.still||M.act==="die")return;let g=Tn(y*.5+p/8);b.x=Math.sin(p*2.1+y)*40,b.y=Math.cos(p*1.7+y*.8)*40,b.z=20+g*110,b.s=2.8*(1-g)+.3,b.c=13168895}),n.pose=(p,y)=>{let{t:b,tel:M,act:g,die:w}=y,f=n.ev,u=y.fin===0?y.fq:0,_=y.fin===1?y.fq:0,A=g==="wail"?M:0,E=g==="wailGo"?1:0,T=g==="tether"?M:0,R=g==="aim"?M:0,I=g==="charge"?1:0,C=g==="slam"?M:0,P=We(1-(b-f.slam)/.4,0,1),F=g==="drift"?1:0;o.position.z+=4+Math.sin(b*1.4)*3+u*16+_*18-y.sg*6,o.rotation.y+=.14*y.wk+.3*I-.12*R+.15*P-.1*u+.08*T,w>0&&(o.position.z+=w*34,o.rotation.z+=w*w*2.4),n.flow+=(y.wk*.7+F+I*1.2+E*1.4+_*1.4+u*.6+(w>0?1:0)-n.flow)*y.ez(5),n.head.rotation.set(y.sg>.1?Math.sin(b*5)*.3*y.sg:0,-.22-.4*A+.15*E-.35*u+.1*_+.25*y.sg-(w>0?.2:0),0),n.jaw&&(n.jaw.rotation.y=Math.max(A*.5,E*.6,u*.6,_*.7,C*.3,P*.35,T*.25,y.ht*.2,w>0?.7:0)),n.rings.forEach((O,z)=>{O.rotation.y=n.flow*.04+Math.sin(b*(1.6+3*n.flow)-z*.55)*(.01+.02*n.flow),O.rotation.x=Math.sin(b*1.2-z*.4)*.014});for(let O of n.arm){let z=O.s,N=z>0,G=N?27:22,H=z*33,$=N?-5:-11,K=(V,ie,ne,ge)=>{G=He(G,V,ge),H=He(H,ie,ge),$=He($,ne,ge)};K(-4,z*30,8,Math.max(A,u)),K(-12,z*24,6,E+_),N&&K(30,6,4,T),K(4,z*16,28,C),K(24,z*12,-12,P),K(22,z*10,-2,I),K(-6,z*18,-6,R),K(8,z*16,-26,y.sg),K(0,z*22,24,w>0?1:0),G+=Math.sin(b*1.3+z)*2,$+=Math.sin(b*1.7+z*2)*2,Os(n,O.sh,O.el,17,16,G,H,$+83,0,z*.4,-1),O.hd.rotation.y=.55+.3*Math.sin(b*2+z)}}}var vt={dk:1578014,body:2499122,plate:4081760,plate2:5134964,hi:7109784,edge:2896966,spike:2762292,red:12594230,red2:16734810,flesh:6169652,flesh2:8401988},uy=[[19,0,58,16,26,.3],[5,0,64,16,34,.12],[-8,0,70,17,40,0],[-22,0,74,18,44,-.08],[-36,0,70,17,40,-.28],[-48,0,61,14,32,-.55]];function py(n){let{p:e,g:t,blob:i,prism:s,relief:a,leg:r,motes:o,glow:c}=n.J,l=n.inner;n.H=100,n.stride=44;let h=t(l);n.body=h,i(h,-24,0,56,26,23,19,v=>v>.2?vt.body:vt.dk),i(h,0,0,50,15,18,14,vt.body);let d=t(h);n.flesh=d,i(d,-24,0,57,27,24,20,v=>v>.3?vt.flesh2:vt.flesh),i(d,0,0,51,16,19,15,vt.flesh);for(let v=0;v<14;v++)e(d,1.4,6+Xe(v)*5,1.4,vt.red2,-40+v*4,(Xe(v+3)-.5)*30,74-Math.abs(v-6)*1.6,1);let m=t(h,19,0,48);n.head=m,i(m,0,0,0,10,14,12,vt.dk),a(m,ji["Chitin Horror"],{x:1.5,z:0,A:9.5,s:.8}),n.fang=[1,-1].map(v=>{let S=t(m,9,v*4.5,-9);return e(S,3.4,3,7,vt.dk,1,0,-3),e(S,3,2.6,5,vt.red,2.4,-v*1,-7,0,0,0,v*.4),e(S,2,1.8,2.6,vt.red2,3,-v*2.2,-9.4,1),S}),n.plates=uy.map(([v,S,p,y,b,M],g)=>{let w=t(h,v,S,p,0,M,0);e(w,y,b*.7,3.2,vt.plate2,0,0,3),e(w,y*.92,b,3.2,vt.plate,0,0,0);for(let f of[1,-1])e(w,y*.85,3,6,vt.edge,0,f*b/2,-3),e(w,y*.5,2,2,vt.hi,y*.1,f*b*.3,4.8);for(let f of g===0?[0]:[1,-1])s(w,-y*.3,f*b*.22,4,15+g*1.4,4,[vt.spike,vt.spike,vt.red,vt.red2],-f*.4,-.8,!0);return w.userData.home=[v,S,p,M],w}),n.pmat=c(...n.plates);let x=(v,S,p)=>{e(v,p.l1,7,7,vt.body,p.l1/2,0,0),e(v,p.l1*.8,6,2.6,vt.plate,p.l1*.5,0,4.4),e(v,p.l1*.7,2,1.6,vt.red,p.l1*.5,0,-3.8,1),s(v,p.l1-2,0,4.4,10,3.2,[vt.spike,vt.spike,vt.red,vt.red2],0,-.3,!0,4),e(S,p.l2,5.4,5.4,vt.body,p.l2/2,0,0),e(S,p.l2*.7,4.4,2.2,vt.plate2,p.l2*.4,0,3.4),e(S,p.l2*.6,1.8,1.4,vt.red,p.l2*.45,0,-3.2,1),e(S,10,3.4,3.4,vt.red,p.l2-4,0,0),e(S,3,2.2,2.2,vt.red2,p.l2-.5,0,0,1)};for(let v of[1,-1])for(let S=0;S<3;S++)r(h,{x:6-S*12,y:v*15,z:48,yaw:v*(1+S*.62),l1:40,l2:58,D:46,ph:(S+(v>0?0:1))%2*Math.PI+S*.3,lift:9,swing:.2,j:S,s:v,build:x});n.scy=[1,-1].map(v=>{let S=t(h,13,v*13,52),p=t(S,24,0,0);return S.rotation.order="ZYX",e(S,24,5,5,vt.body,12,0,0),e(S,20,4,2.4,vt.plate,12,0,3.4),e(p,32,3.6,7,vt.plate,16,0,0),e(p,28,1.8,2,vt.red,15,0,-4.4,1),e(p,6,3,3,vt.plate2,33,0,1.6,0,0,.6,0),e(p,4,2,2,vt.red2,35,0,-1,1),{sh:S,el:p,s:v}}),o(n.root,6,(v,S,p,y)=>{if(y.still||y.act==="die")return;let b=Tn(S*.7+v/6);p.x=Math.sin(v*2.3+S*2)*50,p.y=Math.cos(v*1.9+S)*44,p.z=20+b*90,p.s=1.8*(1-b)+.3,p.c=16738911}),n.pose=(v,S)=>{let{t:p,tel:y,act:b,die:M}=S,g=n.ev,w=S.fin===0?S.fq:0,f=S.fin===1?S.fq:0,u=b==="chitinAim"?y:0,_=b==="chitinCharge"?1:0,A=b==="webSpit"?y:0,E=We(1-(p-g.webSpit)/.3,0,1),T=b==="slam"?y:0,R=We(1-(p-g.slam)/.4,0,1),I=Math.max(T,w*.9);l.position.z+=Math.abs(Math.sin(S.ph*2))*1.2*S.wk-6*u-5*_+4*I-4*R+f*2,l.rotation.y+=.1*u+.16*_-.38*I+.16*R-.08*A+.06*E,f>0&&(l.position.x+=Math.sin(p*34)*.8,l.position.y+=Math.cos(p*29)*.8);let C=g.molt===null?-1:We((p-g.molt)/1.3,0,1);n.flesh.visible=C>=0,n.plates.forEach((F,O)=>{let[z,N,G,H]=F.userData.home,$=O*2.1+.6;if(F.position.set(z,N,G),F.rotation.set(0,H,0),F.scale.setScalar(1),F.visible=!0,C>=0)F.position.x+=Math.cos($)*C*70,F.position.y+=Math.sin($)*C*70,F.position.z+=C*60-C*C*110,F.rotation.x=C*7*(O%2?1:-1),F.rotation.z=C*4,F.visible=C<1,F.scale.setScalar(1-C*.3);else if(M>0){let K=We((M-.2)/.8,0,1);F.position.x+=Math.cos($)*K*50,F.position.y+=Math.sin($)*K*50,F.position.z+=K*40-K*K*80,F.rotation.x=K*5*(O%2?1:-1)}else F.rotation.x=w*Math.sin(p*36+O)*.06,F.position.z+=w*2*Math.sin(p*30+O*1.7)}),n.pmat.userData.flash.value=Math.max(S.hf,w*.25),C>=0&&!(M>0)&&(n.vmats[0].userData.flash.value=Math.max(S.hf,(w+f)*.25));let P=Math.max(A,E,T*.6,_*.7,u*.5,w,f,M>0?.8:0);n.fang.forEach((F,O)=>{F.rotation.z=(O?-1:1)*P*.5,F.rotation.y=-P*.25});for(let F of n.scy){let O=F.s*.35,z=-.75,N=2.25,G=(H,$,K,V)=>{O=He(O,H,V),z=He(z,$,V),N=He(N,K,V)};G(F.s*.6,-1.25,2.7,u),G(F.s*.15,-.25,1.2,_),G(F.s*.5,-1.6,1.4,I),G(F.s*.3,.35,1.9,R),G(F.s*.3,-.5,2.6,A),G(F.s*.8,-.2,2.9,S.sg),G(F.s*1.2,.1,3,M>0?We(M/.4,0,1):0),F.sh.rotation.set(0,z+Math.sin(p*1.8+F.s)*.04,O),F.el.rotation.y=N}lo(n,S,F=>{if(M>0){let O=We(M/.4,0,1);return{out:-F.D*.55*O,up:(F.z+16)*O}}return{up:F.j===0?I*16:0,out:u*6+S.sg*8-(F.j===2?I*6:0),yaw:_*.06*F.s}})}}var Nt={dk:2367024,fur:3945554,fur2:4866148,chest:6445184,skin:5655660,moss:3836474,moss2:5024840,moss3:2779696,glow:11071584,cap:14711336,cap2:15899194,spot:16765040,stalk:14215856,gill:16043152},my=[[-5,-14,54,12,15,.3,-.45],[-9,10,54,9,12,-.25,-.4],[4,25,50,8,11,-.65,-.25],[2,-27,50,10,13,.65,-.25],[-16,-2,50,7,9,0,-.7],[-17,18,46,6,8,-.45,-.6],[10,15,52,6,7,-.3,-.15]];function gy(n){let{p:e,g:t,blob:i,relief:s,leg:a,motes:r,glow:o}=n.J,c=n.inner;n.H=126,n.stride=48;let l=t(c,-12,0,42);i(l,0,0,0,13,19,12,v=>v>0?Nt.fur2:Nt.fur);let h=t(c,-6,0,46,0,.25,0);n.body=h,i(h,6,0,26,16,24,24,v=>v>.4?Nt.fur2:Nt.fur),i(h,-3,0,44,15,27,12,Nt.fur2);for(let v of[1,-1])e(h,6,15,16,Nt.chest,21,v*8,32);e(h,5,13,12,Nt.chest,20,0,16);for(let v=0;v<46;v++){let S=Math.PI*(.35+Xe(v)*1.3)*(Xe(v+1)<.5?1:-1),p=.15+Xe(v+2)*1.2,y=ps(15,27,12,S,p,.5),b=Xe(v+5)<.18;e(h,3+Xe(v+3)*3,3+Xe(v+4)*4,2.6,b?Nt.glow:v%3?Nt.moss:v%2?Nt.moss2:Nt.moss3,y.x-3,y.y,y.z+44,b)}let d=t(h,20,0,46,0,-.25,0);n.head=d,i(d,-4,0,0,11,13,13,Nt.fur),e(d,5,24,4,Nt.dk,5,0,9);let m=s(d,ji["Spore Brute"],{x:1.5,z:-2,A:9});n.jaw=m.jaw,n.arm=[1,-1].map(v=>{let S=t(h,8,v*26,40),p=t(S,35,0,0);e(S,35,14,14,Nt.fur,17.5,0,0);for(let y=0;y<5;y++)e(S,5,4,3,y%2?Nt.moss:Nt.moss2,7+y*6,v*(Xe(y)*4-2),7.4);e(p,38,12,12,Nt.fur2,19,0,0),e(p,13,14,13,Nt.skin,40,0,-1),e(p,3,14,4,Nt.dk,45,0,-4);for(let y=0;y<4;y++)e(p,5,4,3,y%2?Nt.moss2:Nt.moss3,6+y*7,v*(Xe(y+9)*4-2),6.4,y===2);return{sh:S,el:p,s:v}});let x=(v,S,p)=>{e(v,p.l1,13,13,Nt.fur,p.l1/2,0,0),e(S,p.l2,11,11,Nt.fur2,p.l2/2,0,0),e(S,8,12,14,Nt.skin,p.l2,0,-4)};for(let v of[1,-1])a(c,{x:-12,y:v*13,z:42,yaw:0,l1:24,l2:24,D:4,ph:v>0?0:Math.PI,lift:6,swing:9,fwd:!0,s:v,build:x});n.shr=my.map(([v,S,p,y,b,M,g],w)=>{let f=t(h,v,S,p,M,g,0);e(f,3.2,3.2,y,Nt.stalk,0,0,y/2,w%2),e(f,b*.86,b*.86,.8,Nt.gill,0,0,y-.1,1),e(f,b,b,2.6,Nt.cap,0,0,y+1.3),e(f,b*.74,b*.74,2.2,Nt.cap2,0,0,y+3.6),e(f,b*.4,b*.4,1.6,Nt.cap2,0,0,y+5.2);for(let u=0;u<4;u++){let _=u*1.7+w;e(f,1.6,1.6,.8,Nt.spot,Math.cos(_)*b*.3,Math.sin(_)*b*.3,y+4.9,1)}return f.userData.home=[v,S,p,M,g],f}),n.mmat=o(...n.shr),r(n.root,34,(v,S,p,y)=>{if(v<10){if(y.still||y.act==="die")return;let f=Tn(S*.35+v/10);p.x=Math.sin(v*1.7+S*.6)*(40+f*20),p.y=Math.cos(v*1.3+S*.5)*(40+f*20),p.z=30+f*100,p.s=2+f*3.4,p.c=9494592;return}let b=(S-n.ev.burst)/1.1;if(b<0||b>=1)return;let M=v-10,g=M*2.4,w=12+b*40;p.x=Math.cos(g)*w-10,p.y=Math.sin(g)*w,p.z=90+b*30*Math.sin(M)+b*20,p.s=(5+M%3*2)*(1-b),p.c=M%3?10149968:14219408}),n.pose=(v,S)=>{let{t:p,tel:y,act:b,die:M}=S,g=n.ev,w=S.fin===0?S.fq:0,f=S.fin===1?S.fq:0,u=b==="sporeSlam"||b==="slam"?y:0,_=We(1-(p-Math.max(g.sporeSlam,g.slam))/.45,0,1),A=b==="sporeCast"?y:0,E=b==="toxicStorm"?y:0,T=b==="call"?1:0;c.position.z+=Math.abs(Math.sin(S.ph))*1.8*S.wk-_*5-S.sg*4,c.rotation.y+=-.2*u+.22*_-.18*E-.14*w+.18*f+.1*S.sg;let R=M>0?We(M/.55,0,1)**2*1.05:0;M>0&&(c.rotation.y+=R,c.position.z-=R*8,c.position.x+=R*12),n.jaw&&(n.jaw.rotation.y=Math.max(E*.55,w*.6,f*.5,T*.5,u*.3,_*.4,A*.2,S.ht*.2,M>0?.5:0)),n.head.rotation.y=-.25-.25*E-.3*w+.2*S.sg;let I=Math.max(A*.6,E*.6,w,f),C=We((p-g.burst)/1.4,0,1),P=C<.06?0:(C-.06)/.94;n.shr.forEach((F,O)=>{let[z,N,G,H,$]=F.userData.home;F.position.set(z,N,G),F.rotation.set(H+Math.sin(p*1.3+O)*.04,$,0);let K=(1+I*(.6+.2*Math.sin(p*20+O)))*(1-Math.pow(1-P,3));if(M>0){let V=We((M-.15)/.85,0,1);F.position.x+=Math.cos(O*2.2)*V*50,F.position.y+=Math.sin(O*2.2)*V*50,F.position.z+=V*50-V*V*90,F.rotation.x+=V*6,K*=1-V*.4}F.scale.setScalar(Math.max(.001,K)),F.visible=K>.003}),n.mmat.userData.flash.value=Math.max(S.hf,I*.6);for(let F of n.arm){let O=F.s,z=S.ph+(O>0?Math.PI:0),N=30+Math.sin(z)*12*S.wk,G=O*30,H=13+Math.max(0,Math.cos(z))*8*S.wk,$=(K,V,ie,ne)=>{N=He(N,K,ne),G=He(G,V,ne),H=He(H,ie,ne)};if($(4,O*20,124,Math.max(u,f)),$(38,O*16,12,_),$(26,O*9,64+O*Math.sin(p*16)*6,A),$(10,O*58,72,Math.max(E,w)),$(28,O*40,12,S.sg),M>0){let V=8-c.position.z;$(60*Math.cos(R)-V*Math.sin(R),O*44,60*Math.sin(R)+V*Math.cos(R),We(M/.5,0,1))}Os(n,F.sh,F.el,35,38,N,G,H,-.8,O*.45,.1)}lo(n,S,F=>M>0?{out:6*We(M/.5,0,1)}:{out:-_*2})}}var At={dk:2889766,skin:4728890,mid:6307916,light:8018522,pale:9989744,red:6097177,red2:9051178,blood:11545140,slime:9883712,slime2:6196780,vein:6961742,claw:13152424,hi:13080725},Al=n=>n>.55?At.light:n>-.15?At.mid:At.skin,K0=[[26,28,104],[30,-16,92],[36,12,76],[32,-3,58],[20,40,70],[18,-44,66]];function xy(n){let{p:e,g:t,blob:i,relief:s,leg:a,chain:r,motes:o}=n.J,c=n.inner;n.H=128,n.stride=58;let l=t(c,-2,0,46);i(l,0,0,0,15,24,11,p=>p>0?At.mid:At.skin);let h=t(c,-2,0,50,0,.22,0);n.body=h,i(h,4,0,14,19,28,17,Al),i(h,0,0,36,24,38,20,Al),i(h,-9,4,54,18,32,14,p=>p>.2?At.mid:At.skin);for(let p of[1,-1])i(h,-2,p*35,44,12,12,11,Al);for(let p=0;p<5;p++)e(h,1.6,30-p*3,1.6,At.dk,21.6-p*.4,0,26+p*4.4);for(let p=0;p<12;p++){let y=ps(24,38,20,(Xe(p+20)-.5)*3.4,(Xe(p+30)-.4)*1.3,.2);e(h,1.4,1.4,5+Xe(p)*7,p%3?At.vein:At.red2,y.x,y.y,y.z+36,0,Xe(p+40)-.5,0,0)}let d=t(h,0,-3,22),m=s(d,ji["Flesh Amalgam/chest"],{x:11,z:0,A:10,egg:[24,38,20,14]});n.cjaw=m.jaw;for(let p=0;p<8;p++){let y=4+Xe(p+90)*9;e(h,1.8,2.2,y,p%3?At.blood:At.red,22.4-p%2,-3+(p-3.5)*2.6,7-y/2)}let x=(p,y,b,M,g,w,f,u,_,A,E)=>{i(h,y-9,b,M-9,g*.7,w*.75,f*.6,At.skin);let T=t(h,y,b,M,u,_,A);i(T,-g*.45,0,0,g,w,f,Al);let R=s(T,ji[p],E);return{hd:T,jaw:R.jaw,rx:u,ry:_,rz:A}};n.heads=[x("Flesh Amalgam/left",8,27,68,10,11,14,.2,-.35,.35,{x:-1,z:0,A:10}),x("Flesh Amalgam/right",10,-17,60,11,13,17,-.1,.05,-.25,{x:-1,z:-1,A:11}),x("Flesh Amalgam/middle",19,12,40,9,10,13,0,.18,.1,{x:-1,z:0,A:9})];for(let[p,y]of[[1,-4],[1,4.5],[0,2.5]]){let b=n.heads[p].jaw;b&&r(b,{n:3,x:6,y,z:-7,col:M=>M?At.slime2:At.slime,link:(M,g,w)=>{w.p=Math.PI/2-.1+Math.sin(g*2.2+M+y)*.16,w.yw=0,w.l=3.4+M*1.2,w.w=w.th=1.8-M*.35}})}for(let p=0;p<5;p++){let y=(p-2)*12,b=Xe(p+50)*Wt;r(h,{n:5,x:-18,y,z:60+Xe(p)*4,col:M=>M%2?At.red2:At.vein,link:(M,g,w)=>{w.p=-1.05+M*.34+Math.sin(g*2.3-M*.9+b)*.3,w.yw=Math.PI+y*.04+Math.sin(g*1.7-M+b)*.4,w.l=4.6,w.w=w.th=3.2-M*.45}})}n.tear=[1,-1].map(p=>{let y=t(h,0,p*33,30);for(let b=0;b<12;b++)e(y,4+Xe(b)*5,3.4,4+Xe(b+1)*6,b%3?At.red2:At.blood,(Xe(b+2)-.5)*26,p*Xe(b+3)*3,(Xe(b+4)-.5)*38,b%4===0);return y.visible=!1,y});let v=t(h);n.seam=v;for(let p=0;p<11;p++){let y=6+p*4.6,b=16-p*2.2,M=ps(24,38,20,b/38,(y-36)/20).x;e(v,1.6,3.4,3.6,At.red,M+.4,b,y),e(v,1.8,6.4,1,At.hi,M+.8,b,y+.6)}v.visible=!1,n.arm=[1,-1].map(p=>{let y=t(h,-2,p*38,44),b=t(y,34,0,0),M=t(b,38,0,0);e(y,34,13,13,At.mid,17,0,0),e(y,14,15,12,At.light,9,0,2),e(y,20,4,4,At.vein,19,p*4,6.4),e(b,38,11,11,At.skin,19,0,0),e(b,18,12,9,At.mid,27,0,1.2);for(let g=0;g<3;g++)e(b,1.8,1.8,5+Xe(g+p)*5,At.slime,8+g*9,p*(Xe(g+p)*5-2.5),-7-Xe(g)*2,1);e(M,10,14,6,At.mid,3,0,0);for(let g of[-5.4,-1.8,1.8,5.4])e(M,14,2.4,2.4,At.claw,13,g,-2,0,0,.4,0);return e(M,9,2.4,2.4,At.claw,7,p*7.4,-2.4,0,0,.55,p*.6),{sh:y,el:b,hd:M,s:p}}),n.ga=0;let S=(p,y,b)=>{e(p,b.l1,15,15,At.mid,b.l1/2,0,0),e(p,b.l1*.6,16,12,At.light,b.l1*.4,0,3),e(y,b.l2,12,12,At.skin,b.l2/2,0,0),e(y,7,15,20,At.dk,b.l2,0,5);for(let M of[-4.5,0,4.5])e(y,3,2.4,4,At.claw,b.l2+1.6,M,15.4)};for(let p of[1,-1])a(c,{x:-2,y:p*20,z:46,yaw:p*.75,l1:26,l2:27,D:16,ph:p>0?0:Math.PI,lift:p>0?9:4,swing:p>0?11:7,fwd:!0,s:p,build:S});o(n.root,30,(p,y,b,M)=>{if(M.still||M.act==="die"||M.down)return;if(p<18){let u=K0[p%K0.length],_=Tn(y*.5+p*.37);if(M.side===1&&u[1]<-10&&u[2]>80||M.side===2&&u[1]>10)return;b.x=u[0]+_*4,b.y=u[1]+(Xe(p)-.5)*6,b.z=Math.max(.6,u[2]*(1-_*_)),b.s=_>.96?3.4:1.4+Xe(p+3),b.c=p%4===3?12857402:p%2?9883712:7122480;return}let g=(y-n.ev.fleshBile)/.6;if(g<0||g>=1)return;let w=p-18,f=(w-5.5)*.09;b.x=30+g*120,b.y=(w%3-1)*10+Math.sin(f)*g*90,b.z=96-g*60-g*g*30+w%4*3,b.s=(3.4+w%3)*(1-g*.6),b.c=w%3?9883712:13168752}),n.pose=(p,y)=>{let{t:b,tel:M,act:g,die:w}=y,f=n.ev,u=y.fin===0?y.fq:0,_=y.fin===1?y.fq:0,A=p.side||0;n.dn=(n.dn||0)+((p.down?1:0)-(n.dn||0))*y.ez(5),g==="fleshGrasp"&&n.la!=="fleshGrasp"&&(n.ga^=1),n.la=g,g==="fleshGrasp"&&p.reach>0&&(n.rd=p.reach);let E=g==="fleshGrasp"?M:0,T=b-f.fleshGrasp,R=T>=0&&T<.75?T<.12?T/.12:T<.3?1:1-(T-.3)/.45:0,I=g==="fleshBile"?M:0,C=We(1-(b-f.fleshBile)/.35,0,1),P=g==="slam"?M:0,F=We(1-(b-f.slam)/.4,0,1),O=We(1-(b-f.finEnd)/.35,0,1);n.heads[0].hd.visible=n.heads[2].hd.visible=A!==2,n.heads[1].hd.visible=A!==1,n.tear[0].visible=A===2,n.tear[1].visible=A===1,n.seam.visible=(p.phase||0)>=2&&!A;let z=Math.sin(y.ph);c.rotation.x+=z*.07*y.wk,c.position.z-=Math.abs(Math.cos(y.ph))*2.4*y.wk,c.position.y+=z*2*y.wk,c.rotation.z+=(n.ga?-1:1)*.18*E;let N=Math.max(w>0?We(w/.6,0,1):0,n.dn*.85);N>0&&(c.position.z-=N*N*26,c.rotation.y+=N*.7,c.position.x+=N*10),n.body.rotation.y=.22-.16*I+.22*C-.24*P+.26*F-.1*u+.3*O+.12*y.sg+Math.sin(b*1.6)*.02,n.heads.forEach((G,H)=>{let $=Math.sin(b*(1.7+H*.4)+H*2);G.hd.rotation.set(G.rx+$*.06,G.ry-.35*I+.3*C+.1*$*y.wk+.25*y.sg+.45*N,G.rz+Math.sin(b*1.1+H)*.08),G.jaw&&(G.jaw.rotation.y=Math.max(.14+.1*Math.sin(b*3+H*2),I*.6,C*.7,u*.7,_*.55,P*.4,F*.3,y.ht*.3,y.sg*.3,N*.6))}),n.cjaw&&(n.cjaw.rotation.y=Math.max(.08+.05*Math.sin(b*2),u*.75,_*.9*(1-O),E*.2,R*.3,N*.5));for(let G of n.arm){let H=G.s,$=(H>0?0:1)===n.ga,K=y.ph+(H>0?Math.PI:0),V=14+Math.sin(K)*6*y.wk,ie=H*58,ne=22+Math.sin(b*1.3+H)*2,ge=1,se=(pe,Se,B,D)=>{V=He(V,pe,D),ie=He(ie,Se,D),ne=He(ne,B,D)};if($&&(se(-20,H*46,72,E),R>0)){let pe=We(n.rd||200,60,300);se(pe,H*8,44,R),ge=He(1,Math.max(1,(pe-30)/38),R)}if(se(10,H*30,140,P),se(40,H*24,10,F),u>0){let pe=40+u*150;se(pe*.7,H*pe*.75,48,Math.min(1,u*2)),ge=Math.max(ge,He(1,Math.max(1,(pe-26)/38),u))}_>0&&(se(46,H*18,40,_),ge=Math.max(ge,He(160/38,1,_))),se(26,H*40,6,y.sg*.7),se(50,H*56,-18-c.position.z*.5,N),G.el.scale.x=ge,G.hd.scale.x=1/ge,Os(n,G.sh,G.el,34,38*ge,V,ie,ne,-.6,H*.5,-.2)}lo(n,y,()=>N>0?{out:N*10}:{out:-F*2})}}var je={blk:1313298,dk:2759206,steel:4864582,steel2:6179414,light:8416372,hi:12101283,rust:9065028,rust2:11037264,cloth:7216170,cloth2:4854304,gold:10779212,core:16734752,core2:16756800,fire:16726554};function yy(n){let{p:e,g:t,blob:i,prism:s,relief:a,leg:r,chain:o,piece:c,motes:l,glow:h}=n.J,d=n.inner;n.H=136,n.stride=40;let m=t(d,0,0,54);e(m,18,32,10,je.dk,0,0,2),e(m,20,36,4,je.steel,0,0,6),e(m,4,8,6,je.gold,10.5,0,6);let x=(T,R,I)=>{e(T,I.l1,13,14,je.steel,I.l1/2,0,0),e(T,I.l1*.6,14,10,je.steel2,I.l1*.45,0,3),e(R,7,15,15,je.light,0,0,1),e(R,I.l2,11,12,je.steel,I.l2/2,0,0),e(R,I.l2*.7,12,8,je.steel2,I.l2*.45,0,3),e(R,8,14,20,je.dk,I.l2,0,5),e(R,4,13,6,je.steel2,I.l2-1.5,0,13)};for(let T of[1,-1])r(d,{x:0,y:T*12,z:54,yaw:0,l1:27,l2:27,D:5,ph:T>0?0:Math.PI,lift:5,swing:10,fwd:!0,s:T,build:x});n.cl=0;for(let[T,R,I,C]of[[11,4.6,8.6,0],[11,-4.6,8.6,0],[-10,0,18,Math.PI]]){let P=Xe(T+R+3)*Wt;o(m,{n:6,x:T,y:R,z:-1,col:F=>F%2?je.cloth2:je.cloth,link:(F,O,z)=>{z.p=Math.PI/2-.08-F*.02-Math.sin(O*3-F*.6+P)*(.04+.2*n.cl),z.yw=C,z.l=5.4,z.w=I-F*.3,z.th=1.4}})}let v=t(d,0,0,60,0,.06,0);n.body=v,e(v,16,30,12,je.dk,0,0,4),e(v,16,36,26,je.steel,-2,0,24),e(v,10,30,22,je.dk,-10,0,26),e(v,12,18,6,je.dk,-1,0,34);let S=t(v,8.6,0,4);n.core=S,n.kmat=h(S);for(let T=0;T<9;T++)e(S,2.6,3.2,3+Xe(T+70)*5,T%3?je.core:je.core2,0,(T-4)*3,(Xe(T+71)-.5)*3,1);e(S,2,8,2.6,je.fire,.5,-4,3.6,1),e(S,2,6,2.4,je.core2,.6,5,-2.4,1);for(let T=0;T<5;T++)e(v,2.4,4,2,je.blk,9.8,(T-2)*6+2,4+(Xe(T+75)-.5)*6);let p=[],y=(T,R,I,C,P,F)=>{let O=t(T,R,I,C);return F(O),O.userData.home=[R,I,C],O.userData.ph=P,p.push(O),O};for(let T of[1,-1])y(v,7,T*12,18,2,R=>{e(R,6,10,22,je.steel2,0,0,0),e(R,2,8,18,je.light,3,0,1),e(R,2.2,4,4,je.rust,3.2,T*2,-6),e(R,6,3,20,je.steel,0,T*5,0)});y(v,-1,25,32,1,T=>{i(T,0,0,0,12,11,9,R=>R>.4?je.light:R>-.2?je.steel2:je.steel),e(T,20,6,3,je.hi,1,3,7),e(T,6,4,4,je.rust,6,6,2),e(T,24,14,2.4,je.dk,0,0,-8),e(T,8,3,3,je.rust2,-4,8,4)}),y(v,-1,-24,34,2,T=>{i(T,0,0,0,10,9,8,R=>R>.4?je.light:je.steel2),e(T,18,4,2,je.hi,0,-2,6),e(T,22,12,2.4,je.dk,0,0,-7),e(T,5,3,3,je.rust,5,-5,3)});for(let T of[1,-1])y(m,5,T*11,-6,T>0?1:2,R=>{e(R,6,14,14,je.steel2,0,0,0),e(R,2,12,3,je.light,3,0,5),e(R,3,5,4,je.rust,3,T*3,-3)});n.plates=p;let b=t(v,3,0,28);n.head=b,e(b,16,20,30,je.steel,-7,0,16);let M=ji["Rusted Ghoul"];a(b,M,{x:-3,z:17,A:9,sq:!0,col:T=>{let R=M.pal[T.charCodeAt(0)-97];return M.glow.includes(T)?R:hy(R,.45)}});for(let T=0;T<6;T++)s(b,-4-T*1.6,(T-2.5)*3.6,34,10+Xe(T)*9,4.2,[je.blk,je.blk,je.cloth2,je.fire],(T-2.5)*.1,-.35-T*.06,!0);n.arm=[1,-1].map(T=>{let R=t(v,-1,T*23,30),I=t(R,24,0,0),C=t(I,22,0,0);return e(R,24,10,10,je.steel2,12,0,0),e(R,10,12,11,je.steel,6,0,0),e(R,6,11,11,je.light,23,0,0),e(I,22,9,9,je.steel,11,0,0),e(I,12,10,10,je.steel2,15,0,0),e(C,9,10,9,je.dk,3,0,0),e(C,4,11,4,je.steel2,4,0,4),{sh:R,el:I,hd:C,s:T}});let g=t(n.arm[0].hd,4,0,0),w=84;n.sword=g,n.blade=w+10,e(g,12,3.4,3.4,je.dk,-4,0,0),e(g,4.4,5,5,je.gold,-11,0,0),e(g,3.4,24,4,je.gold,3,0,0),e(g,3,6,6,je.rust2,3,0,0),e(g,w,7,2.6,je.light,7+w/2,0,0),e(g,w-12,1.8,.8,je.dk,7+(w-12)/2,0,1.5),e(g,6,5,2.2,je.light,7+w+2,0,0);for(let T=0;T<14;T++)for(let R of[1,-1]){if(Xe(T*2+(R>0?0:1)+80)<.24)continue;let I=2.8-T*.08;e(g,6.2,I,2.2,T%4===0?je.rust:je.hi,10+T*6,R*(3.5+I/2),0)}let f=t(n.arm[1].hd,6,0,-12);n.hook=f,e(f,2.4,2.4,10,je.rust,0,0,-3),e(f,7,2.4,2.4,je.rust2,3,0,-8),e(f,2.4,2.4,5,je.light,6,0,-5.5),e(f,2,2,3,je.hi,6,0,-2.5);let u=16,_=new q,A=new q;n.hk={H0:_,H1:A},c(d,u,T=>T%2?je.dk:je.steel,(T,R,I)=>{let C=A.distanceTo(_),P=Math.max(2,Math.min(u,Math.ceil(C/5)));if(T>=P){I.scale.setScalar(1e-4);return}I.position.lerpVectors(_,A,(T+.5)/P),qt.subVectors(A,_),I.rotation.set(0,Math.atan2(-qt.z,Math.hypot(qt.x,qt.y)),Math.atan2(qt.y,qt.x)),I.scale.set(Math.max(1,C/P)*1.1,1.6,1.6)});let E={wk:0};l(n.root,22,(T,R,I,C)=>{if(C.still||C.act==="die")return;let P=Tn(R*.6+T*.29),F=T*2.4,O=14+Xe(T)*12;I.x=Math.cos(F)*O*.6-4,I.y=Math.sin(F)*O,I.z=72+Xe(T+3)*52+P*34,I.s=(T%4?4.4:2.2)*(1-P)+.4,I.c=T%4?1838102:16734752}),l(n.root,8,(T,R,I,C)=>{if(C.still||!n.tip||E.wk<.3||C.act==="die")return;let P=Tn(R*3+T*.13);I.x=n.tip.x-P*6,I.y=n.tip.y+(Xe(T)-.5)*6*P,I.z=1+P*6-P*P*6,I.s=1.6*(1-P)+.3,I.c=T%2?16765040:16744496}),n.pose=(T,R)=>{let{t:I,tel:C,act:P,die:F}=R,O=n.ev,z=R.fin===0?R.fq:0,N=R.fin===1?R.fq:0,G=T.phase||0;E.wk=R.wk,n.ce===void 0&&(n.ce=O.ghoulCleave),O.ghoulCleave!==n.ce&&(n.ce=O.ghoulCleave,n.cn=(n.cn||0)+1),P==="ghoulHook"&&T.reach>0&&(n.rd=T.reach);let H=((n.cn||0)+1)%2?1:-1,$=(n.cn||0)%2?1:-1,K=P==="ghoulCleave"?C:0,V=I-O.ghoulCleave,ie=V>=0&&V<.55?We(V/.2,0,1):-1,ne=P==="ghoulHook"?C:0,ge=I-O.ghoulHook,se=ge>=0&&ge<.75?ge<.15?ge/.15:ge<.3?1:1-(ge-.3)/.45:0,pe=O.finEnd>0?We(1-(I-O.finEnd)/1.1,0,1):0,Se=F>0?We(F/.7,0,1):0;n.cl+=((R.wk>.3||ie>=0?1:0)-n.cl)*R.ez(4),d.position.z+=Math.abs(Math.sin(R.ph))*1.2*R.wk-3*R.sg,d.rotation.x+=Math.sin(R.ph)*.03*R.wk,d.rotation.z+=(ie>=0?He(.35,-.45,ie)*(1-We((V-.2)/.35,0,1))*$:.35*K*H)*.8,d.rotation.y+=.08*K+.12*z-.1*N+.3*Math.min(1,pe*3),Se>0&&(d.position.z-=Se*Se*30,d.rotation.y+=Se*Se*.9,d.position.x+=Se*14);let B=O.p1===null?-1:We((I-O.p1)/1.2,0,1),D=O.molt===null?-1:We((I-O.molt)/1.2,0,1);n.plates.forEach((k,L)=>{let[Q,be,ue]=k.userData.home,Ee=k.userData.ph===1?B:D,Te=L*2.3+.5;k.position.set(Q,be,ue),k.rotation.set(0,0,0),k.scale.setScalar(1),k.visible=!0;let fe=Ee>=0?Ee:F>0?We((F-.15)/.85,0,1)*.9:-1;fe>=0&&(k.position.x+=Math.cos(Te)*fe*40+12*fe,k.position.y+=Math.sign(be||1)*fe*40,k.position.z+=fe*40-fe*fe*130,k.rotation.x=fe*6,k.rotation.y=fe*4,k.visible=Ee<1)}),n.kmat.userData.flash.value=Math.max(R.hf,.08+G*.18+.08*Math.sin(I*7)+z*.5+N*.6-Se*.3),n.core.scale.setScalar(1+.08*Math.sin(I*5)+G*.12+z*.2);let Z=n.arm[0],X=n.arm[1],J=14,ee=22,xe=44,ce=28,_e=-56,Me=6,Ae=(k,L,Q,be,ue,Ee,Te)=>{Te<=0||(J=He(J,k,Te),ee=He(ee,L,Te),xe=He(xe,Q,Te),ce=He(ce,be,Te),_e=He(_e,ue,Te),Me=He(Me,Ee,Te))};Ae(2,26,44,-62,52,2,R.wk);let he=H*1.9;if(Ae(30*Math.cos(he)-6,30*Math.sin(he),100,Math.cos(he)*42,Math.sin(he)*70,165,K),ie>=0){let k=He($*1.9,-$*1.55,ie),L=We((V-.25)/.3,0,1);Ae(30*Math.cos(k),30*Math.sin(k),66,118*Math.cos(k),118*Math.sin(k),56,1-L)}if(Ae(4,6,118,-10,10,210,z),Ae(0,6,112,-64,8,184,N),pe>0){let k=We((1-pe)/.15,0,1);Ae(He(0,36,k),6,He(112,42,k),He(-64,128,k),6,He(184,3,k),Math.min(1,pe*4))}if(Ae(14,26,30,60,44,0,R.sg),Se>0){let k=Cf(n,56,30,6),L=k.x,Q=k.y,be=k.z,ue=Cf(n,150,64,0);Ae(L,Q,be,ue.x,ue.y,ue.z,Se)}Os(n,Z.sh,Z.el,24,22,J,ee,xe,-.4,.6,-.5),n.tip||(n.tip=new q),er.set(ce-J,_e-ee,Me-xe),cy(n,n.sword,n.blade+2,pe>0?-8:-1,er,n.tip),Se>0&&(ii.crossVectors(er,nr).normalize(),nr.lerp(ii,Se).normalize()),Q0(n,n.sword,er.x,er.y,er.z,nr.x,nr.y,nr.z);let le=Math.max(z,N,Math.min(1,pe*4)),W=10,Pe=-28,ve=48,Oe=(k,L,Q,be)=>{be<=0||(W=He(W,k,be),Pe=He(Pe,L,be),ve=He(ve,Q,be))};if(Oe(6,-34,88,ne),Oe(40,-12,72,se),Oe(J,ee-7,xe-8,le),Oe(20,-36,24,R.sg),Se>0){let k=Cf(n,50,-34,6);Oe(k.x,k.y,k.z,Se)}Os(n,X.sh,X.el,24,22,W,Pe,ve,-.4,-.6,-.5);let we=El(n,X.hd,6,0,0);_.copy(we);let tt=we.x,Fe=we.y,Ie=we.z-14;if(ne>0){let k=I*(8+10*ne);tt=we.x+Math.cos(k)*16*ne,Fe=we.y-4*ne,Ie=we.z+Math.sin(k)*16*ne-14*(1-ne)}if(se>0){let k=We(n.rd||300,60,600);tt=He(tt,k,se),Fe=He(Fe,0,se),Ie=He(Ie,34,se)}le>0&&(tt=He(tt,we.x,le),Fe=He(Fe,we.y,le),Ie=He(Ie,we.z-6,le)),A.set(tt,Fe,Ie),oy(n,n.hook,tt,Fe,Ie+3),n.hook.rotation.set(0,0,se>0?-Math.PI/2:0),lo(n,R,()=>Se>0?{out:Se*14,up:Se*12}:{out:R.sg*3})}}var ft={blk:1313816,dk:2234410,metal:3813446,metal2:5656162,light:8025222,hi:11708078,cable:8006200,cable2:11685456,red:16726586,red2:16747114,claw:10767436,claw2:13135976,clawdk:6958132};function _y(n){let{p:e,g:t,blob:i,relief:s,chain:a,piece:r,motes:o,glow:c}=n.J,l=n.inner;n.H=118,n.stride=46;let h=t(l,0,0,74);n.body=h,n.lit=0;for(let g=0;g<12;g++){let w=g<6,f={x:w?-8+Xe(g)*10:-4+Xe(g)*8,y:(Xe(g+5)-.5)*(w?40:26),z:w?12:-24,ph:Xe(g+9)*Wt,red:g%2===0};a(h,{n:w?8:6,x:f.x,y:f.y,z:f.z,col:u=>f.red?u%3?ft.cable:ft.cable2:u%2?ft.blk:ft.dk,link:(u,_,A)=>{let E=Math.sin(Math.floor(_*6)/6*3+f.ph)*.05;w?(A.p=-1.35+u*.38+E,A.yw=Math.PI+f.y*.02,A.l=6.4):(A.p=Math.PI/2-.15+Math.sin(_*2+f.ph-u)*.12,A.yw=f.y>0?Math.PI/2+.7:-Math.PI/2-.7,A.l=5.6),A.w=A.th=2.3-u*.12}})}n.cables=n.pieces.reduce((g,w)=>g+w.n,0),i(h,-4,4,6,14,24,12,g=>g>.4?ft.metal2:g>-.3?ft.metal:ft.dk),e(h,26,6,4,ft.light,-6,2,17.5),i(h,0,0,-17,10,14,15,g=>g>.5?ft.metal:ft.dk);for(let g=0;g<5;g++){let w=-7-g*5.6,f=13-g*1.6,u=8.6-g*.9;e(h,2.2,f,2,ft.cable2,u,0,w);for(let _ of[1,-1])e(h,2,6,2,ft.cable,u-2.6,_*(f/2+2),w+.6,0,0,0,_*.7)}let d=t(h,8,-11,18);n.head=d,i(d,-5,0,0,10,12,14,g=>g>.3?ft.metal2:ft.metal);let x=s(d,ji["Cyber Dread"],{x:-2,z:0,A:11}).at(13,17),v=t(d,x.x+.4,x.y,x.z);e(v,1.4,4.6,4.6,ft.red,0,0,0,1),e(v,1,2,2,16767176,.5,.6,.6,1),n.lens=v;let S=t(h,2,22,20);i(S,0,0,0,11,11,11,g=>g>.3?ft.light:ft.metal2),e(S,2,9,9,ft.blk,10.2,0,0),e(S,8,3,3,ft.light,3,4,10),e(S,3,12,2,ft.metal,9,0,-6.4);let p=t(S,11.4,0,0);e(p,1.6,6,6,ft.red,0,0,0,1),e(p,1,2.4,2.4,16767176,.4,.8,.8,1),n.lmat=c(v,p),n.arm=[1,-1].map(g=>{let w=t(h,0,g*22,4),f=t(w,26,0,0),u=t(f,30,0,0);e(w,13,13,13,ft.metal2,0,0,0),e(w,26,10,10,ft.metal,13,0,0),e(w,18,3,3,ft.light,13,0,5.6),e(w,8,11,11,ft.metal2,25,0,0),e(f,30,8.6,8.6,ft.metal,15,0,0),e(f,18,3,3,ft.hi,12,0,5),e(f,24,2.4,2.4,ft.cable2,16,g*5,1),e(f,9,10,10,ft.metal2,2,0,0),e(u,12,16,13,ft.claw,5,0,0),e(u,7,17,4,ft.clawdk,6,0,7);let _=[1,-1].map(A=>{let E=t(u,10,0,A*4.6);return e(E,16,8,7,ft.claw,8,0,0),e(E,13,7,6,ft.claw2,19,0,-A*3.6,0,0,A*.55,0),e(E,9,5,4.4,ft.clawdk,27,0,-A*9,0,0,A*1.15,0),E.userData.u=A,E});return{sh:w,el:f,cw:u,f:_,s:g}}),n.pods=[1,-1].map(g=>{let w=t(h,-13,g*10,15);e(w,14,9,7,ft.metal2,0,0,0);for(let u=0;u<3;u++)e(w,2,2.4,2.4,ft.red,-5+u*5,0,3.8,1);let f=t(w,7,0,3.6);return e(f,14,9.4,1.6,ft.light,-7,0,.8),{q:w,lid:f,s:g}});let y=t(h,-17,0,0);for(let g=0;g<3;g++)e(y,2,16,2,ft.red2,-1,0,-4+g*4,1);n.vent=y,n.tmat=c(y);let b=12,M=[];for(let g=0;g<b;g++)M.push({x:0,y:0,z:0,p:0,yw:0,l:6.6,w:4});n.ts=M,r(h,b,g=>g===b-1?ft.red:g%2?ft.metal2:ft.metal,(g,w,f)=>{let u=M[g];f.position.set(u.x,u.y,u.z),f.rotation.set(0,u.p,u.yw),f.scale.set(Math.max(.001,u.l*1.1),Math.max(.001,u.w),Math.max(.001,u.w))}),o(n.root,24,(g,w,f,u)=>{if(u.still)return;if(g<8){if(!(u.over||n.lit>.1)||u.act==="die")return;let E=Tn(w*1.4+g/8);f.x=-24-E*10,f.y=(g-3.5)*3,f.z=74+E*30,f.s=(g%2?2.6:1.6)*(1-E)+.3,f.c=n.lit>.1?16726586:g%2?16747072:9077908;return}if(g<14){let E=(w-n.ev.missileLock)/.7;if(E<0||E>=1)return;let T=g-8,R=T%2?1:-1;f.x=-12+E*60,f.y=R*(10+E*20*(T>>1)),f.z=94+E*80-E*E*40,f.s=3*(1-E*.5),f.c=T%3?16738880:16769184;return}if(n.cutT===void 0||u.act==="die")return;let _=Tn(w*2+g*.3),A=n.ts[2];f.x=A.x-_*4,f.y=A.y+(Xe(g)-.5)*8,f.z=74+A.z+_*8-_*_*16,f.s=1.8*(1-_)+.3,f.c=g%2?16765040:10479871}),n.pose=(g,w)=>{let{t:f,tel:u,act:_,die:A}=w,E=n.ev,T=w.fin===0?w.fq:0,R=w.fin===1?w.fq:0,I=g.over?1:0,C=A>0?We(A/.6,0,1):0,P=_==="cyberGrid"?u:0,F=We(1-(f-E.cyberGrid)/.35,0,1),O=_==="missileLock"?u:0,z=We(1-(f-E.missileLock)/.4,0,1),N=_==="slam"?u:0,G=We(1-(f-E.slam)/.4,0,1);n.lit+=((w.fin>=0?Math.min(1,w.fin===1?1:w.fq*1.6):0)-n.lit)*w.ez(4);let H=Wt/6,$=Tn(w.ph/H);w.ph=(Math.floor(w.ph/H)+Math.min(1,$*(I?3.4:2.5)))*H,l.position.z+=Math.sin(Math.floor(f*6)/6*2.3)*2.6+6*P-4*O-12*n.lit+6*N-8*G-8*w.sg-C*C*58,l.rotation.y+=-.08*P+.1*O-.25*N+.22*G+.12*n.lit+.15*w.sg+C*.5;let K=Math.floor(f*(I?2.6:1.5)),V=C>0?0:1-Math.max(P,O,n.lit);if(n.head.rotation.set((Xe(K+3)-.5)*.25*V+Math.sin(f*40)*.03*w.sg,(Xe(K+7)-.5)*.3*V+.3*w.sg+.3*C,(Xe(K)-.5)*.6*V+Math.sin(f*6)*.5*P),n.lmat.userData.flash.value=Math.max(w.hf,.2+.6*P+.5*F+.4*O+n.lit*.6+R*.4+.2*Math.sin(f*9)-C),n.lens.scale.setScalar(1+.3*P+.4*n.lit+.3*R),n.tmat.userData.flash.value=Math.max(w.hf,I*(.35+.3*Math.sin(f*12))),n.pods.forEach(Se=>{Se.lid.rotation.y=Math.max(O*1.25,z*1.25)*(1-C)}),n.pm&&Math.abs(n.lit-(n.lc||0))>.04){n.lc=n.lit;let Se=0;for(let B of n.pieces){if(Se>=n.cables)break;for(let D=0;D<B.n;D++,Se++){let Z=B.col(D);sr.setHex(Z),(Z===ft.cable||Z===ft.cable2)&&sr.lerp(iy.setHex(ft.red),n.lit*.85),n.pm.setColorAt(Se,sr)}}n.pm.instanceColor.needsUpdate=!0}for(let Se of n.arm){let B=Se.s,D=w.ph+(B>0?Math.PI:0),Z=B>0?20:26,X=B>0?46:-48,J=B>0?46:60,ee=(_e,Me,Ae,he)=>{he<=0||(Z=He(Z,_e,he),X=He(X,Me,he),J=He(J,Ae,he))};ee(30+Math.sin(D)*12,B*44,42+Math.max(0,Math.cos(D))*14,w.wk),ee(46,B*42,0,P),ee(24,B*34,72,O),ee(24,B*26,104,N),ee(58,B*16,0,G),ee(40,B*52,-4,n.lit),ee(26,B*40,22,w.sg),ee(40,B*50,-10,C),Os(n,Se.sh,Se.el,26,30,Z,X,J,.2,B*.9,.6);let xe=Math.max(P,G,n.lit,C)*.9;Q0(n,Se.cw,1-xe*.6,B*.18,-.3-xe,0,0,1);let ce=Math.max(.2+.15*Math.sin(f*3+B),N*.9,n.lit*.6,w.sg*.7,C*.8,O*.5)*(1-G*.8);Se.f.forEach(_e=>{_e.rotation.y=-_e.userData.u*ce*.6})}g.tailCut?n.cutT===void 0&&(n.cutT=f,n.cutAt=n.ts.map(Se=>({x:Se.x,y:Se.y,z:Se.z,yw:Se.yw}))):n.cutT=void 0;let ie=-(74+l.position.z),ne=n.cutT===void 0?-1:f-n.cutT,ge=-2,se=0,pe=-32;for(let Se=0;Se<n.ts.length;Se++){let B=n.ts[Se],D=Math.sin(Math.floor(f*5)/5*1.6-Se*.5)*.18*(1-n.lit),Z=6.6-Se*.12,X=He(1.25-Se*.1+Math.sin(f*1.7-Se*.4)*.05,-.45+Se*.22,n.lit),J=Math.PI+D;C>0&&(J+=C*.4*Math.sin(Se));let ee=Se<n.ts.length-2||n.lit<.5?ie+1.6:-1e9;pe-Math.sin(X)*Z<ee&&(X=Math.asin(We((pe-ee)/Z,-1,1)));let xe=Math.cos(X);if(B.p=X,B.yw=J,B.l=Z,B.w=4.6-Se*.2,B.x=ge+xe*Math.cos(J)*Z/2,B.y=se+xe*Math.sin(J)*Z/2,B.z=pe-Math.sin(X)*Z/2,ge+=xe*Math.cos(J)*Z,se+=xe*Math.sin(J)*Z,pe-=Math.sin(X)*Z,ne>=0&&Se>=3){let ce=n.cutAt[Se],_e=We(ne/.5,0,1),Me=1-We((ne-3)/.6,0,1);B.x=ce.x-_e*8,B.y=ce.y+_e*(Se-3)*1.2,B.z=He(ce.z,ie+2,_e*_e),B.p=He(B.p,0,_e),B.yw=ce.yw,B.w*=Me,B.l*=Me}}}}var Tt={dk:1970744,skin:6966432,skin2:9070274,skin3:11176156,robe:3021398,robe2:4204142,robe3:5648522,blue:5265038,blue2:7765690,pink:13656280,pink2:15902450,star:16575743,gem:16740064};function vy(n){let{p:e,g:t,blob:i,relief:s,chain:a,piece:r,motes:o,glow:c}=n.J,l=n.inner;n.H=146,n.stride=80;let h=t(l,0,0,92);n.body=h,i(h,0,0,8,9,15,14,w=>w>.2?Tt.robe2:Tt.robe);let d=[],m=10,x=8.6,v=t(h,0,0,-4);for(let w=0;w<m;w++)d.push(v),w<m-1&&(v=t(v,0,0,-x));n.rings=d;let S=w=>{let f=w/(m-1);return{d:He(18,34,f),w:He(28,58,f*.8+f*f*.2),x:-f*6}},p=ep(e,d,S,x,18,(w,f)=>w/(m-1)>.62?f%2?Tt.blue:Tt.blue2:f%4===1?Tt.robe3:f%2?Tt.robe2:Tt.robe);e(d[0],16,26,6,Tt.robe,0,0,-3);for(let w=0;w<m;w++){for(let f=0;f<4;f++){let u=Xe(w*5+f+3)<.6,_=p(w,(Xe(w*7+f)-.5)*2.6,Xe(w*3+f+9),3.4);e(d[w],1.2,u?1.6:2.4,u?1.6:2.4,u?Tt.star:Tt.pink2,_.x,_.y,_.z,1,..._.r)}if(w%3===1){let f=p(w,(Xe(w)-.5)*.8,.6,3.4);e(d[w],.8,S(w).w*.3,1.4,Tt.pink,f.x,f.y,f.z,1,...f.r)}}for(let w=0;w<14;w++){let f=w/14*Wt,u=Xe(w+60)*Wt,_=p(m-1,f,1,1.2);a(d[m-1],{n:3,x:_.x,y:_.y,z:_.z,col:A=>(w+A)%2?Tt.blue:Tt.blue2,link:(A,E,T)=>{T.p=Math.PI/2-.2-(n.flow||0)*.25+Math.sin(E*2.2-A+u)*.14,T.yw=f,T.l=4.4,T.w=5-A*.9,T.th=1.3}})}let y=t(h,9.6,0,12);e(y,1.6,6,6,Tt.gem,0,0,0,1,Math.PI/4,0,0),e(y,1,3,3,16777215,.5,0,0,1,Math.PI/4,0,0),n.gem=y,n.gmat=c(y),e(h,5,34,40,Tt.robe2,-9,0,40),e(h,2.4,38,4,Tt.blue2,-6.6,0,60);for(let w of[1,-1])e(h,18,5,34,Tt.robe3,-2,w*17,38,0,0,0,w*.25),e(h,18,2.4,3,Tt.blue2,-2,w*19.4,56,0,0,0,w*.25),e(h,3,6,30,Tt.blue2,7,w*15,34,0,0,0,w*.25);e(h,6,6,10,Tt.skin,0,0,30);let b=t(h,1,0,42);n.head=b,i(b,-4,0,0,10,11,14,w=>w>.3?Tt.skin2:Tt.skin),i(b,-6,0,9,9,10,8,Tt.skin2),s(b,ji["Void Weaver"],{x:-2,z:1,A:10});let M=(w,f)=>{let u=f?22:20,_=f?22:20,A=t(h,0,w*(f?15:12),f?26:10),E=t(A,u,0,0),T=t(E,_,0,0);e(A,u,5,5,Tt.skin,u/2,0,0),e(A,u*.8,8,8,Tt.robe2,u*.4,0,0),e(A,4,10,10,Tt.blue,u*.85,0,0),e(E,_,4.2,4.2,Tt.skin2,_/2,0,0),e(T,5,6,2.4,Tt.skin2,2,0,0);let R={sh:A,el:E,hd:T,s:w,up:f,l1:u,l2:_,spread:.4,curl:.2,pluck:0};return r(T,8,Tt.skin3,(I,C,P)=>{let F=I>>1,O=I&1,z=(F-1.5)*.3*(1+R.spread)+Math.sin(C*3+F+w)*.05,N=R.curl*.6+Math.sin(C*4+F*1.3)*R.pluck,G=R.curl*1.1,H=5.4,$=4.6,K=(F-1.5)*1.5,V=Math.cos(N)*Math.cos(z),ie=Math.cos(N)*Math.sin(z),ne=-Math.sin(N);if(!O)P.position.set(4+V*H/2,K+ie*H/2,ne*H/2),P.rotation.set(0,N,z),P.scale.set(H,1.2,1.2);else{let ge=N+G,se=Math.cos(ge)*Math.cos(z),pe=Math.cos(ge)*Math.sin(z),Se=-Math.sin(ge);P.position.set(4+V*H+se*$/2,K+ie*H+pe*$/2,ne*H+Se*$/2),P.rotation.set(0,ge,z),P.scale.set($,1.1,1.1)}}),R};n.arm=[M(1,1),M(-1,1),M(1,0),M(-1,0)];let g=t(l,10,44,138);n.star=g,e(g,4.4,4.4,4.4,Tt.star,0,0,0,1);for(let[w,f,u]of[[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]])e(g,w?12:1.8,f?12:1.8,u?12:1.8,Tt.pink2,w*6,f*6,u*6,1);for(let[w,f]of[[1,1],[1,-1],[-1,1],[-1,-1]])e(g,1.3,1.4,1.4,Tt.star,0,w*3.6,f*3.6,1);n.smat=c(g),n.orbAt=new q,o(n.root,26,(w,f,u,_)=>{if(_.still||_.act==="die")return;if(w<10){let I=f*2.2+w/10*Wt,C=n.star.position,P=n.star.scale.x,F=(9+3*Math.sin(f*3+w))*P;u.x=C.x+Math.cos(I)*F*.5,u.y=C.y+Math.sin(I)*F,u.z=C.z+Math.sin(I*2)*4*P,u.s=(w%3?1.2:2)*Math.min(2,P),u.c=w%2?16574719:15765744;return}if(w<18){let I=Tn(f*.4+w*.21);u.x=(Xe(w)-.3)*30,u.y=(Xe(w+5)-.5)*60,u.z=10+I*120,u.s=1.6*(1-I)+.3,u.c=w%2?15902450:12099839;return}let A=n.orbK||0;if(A<=0)return;let E=w-18,T=f*5+E/8*Wt,R=n.orbAt;u.x=R.x+Math.cos(T)*4*A,u.y=R.y+Math.sin(T)*4*A,u.z=R.z+Math.sin(T*1.5)*3*A,u.s=(E%2?5:3)*A,u.c=E%2?2755144:13656319}),n.pose=(w,f)=>{let{t:u,tel:_,act:A,die:E}=f,T=n.ev,R=f.fin===0?f.fq:0,I=f.fin===1?f.fq:0,C=w.phase||0,P=E>0?We(E/.8,0,1):0;n.op=(n.op||0)+(((w.open||0)>0?1:0)-(n.op||0))*f.ez(6);let F=n.op,O=A==="threadCut"?_:0,z=We(1-(u-T.threadCut)/.3,0,1),N=A==="voidOrb"?_:0,G=We(1-(u-T.voidOrb)/.3,0,1),H=A==="slam"?_:0,$=We(1-(u-T.slam)/.4,0,1),K=f.fin===1?I:0,V=T.finEnd>0?We(1-(u-T.finEnd)/.5,0,1):0;l.position.z+=4+Math.sin(u*1.1)*2.5+R*6-P*P*40,n.flow=(n.flow||0)+(f.wk*.8+R*.5+I+F*.4-(n.flow||0))*f.ez(4),n.rings.forEach((se,pe)=>{se.rotation.y=n.flow*.025+Math.sin(u*1.3-pe*.5)*(.008+.012*n.flow)+P*.06,se.rotation.x=Math.sin(u*.9-pe*.4)*.012,se.scale.z=pe?1:1-P*.55}),n.head.rotation.set(Math.sin(u*.7)*.06,-.06-.4*F+.12*f.sg+.35*P-.15*R,Math.sin(u*.5)*.1),n.gmat.userData.flash.value=Math.max(f.hf,.2+.2*Math.sin(u*3)+C*.15+R*.5);let ie={1:[[12,44,108],[16,34,58]],"-1":[[12,-50,104],[18,-44,72]]};for(let se of n.arm){let pe=se.s,Se=ie[pe][se.up?0:1],B=Se[0],D=Se[1],Z=Se[2]+Math.sin(u*1.2+pe+(se.up?0:2))*3,X=(J,ee,xe,ce)=>{ce<=0||(B=He(B,J,ce),D=He(D,ee,ce),Z=He(Z,xe,ce))};se.spread=.4,se.curl=.2,se.pluck=0,se.up?(X(6,pe*64,122,O),X(30,pe*8,96,z),X(6,pe*44,124,N),X(0,pe*20,172,H),X(40,pe*16,40,$),X(-2,pe*40,176,R),X(8,pe*14,172,K),X(0,pe*46,80,F),X(10,pe*40,64,f.sg),X(10,pe*34,30,P)):(X(10,pe*62,72,O),X(30,pe*9,84,z),X(26,pe*7,84,N),X(42,pe*6,86,G),X(6,pe*30,150,H),X(30,pe*22,30,$),X(4,pe*52,142,R),X(10,pe*18,150,K),X(6,pe*30,40,F),X(14,pe*30,36,f.sg),X(12,pe*30,18,P)),O>0&&(se.spread=1.2,se.pluck=.25*O),N>0&&(se.curl=He(se.curl,.9,N)),(R>0||K>0)&&(se.spread=1.4,se.curl=.1),(F>0||P>0)&&(se.curl=He(se.curl,1.1,Math.max(F,P))),Os(n,se.sh,se.el,se.l1,se.l2,B,D,Z,-.5,pe*.4,se.up?.6:-.6),se.hd.rotation.y=se.up?-1.1+.6*Math.max(O,z,$,F,P):-.2+.2*Math.sin(u*1.4+pe)}n.orbK=N>0?N:G*.6,n.orbK>0&&(Nn.copy(El(n,n.arm[2].hd,4,0,0)),n.orbAt.copy(El(n,n.arm[3].hd,4,0,0)).add(Nn).multiplyScalar(.5),l.updateMatrix(),n.orbAt.applyMatrix4(l.matrix),n.orbAt.x+=G*40);let ne=Math.max(R,K),ge=(1+C*.35)*(1+R*1.6)*(K>0?He(2.6,.35,K):1)*(1+V*2.2)*(1-P*.7)*(1-F*.3);n.star.position.set(He(10,0,ne),He(44,0,ne),He(138+Math.sin(u*1.6)*4,208,ne)-P*P*130-F*16),n.star.rotation.set(u*.7,0,u*(.9+C*.6)),n.star.scale.setScalar(Math.max(.05,ge)),n.smat.userData.flash.value=Math.max(f.hf,.3+.3*Math.sin(u*4)+C*.2+R*.4+V*.6-F*.3)}}var rt={blk:920092,dk:1183270,navy:1577522,navy2:2234952,blue:3027052,blue2:4871848,purple:4990576,violet:7097508,crown:12231354,crown2:14600918,crown3:9072784,gem:10502368,gem2:14708991,eye:15219282,eye2:16748608,eyeP:12079344,pupil:1180680,lid:2761298,star:15393535,claw:2761296},by=[[19,120],[-9.5,118],[5,107],[14,102],[-9.5,104],[-18,98],[12,91],[-5,93],[-11.5,85],[9,82],[-22,125],[29,74],[-32,68],[39,95],[0,70],[-40,78]];function wy(n){let{p:e,g:t,blob:i,prism:s,piece:a,motes:r,glow:o}=n.J,c=n.inner;n.H=170,n.stride=96;let l=t(c,0,0,124);n.body=l,i(l,-2,0,0,12,22,12,rt.dk);let h=[],d=11,m=11.6,x=t(l,0,0,4);for(let g=0;g<d;g++)h.push(x),g<d-1&&(x=t(x,0,0,-m));n.rings=h;let v=g=>{let w=g/(d-1);return{d:He(30,76,Math.pow(w,1.3)),w:He(52,150,Math.pow(w,1.15)),x:-w*18}},S=ep(e,h,v,m,22,(g,w)=>w%5===2?rt.purple:w%2?rt.navy2:rt.navy);e(h[0],26,46,6,rt.navy,0,0,-3);for(let g=0;g<d;g++)for(let w=0;w<6;w++){let f=S(g,(Xe(g*9+w)-.5)*Wt,Xe(g*4+w+2),3.8);e(h[g],1,1.3,1.3,w%3?rt.star:rt.blue2,f.x,f.y,f.z,1,...f.r)}for(let g=0;g<14;g++){let w=S(d-1,g/14*Wt,1,1);e(h[d-1],7,9,4,g%2?rt.blue:rt.navy2,w.x,w.y,w.z-1.4,0,...w.r)}let p=by.map(([g,w],f)=>{let u=0;for(;u<d-1&&128-u*m-m>w;)u++;let _=We((128-u*m-w)/m,0,1),A=v(u),E=v(Math.min(d-1,u+1)),T=Math.asin(We(g/(He(A.w,E.w,_)/2),-.95,.95)),R=f%5===3?rt.eyeP:f%3===1?rt.eye2:rt.eye,I=S(u,T,_,2.8),C=S(u,T,_,3.3),P=S(u,T,_,3.7),F=S(u,T,_,4.4);return e(h[u],.8,12,7.6,rt.purple,I.x,I.y,I.z,0,...I.r),e(h[u],1.2,10,5.4,R,C.x,C.y,C.z,1,...C.r),e(h[u],.6,5,3.6,R===rt.eyeP?15245567:rt.eye2,C.x+.3,C.y,C.z,1,...C.r),e(h[u],1.4,1,4.6,rt.pupil,P.x,P.y,P.z,0,...P.r),{pa:h[u],x:F.x,y:F.y,z:F.z,r:F.r,ux:-Math.sin(F.ph)*Math.cos(F.na),uy:-Math.sin(F.ph)*Math.sin(F.na),uz:Math.cos(F.ph),o:0,i:f}});n.eyes=p;let y=new Map;for(let g of p)y.has(g.pa)||y.set(g.pa,[]),y.get(g.pa).push(g);y.forEach((g,w)=>a(w,g.length,rt.lid,(f,u,_)=>{let A=g[f],E=1-A.o,T=3.6-3.6*E;_.position.set(A.x+A.ux*T,A.y+A.uy*T,A.z+A.uz*T),_.rotation.set(A.r[0],A.r[1],A.r[2]),_.scale.set(1.6,11.6,.6+7.4*E)}));let b=t(l,2,0,16);n.head=b,i(b,-3,0,0,11,12,14,g=>g>.5?rt.navy2:rt.navy),s(b,-6,0,10,12,9,[rt.navy,rt.navy2,rt.navy2],0,-.5),e(b,4,14,18,rt.blk,6,0,-1),e(b,1.2,2,2,rt.star,8.3,0,4,1),e(b,.8,4.4,.8,rt.star,8.3,0,4,1),e(b,.8,.8,4.4,rt.star,8.3,0,4,1);let M=t(b,-1,0,12);n.crown=M,e(M,17,19,3.4,rt.crown3,0,0,0),e(M,16,18,1.4,rt.crown,0,0,2.2);for(let g=0;g<9;g++){let w=g/9*Wt,f=w<.2||w>Wt-.2?22:Math.abs(Math.sin(w/2))>.8?10:15;s(M,Math.cos(w)*7.4,Math.sin(w)*8.4,1.5,f,3,[rt.crown3,rt.crown,rt.crown2,rt.crown2],-Math.sin(w)*.22,Math.cos(w)*.18,!1)}for(let[g,w,f]of[[0,5,rt.gem2],[4.6,3.4,rt.gem],[-4.6,3.4,rt.gem]])e(M,2,2.8,2.8,f,8.4,g,w,1,Math.PI/4,0,0);n.cmat=o(M);for(let g of[1,-1]){let w=t(l,-2,g*20,8);i(w,0,0,0,10,10,8,rt.navy2);for(let f=0;f<4;f++)s(w,-2+f*1.5,g*(4+f*3),4,14+f*4-(f===3?6:0),4.4,[rt.navy2,rt.blue,rt.blue2,rt.violet],-g*(.5+f*.25),-.25,!1)}n.arm=[1,-1].map(g=>{let w=t(l,-2,g*24,6),f=t(w,38,0,0),u=t(f,40,0,0);e(w,38,11,11,rt.dk,19,0,0),e(w,30,6,4,rt.navy2,17,0,5.4),e(f,40,9,9,rt.blk,20,0,0),e(f,24,5,3,rt.navy,22,0,4.6),e(u,10,16,6,rt.dk,4,0,0);let _={sh:w,el:f,hd:u,s:g,curl:.3};return a(u,10,A=>A%2?rt.claw:rt.blk,(A,E,T)=>{let R=A>>1,I=A&1,C=(R-2)*.3+Math.sin(E*.8+R)*.04,P=_.curl*.7+(R===0||R===4?.2:0),F=_.curl*1.2,O=16,z=14,N=(R-2)*3,G=Math.cos(P)*Math.cos(C),H=Math.cos(P)*Math.sin(C),$=-Math.sin(P);if(!I)T.position.set(6+G*O/2,N+H*O/2,$*O/2),T.rotation.set(0,P,C),T.scale.set(O,3,3);else{let K=P+F,V=Math.cos(K)*Math.cos(C),ie=Math.cos(K)*Math.sin(C),ne=-Math.sin(K);T.position.set(6+G*O+V*z/2,N+H*O+ie*z/2,$*O+ne*z/2),T.rotation.set(0,K,C),T.scale.set(z,2.2,2.2)}}),_}),r(n.root,22,(g,w,f,u)=>{if(u.still||u.act==="die")return;if(g<14){let E=Tn(w*.3+g*.31),T=g*2.4;f.x=Math.cos(T)*50*(1+E*.4)-14,f.y=Math.sin(T)*70*(1+E*.4),f.z=4+E*60,f.s=(5+g%3*2)*(1-E)+.4,f.c=g%3?2759242:4860538;return}let _=g-14,A=_*.8+w*.2;f.x=Math.cos(A)*30-10,f.y=Math.sin(A)*50,f.z=30+_*10+Math.sin(w*2+_)*3,f.s=Math.sin(w*3+_*2)>.6?1.6:.4,f.c=15393535}),n.pose=(g,w)=>{let{t:f,tel:u,act:_,die:A}=w,E=n.ev,T=w.fin===0?w.fq:0,R=w.fin===1?w.fq:0,I=A>0?We(A/.85,0,1):0,C=_==="aim"?u:0,P=_==="charge"?1:0,F=_==="nova"?u:0,O=We(1-(f-E.nova)/.4,0,1),z=_==="call"?1:0,N=_==="slam"?u:0,G=We(1-(f-E.slam)/.45,0,1);c.position.z+=Math.sin(f*.8)*2,c.rotation.y+=.12*C+.2*P-.06*F+.1*G,n.body.position.z=124-I*I*70,n.spr=(n.spr||0)+(Math.max(T,R*.9,F*.4,O*.5,G*.3)-(n.spr||0))*w.ez(3),n.flow=(n.flow||0)+(w.wk*.6+P-(n.flow||0))*w.ez(4);let H=K=>1+n.spr*(K/(n.rings.length-1))**2*1.6;n.rings.forEach((K,V)=>{let ie=H(V)/(V?H(V-1):1);K.rotation.y=Math.sin(f*.9-V*.5)*.008+n.flow*.03,K.rotation.x=Math.sin(f*.7-V*.4)*.008,K.scale.set(ie,ie,V?1:1-I*.5)}),n.awake=(n.awake||0)+(Math.max(F,O,z*.8,C*.6,P*.5,G*.5,w.fin===1?1:T*1.1,w.sg*.15)-(n.awake||0))*w.ez(4);for(let K of n.eyes){let V=K.i%2===0||Tn(f*.07+K.i*.37)<.2?1:0,ie=Tn(f*.23+K.i*.61)<.04,ne=A>0?I<K.i/16?V:0:Math.max(V,n.awake*16>K.i+.5?1:0)*(ie&&n.awake<.5?0:1);K.o+=(ne-K.o)*w.ez(ne>K.o?8:12)}n.cmat.userData.flash.value=Math.max(w.hf,.1+T*.6+R*.8+.05*Math.sin(f*2)),n.head.rotation.set(Math.sin(f*.6)*.04,.1*C-.1*F-.08*T+.25*w.sg+.3*I,Math.sin(f*.4)*.06);let $=A>0?We((A-.2)/.6,0,1):0;n.crown.position.set(-1+$*22,0,12-$*$*(140-I*I*70)),n.crown.rotation.set($*1.4+.3*w.sg,$*.6,0);for(let K of n.arm){let V=K.s,ie=12,ne=V*66,ge=176+Math.sin(f*.9+V)*4,se=(pe,Se,B,D)=>{D<=0||(ie=He(ie,pe,D),ne=He(ne,Se,D),ge=He(ge,B,D))};K.curl=.3+.1*Math.sin(f*.7+V),se(-20,V*50,150,C),se(60,V*30,110,P),se(0,V*80,192,F),se(10,V*92,162,O),se(20,V*84,140,z),se(6,V*16,200,N),se(72,V*22,8,G),se(0,V*70,200,T),se(10,V*12,206,R),se(20,V*50,90,w.sg),se(30,V*60,20,I),(P>0||F>0||O>0||z>0)&&(K.curl=.05),(C>0||N>0||R>0)&&(K.curl=He(K.curl,.9,Math.max(C,N,R))),Os(n,K.sh,K.el,38,40,ie,ne,ge,-.5,V*.5,-.3)}}}var np={"Crystal Scurrier":tp,"Gloom Eye":fy,"Banshee Phantasm":dy,"Chitin Horror":py,"Spore Brute":gy,"Flesh Amalgam":xy,"Rusted Ghoul":yy,"Cyber Dread":_y,"Void Weaver":vy,"Nameless King":wy},My=new Set(Object.keys(np));function ip(n){let e=ry("boss:"+n);return e.name=n,(np[n]||tp)(e),e.join(),e.top=e.H,e.seed=Xe(n.length)*Wt,e}var Lf=["spray","slam","sporeSlam","webSpit","slam3","fleshGrasp","fleshBile","ghoulHook","ghoulCleave","missileLock","cyberGrid","threadCut","voidOrb","nova"];function sp(n,e,t,i=0){let s=n.lt===void 0,a=s?0:We(t-n.lt,0,.1);n.lt=t;let r=f=>s?1:1-Math.exp(-a*f),o=n.ev,c=n.s||(n.s={});if(s){for(let f in c)delete c[f];n.dist=0,n.px=e.x,n.py=e.y,n.open=0,n.wide=0,n.flow=0;for(let f of[...Lf,"burst","finEnd","finTel","pop"])o[f]=-9;o.molt=(e.phase||0)>=2?-99:null,o.p1=(e.phase||0)>=1?-99:null,n.prev={act:e.act,fin:e.fin,phase:e.phase||0,buried:!!e.buried,actT:e.actT||0}}let l=Math.hypot(e.x-n.px,e.y-n.py);l<60&&(n.dist+=l),n.px=e.x,n.py=e.y;let h=n.prev;e.act===h.act&&Lf.includes(e.act)&&(e.actT||0)>h.actT+.05&&(o[e.act]=t),e.act!==h.act&&(Lf.includes(h.act)&&(o[h.act]=t),(h.act==="sporeCast"||h.act==="toxicStorm")&&(o.burst=t),h.act==="final"&&(o.finEnd=t,o.slam=t,n.name==="Spore Brute"&&(o.burst=t))),e.fin===1&&h.fin!==1&&(o.finTel=t),(e.phase||0)<2?e.act!=="die"&&(o.molt=null):h.phase<2&&o.molt===null&&(o.molt=t),(e.phase||0)<1?e.act!=="die"&&(o.p1=null):h.phase<1&&o.p1===null&&(o.p1=t),h.buried&&!e.buried&&(o.pop=t),h.act=e.act,h.fin=e.fin,h.phase=e.phase||0,h.buried=!!e.buried,h.actT=e.actT||0;let d=n.root,m=n.inner,x=e.act==="die"?We(e.die||0,0,1):-1,v=e.still?0:t;d.position.set(e.x,e.y,(e.z||0)+i),d.rotation.z=e.face||0,d.scale.setScalar(e.size||1);let S=(f,u,_)=>(c[f]=c[f]===void 0||s?u:c[f]+(u-c[f])*r(_),c[f]),p=e.tel&&e.actT>0&&x<0?We(1-e.actT/e.tel.dur,0,1):0,y=x<0&&e.act==="final"?e.fin||0:-1,b={t,dt:a,first:s,ez:r,tel:p,act:x<0?e.act:"die",die:x,fin:y,fq:y===0?We(1-e.actT/2.2,0,1):y===1?We(1-e.actT/.9,0,1):0,wk:S("wk",x<0&&(e.moving||a>0&&l/a>25)?1:0,8),ph:n.dist/n.stride*Wt,ht:S("ht",x<0&&(e.flash>0||e.recoil>0)?1:0,30),sg:S("sg",x<0&&e.stag>0?1:0,8),hf:x>=0?x<.28?.5+.3*Math.sin(t*40):0:e.flash>0?Math.min(.9,e.flash*4):0};for(let f of n.vmats)f.userData.flash.value=b.hf;let M=Math.sin(v*2.1+(n.seed||0));if(m.position.set(0,0,0),m.rotation.set(0,0,0),m.scale.set(1-.01*M,1-.01*M,1+.02*M),m.rotation.y-=.1*b.ht,m.position.x-=2.5*b.ht,m.rotation.x+=Math.sin(t*16)*.08*b.sg,m.position.z-=3*b.sg,e.act==="rise"&&x<0){let f=We(1-e.actT/.95,0,1);m.position.z-=(1-f)*n.H*1.05,m.position.x+=Math.sin(t*40)*1.4*(1-f)}if(e.buried&&e.act==="burrow"){let f=We(1-e.actT/1.1,0,1);m.position.z-=f*f*n.H*1.1,m.position.y+=Math.sin(t*35)*1.2}let g=(t-o.pop)/.4;if(g>=0&&g<1&&(m.position.z-=Math.pow(1-g,2)*n.H*.75-Math.sin(g*Math.PI)*6),y>=0){let f=b.fq*(y?1:.6);m.position.x+=Math.sin(t*31)*.7*f,m.position.y+=Math.cos(t*27)*.7*f,m.scale.multiplyScalar(1+.05*b.fq*(y?1:.7))}x>=0&&x<.28&&(m.position.x+=Math.sin(t*47)*1.5,m.position.y+=Math.cos(t*41)*1.5),n.pose(e,b);let w=!(e.buried&&e.act!=="burrow");if(d.visible=w,w&&n.pm){let f=0,u=n.pm;for(let _ of n.pieces){si.identity();for(let A=_.pa;A&&A!==m;A=A.parent)A.updateMatrix(),si.premultiply(A.matrix);for(let A=0;A<_.n;A++)yi.position.set(0,0,0),yi.rotation.set(0,0,0),yi.scale.set(1,1,1),_.f(A,v,yi,e),yi.updateMatrix(),Li.multiplyMatrices(si,yi.matrix),u.setMatrixAt(f++,Li)}u.instanceMatrix.needsUpdate=!0}if(w)for(let f of n.live)f(e,v);return e.ghost?.35:e.down?.4:x>.7?Math.max(.05,1-(x-.7)/.3):1}var Ff=40*Math.PI/180,Ni=Math.sin(Ff),zs=Math.cos(Ff),uo=Math.SQRT1_2,Un=[uo,-uo],Yt=[-uo,-uo],Sy=-Math.PI/4,Ay=n=>n/Math.sqrt(Ni);function xp(n,e,t,i,s,a=4e3){let r=2*s/t,o=2*s/i,c=Un[0]*n+Un[1]*e,l=Yt[0]*n+Yt[1]*e;return[r*Un[0],r*Un[1],0,-r*c,o*Yt[0]*Ni,o*Yt[1]*Ni,o*zs,-o*Ni*l,Yt[0]*zs/a,Yt[1]*zs/a,-Ni/a,-zs*l/a,0,0,0,1]}function Ey(n,e,t,i,s,a,r,o){let c=n-i,l=e-s;return{x:a/2+o*(c*Un[0]+l*Un[1]),y:r/2-o*((c*Yt[0]+l*Yt[1])*Ni+t*zs)}}function Ty(n,e,t,i,s,a,r,o=0){let c=(n-s/2)/r,l=(a/2-e)/r,h=(l-o*zs)/Ni;return{x:t+c*Un[0]+h*Yt[0],y:i+c*Un[1]+h*Yt[1]}}function kf(n,e,t,i){return((n-t)*Yt[0]+(e-i)*Yt[1])*zs}function Ry(n,e,t){return(n/(2*t)+e/(2*t)/Ni)*uo}function Of(n,e,t,i,s,a,r,o=60){let c=n-t,l=e-i,h=c*Un[0]+l*Un[1],d=(c*Yt[0]+l*Yt[1])*Ni;return Math.abs(h)<s/(2*r)+o&&d>-a/(2*r)-o-120&&d<a/(2*r)+o}var yp=[Yt[0]*Ni,Yt[1]*Ni,zs],_p=30*Math.PI/180,gs=10,Cy=new Zt({color:16765530,transparent:!1,opacity:.34,depthWrite:!1,depthFunc:Ua,blending:di,blendEquation:An,blendSrc:ei,blendDst:Ai,blendSrcAlpha:ui,blendDstAlpha:Xn});function Iy(n){let e=Math.sin(n.th),t=Math.cos(n.th),i=n.roll||0,s=Math.cos(i),a=Math.sin(i),r=[Un[0],Un[1],0],o=[Yt[0]*e,Yt[1]*e,t];return n.R=[r[0]*s+o[0]*a,r[1]*s+o[1]*a,o[2]*a],n.U=[o[0]*s-r[0]*a,o[1]*s-r[1]*a,o[2]*s],n.F=[Yt[0]*t,Yt[1]*t,-e],n.V=o,n.R0=r,n.D=n.persp?n.H/(2*n.s*Math.tan((n.fov||_p)/2)):0,n.far=n.D+6e3,n.persp&&(n.Fh=[Yt[0],Yt[1],0],n.E=[n.cx-n.D*n.F[0],n.cy-n.D*n.F[1],-n.D*n.F[2]],n.Dw=n.D*t,n.fx=n.s*n.Dw,n.fy=n.fx*t,n.tn=e/t,n.cr=s,n.sr=a),n}var Uf=(n,e,t,i)=>n[0]*e+n[1]*t+n[2]*i;function zf(n,e=4e3){let{R:t,U:i,F:s,cx:a,cy:r}=n,o=t[0]*a+t[1]*r,c=i[0]*a+i[1]*r,l=s[0]*a+s[1]*r;if(!n.persp){let R=2*n.s/n.W,I=2*n.s/n.H;return[R*t[0],R*t[1],R*t[2],-R*o,I*i[0],I*i[1],I*i[2],-I*c,s[0]/e,s[1]/e,s[2]/e,-l/e,0,0,0,1]}let{R0:h,Fh:d,E:m,fx:x,fy:v,tn:S,cr:p,sr:y}=n,b=gs,M=n.far,g=(M+b)/(M-b),w=-2*M*b/(M-b),f=d[0]*m[0]+d[1]*m[1],u=[x*h[0],x*h[1],0,-x*(h[0]*m[0]+h[1]*m[1])],_=[v*S*d[0],v*S*d[1],v,-v*(m[2]+S*f)],A=[d[0],d[1],0,-f],E=2/n.W,T=2/n.H;return[...[0,1,2,3].map(R=>E*(p*u[R]+y*_[R])),...[0,1,2,3].map(R=>T*(p*_[R]-y*u[R])),g*A[0],g*A[1],0,g*A[3]+w,...A]}function Bf(n,e,t,i=0){return n.persp?n.Fh[0]*(e-n.cx)+n.Fh[1]*(t-n.cy):Uf(n.F,e-n.cx,t-n.cy,i)}function cr(n,e,t,i=0){if(n.persp){let{R0:c,Fh:l,E:h}=n,d=e-h[0],m=t-h[1],x=l[0]*d+l[1]*m,v=Math.max(x,gs),S=n.fx*(c[0]*d+c[1]*m)/v,p=n.fy*((i-h[2])/v+n.tn);return{x:n.W/2+n.cr*S+n.sr*p,y:n.H/2-(n.cr*p-n.sr*S),k:n.fx/v,w:x}}let s=e-n.cx,a=t-n.cy,r=Uf(n.R,s,a,i),o=Uf(n.U,s,a,i);return{x:n.W/2+n.s*r,y:n.H/2-n.s*o,k:n.s,w:1}}function kl(n,e,t,i=0){let s=(e-n.W/2)/n.s,a=(n.H/2-t)/n.s,{R:r,U:o,F:c}=n;if(!n.persp){let M=[n.cx+s*r[0]+a*o[0],n.cy+s*r[1]+a*o[1],s*r[2]+a*o[2]],g=(i-M[2])/c[2];return{x:M[0]+g*c[0],y:M[1]+g*c[1]}}let{R0:l,Fh:h,E:d,cr:m,sr:x}=n,v=e-n.W/2,S=n.H/2-t,p=(m*v-x*S)/n.fx,y=(x*v+m*S)/n.fy-n.tn,b=y<-1e-4?(i-d[2])/y:n.far;return{x:d[0]+b*(h[0]+p*l[0]),y:d[1]+b*(h[1]+p*l[1])}}function Gf(n,e,t,i=60){let s=cr(n,e,t,0);if(n.persp&&s.w<gs)return!1;let a=s.k*i;return s.x>-a&&s.x<n.W+a&&s.y>-a&&s.y<n.H+a+120*s.k}function Vf(n,e=0){return[[0,0],[n.W,0],[n.W,n.H],[0,n.H]].map(([t,i])=>kl(n,t,i,e))}function Ly(n){let e=Vf(n),t=0;for(let i=0;i<4;i++){let s=e[i],a=e[(i+1)%4];t+=s.x*a.y-a.x*s.y}return Math.abs(t)/2}function Py(n,e=2600){let t=0;for(let i of Vf(n))t=Math.max(t,Math.abs(i.x-n.cx),Math.abs(i.y-n.cy));return Math.min(e,t)}var pn={skin:1578e4,hair:3811872,hat:7034176,band:3812384,coat:13808774,coatD:12098156,shirt:3752014,tie:9054762,legs:4866616,shoe:2106156,eye:1844272,gun:2763828},Dy=.28;function Ny(n,e=1){let{w:t,h:i,front:s,side:a,back:r,cx:o,sx:c,top:l,k:h}=n,d=(w,f,u)=>f>=0&&u>=0&&f<t&&u<i&&w[(u*t+f)*4+3]>100,m=(w,f,u)=>{let _=(u*t+f)*4;return w[_]<<16|w[_+1]<<8|w[_+2]},x=Math.ceil(t/e),v=Math.ceil(i/e),S=new Uint8Array(x*x*v),p=(w,f,u)=>S[(u*x+f)*x+w],y=w=>w*e+(e>>1);for(let w=0;w<v;w++)for(let f=0;f<x;f++)if(d(s,y(f),y(w)))for(let u=0;u<x;u++)d(a,y(u),y(w))&&(S[(w*x+u)*x+f]=1);let b=[],M=[],g=e*h;for(let w=0;w<v;w++)for(let f=0;f<x;f++)for(let u=0;u<x;u++){if(!p(u,f,w))continue;let _=f+1>=x||!p(u,f+1,w),A=f===0||!p(u,f-1,w),E=u===0||u+1>=x||!p(u-1,f,w)||!p(u+1,f,w),T=w===0||!p(u,f,w-1),R=w+1>=v||!p(u,f,w+1);if(!_&&!A&&!E&&!T&&!R)continue;let I=y(u),C=y(w),P=y(f),F=Math.round(2*o-I-1),O;_?O=m(s,I,C):A?O=d(r,F,C)?m(r,F,C):m(s,I,C):E&&!T&&P>=c-(n.face||0)?O=m(s,I,C):O=m(a,P,C),b.push((P-c)*h,(I-o)*h,(l-C)*h,O),M.push((_?1:0)|(A?2:0)|(u+1>=x||!p(u+1,f,w)?4:0)|(u===0||!p(u-1,f,w)?8:0)|(T?16:0)|(R?32:0))}return{list:b,size:g,seen:M}}function Hf(n){let{w:e,h:t,front:i,ax:s,ay:a,k:r,z0:o}=n,c=[];for(let l=0;l<t;l++)for(let h=0;h<e;h++){let d=(l*e+h)*4;if(i[d+3]<=100)continue;let m=i[d]<<16|i[d+1]<<8|i[d+2];for(let x=-1;x<=1;x++)c.push((h-s)*r,x*r,o-(l-a)*r,m)}return{list:c,size:r}}var Uy=.55,vp=-.3,Wf=n=>{let e=new Zt({color:n});return e.onBeforeCompile=t=>Us(e,t),e};function Fy(){let n=new kt({color:16777215}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{Us(n,t),t.uniforms.uFlash=e,t.fragmentShader=`uniform float uFlash;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*`+Uy.toFixed(2)+"+vec3(uFlash);")},n}var Xf=Hi(1,1,1);function lr(n,e){let t=e.list.length/4,i=Fy(),s=new On(Xf,i,Math.max(1,t)),a=new Ft,r=new ze;for(let o=0;o<t;o++){let c=o*4;a.position.set(e.list[c],e.list[c+1],e.list[c+2]),a.scale.setScalar(e.size),a.updateMatrix(),s.setMatrixAt(o,a.matrix),r.setHex(e.list[c+3]),s.setColorAt(o,r)}return s.count=t,s.castShadow=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),n&&((n.vmats||(n.vmats=[])).push(i),(n.vmeshes||(n.vmeshes=[])).push(s)),s}var Gs=new WeakMap,Dl=(n,e)=>{let t=Gs.get(n);return t||(t=Ny(n,e),Gs.set(n,t)),t};function bp(n){let e=new kt({color:n});return e.emissive.setHex(n).multiplyScalar(Dy),e.userData.base=e.emissive.clone(),e.onBeforeCompile=t=>Us(e,t),e}function hr(){let n=new Map,e=[],t=new Map,i=d=>(n.has(d)||n.set(d,bp(d)),n.get(d)),s=d=>(t.has(d)||t.set(d,Wf(d)),t.get(d)),a=(d,m,x,v,S,p,y,b,M)=>{let g=Hi(m,x,v);e.push(g);let w=new lt(g,M?s(S):i(S));return w.position.set(p,y,b),w.castShadow=!M,d.add(w),w},r=new Qe,o=new Qe,c=new Qe;r.add(o),o.position.z=24,o.add(c),c.position.z=-24;let h={root:r,body:o,inner:c,part:a,limb:(d,m,x)=>{let v=new Qe;return v.position.set(d,m,x),c.add(v),v},mats:n,lean:0,wpn:null,wpnG:null,dispose(){e.forEach(d=>d.dispose()),n.forEach(d=>d.dispose()),t.forEach(d=>d.dispose()),(h.vmeshes||[]).forEach(d=>{d.material.dispose(),d.dispose()})}};return h}var ms=6965802,ho=4861984,Pi=11055288,ar=2763828,ap=14262826,ky={knife:[[1.4,1,8,Pi,1,0,-19.5],[2,2,3,ho,1,0,-15.5]],cane:[[1.6,1.6,16,2105900,1,0,-22],[3,3,2,ap,1,0,-14.5]],baton:[[2,2,12,2105900,1,0,-20]],pin:[[3,3,11,13148272,1,0,-20.5],[1.4,1.4,3,ms,1,0,-14],[1.4,1.4,3,ms,1,0,-27.5]],wrench:[[2,1.4,12,Pi,1,0,-20],[2,5,3,Pi,1,0,-27]],hook:[[1.6,1.6,14,5593696,1,0,-21],[1.6,4,1.6,5593696,1,1.6,-28]],torch:[[3,3,8,ar,1,0,-18],[3.4,3.4,1.2,16774848,1,0,-22.6,1]],money:[[6,6,6,9075264,1,0,-19],[2,2,2,5917224,1,0,-15.4]],gavel:[[1.6,1.6,10,ms,1,0,-19],[3,7,3,ho,1,0,-25]],bat:[[2.4,2.4,12,13146720,1,0,-20],[3.4,3.4,7,13146720,1,0,-28.5]],shovel:[[1.6,1.6,16,ms,1,0,-22],[1,6,7,Pi,1,0,-32.5]],cleaver:[[1.8,1.8,5,ho,1,0,-16],[1.2,8,10,Pi,1,2.5,-23]],axe:[[2,2,16,11542560,1,0,-22],[1.2,8,6,Pi,1,3,-28]],pistol:[[3,2.4,9,ar,1.2,0,-19],[4,2.4,2.6,ar,3.4,0,-15.2]],wind:[[5.4,5.4,4.4,"wc",0,0,-14.4,1]],camera:[[5,4,4,ar,1.5,0,-17],[1.5,2.5,2.5,7329535,4.2,0,-17,1]],tommy:[[3,2.4,13,ar,1.2,0,-21],[4,4,4,ar,1.2,0,-19],[2,2,3,ms,1.2,0,-14.5]],blaster:[[3.4,3,10,6975608,1.2,0,-19.5],[3,3,2,"wc",1.2,0,-25.5,1]],candle:[[2.4,2.4,6,15261904,1,0,-17],[1.6,1.6,2.4,"wc",1,0,-21.4,1]],book:[[6,2,8,"wc",2,0,-16],[6.2,1,7.4,15261904,2,1.2,-16]],flask:[[4,4,5,"wc",1.5,0,-17.5,1],[1.6,1.6,2.4,14210248,1.5,0,-14.6]],orb:[[5,5,5,"wc",1.5,0,-17.5,1]],sword:[[2.4,1.2,18,"wc",1,0,-23],[2,6,1.4,ho,1,0,-14.6]],scythe:[[1.6,1.6,20,ho,1,0,-24],[1,10,2,Pi,1,4,-34]],hammer:[[1.8,1.8,14,ms,1,0,-20],[6,9,6,8026752,1,0,-27]],trident:[[1.6,1.6,20,4885152,1,0,-24],[1,1,5,Pi,1,0,-36],[1,1,4,Pi,1,2.5,-35],[1,1,4,Pi,1,-2.5,-35]],staff:[[2,2,22,ms,1,0,-25],[3.4,3.4,3.4,"wc",1,0,-37.5,1]],bow:[[1.2,1.6,22,ms,2.5,0,-15],[1,1,22,15261904,1,0,-15]],spear:[[1.6,1.6,24,ms,1,0,-26],[2,2,4,Pi,1,0,-40]],censer:[[1,1,6,9079434,1,0,-17],[4,4,4,ap,1,0,-22]],herb:[[2,2,8,4160058,1,0,-18],[4,4,3,7323466,1,0,-23]],cards:[[3,1,4,15657696,2,0,-16],[3,1,4,10491928,2.4,1,-16.4]],medkit:[[6,3,5,15657696,1,0,-17],[1,1.2,3,13117480,2.6,0,-17]],shield:[[2,12,14,"wc",2.6,0,-10]]},Oy={wind:7334143,blaster:3852378,candle:10506456,book:5913210,flask:3852378,orb:10506456,sword:5913226,staff:7332e3,shield:6976648};function zy(n,e){if(n.offA===e||(n.offA=e,n.alpha=void 0,n.offG&&(n.offG.parent.remove(n.offG),n.offG.traverse(s=>{s.isInstancedMesh&&(s.material.dispose(),s.dispose())}),n.offG=null),!e||!n.armL))return;let t=new Qe;(n.wpn==="shield"?n.armR:n.armL).add(t),n.offG=t;let i=Gs.get(e);i||(i=Hf(e),Gs.set(e,i)),t.add(lr(null,i))}function Nl(n,e,t,i){if(n.wpn===e&&n.wpnC===t&&n.wpnA===i)return;if(n.wpn=e,n.wpnC=t,n.wpnA=i,n.alpha=void 0,n.wpnG&&(n.wpnG.parent.remove(n.wpnG),n.wpnG.traverse(o=>{o.isMesh&&o.geometry!==Xf&&o.geometry.dispose(),o.isInstancedMesh&&(o.material.dispose(),o.dispose())})),n.wpnG=null,i){let o=new Qe;(e==="shield"?n.armL:n.armR).add(o),n.wpnG=o,e==="shield"&&(o.rotation.z=Math.PI/2,o.position.set(3,2,4));let c=Gs.get(i);c||(c=Hf(i),Gs.set(i,c));let l=lr(null,c);o.add(l),n.wpnMat=l.material;return}let s=ky[e];if(!s)return;let a=new Qe;(e==="shield"?n.armL:n.armR).add(a),n.wpnG=a;let r=t||Oy[e]||11055288;for(let o of s){let c=Hi(o[0],o[1],o[2]),l=o[3]==="wc"?r:o[3],h=new lt(c,o[7]?Wf(l):bp(l));h.position.set(o[4],o[5],o[6]),h.castShadow=!o[7],o[7]||n.mats.set("w"+n.mats.size,h.material),a.add(h)}}function By(n){let e=hr(),{part:t,limb:i,inner:s}=e;e.legL=i(0,3.6,14),e.legR=i(0,-3.6,14);for(let o of[e.legL,e.legR])t(o,5.5,5,12,pn.legs,0,0,-6),t(o,8,6,3,pn.shoe,1.2,0,-12.5);t(s,10,14,7,pn.coatD,0,0,11.5),t(s,10,14,15,pn.coat,0,0,22.5),t(s,1,5,11,pn.shirt,5.2,0,23),t(s,1.2,1.8,8,pn.tie,5.6,0,22.5),t(s,10.6,14.6,1.6,pn.band,0,0,16),e.armL=i(0,9,29),e.armR=i(0,-9,29);for(let o of[e.armL,e.armR])t(o,4.6,4.6,13,pn.coat,0,0,-6.5),t(o,4,4,3,pn.skin,0,0,-14.3);let a=e.head=i(0,0,30.5);if(n&&n.head)return a.position.z=29.5,e.headTilt=vp,a.add(lr(e,Dl(n.head))),Nl(e,"pistol"),e;t(a,14,14,13,pn.skin,0,0,6.5),t(a,6,14.4,6,pn.hair,-4.4,0,8),t(a,14.4,14.4,2,pn.hair,-.2,0,12.4),t(a,1,2.4,2.8,pn.eye,7.1,3.2,6.8),t(a,1,2.4,2.8,pn.eye,7.1,-3.2,6.8),t(a,1,3.2,.8,pn.hair,7.1,3.2,8.9),t(a,1,3.2,.8,pn.hair,7.1,-3.2,8.9),t(a,1,7,2.2,13146232,7.1,0,2.2),t(a,1,3,1,9062970,7.2,0,3.4);let r=new Qe;return r.position.set(-1.5,0,14),r.rotation.y=-.18,a.add(r),t(r,17,17,1.6,pn.hat,0,0,0),t(r,11.6,11.6,6,pn.hat,0,0,3.6),t(r,12,12,1.6,pn.band,0,0,1.4),t(r,11.6,4,1.4,5916210,0,0,6.6),Nl(e,"pistol"),e}function Gy(){let n=new Qe,e={root:n,form:1,frames:new Map,vmats:[],vmeshes:[],dispose(){e.vmeshes.forEach(t=>{t.material.dispose(),t.dispose()})}};return e}function Vy(n,e){let t=n.frames.get(e);return t||(t=lr(n,Dl(e,e.step||2)),n.root.add(t),n.frames.set(e,t)),t}function Hy(){return wp({w:"claws"},"Wolf Form",{})}var Di=n=>n?parseInt(String(n).replace("#","").slice(0,6),16):0;function wp(n,e,t){let i=hr(),s=V0[e]||Tf[e]||X0[e],a=s&&G0(i,e+(t&&t.head?"":"-")),{part:r,limb:o,inner:c}=i,l=Di(n.s)||1578e4,h=Di(n.h)||3811872,d=Di(n.t)||5592422,m=Di(n.t2)||14540253,x=Di(n.b)||3752014,v=Di(n.f)||2106156,S=Di(n.hc)||3355443,p=Di(n.mc),y=Di(n.wc),b=n.o||"shirt",M=b==="robe"||b==="dress",g=b==="coat";i.legL=o(0,3.6,13),i.legR=o(0,-3.6,13);for(let u of[i.legL,i.legR])r(u,5.5,5,11,M?d:x,0,0,-5.5),r(u,7.5,6,2.6,v,1,0,-11.7);if(!s){if(M?r(c,10,14,9,d,0,0,8.5):g&&r(c,10,14,6,d,0,0,11),r(c,10,13.5,16,d,0,0,21),b==="ribs")for(let u=0;u<4;u++)r(c,1,10,1.4,m,5.3,0,16+u*3.2);else b==="hivis"?(r(c,10.4,13.9,2,m,0,0,19),r(c,10.4,13.9,2,m,0,0,24),r(c,10.4,2,10,m,0,4,22),r(c,10.4,2,10,m,0,-4,22)):b==="falcon"?(r(c,1,9,7,m,5.3,0,23),r(c,1,3,3,15788248,5.6,0,25)):b==="suit"?(r(c,1,4,12,15657696,5.3,0,22),r(c,1.2,1.6,8,m,5.7,0,22.5)):b==="hoodie"?(r(c,1,8,4,m,5.3,0,17),r(c,6,15,4,d,-3,0,29.5)):b==="stripe2"?(r(c,10.4,13.9,2,m,0,0,20),r(c,10.4,13.9,2,m,0,0,24)):b==="vest"||b==="open"||g||M||b==="belt"||b==="sash"?r(c,1,4.5,13,m,5.3,0,21.5):r(c,1,8,4,m,5.3,0,25);r(c,10.6,14.1,1.6,b==="belt"||b==="sash"?m:2761760,0,0,14.5),n.cp&&r(c,1.6,13,17,Di(n.cp),-5.8,0,20)}i.armL=o(0,8.8,28),i.armR=o(0,-8.8,28);let w=n.w==="fist"&&y;for(let u of[i.armL,i.armR])r(u,4.4,4.4,12,d,0,0,-6),r(u,4,4,3,w?y:l,0,0,-13.4);let f=i.head=o(0,0,29.5);if(t&&t.head)i.chibi=1,i.headTilt=vp,s||f.add(lr(i,Dl(t.head)));else{let u=n.hs==="bald",_=n.m==="void";r(f,13.5,13.5,12.5,_?l||1381918:l,0,0,6.2);let A=n.hat==="hood"||n.hat==="helm"||n.hat==="riot"||n.hat==="falcon"||n.hat==="fire";!u&&!A&&(r(f,13.9,13.9,2.2,h,-.2,0,12),r(f,5,13.9,7,h,-4.4,0,7.5),(n.hs==="long"||n.hs==="pony"||n.hs==="bun"||n.hs==="bob")&&r(f,4,n.hs==="bob"?14:9,n.hs==="long"?11:8,h,-7.6,0,n.hs==="long"?2:3.5));let E=R=>{r(f,1,2.2,2.6,R,6.85,3,7),r(f,1,2.2,2.6,R,6.85,-3,7)};if(n.m==="skull"){r(f,1,3.2,3.2,1381918,6.85,3,6.8),r(f,1,3.2,3.2,1381918,6.85,-3,6.8),r(f,1,1.6,1.6,1381918,6.85,0,3.6);for(let R=-1;R<=1;R++)r(f,1,1.4,1.6,2763314,6.85,R*2.6,1.2)}else if(n.m==="void"){let R=p||m||10506456;r(f,1,2.6,1.8,R,6.85,3,7,1),r(f,1,2.6,1.8,R,6.85,-3,7,1)}else n.m==="goggles"?(r(f,1.6,13.8,3.2,2763314,6.4,0,7.4),r(f,1.2,3.4,2.4,p||7329535,7.2,3,7.4,1),r(f,1.2,3.4,2.4,p||7329535,7.2,-3,7.4,1)):n.m==="glasses"?(E(1844272),r(f,1.2,11,1,2763314,7.1,0,8.4),r(f,1.2,3.2,3,10146024,7.2,3,7,1),r(f,1.2,3.2,3,10146024,7.2,-3,7,1)):n.m==="shade"?r(f,1.4,12,2.6,1052692,7,0,7.2):n.m==="falcon"?(r(f,1.4,12,3,1381918,7,0,7.4),r(f,1.2,2.2,2.6,p||7334143,7.6,2.6,7.4,1),r(f,1.2,2.2,2.6,p||7334143,7.6,-2.6,7.4,1),r(f,1.2,2,2,p||7334143,7.6,0,6,1)):n.m==="domino"?(r(f,1.2,11,2.6,p||2105900,7,0,7.2),E(15657696)):E(1844272);n.m==="bandana"&&r(f,1.2,13.8,4,p||2105900,6.6,0,2.6);let T=n.hat;if(T==="hood")r(f,15,15.5,4,S,-1,0,13.6),r(f,6,15.5,13,S,-5.4,0,6.4),r(f,9,2,11,S,1.8,7.3,6.2),r(f,9,2,11,S,1.8,-7.3,6.2);else if(T==="helm"||T==="riot")r(f,14.8,14.8,8,S,-.4,0,10.4),r(f,2,14.8,2,S,7,0,7),T==="riot"&&r(f,1,12,5,6976648,7.6,0,5.4);else if(T==="fire")r(f,15,15,5,S,-.4,0,14.6),r(f,4,16.4,1.6,S,-8,0,12.4),r(f,17,17,1.4,S,-.4,0,12.2),r(f,1,5,4,15251498,7.6,0,15);else if(T==="falcon")r(f,14.8,14.8,9,S,-.4,0,10.6),r(f,6,2,9,15657696,-3,7.8,15),r(f,6,2,9,15657696,-3,-7.8,15),r(f,4,2,5,15657696,-6.5,8.4,20),r(f,4,2,5,15657696,-6.5,-8.4,20);else if(T==="horn")r(f,3,3,6,S,0,5.6,15),r(f,3,3,6,S,0,-5.6,15),r(f,2.2,2.2,4,S,1.5,6.5,19.5),r(f,2.2,2.2,4,S,1.5,-6.5,19.5);else if(T==="antler")for(let R of[1,-1])r(f,2,2,7,S,-1,R*5,16),r(f,2,4,2,S,-1,R*7,19),r(f,2,2,5,S,-1,R*8.5,21.5),r(f,2,2,4,S,1.6,R*4.8,20);else T==="band"?r(f,14.2,14.2,2,S,0,0,10.6):T==="fedora"||T==="bowler"||T==="top"?(r(f,17,17,1.6,S,-1,0,13.2),r(f,11.6,11.6,T==="top"?10:6,S,-1,0,T==="top"?18.8:16.8),n.hb&&r(f,12,12,1.6,Di(n.hb),-1,0,14.8)):T&&(r(f,14.6,14.6,4,S,-.5,0,14),(T==="cap"||T==="police"||T==="flat")&&r(f,6,12,1.2,S,6,0,12.4))}return s?(a.own(n.w,n.wv||n.w,n.w==="fist"?"fists":n.w),s(i,a),t&&t.head&&!i.ownHead&&a.hull(f,Dl(t.head),i.eyeCols),i.join(),i):(rp[e]&&rp[e](i,(u,..._)=>u===i.head&&i.chibi?null:r(u,..._),{S:l,T1:d,T2:m,HC:S,MC:p,WC:y}),Nl(i,n.w,y),i)}var rp={Patriot:(n,e,t)=>{e(n.inner,4,15,3,12066346,1,0,29.6),e(n.inner,1.4,6,3,14166570,5.4,0,27)},Cyborg:(n,e)=>{e(n.armR,5,5,6,10134702,0,0,-3),e(n.armL,5,5,6,10134702,0,0,-3),e(n.inner,1,4,4,7329535,5.4,0,24,1),e(n.head,1,2.6,2.6,16728128,7.1,-3,7.4,1)},Guardian:(n,e,t)=>{e(n.head,2,2,5,t.T2,-1,0,18.5),e(n.inner,4,16,3,t.T2,0,0,29.6)},Ranger:(n,e)=>{e(n.inner,3,4,13,6965802,-6.4,-3,24);for(let t=0;t<3;t++)e(n.inner,1,1,3,15261904,-6.4,-4.4+t*1.4,32)},Inventor:(n,e)=>{e(n.inner,4,10,10,6965802,-7,0,23),e(n.inner,2,2,6,10134702,-8,3,31)},Firefighter:(n,e)=>{e(n.inner,3,8,11,12103840,-6.6,0,23)},Exorcist:(n,e)=>{e(n.inner,1,1.6,8,15255900,5.5,0,23),e(n.inner,1,5,1.6,15255900,5.5,0,25)},Beastmaster:(n,e)=>{e(n.inner,6,15.5,3,9071178,0,0,29.5)},Sage:(n,e)=>{e(n.head,1.6,9,5,12105904,7,0,2)},Chronomancer:(n,e)=>{e(n.inner,1,4.4,4.4,15255900,5.5,0,25),e(n.inner,1.2,.6,1.8,2105900,5.8,0,25.6)},"Gravity Mage":(n,e)=>{e(n.inner,3,3,3,10506456,0,10,36,1),e(n.inner,3,3,3,10506456,0,-10,34,1)},Pyromancer:(n,e)=>{e(n.armL,3,3,3,16747050,0,0,-16.4,1),e(n.armR,3,3,3,16747050,0,0,-16.4,1)},Phantom:(n,e)=>{e(n.inner,1,6,6,7332e3,5.4,0,23,1)},Voidwalker:(n,e)=>{e(n.inner,1,6,6,6965976,5.4,0,23,1)},Illusionist:(n,e)=>{e(n.inner,1,1.6,3,10491928,5.7,0,27)},Gunslinger:(n,e)=>{for(let t of[-1,1])for(let i=0;i<5;i++)e(n.inner,1.2,2.2,2.2,3810840,5.2,t*(3.6-i*1.8),25.5-i*2.4),e(n.inner,1.3,1,1,13145642,5.8,t*(3.6-i*1.8),25.5-i*2.4);e(n.head,1.4,3,6,8010416,-6.4,1.5,8)}},Tl=2760986,op=62,cp=n=>[[18,9,4,3811868,0,-23,0],[18,9,4,3811868,0,23,0],[6,6,60,5914664,0,-23,2],[6,6,60,5914664,0,23,2],[6.4,2,60,8018490,0,-25.2,2],[6.4,2,60,8018490,0,20.8,2],[7,7,4,4876874,0,-23,7],[7,7,4,4876874,0,23,10],[3,3,14,5914664,6,-23,4],[3,3,14,5914664,6,23,4],[3,3,14,5914664,-6,-23,4],[3,3,14,5914664,-6,23,4],[8,60,6,6965806,0,0,61],[20,62,3,9069632,0,0,67],[12,62,3,4863008,0,0,70],[3,3,9,2760986,0,0,54,"swing"],[9,9,4,"bellDk",0,0,51,"swing",n],[13,13,5,"bell",0,0,46,"swing",n],[16,12,12,"bell",0,0,34,"swing",n],[12,16,12,"bell",0,0,34,"swing",n],[20,14,7,"bell",0,0,27,"swing",n],[14,20,7,"bell",0,0,27,"swing",n],[26,18,4,"bellDk",0,0,23,"swing",n],[18,26,4,"bellDk",0,0,23,"swing",n],[16.6,3,18,"bellLt",0,-3,29,"swing",n],[3,16.6,18,"bellLt",3,0,29,"swing",n],[5,5,7,2760986,0,0,17,"swing"]],Rl=[-8,12],Mp=(n,e,t,i,s,a)=>[[17,27,2,e,0,0,0],[16,26,10,n,0,0,2],[.6,26,.8,e,8.1,0,6],[.6,26,.8,e,8.1,0,9],[17,3,12.4,t,0,-11.6,0],[17,3,12.4,t,0,11.6,0],[16.6,26.6,1.2,t,0,0,11],[14,24,.6,16771232,0,0,11.8,0,1],[16,26,4,n,0,0,12,"lid"],[12,26,2.4,n,0,0,16,"lid"],[7,26,1.6,n,0,0,18.4,"lid"],[16.4,3,4.2,t,0,-11.6,12,"lid"],[12.4,3,2.6,t,0,-11.6,16,"lid"],[7.4,3,1.8,t,0,-11.6,18.4,"lid"],[16.4,3,4.2,t,0,11.6,12,"lid"],[12.4,3,2.6,t,0,11.6,16,"lid"],[7.4,3,1.8,t,0,11.6,18.4,"lid"],[1,26.4,1.2,i,8.2,0,12,"lid"]],Wy=[...Mp("cb","cd","ct","ch"),[1.2,6,6,"ct",8.4,0,5],[1,3.4,3.4,"cg",9,0,6.3,0,1]],Xy=[...Mp(3807818,1969192,15777856,16774320),[1.6,7,7,15261904,8.4,0,4],[1,1.6,1.6,16719920,9.3,-1.6,7.4,0,1],[1,1.6,1.6,16719920,9.3,1.6,7.4,0,1],[1,3,1,3813424,9.3,0,5],...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,8]),...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,3.6]),[3,3,6,15260864,-2,-15,14,"lid"],[3,3,6,15260864,-2,15,14,"lid"],[2.2,2.2,4,14208176,-3,-16.4,19,"lid"],[2.2,2.2,4,14208176,-3,16.4,19,"lid"],[3,6,2,15777856,0,0,20,"lid",1]],jy={chest:Wy,chestS:Xy,sheep:[[4,3,6,Tl,-7,4,0,"walk"],[4,3,6,Tl,-7,-4,0,"walk2"],[4,3,6,Tl,7,4,0,"walk2"],[4,3,6,Tl,7,-4,0,"walk"],[22,13,11,15789280,0,0,6],[16,11,3,14867660,-2,0,17],[9,9,8,15789280,12,0,11],[1,2,2,1709606,16.6,2.4,15],[1,2,2,1709606,16.6,-2.4,15],[3,2,4,14209216,10,5.5,15],[3,2,4,14209216,10,-5.5,15]],hound:[[3,3,7,5913120,-7,3,0,"walk"],[3,3,7,5913120,-7,-3,0,"walk2"],[3,3,7,5913120,7,3,0,"walk2"],[3,3,7,5913120,7,-3,0,"walk"],[22,9,9,9070656,0,0,6],[9,8,8,9070656,12,0,11],[5,5,4,6965800,17.5,0,11],[1.6,2,2,1709606,20.2,0,13],[1,1.6,1.6,1709606,15.6,2.4,16],[1,1.6,1.6,1709606,15.6,-2.4,16],[3,2,5,5913120,10,4,17],[3,2,5,5913120,10,-4,17],[9,2.5,2.5,9070656,-15,0,13]],parcel:[[18,14,14,9070656,0,0,0],[18.4,2,14.4,13142576,0,0,-.2],[2,14.4,14.4,13142576,0,0,-.2],[18.6,14.6,1,4863268,0,0,14]],flag:[[3,3,40,4863268,0,0,0],[16,1.6,10,11022378,9.5,0,30,"glow"]],item:[[10,10,10,15778364,0,0,6,"bob"],[3.4,10.4,3.4,16774848,0,0,9,"bob",1]],totem:[[18,18,5,3814980,0,0,0],[14,14,34,5130842,0,0,0],[5,14.4,34,6972788,-4.6,0,0],[1,6,6,"rune",7.3,0,24,"bob",1],[1,6,6,"rune",-7.3,0,24,"bob",1]],shrine:[[32,22,14,6972788,0,0,0],[24,16,16,9078392,0,0,14],[12,12,3,3813424,0,0,30],[7,7,10,16747056,0,0,33,"flame",1],[3,3,7,16769152,0,0,35,"flame",1]],brazier:[[6,6,24,3814960,0,0,0],[16,16,5,5591114,0,0,24],[12,12,2,2761760,0,0,29],[9,9,8,16747056,0,0,30,"flame",1],[4,4,8,16769152,0,0,31,"flame",1]],lantern:[[12,12,2,4864038,0,0,0],[1.8,1.8,20,4864038,-6,0,2],[1.8,1.8,20,4864038,6,0,2],[1.8,12,1.8,4864038,0,0,22],[8,8,14,16770976,0,0,3,"glow",1],[3,3,9,13664304,0,0,5,"flame",1],[14,14,2,5914664,0,0,20]],terminal:[[24,20,6,"term",0,0,0],[20,16,18,"term",0,0,6],[2,12,12,"termLight",10.5,0,12,"glow",1],[8,2,3,2762290,0,-9,12],[1,1,20,6050660,0,-11,-4]],terminalOn:[[24,20,6,9430783,0,0,0],[20,16,18,9430783,0,0,6],[2,12,12,13170943,10.5,0,12,"glow",1],[8,2,3,2772052,0,-9,12],[1,1,20,7911628,0,-11,-4]],canister:[[12,12,16,9426687,0,0,0],[12.4,12.4,3,2837091,0,0,5],[4,4,3,14217983,0,0,16]],purifier:[[14,14,19,12119154,0,0,0],[14.4,14.4,3,3164972,0,0,6],[4,4,3,15335384,0,0,19,0,1]],generator:[[44,30,30,"gen",0,0,0],[1,14,8,"genlight",22.2,0,12,"glow",1],[46,32,2,3423288,0,0,30]],egg:[[2,2,22,10924195,-19,0,0],[2,2,22,10924195,19,0,0],[40,1.4,1.4,10924195,0,0,20],[40,1.4,1.4,10924195,0,1,6],[9,9,14,15132360,-9,0,0,"glow"],[10,10,18,15658708,0,-1,2,"glow"],[9,9,14,15132360,9,0,0,"glow"],[4,4,4,13685944,0,0,20]],pillar:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1]],pillarCracked:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1],[1,2,20,16769658,7.6,0,18,0,1]],pillarDone:[[18,18,4,3099226,0,0,0],[10,12,5,5929612,-2,1,4],[4,5,3,9426687,5,-4,0]],bell:cp(0),bellRung:cp(1),sporeVent:[[24,16,10,6001265,0,0,0],[3,12,2,1522727,-8,0,10],[3,12,2,1522727,0,0,10],[3,12,2,1522727,8,0,10]],vent:[[28,18,13,"vent",0,0,0],[3,14,2,2505512,-9,0,13],[3,14,2,2505512,-3,0,13],[3,14,2,2505512,3,0,13],[3,14,2,2505512,9,0,13]],coil:[[28,20,14,"coil",0,0,0],[8,8,14,"coil",0,0,14],[12,12,2,5917240,0,0,28]],coilReady:[[28,20,14,13957375,0,0,0],[8,8,14,13957375,0,0,14],[12,12,4,10808063,0,0,28,"glow",1]],scrap:[[20,14,14,10191460,0,0,0],[21,1,1.6,16764800,0,-7.2,4],[21,1,1.6,16764800,0,-7.2,10],[3,3,3,6969928,-6,0,14],[4,2,2,16764800,4,2,14]],spring:[[36,20,3,3828346,0,0,0],[30,15,1,9431295,0,0,3,"glow",1],[6,6,4,5929600,-17,-8,0],[5,5,3,5929600,16,7,0]],lootGold:[[8,8,2,13146666,0,0,0,"bob"],[8,8,2,15255900,1,1,2,"bob"],[8,8,2,16178296,-1,0,4,"bob",1],[3,3,1,16774848,0,0,6,"bob",1]],lootPotion:[[7,7,8,14170682,0,0,2,"bob",1],[8,8,2,11020842,0,0,1,"bob"],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootFast:[[9,4,4,4885216,0,0,4,"bob",1],[4.6,4.4,4.4,15266047,2.4,0,3.8,"bob"]],lootMagic:[[9,4,4,10115800,0,0,4,"bob",1],[4.6,4.4,4.4,15788287,2.4,0,3.8,"bob"]],lootStamina:[[7,7,8,8110666,0,0,2,"bob",1],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootGem:[[6,6,6,"gem",0,0,6,"bob",1],[8,8,3,"gem",0,0,7.5,"bob",1],[4,4,3,"gem",0,0,12,"bob",1],[3,3,3,"gem",0,0,3,"bob",1]],plate:[[48,24,2,"plate",0,0,0],[50,1.4,2.4,14602922,0,-12,0],[50,1.4,2.4,14602922,0,12,0],[1.4,24,2.4,14602922,-24.5,0,0],[1.4,24,2.4,14602922,24.5,0,0]]};function qy(){let n=hr(),{part:e,inner:t}=n;n.prop=1,n.sheep=1,n.inner.position.z=0,n.body.position.z=0,n.face=null,n.ph=0,n.last=null,n.lastT=null;let i=15789280,s=16315626,a=14735558,r=3812904,o=1314832;n.legs=[];for(let[l,h,d]of[[6,4,0],[6,-4,Math.PI],[-6,4,Math.PI],[-6,-4,0]]){let m=new Qe;m.position.set(l,h,8),t.add(m),e(m,3,3,7,r,0,0,-3.5),e(m,3.4,3.4,1.6,o,0,0,-7.2),n.legs.push({g:m,ph:d})}let c=new Qe;t.add(c),n.wool=c,e(c,22,14,10,i,0,0,13),e(c,18,15,3,s,0,0,19),e(c,20,12,2,a,0,0,8.4);for(let[l,h,d,m]of[[-7,-5,18,5],[0,5,19,5],[7,-4,18.5,5],[-3,0,20.5,6],[5,3,20,4],[-9,4,15,5],[9,5,15,4],[-9,-6,13,4],[8,-7,13,4],[0,-7.5,14,5],[0,7.5,13,5]])e(c,m,m,m*.8,(l+h)%2?s:i,l,h,d);n.tail=new Qe,n.tail.position.set(-11.5,0,15),c.add(n.tail),e(n.tail,4,4,4,s,-1.5,0,0),n.head=new Qe,n.head.position.set(11,0,15),t.add(n.head),e(n.head,8,8,8,r,4,0,1),e(n.head,8,9,3.4,i,2.6,0,5.6),e(n.head,4,6,2,s,1,0,7.6),n.ears=[];for(let l of[1,-1]){let h=new Qe;h.position.set(2,l*4.6,3.5),n.head.add(h),e(h,2,4,1.6,r,0,l*1.8,0),e(h,1.2,2.4,.6,12094074,.4,l*1.8,.6),n.ears.push({e:h,sy:l})}for(let l of[1,-1])e(n.head,1,1.8,1.8,1052688,8.2,l*2.2,2.6),e(n.head,.6,.8,.8,16777215,8.6,l*2.6,3.2,1);return e(n.head,1,3.4,1.6,6965824,8.3,0,-1.4),n}function Yy(n,e,t){let i=n.lastT===null?0:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=n.last?Math.hypot(e.x-n.last.x,e.y-n.last.y)/Math.max(i,.001):0;n.last={x:e.x,y:e.y};let a=e.moving&&s>2,r=e.face||0;n.face===null&&(n.face=r);let o=r-n.face;o=Math.atan2(Math.sin(o),Math.cos(o)),n.face+=o*Math.min(1,i*8),n.root.position.set(e.x,e.y,(e.z||0)+Bs(e,n,t)),n.root.rotation.z=n.face,n.root.scale.setScalar(e.size||1),n.ph+=i*(a?Math.min(16,4+s*.12):0);let c=n.ph,l=a?Math.sin(c):0;for(let x of n.legs)x.g.rotation.y=a?Math.sin(c+x.ph)*.75:0;n.wool.position.z=a?Math.abs(Math.sin(c))*1.4:Math.sin(t*2.2)*.25,n.wool.rotation.x=a?Math.sin(c)*.04:0;let h=!a&&Math.sin(t*.55+e.x*.01)>.35,d=h?Math.sin(t*9)*.06:0,m=a?Math.sin(c*2)*.08:h?.75+d:Math.sin(t*1.3)*.05;n.head.rotation.y+=(m-n.head.rotation.y)*Math.min(1,i*6),n.head.position.z=15+(h?-2:0),n.head.rotation.z=a?0:Math.sin(t*.8+e.y*.01)*.25,n.tail.rotation.z=Math.sin(t*(a?14:5))*(a?.6:.3);for(let{e:x,sy:v}of n.ears)x.rotation.x=v*(.25+Math.max(0,Math.sin(t*3.1+v))*.25)}var tn={b:4163310,b2:2909392,lt:7332607,wh:13170943,dp:1984692,nose:926832,alpha:.8};function Zy(){let n=hr(),{part:e,inner:t}=n;n.gwolf=1,n.inner.position.z=0,n.body.position.z=0,n.ph=0,n.legs=[];for(let[a,r,o,c]of[[7,3.2,1,0],[7,-3.2,1,.35],[-8,3.2,0,Math.PI],[-8,-3.2,0,Math.PI+.35]]){let l=new Qe;l.position.set(a,r,10),t.add(l),e(l,2.8,2.6,6,tn.b,0,0,-3),e(l,2.2,2.2,4.4,tn.b2,o?.3:-.3,0,-7.6),e(l,3.2,2.6,1.4,tn.lt,.5,0,-9.3),n.legs.push({g:l,front:o,ph:c})}let i=new Qe;t.add(i),n.torso=i,e(i,18,8.4,7.4,tn.b,0,0,14),e(i,7,9.2,9,tn.lt,7,0,14.6,1),e(i,13,6.4,2,tn.dp,-1,0,10.2),e(i,15,5,1.6,tn.lt,-1,0,18.2,1),e(i,6.4,8.8,8,tn.b,-7,0,14.4),e(i,4,9,4.4,tn.wh,9.4,0,18.6,1),e(i,2.4,9.4,2.4,tn.wh,4.4,0,18.4,1),n.head=new Qe,n.head.position.set(11.5,0,19.5),i.add(n.head);let s=n.head;e(s,7,7,6.4,tn.b,1.5,0,0),e(s,3.2,7.4,1.6,tn.lt,3,0,3.2),e(s,6,4.2,3,tn.lt,7,0,-1),e(s,1.4,2.2,1.4,tn.nose,10.2,0,-.2);for(let a of[1,-1])e(s,1,1.6,1.2,16777215,5.1,a*2.2,1.3,1);n.ears=[];for(let a of[1,-1]){let r=new Qe;r.position.set(.4,a*2.4,3.2),s.add(r),e(r,2.2,2.4,2.6,tn.b,0,0,1.3),e(r,1.4,1.6,2.4,tn.lt,0,0,3.6,1),n.ears.push(r)}n.jaw=new Qe,n.jaw.position.set(4.6,0,-2.6),s.add(n.jaw),e(n.jaw,5.6,3.6,1.4,tn.lt,2.8,0,-.4);for(let a of[1,-1])e(n.jaw,1,.8,1.4,16777215,4.8,a*1.2,.8,1);n.tail=new Qe,n.tail.position.set(-10.5,0,16.5),i.add(n.tail),e(n.tail,4.4,3.6,3.4,tn.b,-2,0,.4),e(n.tail,4.6,4.4,4,tn.lt,-5.6,0,1.4,1),e(n.tail,3.4,3.4,3.2,tn.wh,-8.8,0,2.2,1),n.wisps=[];for(let a=0;a<6;a++)n.wisps.push(e(i,1.6,1.6,1.6,a%2?tn.wh:tn.lt,0,0,0,1));return n}function Ky(n,e,t){let i=n.lastT===void 0?0:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=e.rise===void 0?1:e.rise,a=!!e.moving,r=!!e.run,o=e.hit>0?Math.min(1,e.hit*5):0;n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+Bs(e,n,t)+Fl(e)-(1-s)*12),n.root.rotation.z=e.face||0,n.root.scale.setScalar((e.size||1.7)*(.55+.45*s));let c=(e.walk||0)*(r?1.6:1.15);for(let h of n.legs){let d=r?h.ph:(h.front?0:Math.PI)+(h.g.position.y>0?0:Math.PI);h.g.rotation.y=a?Math.sin(c+d)*(r?.95:.6):0}n.torso.position.z=a?Math.abs(Math.cos(c))*(r?2.2:1):Math.sin(t*2.4)*.3,n.torso.rotation.y=(r?Math.sin(c)*.06:0)+(e.charge?.12:0)-.2*o;let l=e.bite>=0?Math.sin(Math.min(1,e.bite)*Math.PI):0;n.head.rotation.y=.28*l+(e.charge?.18:0),n.head.position.x=11.5+2*l,n.jaw.rotation.y=.75*l,n.head.rotation.z=a||l?0:Math.sin(t*.7+e.x*.01)*.25;for(let h of n.ears)h.rotation.y=r||e.charge?-.55:Math.max(0,Math.sin(t*2.7))*-.15;n.tail.rotation.z=Math.sin(t*(a?12:5))*(a?.3:.5),n.tail.rotation.y=r?-.15:.12+Math.sin(t*1.6)*.05,n.wisps.forEach((h,d)=>{let m=((e.still?0:t)*.8+d/n.wisps.length)%1;h.position.set(-4-m*12+d%3*3,(d%2?1:-1)*(1.5+m*2),18+m*10+Math.sin(t*3+d)*1.2),h.scale.setScalar(Math.max(.05,1-m))}),Ul(n,(e.ghost||tn.alpha*(.25+.75*s))*(e.blink?.55:1))}function $y(n){let e=new Qe,t={root:e,lootWpn:1,vmeshes:[],vmats:[],dispose(){t.vmeshes.forEach(i=>{i.material.dispose(),i.dispose()})}};if(n){let i=Gs.get(n);i||(i=Hf(n),Gs.set(n,i));let s=new Qe;s.rotation.x=Math.PI/2,s.position.z=12;let a=lr(t,i);s.add(a),e.add(s),t.spin=s}return t}function Qy(n,e){if(n==="sheep")return qy();let t=hr(),i=[];t.prop=1,t.inner.position.z=0,t.body.position.z=0;for(let s of jy[n]||[]){let a=typeof s[3]=="string"?e&&e[s[3]]||8947848:s[3];if(s[7]==="lid"){t.lid||(t.lid=new Qe,t.lid.position.set(Rl[0],0,Rl[1]),t.inner.add(t.lid)),t.part(t.lid,s[0],s[1],s[2],a,s[4]-Rl[0],s[5],s[6]+s[2]/2-Rl[1],s[8]);continue}if(s[7]==="swing"){t.swing||(t.swing=new Qe,t.swing.position.z=op,t.inner.add(t.swing)),t.part(t.swing,s[0],s[1],s[2],a,s[4],s[5],s[6]+s[2]/2-op,s[8]);continue}let r=t.part(t.inner,s[0],s[1],s[2],a,s[4],s[5],s[6]+s[2]/2,s[8]);s[7]&&i.push([r,s[7],r.position.z,r.rotation.z])}return t.anims=i,t}function Jy(n,e,t){if(n.sheep){Yy(n,e,t);return}n.root.position.set(e.x,e.y,(e.z||0)+Bs(e,n,t)),n.root.rotation.z=e.face||0,n.root.scale.setScalar(e.size||1),n.swing&&(n.swing.rotation.y=e.swing||0),n.lid&&(n.lid.rotation.y=e.lid||0);for(let[i,s,a]of n.anims)if(s==="bob")i.position.z=a+Math.sin(t*3+e.x)*2.5,i.rotation.z=t*1.6;else if(s==="flame")i.scale.set(1,1,.8+.35*Math.abs(Math.sin(t*14+e.x)));else if(s==="glow"){let r=.85+.15*Math.sin(t*4);i.scale.set(r,r,r)}else(s==="walk"||s==="walk2")&&(i.rotation.y=e.moving?Math.sin(t*12)*(s==="walk"?.6:-.6):0)}var ya={w:210,d:170,wall:54,course:6,doorW:56,doorH:42,stations:[{k:"shop",x:62,y:-22,label:"Shop",col:14700602},{k:"weapons",x:-62,y:26,label:"Weapons",col:13160664},{k:"gym",x:70,y:56,label:"Training",col:7327855},{k:"save",x:22,y:-56,label:"Save progress",col:4885216}],spawn:{x:60,y:30},bed:{x:-78,y:-50},hearth:-34},e3={shop:[[7,7,8,14170682,0,0,0,1],[8,8,2,11020842,0,0,-4],[3,3,4,15261904,0,0,6],[3.6,3.6,1.6,9071168,0,0,8.6],[2,7.4,2,16751242,0,0,1,1]],weapons:[[2.4,1.4,16,13160664,0,0,3,1],[1,1.6,13,16777215,0,0,4,1],[9,2.4,1.8,14262826,0,0,-5.6],[2,2,5,6965802,0,0,-9],[2.8,2.8,2,14262826,0,0,-12.4]],gym:[[14,1.8,1.8,11055288,0,0,0],[3,6,6,3816004,-6,0,0],[3,6,6,3816004,6,0,0],[1.6,7,7,5592414,-8.4,0,0],[1.6,7,7,5592414,8.4,0,0]],save:[[12,2,12,2775712,0,0,0],[6,2.2,4,13160664,0,0,3.6],[2,2.4,3,2775712,1.4,0,3.6],[8,2.2,4.4,15789280,0,0,-3.2],[6,2.4,.8,6982320,0,0,-2.6],[1.6,2.2,1.6,1718896,-5,0,5]]};function t3(){let n=hr(),{part:e,inner:t}=n;n.house=1,n.inner.position.z=0,n.body.position.z=0,n.doorA=0,n.roofK=0,n.lastT=null;let{w:i,d:s,wall:a,course:r,doorW:o,doorH:c}=ya,l=i/2,h=s/2,d=[8016944,6965802,8543286],m=4861984,x=new Qe,v=new Qe,S=new Qe,p=new Qe;t.add(x,v,S),n.front=v,n.roof=S,n.door=p;for(let f=0;f<8;f++)e(t,i-4,(s-4)/8,1,f%2?10122312:9071168,0,-h+2+(f+.5)*(s-4)/8,.5);e(t,64,44,.6,9056304,0,8,1.3),e(t,54,34,.7,13148240,0,8,1.6),e(t,44,24,.8,9056304,0,8,1.9);for(let f=0;f<a/r;f++){let u=f*r+r/2,_=d[f%3];if(e(x,i,4,r-.4,_,0,-h+2,u),e(x,4,s,r-.4,_,-l+2,0,u),e(v,4,s,r-.4,_,l-2,0,u),u>c)e(v,i,4,r-.4,_,0,h-2,u);else{let A=(i-o)/2;e(v,A,4,r-.4,_,-l+A/2,h-2,u),e(v,A,4,r-.4,_,l-A/2,h-2,u)}}for(let[f,u,_]of[[-l,-h,x],[l,-h,x],[-l,h,x],[l,h,v]])e(_,7,7,a+2,m,f+(f<0?3.5:-3.5),u+(u<0?3.5:-3.5),(a+2)/2);e(v,4,6,c+2,m,-o/2-2,h-2,(c+2)/2),e(v,4,6,c+2,m,o/2+2,h-2,(c+2)/2),e(v,o+8,6,3,m,0,h-2,c+1.5);for(let[f,u,_,A,E]of[[-56,-h,18,1.2,x],[64,-h,18,1.2,x],[-l,-6,1.2,16,x],[l,-50,1.2,16,v],[l,14,1.2,16,v]])E&&(e(E,_,A,12,16769184,f+(A>_?f<0?.2:-.2:0),u+(_>A?.2:0),26,1),e(E,_?_+4:2,A?A+4:2,2,4861984,f,u,19));p.position.set(-o/2,h-2,0),v.add(p),e(p,o,2.4,c,5913118,o/2,0,c/2);for(let f=0;f<Math.floor(o/7)-1;f++)e(p,1,2.8,c-2,4861462,6+f*7,0,c/2);e(p,o-2,2.8,1.6,3810322,o/2,0,c*.3),e(p,o-2,2.8,1.6,3810322,o/2,0,c*.75),e(p,2,3.6,2.4,14262826,o-4,0,c/2),e(v,o+16,1.6,9,6045218,0,h+.4,c+8),e(v,o+18,1.8,1.4,8016948,0,h+.5,c+13),e(v,4,4,5,16765056,o/2+8,h+2,c-2,1),e(v,4,4,5,16765056,-o/2-8,h+2,c-2,1);let y=ya.hearth;e(t,26,10,20,6974064,y,-h+9,10),e(t,14,4,6,16747056,y,-h+12,3.5,1),e(t,30,12,3,5592412,y,-h+9,21.5),e(x,12,9,a+18,6974064,y,-h+4.5,20+(a+18)/2-20),e(x,14,11,3,5592412,y,-h+4.5,a+19.5);let b=ya.bed;e(t,22,36,7,6965802,b.x,b.y,3.5),e(t,22,26,3.5,11024954,b.x,b.y+4,8.5),e(t,18,8,4.5,15657696,b.x,b.y-12,9),e(t,24,2,12,5914148,b.x,b.y-18,6),e(t,7,7,8,8016944,b.x+16,b.y-14,4),e(t,3,3,4,16765056,b.x+16,b.y-14,10,1);let M={};for(let f of ya.stations)M[f.k]=f;{let f=M.shop;e(t,12,34,14,8016944,f.x+12,f.y,7),e(t,13,35,2,10122312,f.x+12,f.y,15),e(t,4,4,5,14170682,f.x+12,f.y-9,18.5,1),e(t,4,4,5,3852378,f.x+12,f.y,18.5,1),e(t,4,4,5,4885216,f.x+12,f.y+9,18.5,1),e(t,9,9,12,6965802,f.x+14,f.y+24,6)}{let f=M.weapons;e(t,4,30,22,5914148,f.x-16,f.y,11);for(let u=0;u<3;u++)e(t,1.6,1.6,20,[13160664,11542560,11055288][u],f.x-13,f.y-9+u*9,13);e(t,10,6,4,3816004,f.x-2,f.y-14,10),e(t,6,4,8,3816004,f.x-2,f.y-14,4)}{let f=M.gym;e(t,3,3,22,6965802,f.x+14,f.y+4,11),e(t,9,9,12,13148272,f.x+14,f.y+4,17),e(t,6,6,6,13148272,f.x+14,f.y+4,26),e(t,14,2,2,6965802,f.x+14,f.y+4,19);for(let[u,_]of[[0,-14],[-6,-14]])e(t,5,5,4,3816004,f.x+u,f.y+_,2)}{let f=M.save;e(t,12,12,4,9078392,f.x,f.y,2),e(t,8,8,14,10131082,f.x,f.y,11),e(t,12,12,3,9078392,f.x,f.y,19.5)}for(let f of ya.stations)e(t,18,18,.5,f.col,f.x,f.y,2.3,1);n.icons=[];for(let f of ya.stations){let u=new Qe;u.position.set(f.x,f.y,40),t.add(u);for(let _ of e3[f.k])e(u,_[0],_[1],_[2],_[3],_[4],_[5],_[6],_[7]);n.icons.push({g:u,s:f})}e(x,40,6,2,8016948,66,-h+5,32);for(let f=0;f<4;f++)e(x,5,4,6,[14170682,15255900,3852378,10123992][f],52+f*9,-h+5,36);e(t,10,10,14,6965802,l-12,h-12,7),e(t,10.4,10.4,1.4,3811866,l-12,h-12,11),e(t,10,10,14,6965802,-l+12,h-12,7);let g=[9058858,8007716],w=Math.ceil((s+16)/16);for(let f=0;f<w;f++)e(S,i+16,s+16-f*16,5,g[f%2],0,0,a+2.5+f*5);return e(S,i+16.4,4,3,5909022,0,0,a+2.5+w*5),S.traverse(f=>{f.isMesh&&(f.material=f.material.clone(),f.material.transparent=!0,n.mats.set("roof"+n.mats.size,f.material))}),n}function n3(n,e,t){n.root.position.set(e.x,e.y,0),n.root.rotation.z=0,n.root.scale.setScalar(1),n.root.visible=!0;let i=n.lastT===null?1:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=r=>Math.min(1,i*r);n.doorA+=((e.door||0)-n.doorA)*s(5),n.door.rotation.z=-n.doorA*1.7,n.roofK+=((e.inside?1:0)-n.roofK)*s(7);let a=n.roofK;n.roof.position.z=a*20,n.roof.visible=a<.98,n.roof.traverse(r=>{r.isMesh&&(r.material.opacity=1-a,r.material.depthWrite=a<.05,r.castShadow=a<.5)}),n.front.scale.z=1-.75*a;for(let{g:r,s:o}of n.icons){let c=e.station===o.k,l=c?1.9:1.4;r.visible=a>.3,r.position.z=40+Math.sin(t*2.2+o.x)*2.5,r.rotation.z=t*(c?2.4:1.1),r.scale.setScalar(r.scale.x+(l-r.scale.x)*s(8))}}var Ll=Math.PI/2,wn=n=>n-Ll,lp={punch:{f:[2.8,2.6,-.05,.25,.9],b:[1.2,1.4,2.4,2.2,1.9],lean:1},shoot:{f:[.7,.5,-.05,.08,.4],b:[2.07,2.07,2.07,2.07,2.07],lean:.4},swing:{f:[-2.6,-2.3,-.5,.75,1.1],b:[2.07,2.07,2.3,2.2,2.07],lean:1},heavy:{f:[-3,-2.95,-.6,.95,1.25],b:[-2.8,-2.75,-.4,.9,1.6],lean:1.5},thrust:{f:[2.3,2.5,-.02,.02,.8],b:[1.9,2,2.4,2.3,2.07],lean:1.3,reach:5},throw:{f:[-2.2,-2.6,-.4,.6,1],b:[.4,.3,2.2,2.1,2.07],lean:1.1},cast:{f:[.6,-.4,-1.1,-1,.2],b:[.9,-.2,-1,-.9,.6],lean:.3},bow:{f:[-.05,-.05,-.05,0,.3],b:[-.05,.5,1,.6,.9],lean:.2},bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2},guardsword:{f:[-2.75,-2.5,-.55,.8,1.15],b:[.2,.1,.35,.3,.7],lean:1.25}},i3=[-3,-2,4,4,1],s3=[3,5,6,5,3],Cl=(n,e)=>{let t=Math.max(0,Math.min(4,e*5-.5)),i=Math.min(3,Math.floor(t)),s=t-i,a=s*s*(3-2*s);return n[i]+(n[i+1]-n[i])*a},hp=new ze(1838380),a3=11.6;function r3(n){if(!(n.smoked&&n.smokeW===n.wpnG)){if(!n.smoked&&n.head)for(let e of[1,-1]){let t=new lt(Hi(1.4,3.4,2.4),Wf(13671167));t.position.set(a3,e*4.3,6.6),t.material.userData.smoked=1,t.dispose=()=>t.geometry.dispose(),n.head.add(t),(n.vmeshes||(n.vmeshes=[])).push(t)}n.smoked=1,n.smokeW=n.wpnG,n.flash=void 0,n.root.traverse(e=>{let t=e.isMesh&&e.material;!t||t.userData.smoked||!t.color||(t.userData.smoked=1,t.color.lerp(hp,.82),t.userData.base&&t.userData.base.lerp(hp,.82))})}}function Ul(n,e){if(n.alpha===e)return;n.alpha=e;let t=e<.99;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material;s.userData.solid===void 0&&(s.userData.solid=!s.transparent),s.userData.solid&&(s.transparent=t,s.opacity=e,s.depthWrite=!t,s.needsUpdate=!0)})}var Sp=n=>{let e=Math.max(0,Math.min(1,n)),t=1-Math.pow(1-e,2.1);return{tilt:Math.PI*2*t,lift:Math.sin(Math.min(1,e*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(e*Math.PI)*1.5)}},o3=24,Fl=n=>n.jump>=0?Math.sin(Math.min(1,n.jump)*Math.PI)*o3:0;function Bs(n,e,t,i=6){if(e.fzT===t&&e.fz!==void 0)return e.fz;let s=on.wet(n.x,n.y),a=n.jump>=0,r=s?on.water-(n.sink?i:0):on.stand(n.x,n.y),o=e.fzT===void 0?0:Math.min(.1,Math.max(0,t-e.fzT));return e.fzT=t,a||s||e.fzE>0?(e.fz=e.fz===void 0?r:e.fz+(r-e.fz)*(1-Math.exp(-o*14)),e.fzE=a||s?.3:e.fzE-o):e.fz=r,e.wading=s&&!a&&!!n.sink,e.fz}function c3(n,e,t){let i=e.anim,s=e.size||Ap,a=e.ph!==void 0?e.ph:(e.walk||0)/4*Math.PI*2,r=i==="run",o=0,c=-24,l=0,h=0,d=0,m=0,x=n.headTilt||0,v=24,S=0,p=0,y=0,b=0,M=0,g=0,w=0,f=1;if(i==="walk"||r){let u=Math.cos(a),_=Math.sin(a),A=Math.abs(_),E=r?1+.07*((e.tier||1)-1):1,T=(r?1.08:.72)*E,R=(r?1.15:.6)*E;d=u*T,m=-u*T,M=Math.max(0,_)*(r?4.4:2.2),g=Math.max(0,-_)*(r?4.4:2.2),h=-u*R,l=u*R,w=r?.16:.06,y=u*(r?.2:.1),b=_*(r?.045:.035),c+=A*(r?3:1.3)-(r?1:0),o=r?.2+.05*((e.tier||1)-1)+.03*A:.045,x-=r?.1:0,f=1-(1-A)*(r?.05:.025)}else if(i==="idle"){let u=Math.sin(t*2.4+(n.phase||0));c+=u*.5,h=u*.04,l=-u*.04}else if(i==="attack"){let u=lp[e.mk]||lp.swing,_=Math.max(0,Math.min(1,e.q||0));l=wn(Cl(u.f,_)),h=wn(Cl(u.b,_)),o=Cl(i3,_)*.035*u.lean;let A=Cl(s3,_)*.05;d=-A,m=A,u.reach&&(S=u.reach*Math.sin(Math.min(1,_*1.6)*Math.PI))}else if(i==="jump"){let u=Math.max(0,Math.min(1,e.jump||0)),_=Math.sin(u*Math.PI),A=u<.5?1:1-(u-.5)*1.6;d=-1.25*_*A,m=.55*_-.9*Math.max(0,u-.5),M=3.4*_,g=2.2*_,h=-1.7*_,l=-1.35*_,w=.55*_,o=.22*(1-u*1.5),f=1-.07*Math.cos(u*Math.PI*2)*-1,x-=.08*_}else if(i==="charge")l=wn(2.3),h=wn(2.45),o=-.07,c-=1,d=-.15,m=.15,p=(e.chg||0)*.04;else if(i==="beam")l=wn(-.05),h=wn(.08),o=.07,d=-.2,m=.2,p=.02;else if(i==="cast")l=wn(-1.25),h=wn(-1.9),c+=e.f?1:0,o=-.05;else if(i==="fly"){let u=e.moving?1:0;o=.1+.3*u,d=.22+.3*u+Math.sin(t*2.3)*.07,m=.36+.3*u-Math.sin(t*2.1)*.07,h=-.5-.2*u,l=-.25,w=.3,x-=.2*u}else if(i==="guard")l=wn(-.15),h=wn(-.25),c-=1,d=-.2,m=.2;else if(i==="hit"){let u=Math.min(1,(e.hit||.2)*5);o=-.45*u,l=wn(-.6)*u,h=wn(-2.5)*u,x-=.3*u,d=-.1,m=.1}else i==="pickup"&&((e.f||0)<2?(c-=6,o=.35,l=wn(1.2),h=wn(1.9),d=-.5,m=.4):(l=wn(-1.45),h=wn(Ll)));if(e.moving&&(i==="attack"||i==="charge"||i==="guard"||i==="cast")){let u=Math.cos(a),_=Math.sin(a);d=u*.6,m=-u*.6,M=Math.max(0,_)*2,g=Math.max(0,-_)*2,c+=Math.abs(_)}if(p){let u=Math.sin(t*47)*p;o+=u,l+=u,h-=u}if(e.dash>=0){let u=Sp(e.dash);o=u.tilt,v+=u.lift,d=m=-1.5*u.tuck,M=g=3*u.tuck,h=l=-1.9*u.tuck,x+=.5*u.tuck,f=1-.1*u.tuck}if(e.dead&&(o=-Ll,v=7,l=wn(.4),h=wn(2.7),d=-.2,m=.2),e.getup>0&&e.getup<1){let u=e.getup;o=-Ll*(1-u)*(1-u),v=7+17*u}if(e.offArt&&e.weapon!=="shield"&&!e.dead&&e.atk&&(h=l),Bs(e,n,t,12)!==void 0&&n.wading&&!e.dead&&!(e.dash>=0)){let u=Math.sin(t*2.1+(n.phase||0)*3),_=i==="attack"||i==="charge"||i==="beam"||i==="cast"||i==="guard";d*=.55,m*=.55,M*=.4,g*=.4,c+=u*.9-(e.moving?.6:0),b+=u*.02,e.moving&&(o+=.09),_||(w=Math.max(w,.42),h=h*.5-.5,l=l*.5-.42)}n.inner.position.z=c,n.inner.rotation.set(b,0,y),n.body.position.z=v,n.body.rotation.y=o,n.body.scale.set(1+(1-f)*.6,1+(1-f)*.6,f),n.legZ===void 0&&(n.legZ=n.legL.position.z),n.legL.position.z=n.legZ+M,n.legR.position.z=n.legZ+g,n.legL.rotation.y=d,n.legR.rotation.y=m,n.armL.rotation.set(w,h,0),n.armR.rotation.set(-w,l,0),n.armR.position.x=S,n.head.rotation.set(0,x,-y),e.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.root.position.z=(e.z||0)+Bs(e,n,t,12)+Fl(e)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0),n.root.visible=!0,Ul(n,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1))}var mn={w:9,z:.55,ka:1/2600,lean:.24,tilt:.12,land:2.4,qw:16,qz:.35,breath:.012,look:.42,lookAfter:1.6,lookW:5},fp=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Il=(n,e,t,i,s,a,r)=>{n[t]+=(s*s*(i-n[e])-2*a*s*n[t])*r,n[e]+=n[t]*r};function dp(n,e,t){let i=n.life;i||(i=n.life={x:e.x,y:e.y,t,vx:0,vy:0,ax:0,ay:0,f:0,fv:0,s:0,sv:0,q:0,qv:0,idle:0,look:0,lv:0,lg:0,lt:0,n:0,air:!1,puff:0});let s=Math.min(.1,Math.max(0,t-i.t));i.t=t;let a=e.x-i.x,r=e.y-i.y;if(i.x=e.x,i.y=e.y,a*a+r*r>4e4||e.still||mn.off){if(i.vx=i.vy=i.ax=i.ay=i.f=i.fv=i.s=i.sv=i.q=i.qv=i.look=i.lv=0,n.swF=n.swS=0,e.still||mn.off){n.body.rotation.x=0;return}a=r=0}if(s>0){let h=1-Math.exp(-s*12),d=i.vx+(a/s-i.vx)*h,m=i.vy+(r/s-i.vy)*h,x=1-Math.exp(-s*10);i.ax+=((d-i.vx)/s-i.ax)*x,i.ay+=((m-i.vy)/s-i.ay)*x,i.vx=d,i.vy=m;let v=Math.cos(e.face||0),S=Math.sin(e.face||0),p=i.ax*v+i.ay*S,y=-i.ax*S+i.ay*v,b=(w,f,u)=>w<f?f:w>u?u:w;Il(i,"f","fv",b(p*mn.ka,-.7,1),mn.w,mn.z,s),Il(i,"s","sv",b(y*mn.ka,-1,1),mn.w,mn.z,s);let M=e.jump>=0||e.dash>=0;i.air&&!M&&!e.dead&&(i.qv-=mn.land),i.air=M,Il(i,"q","qv",0,mn.qw,mn.qz,s),i.puff=Math.max(0,Math.min(1,i.puff+(e.moving&&(e.sprint||e.anim==="run")?s/3:-s/5)));let g=(e.anim==="idle"||!e.anim&&!e.moving)&&!e.act&&!e.atk&&!e.hit;if(i.idle=g?i.idle+s:0,i.idle>mn.lookAfter){if(i.lt-=s,i.lt<=0){i.n++;let w=fp(i.n+(n.phase||0)*7);i.lg=w<.3?0:(fp(i.n*3.1+1)-.5)*2*mn.look,i.lt=2+w*2}}else i.lg=0,i.lt=0;Il(i,"look","lv",i.lg,mn.lookW,.85,s)}n.swF=i.f,n.swS=i.s;let o=n.body;if(o.rotation.x=0,e.dead||e.dash>=0||e.seated||e.getup>0&&e.getup<1)return;o.rotation.y+=mn.tilt*i.f,o.rotation.x=-mn.lean*i.s;let c=Math.max(-.2,Math.min(.12,i.q)),l=mn.breath*(1+1.5*i.puff)*Math.sin(t*(1.9+1.6*i.puff)+(n.phase||0));o.scale.set(o.scale.x*(1-c*.5+l),o.scale.y*(1-c*.5+l),o.scale.z*(1+c+l*.5)),n.head&&(n.head.rotation.z+=i.look)}var Ap=1.55,l3=new ze(1,1,1),up=new Qs(1,1);function h3(n,e,t){if(n.house){n3(n,e,t);return}if(n.gwolf){Ky(n,e,t);return}if(n.boss){Ul(n,sp(n,e,t,Bs(e,n,t)));return}if(n.lootWpn){n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+Math.sin(t*3+e.x)*2),n.root.rotation.z=t*1.6,n.root.scale.setScalar(e.size||1.6);return}if(n.prop){Jy(n,e,t);return}if(n.form){n.root.visible=!e.blink,n.root.position.set(e.x,e.y,(e.z||0)+Bs(e,n,t)+Fl(e)),n.root.rotation.z=e.face,n.root.scale.setScalar(e.size||1);let r=e.art&&Vy(n,e.art);n.frames.forEach(c=>{c.visible=c===r});let o=e.hit>0?Math.min(.9,e.hit*4):0;n.vmats.forEach(c=>{c.userData.flash.value=o});return}if(n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+Bs(e,n,t,e.anim&&n.armR?12:6)+Fl(e)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0)),e.weapon!==void 0&&n.armR){let r=n.own&&(!e.weapon||n.own.includes(e.weapon));n.mine=r,n.own&&n.grips.forEach(o=>{o.G.visible=r&&!(o.G===n.offOwn&&!e.offArt)}),Nl(n,r?null:e.weapon,r?void 0:e.wc,r?void 0:e.wart)}if(n.armL&&zy(n,n.mine&&n.ownOff?null:e.offArt||null),e.shade&&r3(n),!n.grips&&(e.foe||n.foe)&&(n.foe!==!!e.foe||n.foeW!==n.wpnG)&&(n.foe=!!e.foe,n.foeW=n.wpnG,ao(n,n.foe)),n.root.rotation.z=e.face,n.root.scale.setScalar(e.size||Ap),Ul(n,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1)),e.anim&&n.armR){c3(n,e,t),dp(n,e,t),n.tick&&n.tick(e,t),pp(n,e,t);return}let i=t*(e.sprint||n.lean?16:11)+(n.phase||0),s=e.moving?Math.sin(i):0;n.inner.position.z=-24+(e.moving?Math.abs(Math.sin(i))*1.6:Math.sin(t*2.4*Math.PI+(n.phase||0))*.5),n.legL.rotation.y=s*.7,n.legR.rotation.y=-s*.7,n.armL.rotation.set(0,-s*.6,0),n.armR.rotation.set(0,s*.6,0),n.head.rotation.set(0,n.headTilt||0,0);let a=(e.sprint&&e.moving?.16:0)+(n.lean||0);if(n.armR.position.x=0,n.armL.position.x=0,e.atk)if(n.lean){let r=Math.sin(t*18);n.armR.rotation.set(0,-1.2-r*.6,0),n.armL.rotation.set(0,-1.2+r*.6,0),a+=.1}else{let r=Math.max(0,Math.min(1,e.q===void 0?.5:e.q)),o=1-(1-r)*(1-r),c=Math.sin(r*Math.PI),l=e.mk||"swing";if(l==="shoot"||l==="bow")n.armR.rotation.set(0,-Math.PI/2-.55*Math.max(0,1-r*3),0),n.armL.rotation.set(0,l==="bow"?-1.45:-.6,0),a-=.06*Math.max(0,1-r*3);else if(l==="thrust"||l==="punch")n.armR.rotation.set(0,-Math.PI/2,0),n.armR.position.x=c*7,n.armL.rotation.set(0,l==="punch"?.5-c*.6:-.4,0),a+=.14*c;else if(l==="cast")n.armR.rotation.set(0,-Math.PI/2-.45*c,0),n.armL.rotation.set(0,-Math.PI/2-.45*c,0),n.armR.position.x=n.armL.position.x=c*3;else if(l==="bash")n.armL.rotation.set(0,-Math.PI/2,0),n.armL.position.x=c*7,n.armR.rotation.set(0,.4,0),a+=.12*c;else{let h=-2.8+3.7*o;n.armR.rotation.set(0,h,0),n.armL.rotation.set(0,l==="heavy"?h:-.5,0),a+=(l==="heavy"?.24:.16)*c}}if(e.guard&&(n.armL.rotation.set(0,-1.3,0),n.armR.rotation.set(0,-1.3,0)),e.hit>0){let r=Math.min(1,e.hit*5);a=-.45*r,n.armL.rotation.set(.9*r,-.6*r,0),n.armR.rotation.set(-.9*r,-.6*r,0),n.head.rotation.y=(n.headTilt||0)-.3*r}if(n.body.position.z=24,e.dash>=0){let r=Sp(e.dash);a=r.tilt,n.body.position.z+=r.lift}e.dead&&(a=-Math.PI/2,n.body.position.z=7),n.body.rotation.y=a,e.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.armR&&(n.body.scale.set(1,1,1),dp(n,e,t)),n.tick&&n.tick(e,t),pp(n,e,t)}function pp(n,e,t){if(e.dome){n.dome||(n.dome=new lt(up,new Zt({color:e.dome.col,transparent:!0,opacity:.2,depthWrite:!1,side:2})),n.dome.add(new lt(up,new Zt({color:e.dome.col,wireframe:!0,transparent:!0,opacity:.55,depthWrite:!1}))),n.root.add(n.dome)),n.dome.visible=!0,n.dome.material.color.setHex(e.dome.col),n.dome.children[0].material.color.setHex(e.dome.col);let s=e.dome.r/(e.size||1);n.dome.scale.set(s,s,s*.75),n.dome.material.opacity=.1+.05*Math.sin(t*4),n.dome.children[0].material.opacity=.45+.2*Math.sin(t*4)}else n.dome&&(n.dome.visible=!1);let i=e.hit>0?Math.min(.9,e.hit*4):0;i!==n.flash&&(n.flash=i,n.mats.forEach(s=>{let a=s.userData.base;a?s.emissive.copy(a).lerp(l3,i):s.emissive.setRGB(i,i,i)}),(n.vmats||[]).forEach(s=>{s.userData.flash.value=i}),n.wpnMat&&(n.wpnMat.userData.flash.value=i))}var Df=3e3;function jf(n){let e=r=>{let o=r?new Zt({color:16777215}):new kt({color:16777215}),c=new On(Xf,o,Df),l=new ze(1,1,1);for(let h=0;h<Df;h++)c.setColorAt(h,l);return c.count=0,c.frustumCulled=!1,c.castShadow=!1,n.add(c),c},t=e(!1),i=e(!0),s=new Ft,a=new ze;return{update(r){let o=0,c=0;for(let l=0;l+5<r.length;l+=6){let h=r[l+5],d=h?i:t,m=h?c:o;if(m>=Df)continue;let x=r[l+3];s.position.set(r[l],r[l+1],r[l+2]+x/2),s.scale.setScalar(x),s.updateMatrix(),d.setMatrixAt(m,s.matrix),a.setHex(r[l+4]),d.setColorAt(m,a),h?c++:o++}t.count=o,i.count=c;for(let l of[t,i])l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0)},dispose(){for(let r of[t,i])n.remove(r),r.material.dispose(),r.dispose()}}}var Ep=17*Math.PI/180,mp=Math.sin(Ep),Nf=Math.cos(Ep),rr=15,Pl=-78,or=92,fo=96;function f3(n,e,t,i,s=2e3){let a=2*i/e,r=2*i/t;return[a,0,0,0,0,-r*mp,r*Nf,-r*Nf*n,0,-Nf/s,-mp/s,0,0,0,0,1]}var d3=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function gp(n,e){let t=Hi(1,1,1),i=e?new Zt({color:16777215}):new kt({color:16777215}),s=n.length/7,a=new On(t,i,Math.max(1,s)),r=new Ft,o=new ze;for(let c=0;c<s;c++){let l=c*7;r.position.set(n[l],n[l+1],n[l+2]),r.scale.set(n[l+3],n[l+4],n[l+5]),r.updateMatrix(),a.setMatrixAt(c,r.matrix),o.setHex(n[l+6]),a.setColorAt(c,o)}return a.count=s,a.castShadow=!e,a.receiveShadow=!e,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.userData.dispose=()=>{t.dispose(),i.dispose(),a.dispose()},a}function u3(){let n=[],e=[],t=(c,l,h,d,m,x,v,S)=>(S?e:n).push(c,l,h,d,m,x,v),i=(c,l)=>c[Math.floor(d3(l)*c.length)],s=Pl;t(0,10,-5,420,300,2,1840400);let a=[7232070,6640193,7823948,6179900,6968900];for(let c=s;c<150;c+=22)for(let l=-210;l<210;l+=22){let h=((c-s)/22&1)*11;t(l+h+11,c+11,-2,20.6,20.6,4,i(a,l*7+c*13))}for(let c=34;c<160;c+=8)t(0,c,.6,30,8,1.2,8003106),t(-16,c,.7,3,8,1.4,13146682),t(16,c,.7,3,8,1.4,13146682);let r=[8024164,7366491,8747628,6840404,7760732,8286818];for(let c=0;c<20;c++){let l=c*10+5,h=(c&1)*13;for(let d=-208;d<=208;d+=26)t(d+h,s-7,l,25,14,9.4,i(r,c*31+d))}for(let c=-208;c<=208;c+=26)t(c,s+3,4,26,6,8,4077618);for(let c of[-or,or]){t(c,s+8,4,28,22,8,4866875);for(let l=0;l<17;l++)t(c,s+8,13+l*10,20,16,9.4,i([9668728,9010798,10260608],c+l*17));t(c,s+8,184,28,22,8,4866875)}for(let c of[-or,or])t(c,s+19,fo-12,4,6,4,2760728),t(c,s+22,fo-6,5,5,14,6965802),t(c,s+22,fo+2,7,7,3,3811866);t(-150,s+30,12,22,22,24,8016948),t(-150,s+30,6,23,23,2,3816e3),t(-150,s+30,19,23,23,2,3816e3),t(150,s+30,11,24,22,22,9071168),t(150,s+30,22.5,25,23,2,5914660);let o=(c,l,h,d,m)=>{for(let x=-c;x<=c;x+=m)for(let v=-c;v<=c;v+=m)Math.hypot(v,x)<=c&&t(v,x,l+h/2,m,m,h,i(d,v*3+x*5))};o(48,0,7,[5129790,5655876,4603704],6),o(40,7,6,[9076850,9734780,8287334],6);for(let c=0;c<40;c++){let l=c*Math.PI*2/40;t(Math.cos(l)*38,Math.sin(l)*38,rr-.6,5,5,1.4,c%2?15253600:13146682)}return o(26,rr-1.4,1.6,[7103062,7629148],6),{lit:gp(n,!1),glow:e.length?gp(e,!0):null}}function p3(){yt.enabled=!1;let n=document.createElement("canvas");n.width=n.height=8;let e=new qa({canvas:n,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,stencil:!1,powerPreference:"low-power"});e.outputColorSpace=is,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=kr;let t=new $n,i=new Si;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=new Js(16771276,4864040,Math.PI*.6);s.position.set(0,0,1),t.add(s);let a=new ta(16773336,Math.PI*.62),r=new Ft;t.add(r),a.target=r,a.position.set(-90,220,300),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-.002,a.shadow.normalBias=.6,Object.assign(a.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900}),t.add(a);let o=[-or,or].map(f=>{let u=new ea(16751176,0,260,1.2);return u.position.set(f,Pl+40,fo+10),t.add(u),u}),c=u3();t.add(c.lit),c.glow&&t.add(c.glow);let l=new kt({color:8006186}),h=new kt({color:3806228}),d=new kt({color:14727248}),m=new kt({color:5913122}),x=[],v=(f,u,_,A,E,T,R)=>{let I=Hi(f,u,_);x.push(I);let C=new lt(I,A);return C.position.set(E,T,R),C.castShadow=!0,C.receiveShadow=!0,t.add(C),C},S=Pl+2,p=72;for(let f of[-50,50])v(42,3,3,m,f,S,p+48),v(4,4,4,d,f-22,S,p+48),v(4,4,4,d,f+22,S,p+48),v(32,2,76,h,f,S-1,p+8),v(27,2.4,70,l,f,S-1.4,p+10),v(11,2.4,10,l,f-8,S-1.4,p-30),v(11,2.4,10,l,f+8,S-1.4,p-30),v(9,2,9,d,f,S-3,p+20),v(3.6,2,18,d,f,S-3.2,p+20),v(18,2,3.6,d,f,S-3.2,p+20);let y=new Qe;t.add(y);let b=qf(y),M=jf(t),g=new ze,w=-1;return{canvas:n,render(f,u){let _=Math.max(16,u.W|0),A=Math.max(16,u.H|0),E=u.t||0;(n.width!==_||n.height!==A)&&e.setSize(_,A,!1);let T=Math.min(A/(_>A*1.1?150:132),_/(_>420?170:150));i.projectionMatrix.fromArray(f3(62,_,A,T)).transpose(),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),u.banner!==void 0&&u.banner!==w&&(w=u.banner,l.color.setHex(w),h.color.copy(g.setHex(w).multiplyScalar(.45)));let R=Array.isArray(f)?f:f?[f]:[];b.update(R.map(P=>Object.assign({},P,{x:P.x||0,y:P.y||0,z:rr+(P.z||0)})),E);let I=[];o.forEach((P,F)=>{let O=.8+.2*Math.sin(E*11+F*2.1)*Math.sin(E*7.3+F);P.intensity=Math.PI*2.2*O;let z=P.position.x;for(let N=0;N<7;N++){let G=(E*1.6+N/7+F*.37)%1;I.push(z+Math.sin(N*2.3+E*5)*2.5*(1-G),Pl+22,fo+4+G*16,4.5*(1-G)+1,G<.35?16773280:G<.7?16752704:13647904,1)}});for(let P=0;P<14;P++){let F=(E*.12+P/14)%1,O=Math.sin(P*12.9898)*110,z=-30+Math.cos(P*4.1)*40;I.push(O+Math.sin(E+P)*6,z,10+F*170,1.6*(1-F)+.4,P%3?16756832:16769184,1)}let C=u.fx;if(C&&C.k>0){let P=C.col||16765040,F=Math.min(1,C.k);for(let O=0;O<32;O++){let z=O*Math.PI*2/32+E*(1.5+2*F),N=44+(C.burst||0)*40;I.push(Math.cos(z)*N,Math.sin(z)*N,rr+2+Math.max(0,Math.sin(z*3+E*7))*10*F,(2+2*F)*(1-.6*(C.burst||0)),O%3?P:16777215,1)}for(let O=0;O<16;O++){let z=(E*1.4+O/16)%1,N=O*2.4+E*2;I.push(Math.cos(N)*(20+z*14),Math.sin(N)*(20+z*14),rr+z*110*F,3*(1-z)+.6,O%2?P:16777215,1)}if(C.core&&R[0]){let O=R[0].face||0,z=Math.cos(O)*22,N=Math.sin(O)*22,G=rr+38,H=3+9*C.core.k+Math.sin(E*18)*1.2,$=C.core.col;I.push(z,N,G-H*.3,H*.6,16777215,1),I.push(z,N,G-H*.5,H,$,1);for(let K=0;K<8;K++){let V=(E*3+K/8)%1,ie=K*2.1+E,ne=34*(1-V)+5;I.push(z+Math.cos(ie)*ne,N+Math.sin(ie)*ne,G+(1-V)*8*Math.sin(K),1.4+V,$,1)}}}return M.update(I),e.setRenderTarget(null),e.setClearColor(1182728,1),e.clear(),e.render(t,i),n},dispose(){b.dispose(),M.dispose(),c.lit.userData.dispose(),c.glow&&c.glow.userData.dispose(),x.forEach(f=>f.dispose()),[l,h,d,m].forEach(f=>f.dispose()),e.dispose()}}}function qf(n){let e=new Map,t=new Map,i=new Map,s=0,a=0,r=o=>{let c=o.kind==="wpn"?$y(o.wart):o.kind==="house"?t3():o.kind==="prop"?Qy(o.prop,o.cols):o.kind==="form"?Gy():o.kind==="wolf"?Hy():o.kind==="gwolf"?Zy():o.kind==="boss"?ip(o.art):o.kind==="rig"||o.kind==="det"&&Tf.Detective&&o.spec?wp(o.spec||{},o.name||"Detective",o.art):By(o.art);if(c.phase=s++*1.7,n.add(c.root),o.kind!=="wpn"&&o.kind!=="house"&&o.kind!=="prop"){c.chr=!0,c.xrs=[];let l=[];c.root.traverse(h=>{h.isMesh&&!h.isInstancedMesh&&!h.userData.nomark&&!h.userData.xr&&l.push(h)});for(let h of l){h.renderOrder=10;let d=new lt(h.geometry,Cy);d.renderOrder=5,d.userData.xr=1,d.visible=!1,d.frustumCulled=h.frustumCulled,h.add(d),c.xrs.push(d)}}return c};return{update(o,c){a++;let l=new Map;for(let h of o)if(h.uid){let d=t.get(h.uid);d&&d.key===(h.key||h.kind||"det")&&d.used!==a&&(d.used=a,l.set(h,d))}for(let h of o){let d=h.key||h.kind||"det",m=e.get(d)||(e.set(d,[]),e.get(d)),x=l.get(h);x||(x=m.find(v=>v.used!==a),x||(x=r(h),x.key=d,m.push(x),x.head&&h.kind==="rig"&&!i.has(d)&&(x.root.updateMatrixWorld(!0),i.set(d,new ci().setFromObject(x.head).max.z)),x.boss&&!i.has(d)&&i.set(d,x.top)),x.used=a,x.uid!==h.uid&&(t.delete(x.uid),x.uid=h.uid,x.lt=void 0,h.uid&&t.set(h.uid,x))),x.root.visible=!0,h3(x,h,c)}e.forEach(h=>{for(let d of h)d.used!==a&&(d.root.visible=!1)})},xray(o){let c=0;return e.forEach(l=>{for(let h of l){if(!h.chr)continue;let d=o&&h.used===a&&!!h.uid&&String(h.uid)[0]==="p";if(d&&c++,h.xron!==d){h.xron=d;for(let m of h.xrs)m.visible=d}}}),c},top:o=>i.get(o),dispose(){e.forEach(o=>o.forEach(c=>{n.remove(c.root),c.dispose()}))}}}var Yi=Math.PI/180,xs={calm:{th:40*Yi,dm:1,w:4},open:{th:46*Yi,dm:1.1,w:4},forest:{th:34*Yi,dm:.85,w:4},haven:{th:40*Yi,dm:.95,w:4},fight:{th:44*Yi,dm:1,w:4.5},boss:{th:52*Yi,dm:1.1,w:3.2},talk:{th:28*Yi,dm:.65,w:8},fly:{th:70*Yi,dm:2,w:4}},$f=2.5,Tp={th:4*Yi,dm:1.08},Ol=(n,e,t)=>n+(e-n)*t,Yf=(n,e,t)=>n<e?e:n>t?t:n;function m3(n){if(n.calm)return Object.assign({zone:"calm"},xs.calm);let e;if(n.talk)e=Object.assign({zone:"talk"},xs.talk);else if(n.boss)e=Object.assign({zone:"boss"},xs.boss),e.dm=Yf(n.boss.d/320,1.1,1.45);else if(n.foes&&n.foes.n>=3)e=Object.assign({zone:"fight"},xs.fight),e.dm=Yf(n.foes.d/280,1,1.25);else if(n.haven)e=Object.assign({zone:"haven"},xs.haven);else{let t=Yf(((n.dense||0)-.15)/.3,0,1),i=xs.open,s=xs.forest;e={zone:t>.5?"forest":"open",th:Ol(i.th,s.th,t),dm:Ol(i.dm,s.dm,t),w:4}}if(n.jump&&(e.th+=Tp.th,e.dm*=Tp.dm),n.fly>=0&&n.fly<$f){let t=1-Math.pow(1-n.fly/$f,3),i=xs.fly;e={zone:"fly",th:Ol(i.th,e.th,t),dm:Ol(i.dm,e.dm,t),w:30}}return e}function g3(n,e,t,i,s,a,r=0){let o=n[e]-(i-r*a),c=n[t]-r,l=Math.exp(-s*a),h=c+s*o;n[e]=i+(o+h*a)*l,n[t]=r+(c-s*h*a)*l}var Zf=(n,e)=>(Math.sin(n*e)+Math.sin(n*e*1.71+1.3)*.6+Math.sin(n*e*2.93+4.1)*.3)/1.9,Kf={move:9,roll:1.5*Yi};function x3(n,e,t){if(t||!(n>0))return{x:0,y:0,roll:0};let i=Math.min(1,n)**2;return{x:Kf.move*i*Zf(e,31),y:Kf.move*i*Zf(e+7,29),roll:Kf.roll*i*Zf(e+3,23)}}var fr=(n,e,t)=>{let i=Math.imul(n*73856093^e*19349663^t*83492791,1540483477);return i^=i>>>13,i=Math.imul(i,668265261),((i^i>>>15)>>>0)/4294967296},Vs={max:6,cell:170,band:[10,300],top:[.04,.12],odds:.62};function Qf(n,e=1,t=Vs.max){if(!n||!n.persp)return[];let i=kl(n,n.W/2,n.H+120,0),s=cr(n,i.x,i.y,0),a=s.k||n.s,r=n.W/a*.75+300,o=Vs.cell,c=[],l=Math.floor((i.x-r)/o),h=Math.ceil((i.x+r)/o),d=Math.floor((i.y-r)/o),m=Math.ceil((i.y+r)/o);for(let x=l;x<=h;x++)for(let v=d;v<=m;v++){if(fr(x,v,e)>Vs.odds)continue;let p=(x+.2+.6*fr(v,x,e+1))*o,y=(v+.2+.6*fr(x+7,v,e+2))*o,b=cr(n,p,y,0);if(b.y<n.H+Vs.band[0]||b.y>n.H+Vs.band[1]||b.x<-60||b.x>n.W+60||b.w<60)continue;let M=n.H*(1-(Vs.top[0]+(Vs.top[1]-Vs.top[0])*fr(x,v+3,e))),g=cr(n,p,y,100),w=(b.y-g.y)/100;w<=0||c.push({x:p,y,h:Math.min(900,(b.y-M)/w),r:fr(x+3,v+5,e),sx:b.x})}for(c.sort((x,v)=>x.sx-v.sx);c.length>t;)c.splice(Math.floor(fr(c.length,3,e)*c.length),1);return c}function y3(n){let e=new Array($r.length).fill(1),t=i=>{e[hl(ll(i))]=1.15};return[...n.canopy,...n.shrub,...n.grass,...n.flower,n.trunk,n.gnd,n.glow,n.water.deep,n.water.shallow].forEach(t),e}var dr=4e3,Rp=1;function _3(n,e,t,i,s=Rp,a=dr){return[2/t,0,0,-2*n/t,0,-2/i,2*s/i,2*e/i,0,-1/a,-.01/a,e/a,0,0,0,1]}function uM(n,e,t,i,s,a,r,o){return{x:a/2+(n-i)*o,y:r/2+(e-t*Rp-s)*o}}function pM(n){yt.enabled=!1;let e=new qa({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.outputColorSpace=is,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=kr;let t=new $n,i=new Si;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=s0(e),a=l0(e),r=a0(t),o=h0(t),c=A0(t),l=T0(t,c),h=null,d=document.createElement("canvas");d.width=d.height=4;let m=new li(d);m.minFilter=m.magFilter=Mt,m.colorSpace=vn,m.flipY=!1,m.generateMipmaps=!1;let x=new zn(1,1);{let D=x.index.array;for(let Z=0;Z<D.length;Z+=3){let X=D[Z+1];D[Z+1]=D[Z+2],D[Z+2]=X}}let v=new Zt({map:m,transparent:!0,depthWrite:!1,blending:di,blendEquation:An,blendSrc:ei,blendDst:Ai,blendSrcAlpha:ui,blendDstAlpha:Xn}),S=[0,0],p=new lt(x,v);p.frustumCulled=!1,p.renderOrder=1,t.add(p);let y=null,b=null,M=Ka[0],g=null,w=null,f=!1,u=!1,_=new Qe;t.add(_);let A=qf(_),E=jf(_),T=new Map,R=new Map,I=new Qe;t.add(I);let C=new hi(1,1,1),P=new kt({color:1714712,side:2}),F=new kt({color:2241566,side:2}),O=new kt({color:2768932,side:2}),z=new kt({color:3824170,side:2}),N=new kt({color:4876850,side:2}),G=new kt({color:1840656,side:2}),H=[];for(let D=0;D<6;D++){let Z=new Qe,X=new Qe,J=new Qe,ee=(_e,Me,Ae,he,le,W,Pe,ve)=>{let Oe=new lt(C,_e);Oe.position.set(Me,Ae,he),Oe.scale.set(le,W,Pe),Oe.frustumCulled=!1,ve.add(Oe)},xe=new lt(C,G),ce=new Qe;xe.frustumCulled=!1,xe.scale.set(.1,.1,1),X.add(xe,ce);for(let _e=0;_e<26;_e++){let Me=_e*2.39+D,Ae=.44*Math.sqrt((_e+.5)/26),he=(_e*7+D*3)%5/5;ee([P,F,O][(_e+D)%3],Math.cos(Me)*Ae,Math.sin(Me)*Ae,.12*(1-Ae/.44)-.06+.08*he,.1+.07*he,.1+.07*((_e*3+D)%4)/4,.07+.04*((_e+D)%3)/2,ce)}for(let _e=0;_e<14;_e++){let Me=_e*2.4+D,Ae=.1+.4*((_e*37+D*11)%10)/10,he=.45+.55*((_e*13+D)%7)/7,le=new lt(C,_e%3?z:N);le.position.set(Math.cos(Me)*Ae,Math.sin(Me)*Ae,he/2),le.scale.set(.035,.035,he),le.rotation.set(Math.sin(Me)*.3,Math.cos(Me)*.3,0),le.frustumCulled=!1,J.add(le)}Z.add(X,J),Z.visible=!1,I.add(Z),H.push({g:Z,br:X,gr:J,trunk:xe,crown:ce})}for(let D of[P,F,O,z,N])ca(D);let $=D=>{let Z=(J,ee)=>ne.set(J).multiplyScalar(ee).getHex(),X=D.canopy||["#2a4a2a"];P.color.setHex(Z(X[0],.62)),F.color.setHex(Z(X[1]||X[0],.72)),O.color.setHex(Z(X[2]||X[0],.8)),G.color.setHex(Z(D.trunk||"#3a2a1a",.7)),z.color.setHex(Z(D.grass&&D.grass[0]||"#4a7a3a",.7)),N.color.setHex(Z(D.grass&&D.grass[1]||"#5a8a42",.8))},K=()=>{w&&(!!w.userData.light!==u||w.userData.pixel===f)&&(t.remove(w),w.userData.dispose(),w=null),!w&&g&&(w=b0(g,M,u,!f),y=null,a.forget(),t.add(w)),_.visible=f},V=new pt,ie=new ze,ne=new ze,ge=new ze,se=(D,Z,X)=>"#"+ne.set(D).lerp(ge.set(Z),X).getHexString(),pe=Math.PI/180,Se=new Set(["oak","pine","maple","willow","cypress","dead"]);function B(D,Z,X){let J=!!D,ee=Z.cut||{},xe=Z.wx||{},ce=Z.night||0,_e=Z.hour===void 0?12:Z.hour,Me=xe.rain||0,Ae=xe.snow||0,he=xe.gloom||0,le=!!u;D&&X.cam.value.set(D.persp?1:0,gs,D.far||4e3,D.Dw||0),X.depthR.value=dr;let W=J&&!ee.fog?Math.min(.72,.16+.28*Me+.2*Ae+.14*he+.03*ce+(Z.stage===8?.24:0)):0;W&&(ne.set(M.sky).lerp(ge.set("#8e99a8"),Math.min(1,Me+he*.6)).lerp(ge.set("#e8eef6"),Ae*.5).lerp(ge.set("#33405a"),ce*.6),X.fogCol.value.set(ne.r,ne.g,ne.b)),X.fog.value.set(W,260,1400,0),X.dof.value.set(J&&!le&&!ee.dof?1:0,180,320,3*(Z.rw||Z.W)/Z.W);let Pe=_e>=7&&_e<17.5&&ce<.2,ve=J&&!le&&!ee.shafts&&Pe&&Se.has(M.tree)?.075*(1-Math.min(1,he+Me*.8)):0;if(ve>0&&Z.sun&&D){let k=Z.sun.dir,L=Math.hypot(k[0],k[1])||1,Q=-k[0]/L,be=-k[1]/L,ue=Q*D.R[0]+be*D.R[1],Ee=Q*D.U[0]+be*D.U[1],Te=Math.hypot(ue,Ee)||1;X.shaft.value.set(ve,ue/Te,Ee/Te,Z.time||0)}else X.shaft.value.x=0;ne.set(M.sun),X.shaftCol.value.set(ne.r,ne.g*.96,ne.b*.84);let Oe=Math.max(0,1-Math.abs(_e-18.2)/1.3),we=Math.max(0,1-Math.abs(_e-6)/1.1),tt=[1,1,1],Fe=(k,L,Q,be)=>{tt[0]*=1+(k-1)*be,tt[1]*=1+(L-1)*be,tt[2]*=1+(Q-1)*be};J&&(Fe(.95,.99,1.06,Math.min(1,Me+he*.5)),Fe(.99,1.01,1.05,Ae*.6),Fe(1.07,.98,.89,Oe),Fe(1.04,.98,.95,we),Fe(.96,.99,1.05,ce)),X.grade2.value.set(tt[0],tt[1],tt[2]),X.lift2.value.set(0,0,J?.006*ce:0),X.bloom.value=J&&!le&&!ee.dof?.6:0;let Ie=!le&&Z.fx||null;if(X.ray.value=Ie?1:0,Ie){let k=Q=>Q?1:0,L=a.ready&&a.of===w;X.fxA.value.set(k(Ie.ao),k(Ie.detail),k(Ie.sky),k(Ie.lampShadow)),X.fxB.value.set(k(Ie.reflect),k(Ie.wet),k(Ie.rim),k(Ie.glint)),X.fxC.value.set(k(Ie.lights),k(Ie.bounce),k(Ie.beams),k(Ie.full)),X.invM.value.copy(i.projectionMatrixInverse),X.hmOn.value=L?1:0,L&&(X.hmT.value=a.hm,X.sunT.value=a.sun,X.hmBox.value.copy(a.box),X.hmZ.value.copy(a.zr)),ne.set(M.sun),X.sunCol.value.set(ne.r,ne.g,ne.b),X.wetAmt.value=Math.min(1,xe.wet===void 0?Me:xe.wet),X.fxTime.value=Z.time||0,X.fxDbg.value=Z.fxDbg||0,Z.hero?X.heroW.value.set(Z.hero.x,Z.hero.y,on.z(Z.hero.x,Z.hero.y)+34):X.heroW.value.set(-1e6,-1e6,0)}if(Ie&&Z.sun){let k=D?D.R:Un,L=D?D.U:Yt,Q=Z.sun.dir,be=Q[0]*k[0]+Q[1]*k[1]+Q[2]*(k[2]||0),ue=Q[0]*L[0]+Q[1]*L[1]+Q[2]*(L[2]||0),Ee=Math.hypot(be,ue)||1;X.raySun.value.set(be/Ee,ue/Ee,Math.max(0,1-ce))}}return{underCanvas:d,underCtx:d.getContext("2d"),overCanvas:s.overCanvas,overCtx:s.overCtx,post:s,vegKinds:pf,setStage(D){for(let X of[b,w])X&&(t.remove(X),X.userData.dispose());w=null,g=D,M=D.story?Ka[[0,2,5][D.ci||0]||0]:yf(D.stage),ie.set(D.edge),b=w0(D,M,1.2),b?t.add(b):b=null,c.setWeather(M.weather);let Z=s.uniforms;return Z.grade.value.set(...M.grade),Z.lift.value.set(...M.lift),Z.sat.value=M.sat,Z.ink.value.set(...ne.set(M.ink).toArray()),s.setLut(y3(M)),$(M),K(),M},theme:()=>M,setVoxel(D,Z){return f=!!D,Z!==void 0&&(u=!!Z),K(),f},voxInfo:()=>({on:f,light:u,blocks:w?w.userData.blocks:0,...w?w.userData.info():{}}),voxTop:D=>A.top(D),debug:()=>({scene:t,vox:w,light:r,heroRoot:_,renderer:e}),frame(D){let Z=Math.round(D.W*D.dpr),X=Math.round(D.H*D.dpr);(n.width!==Z||n.height!==X)&&e.setSize(Z,X,!1);let J=!!(D.iso&&f&&w);s.size(J?D.rw:D.iw,J?D.rh:D.ih),(d.width!==D.iw||d.height!==D.ih)&&(d.width=D.iw,d.height=D.ih),(d.width!==S[0]||d.height!==S[1])&&(S[0]=d.width,S[1]=d.height,m.dispose());let ee=J?D.cam:null;V.set(...ee?zf(ee,dr):J?xp(D.cx,D.cy,D.W,D.H,D.s,dr):_3(D.cx,D.cy,D.vw,D.vh)),i.projectionMatrix.copy(V),i.projectionMatrixInverse.copy(V).invert();let xe=h===null?0:Math.min(.1,Math.max(0,(D.time||0)-h));h=D.time||0;let ce=l.update(xe,D);c.update(xe,D);let _e=(w&&w.userData.glows||[]).filter(le=>Math.abs(le.x-D.cx)<D.vw*.7&&Math.abs(le.y-D.cy)<D.vh*.7).map(le=>({x:le.x,y:le.y,z:le.z,col:le.col,r:120,i:.25+.5*(D.night||0)})),Me=r.update({cx:D.cx,cy:D.cy,vw:D.vw,vh:D.vh,sun:{dir:D.sun.dir,col:se(D.sun.col,M.sun,.35),i:D.sun.i},amb:{sky:se(D.amb.sky,M.sky,.25),ground:se(D.amb.ground,M.gnd,.5),i:D.amb.i},lights:D.lights.concat(_e,ce)});{let le=J&&!u&&D.fx||null,W=le&&(le.shadowHi||le.shadowMax);r.shadowRes(le&&le.shadowMax?4096:W?2048:1024),le&&w&&g&&(le.sky||le.lampShadow||le.beams)&&(a.of!==w&&(a.build(w,g.MW*g.T,g.MH*g.T),y=null),(le.beams||D.fxDbg===4)&&a.sunTo(D.sun.dir));let Pe=!!le&&(le.ao||le.detail||le.sky||le.lampShadow||le.lights||le.bounce);s.fx(Pe,!!(le&&le.full),le&&le.lights?Me.slice(Qr,Qr+24):null,le&&le.lampShadow?Me.slice(0,4):null,a.ready&&a.of===w?a.sky:null)}{let le=J&&D.push||[],W=Kt.push.value;for(let Pe=0;Pe<8;Pe++){let ve=le[Pe];ve?W[Pe].set(ve[0],ve[1],ve[2],ve[3]):W[Pe].w=0}}let Ae=D.wx||{};Kt.time.value=D.time||0,Kt.snow.value=Ae.snow||0,Kt.wet.value=Ae.wet||0,Kt.rain.value=Ae.rain||0,Kt.wind.value=D.reduced?.1:Ae.wind===void 0?.3:Ae.wind;{let le=Ae.dir===void 0?1:Ae.dir,W=Math.SQRT1_2;J?Kt.wdir.value.set(-W*le,W*le):Kt.wdir.value.set(-le,0)}b&&b.userData.update(D.time||0,(D.dayLight===void 0?1:D.dayLight)*(1-.22*(Ae.gloom||0)),J);{let le=w,W=(J?"v":"p")+Math.round(D.vw/40)+(ee&&ee.persp?"f"+Math.round(ee.th*20):"");le&&le.userData.update&&(!y||y.S!==le||y.key!==W||Math.hypot(y.x-D.cx,y.y-D.cy)>90)&&(y={S:le,key:W,x:D.cx,y:D.cy},le.userData.update(ee?(Pe,ve)=>Gf(ee,Pe,ve,160*D.s):J?(Pe,ve)=>Of(Pe,ve,D.cx,D.cy,D.W,D.H,D.s,160*D.s):(Pe,ve)=>Math.abs(Pe-D.cx)<D.vw/2+170&&ve>D.cy-D.vh/2-130&&ve<D.cy+D.vh/2+210))}p.position.set(D.cx,D.cy,2),p.scale.set(D.vw,D.vh,1),p.updateMatrix(),m.needsUpdate=!0,w&&w.userData.tide(D.tide||0),J||(Ri.on.value=0);{let le=Kt.wade.value,W=D.heroes||[],Pe=D.time||0,ve=0;for(let Oe of W){let we=on.wet(Oe.x,Oe.y),tt=Oe.key||Oe,Fe=T.get(tt);if(T.set(tt,we),Fe!==void 0&&Fe!==we&&c&&!D.reduced&&c.burst(Oe.x,Oe.y,on.water+1,["#e8f4f8",M.water.hi,M.water.foam],{n:16,power:1,up:70,life:.5,size:2,glow:!1}),we&&ve<8){Fe===!1&&R.set(tt,Pe);let Ie=R.get(tt),k=Ie===void 0?0:Math.max(0,1-(Pe-Ie)/.8);le[ve++].set(Oe.x,Oe.y,Oe.moving?1:.55,k)}}for(;ve<8;ve++)le[ve].z=0}J&&(mn.off=!!D.still,A.update(D.heroes||[],D.time||0),A.xray(D.xray!==!1),E.update(D.blocks||[]),Ri.on.value=D.fade===!1?0:1,ee&&(Ri.se.value=Math.sin(ee.th),Ri.ce.value=Math.cos(ee.th)),D.hero?Ri.hero.value.set(D.hero.x,D.hero.y):Ri.hero.value.set(-1e6,-1e6)),o.begin(D.cy,dr,D.cardLight,ee?{cx:ee.cx,cy:ee.cy,R:ee.R0,V:ee.V,depth:(le,W)=>Bf(ee,le,W,0),pz:ee.persp?[1,(ee.far+gs)/(ee.far-gs),-2*ee.far*gs/(ee.far-gs),ee.Dw]:null}:J?{cx:D.cx,cy:D.cy,R:Un,V:yp,depth:kf}:null);for(let le of D.cards)o.add(le.canvas,le.q,le.footY,le.dynamic,le.sink);o.end();let he=s.uniforms;he.tint.value.set(D.tint[0],D.tint[1],D.tint[2],D.tint[3]),he.edge.value=14*.5/dr,D.opts&&(he.usePal.value=D.opts.pal?1:0,he.useInk.value=D.opts.ink?1:0,he.useDither.value=D.opts.dither?1:0),he.charInk.value=J&&D.outline!==!1?Math.max(1,Math.round(D.rw/D.W*1.2)):0,he.dark.value=J&&D.dark||0;{let le=J&&D.lamp;he.lampOn.value=le?le.on:0,le&&(he.lamp.value.set(le.u,le.v,le.ax,le.ay),he.lampS.value.set(le.sx,le.sy))}B(ee,D,he);{let le=ee&&ee.persp&&D.fg?Qf(ee,D.fgSeed||1):[];for(let W=0;W<H.length;W++){let Pe=H[W],ve=le[W];if(Pe.g.visible=!!ve,!ve)continue;let Oe=D.fg==="branch",we=Oe?85+45*ve.r:90+50*ve.r,tt=Kt.wdir.value,Fe=Kt.wind.value,Ie=D.time||0,k=Fe*(.02+.018*Math.sin(Ie*(1.2+Fe)+W*1.7))+.006*Math.sin(Ie*1.9+W);Pe.br.visible=Oe,Pe.gr.visible=!Oe,Pe.g.position.set(ve.x,ve.y,0),Pe.g.rotation.set(-tt.y*k,tt.x*k,ve.r*6.283),Oe?(Pe.g.scale.set(we,we,we),Pe.trunk.scale.z=ve.h/we,Pe.trunk.position.z=ve.h/we/2,Pe.crown.position.z=ve.h/we):Pe.g.scale.set(we,we,ve.h)}}e.setRenderTarget(s.rt),e.setClearColor(ie,1),e.clear(),e.render(t,i),s.render()},stats:()=>c.counts(),dispose(){a.dispose(),C.dispose(),P.dispose(),F.dispose(),O.dispose(),z.dispose(),N.dispose(),G.dispose();for(let D of[b,w])D&&D.userData.dispose();A.dispose(),E.dispose(),c.dispose(),l.dispose(),s.dispose(),r.dispose(),o.dispose(),x.dispose(),v.dispose(),m.dispose(),e.dispose()}}}export{My as BOSS_BLOCKS,$f as CAM_FLY,_p as CAM_FOV,xs as CAM_ZONES,$r as DAYRIM64,dr as DEPTH_R,y4 as EXTRA_KINDS,on as GROUND,ya as HOUSE,Ff as ISO_ELEV,Un as ISO_R,Sy as ISO_TURN,Yt as ISO_U,Rp as SHEAR,Ka as STAGE_THEMES,X4 as THEME_KEYS,_4 as TREE_KINDS,pf as VEG_KINDS,S0 as WEATHER,fl as buildLut,Ly as camArea,Vf as camCorners,Bf as camDepth,Iy as camFit,Qf as camForeground,Gf as camInView,zf as camMatrix,cr as camProject,x3 as camShake,Py as camSpan,g3 as camSpring,kl as camUnproject,m3 as camZone,p3 as createPreview,pM as createWorld,kf as isoDepth,Of as isoInView,Ey as isoProject,Ay as isoScale,Ry as isoSpan,Ty as isoUnproject,a4 as lutLookup,hl as nearest,_3 as obliqueMatrix,uM as project,gf as scatterExtras,yf as themeFor,y3 as themeWeights};
