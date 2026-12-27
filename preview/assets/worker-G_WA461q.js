/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const he=1001,co=1003,mc=1006,hc=1008,i=1009,a=1014,o=1015,s=1016,c=1023,l=1026,u=1027,d=1030,f=2300,p=`srgb`,m=`srgb-linear`,h=`linear`,g=`srgb`;function _(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}const v={};function y(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function b(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function x(...e){e=b(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function S(...e){e=b(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function C(...e){let t=e.join(` `);t in v||(v[t]=!0,x(...e))}const w={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};var T=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};const E=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),D=Math.PI/180,O=180/Math.PI;function k(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(E[e&255]+E[e>>8&255]+E[e>>16&255]+E[e>>24&255]+`-`+E[t&255]+E[t>>8&255]+`-`+E[t>>16&15|64]+E[t>>24&255]+`-`+E[n&63|128]+E[n>>8&255]+`-`+E[n>>16&255]+E[n>>24&255]+E[r&255]+E[r>>8&255]+E[r>>16&255]+E[r>>24&255]).toLowerCase()}function A(e,t,n){return Math.max(t,Math.min(n,e))}function j(e,t,n){return(1-n)*e+n*t}function M(e){return 2**Math.floor(Math.log2(e))}function N(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var P=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(A(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},F=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:x(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(A(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(te.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(te.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this.z=A(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this.z=A(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ee.copy(this).projectOnVector(e),this.sub(ee)}reflect(e){return this.sub(ee.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(A(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};const ee=/*@__PURE__*/ new I,te=/*@__PURE__*/ new F;var L=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return C(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(R.makeScale(e,t)),this}rotate(e){return C(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(R.makeRotation(-e)),this}translate(e,t){return C(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(R.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};const R=/*@__PURE__*/ new L,ne=/*@__PURE__*/ new L().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),re=/*@__PURE__*/ new L().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),z=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:m,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=B(e.r),e.g=B(e.g),e.b=B(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=V(e.r),e.g=V(e.g),e.b=V(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?h:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[m]:{primaries:t,whitePoint:r,transfer:h,toXYZ:ne,fromXYZ:re,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:p},outputColorSpaceConfig:{drawingBufferColorSpace:p}},[p]:{primaries:t,whitePoint:r,transfer:g,toXYZ:ne,fromXYZ:re,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:p}}}),e}();function B(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function V(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let H;var ie=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{H===void 0&&(H=_(`canvas`)),H.width=e.width,H.height=e.height;let t=H.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=H}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=B(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(B(t[e]/255)*255):t[e]=B(t[e]);return{data:t,width:e.width,height:e.height}}return x(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let ae=0;var oe=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ae++}),this.uuid=k(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(se(r[t].image)):e.push(se(r[t]))}else e=se(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ie.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(x(`Texture: Unable to serialize Texture.`),{})}let ce=0;const le=/*@__PURE__*/ new I;var ue=class e extends T{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=he,a=he,o=mc,s=hc,l=c,u=i,d=e.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ce++}),this.uuid=k(),this.name=``,this.source=new oe(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=u,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new L,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(le).x}get height(){return this.source.getSize(le).y}get depth(){return this.source.getSize(le).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){x(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?x(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case he:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case he:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ue.DEFAULT_IMAGE=null,ue.DEFAULT_MAPPING=300,ue.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=A(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this.z=A(this.z,e.z,t.z),this.w=A(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this.z=A(this.z,e,t),this.w=A(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fe=class extends T{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new de(0,0,e,t),this.scissorTest=!1,this.viewport=new de(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ue({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new oe(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pe=class extends fe{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},me=class extends ue{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=co,this.minFilter=co,this.wrapR=he,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ue{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=co,this.minFilter=co,this.wrapR=he,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ge=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_e.setFromMatrixColumn(e,0).length(),i=1/_e.setFromMatrixColumn(e,1).length(),a=1/_e.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tt,e,nt)}lookAt(e,t,n){let r=this.elements;return at.subVectors(e,t),at.lengthSq()===0&&(at.z=1),at.normalize(),rt.crossVectors(n,at),rt.lengthSq()===0&&(Math.abs(n.z)===1?at.x+=1e-4:at.z+=1e-4,at.normalize(),rt.crossVectors(n,at)),rt.normalize(),it.crossVectors(at,rt),r[0]=rt.x,r[4]=it.x,r[8]=at.x,r[1]=rt.y,r[5]=it.y,r[9]=at.y,r[2]=rt.z,r[6]=it.z,r[10]=at.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_e.set(r[0],r[1],r[2]).length(),o=_e.set(r[4],r[5],r[6]).length(),s=_e.set(r[8],r[9],r[10]).length();i<0&&(a=-a),et.copy(this);let c=1/a,l=1/o,u=1/s;return et.elements[0]*=c,et.elements[1]*=c,et.elements[2]*=c,et.elements[4]*=l,et.elements[5]*=l,et.elements[6]*=l,et.elements[8]*=u,et.elements[9]*=u,et.elements[10]*=u,t.setFromRotationMatrix(et),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};const _e=/*@__PURE__*/ new I,et=/*@__PURE__*/ new ge,tt=/*@__PURE__*/ new I(0,0,0),nt=/*@__PURE__*/ new I(1,1,1),rt=/*@__PURE__*/ new I,it=/*@__PURE__*/ new I,at=/*@__PURE__*/ new I,ot=/*@__PURE__*/ new ge,st=/*@__PURE__*/ new F;var ct=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(A(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-A(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(A(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-A(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(A(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-A(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:x(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ot.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ot,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return st.setFromEuler(this),this.setFromQuaternion(st,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ct.DEFAULT_ORDER=`XYZ`;var lt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let ut=0;const dt=/*@__PURE__*/ new I,ft=/*@__PURE__*/ new F,U=/*@__PURE__*/ new ge,pt=/*@__PURE__*/ new I,mt=/*@__PURE__*/ new I,ht=/*@__PURE__*/ new I,W=/*@__PURE__*/ new F,gt=/*@__PURE__*/ new I(1,0,0),_t=/*@__PURE__*/ new I(0,1,0),en=/*@__PURE__*/ new I(0,0,1),tn={type:`added`},nn={type:`removed`},rn={type:`childadded`,child:null},an={type:`childremoved`,child:null};let on=!0,sn=!0;var cn=class e extends T{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ut++}),this.uuid=k(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new ct,r=new F,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new L}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=on,this.matrixWorldAutoUpdate=sn,this.matrixWorldNeedsUpdate=!1,this.layers=new lt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ft.setFromAxisAngle(e,t),this.quaternion.multiply(ft),this}rotateOnWorldAxis(e,t){return ft.setFromAxisAngle(e,t),this.quaternion.premultiply(ft),this}rotateX(e){return this.rotateOnAxis(gt,e)}rotateY(e){return this.rotateOnAxis(_t,e)}rotateZ(e){return this.rotateOnAxis(en,e)}translateOnAxis(e,t){return dt.copy(e).applyQuaternion(this.quaternion),this.position.add(dt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gt,e)}translateY(e){return this.translateOnAxis(_t,e)}translateZ(e){return this.translateOnAxis(en,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(U.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pt.copy(e):pt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?U.lookAt(mt,pt,this.up):U.lookAt(pt,mt,this.up),this.quaternion.setFromRotationMatrix(U),r&&(U.extractRotation(r.matrixWorld),ft.setFromRotationMatrix(U),this.quaternion.premultiply(ft.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?S(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tn),rn.child=e,this.dispatchEvent(rn),rn.child=null):S(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nn),an.child=e,this.dispatchEvent(an),an.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),U.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),U.multiply(e.parent.matrixWorld)),e.applyMatrix4(U),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tn),rn.child=e,this.dispatchEvent(rn),rn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mt,e,ht),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mt,W,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return C(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),on}static set DEFAULT_MATRIX_AUTO_UPDATE(e){C(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),on=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return C(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),sn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){C(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),sn=e}};cn.DEFAULT_UP=/*@__PURE__*/ new I(0,1,0);var ln=class extends cn{constructor(){super(),this.isGroup=!0,this.type=`Group`}};const un={type:`move`};var dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(un)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};const fn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pn={h:0,s:0,l:0},mn={h:0,s:0,l:0};function hn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=p){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,z.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=z.workingColorSpace){return this.r=e,this.g=t,this.b=n,z.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=z.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=A(t,0,1),n=A(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hn(i,r,e+1/3),this.g=hn(i,r,e),this.b=hn(i,r,e-1/3)}return z.colorSpaceToWorking(this,r),this}setStyle(e,t=p){function n(t){t!==void 0&&parseFloat(t)<1&&x(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:x(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);x(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=p){let n=fn[e.toLowerCase()];return n===void 0?x(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=B(e.r),this.g=B(e.g),this.b=B(e.b),this}copyLinearToSRGB(e){return this.r=V(e.r),this.g=V(e.g),this.b=V(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=p){return z.workingToColorSpace(_n.copy(this),e),Math.round(A(_n.r*255,0,255))*65536+Math.round(A(_n.g*255,0,255))*256+Math.round(A(_n.b*255,0,255))}getHexString(e=p){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=z.workingColorSpace){z.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,i=_n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=z.workingColorSpace){return z.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=p){z.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(mn),pn.s===0&&(pn.h=mn.h),mn.s===0&&(mn.h=pn.h);let n=j(pn.h,mn.h,t),r=j(pn.s,mn.s,t),i=j(pn.l,mn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};const _n=/*@__PURE__*/ new gn;gn.NAMES=fn;var er=class extends cn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ct,this.environmentIntensity=1,this.environmentRotation=new ct,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};const tr=/*@__PURE__*/ new I,nr=/*@__PURE__*/ new I,rr=/*@__PURE__*/ new I,ir=/*@__PURE__*/ new I,ar=/*@__PURE__*/ new I,or=/*@__PURE__*/ new I,sr=/*@__PURE__*/ new I,cr=/*@__PURE__*/ new I,lr=/*@__PURE__*/ new I,ur=/*@__PURE__*/ new I,dr=/*@__PURE__*/ new de,fr=/*@__PURE__*/ new de,pr=/*@__PURE__*/ new de;var mr=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tr.subVectors(e,t),r.cross(tr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){tr.subVectors(r,t),nr.subVectors(n,t),rr.subVectors(e,t);let a=tr.dot(tr),o=tr.dot(nr),s=tr.dot(rr),c=nr.dot(nr),l=nr.dot(rr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ir)!==null&&ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ir)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ir.x),s.addScaledVector(a,ir.y),s.addScaledVector(o,ir.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dr.setScalar(0),fr.setScalar(0),pr.setScalar(0),dr.fromBufferAttribute(e,t),fr.fromBufferAttribute(e,n),pr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dr,i.x),a.addScaledVector(fr,i.y),a.addScaledVector(pr,i.z),a}static isFrontFacing(e,t,n,r){return tr.subVectors(n,t),nr.subVectors(e,t),tr.cross(nr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),tr.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ar.subVectors(r,n),or.subVectors(i,n),cr.subVectors(e,n);let s=ar.dot(cr),c=or.dot(cr);if(s<=0&&c<=0)return t.copy(n);lr.subVectors(e,r);let l=ar.dot(lr),u=or.dot(lr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ar,a);ur.subVectors(e,i);let f=ar.dot(ur),p=or.dot(ur);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(or,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_r.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_r.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_r.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_r):_r.fromBufferAttribute(r,t),_r.applyMatrix4(e.matrixWorld),this.expandByPoint(_r);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ei.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ei.copy(e.boundingBox)),ei.applyMatrix4(e.matrixWorld),this.union(ei)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_r),_r.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(si),ci.subVectors(this.max,si),ti.subVectors(e.a,si),ni.subVectors(e.b,si),ri.subVectors(e.c,si),!fi(di,ti,ni,ri,ci)))return!1;ii.subVectors(ni,ti),ai.subVectors(ri,ni),oi.subVectors(ti,ri);let t=[0,-ii.z,ii.y,0,-ai.z,ai.y,0,-oi.z,oi.y,ii.z,0,-ii.x,ai.z,0,-ai.x,oi.z,0,-oi.x,-ii.y,ii.x,0,-ai.y,ai.x,0,-oi.y,oi.x,0];return fi(t,ti,ni,ri,ci)?(li.crossVectors(ii,ai),t=[li.x,li.y,li.z],fi(t,ti,ni,ri,ci)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_r).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_r).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};const gr=[/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I],_r=/*@__PURE__*/ new I,ei=/*@__PURE__*/ new hr,ti=/*@__PURE__*/ new I,ni=/*@__PURE__*/ new I,ri=/*@__PURE__*/ new I,ii=/*@__PURE__*/ new I,ai=/*@__PURE__*/ new I,oi=/*@__PURE__*/ new I,si=/*@__PURE__*/ new I,ci=/*@__PURE__*/ new I,li=/*@__PURE__*/ new I,ui=/*@__PURE__*/ new I,di=[1,0,0,0,1,0,0,0,1];function fi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ui.fromArray(e,a);let o=i.x*Math.abs(ui.x)+i.y*Math.abs(ui.y)+i.z*Math.abs(ui.z),s=t.dot(ui),c=n.dot(ui),l=r.dot(ui);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}const pi=/*@__PURE__*/ new I,mi=/*@__PURE__*/ new P;let hi=0;var gi=class extends T{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=o,this.version=0,this._normalizationScale=e===void 0?void 0:N(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix3(e),this.setXY(t,mi.x,mi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix3(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=N(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=N(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},_i=class extends gi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ea=class extends gi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ta=class extends gi{constructor(e,t,n){super(new Float32Array(e),t,n)}};const na=/*@__PURE__*/ new hr,ra=/*@__PURE__*/ new I,ia=/*@__PURE__*/ new I;var aa=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?na.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ra,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(ia)),this.expandByPoint(ra.copy(e.center).sub(ia)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let oa=0;const sa=/*@__PURE__*/ new ge,ca=/*@__PURE__*/ new cn,la=/*@__PURE__*/ new I,ua=/*@__PURE__*/ new hr,da=/*@__PURE__*/ new hr,fa=/*@__PURE__*/ new I,pa=/*@__PURE__*/ new I,ma=/*@__PURE__*/ new I;var ha=class e extends T{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=k(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ea:_i)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new L().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sa.makeRotationFromQuaternion(e),this.applyMatrix4(sa),this}rotateX(e){return sa.makeRotationX(e),this.applyMatrix4(sa),this}rotateY(e){return sa.makeRotationY(e),this.applyMatrix4(sa),this}rotateZ(e){return sa.makeRotationZ(e),this.applyMatrix4(sa),this}translate(e,t,n){return sa.makeTranslation(e,t,n),this.applyMatrix4(sa),this}scale(e,t,n){return sa.makeScale(e,t,n),this.applyMatrix4(sa),this}lookAt(e){return ca.lookAt(e),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ta(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&x(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)S(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ua.setFromBufferAttribute(n),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,ua.min),ma.addVectors(this.boundingBox.max,ua.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(ua.min),this.boundingBox.expandByPoint(ua.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&S(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)S(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(ua.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];da.setFromBufferAttribute(n),this.morphTargetsRelative?(pa.addVectors(ua.min,da.min),ma.addVectors(ua.max,da.max),ua.expandByPoint(pa),ua.expandByPoint(ma)):(ua.expandByPoint(da.min),ua.expandByPoint(da.max))}ua.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fa.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fa));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fa.fromBufferAttribute(a,t),o&&(la.fromBufferAttribute(e,t),fa.add(la)),r=Math.max(r,n.distanceToSquared(fa))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&S(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){S(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new P,p=new P,m=new P,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,C=new I;function w(e){x.fromBufferAttribute(r,e),C.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(C.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(C,y).normalize()),b.crossVectors(C,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&w(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fa.fromBufferAttribute(e,t),fa.normalize(),e.setXYZ(t,fa.x,fa.y,fa.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gi(a,r,i)}if(this.index===null)return x(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};const ga=/*@__PURE__*/ new I,_a=/*@__PURE__*/ new I,eo=/*@__PURE__*/ new L;var to=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ga.subVectors(n,t).cross(_a.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ga),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||eo.getNormalMatrix(e),r=this.coplanarPoint(ga).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let no=0;var ro=class extends T{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:no++}),this.uuid=k(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){x(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?x(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new to().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}};const io=/*@__PURE__*/ new I,ao=/*@__PURE__*/ new I,oo=/*@__PURE__*/ new I,so=/*@__PURE__*/ new I;var t=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,io)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=io.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(io.copy(this.origin).addScaledVector(this.direction,t),io.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ao.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),so.copy(this.origin).sub(ao);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=so.dot(this.direction),s=-so.dot(oo),c=so.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ao).addScaledVector(oo,d),f}intersectSphere(e,t){if(e.radius<0)return null;io.subVectors(e.center,this.origin);let n=io.dot(this.direction),r=io.dot(io)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,io)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,L=O-P*A,R=k-F*A,ne=j-P*N,re=M-F*N,z=ne*R-re*L,B=ee*re-te*ne,V=L*te-R*ee;if(r){if(z<0||B<0||V<0)return null}else if((z<0||B<0||V<0)&&(z>0||B>0||V>0))return null;let H=z+B+V;if(H===0)return null;let ie=I*(z*D+B*A+V*N);return(H>0?ie<0:ie>0)?null:this.at(ie/H,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lo=class extends ro{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new gn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ct,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};const uo=/*@__PURE__*/ new ge,fo=/*@__PURE__*/ new t,po=/*@__PURE__*/ new aa,mo=/*@__PURE__*/ new I,ho=/*@__PURE__*/ new I,go=/*@__PURE__*/ new I,_o=/*@__PURE__*/ new I,es=/*@__PURE__*/ new I,ts=/*@__PURE__*/ new I,ns=/*@__PURE__*/ new I,rs=/*@__PURE__*/ new P,is=/*@__PURE__*/ new P,as=/*@__PURE__*/ new P,os=/*@__PURE__*/ new de,ss=/*@__PURE__*/ new de,cs=/*@__PURE__*/ new I,ls=/*@__PURE__*/ new I;var us=class extends cn{constructor(e=new ha,t=new lo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ss.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(os.fromBufferAttribute(a[e],t),o?ss.addScaledVector(os,r):ss.addScaledVector(os.sub(n),r))}n.add(ss)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),fo.copy(e.ray).recast(e.near),po.containsPoint(fo.origin)===!1&&(fo.intersectSphere(po,mo)===null||fo.origin.distanceToSquared(mo)>(e.far-e.near)**2)||(uo.copy(i).invert(),fo.copy(e.ray).applyMatrix4(uo),(n.boundingBox===null||fo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ds(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ds(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ds(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ds(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ds(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ho),e.getVertexAttribute(`position`,c,go),e.getVertexAttribute(`position`,l,_o);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ls.copy(s),ls.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ls);return c<n.near||c>n.far?null:{distance:c,point:ls.clone(),object:e}}(e,t,n,r,ho,go,_o,cs);if(u){let t=new I;mr.getBarycoord(cs,ho,go,_o,t),i&&(e.getVertexAttribute(`uv`,s,rs),e.getVertexAttribute(`uv`,c,is),e.getVertexAttribute(`uv`,l,as),u.uv=new P().addScaledVector(rs,t.x).addScaledVector(is,t.y).addScaledVector(as,t.z)),a&&(e.getVertexAttribute(`uv1`,s,rs),e.getVertexAttribute(`uv1`,c,is),e.getVertexAttribute(`uv1`,l,as),u.uv1=new P().addScaledVector(rs,t.x).addScaledVector(is,t.y).addScaledVector(as,t.z)),o&&(e.getVertexAttribute(`normal`,s,es),e.getVertexAttribute(`normal`,c,ts),e.getVertexAttribute(`normal`,l,ns),u.normal=new I().addScaledVector(es,t.x).addScaledVector(ts,t.y).addScaledVector(ns,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new I,materialIndex:0};mr.getNormal(ho,go,_o,n.normal),u.face=n,u.barycoord=t}return u}var fs=class extends ue{constructor(e=null,t=1,n=1,r,i,a,o,s,c=co,l=co,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ps=class extends gi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};const ms=/*@__PURE__*/ new aa,hs=/*@__PURE__*/ new P(.5,.5),gs=/*@__PURE__*/ new I;var _s=class{constructor(e=new to,t=new to,n=new to,r=new to,i=new to,a=new to){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=hs.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gs.x=r.normal.x>0?e.max.x:e.min.x,gs.y=r.normal.y>0?e.max.y:e.min.y,gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};const ec=/*@__PURE__*/ new ge;var tc=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _s),n[e].setFromProjectionMatrix(ec,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _s),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nc=class extends ue{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends ue{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ic=class extends ue{constructor(e,t,n=a,r,i,o,s=co,c=co,u,d=l,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},r,i,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oe(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ac=class extends ic{constructor(e,t=a,n=301,r,i,o=co,s=co,c,u=l){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,r,i,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oc=class extends ue{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sc=class e extends ha{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ta(c,3)),this.setAttribute(`normal`,new ta(l,3)),this.setAttribute(`uv`,new ta(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cc=class e extends ha{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new I,g=new I;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ta(o,3)),this.setAttribute(`normal`,new ta(s,3)),this.setAttribute(`uv`,new ta(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},lc=class e extends ha{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new I,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ta(a,3)),this.setAttribute(`normal`,new ta(o,3)),this.setAttribute(`uv`,new ta(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uc=class e extends ha{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ta(u,3)),this.setAttribute(`normal`,new ta(d,3)),this.setAttribute(`uv`,new ta(f,2));function _(n){let i=p,a=new P,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class e extends uc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){x(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new P:new I);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new ge;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(A(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(A(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pc=class extends fc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends pc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}const gc=/*@__PURE__*/ new I,_c=/*@__PURE__*/ new I,el=/*@__PURE__*/ new r,tl=/*@__PURE__*/ new r,nl=/*@__PURE__*/ new r;var rl=class extends fc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(_c.subVectors(n[0],n[1]).add(n[0]),s=_c);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(gc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=gc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),el.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),tl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),nl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(el.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),tl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),nl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(el.calc(o),tl.calc(o),nl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function il(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function al(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ol(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var sl=class extends fc{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ol(e,n.x,r.x,i.x,a.x),ol(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends fc{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ol(e,n.x,r.x,i.x,a.x),ol(e,n.y,r.y,i.y,a.y),ol(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends fc{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends fc{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends fc{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2;return t.set(al(e,n.x,r.x,i.x),al(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends fc{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(al(e,n.x,r.x,i.x),al(e,n.y,r.y,i.y),al(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends fc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(il(a,o.x,s.x,c.x,l.x),il(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}},ml=/*#__PURE__*/ Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:rl,CubicBezierCurve:sl,CubicBezierCurve3:cl,EllipseCurve:pc,LineCurve:ll,LineCurve3:ul,QuadraticBezierCurve:dl,QuadraticBezierCurve3:fl,SplineCurve:pl}),hl=class extends fc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ml[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gl=class extends hl{constructor(e){super(),this.type=`Path`,this.currentPoint=new P,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ll(this.currentPoint.clone(),new P(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new dl(this.currentPoint.clone(),new P(e,t),new P(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sl(this.currentPoint.clone(),new P(e,t),new P(n,r),new P(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_l=class extends gl{constructor(e){super(e),this.uuid=k(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gl().fromJSON(n))}return this}};function eu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=tu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=tu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(fu(o))}i.sort(cu);for(let e=0;e<i.length;e++)n=lu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ru(a,o,n,s,c,l,0),o}function tu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ad(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ad(i/r|0,e[i],e[i+1],a);return a&&_u(a,a.next)&&(od(a),a=a.next),a}function nu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(_u(n,n.next)||gu(n.prev,n,n.next)===0)){if(od(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ru(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=du(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?au(e,r,i,a):iu(e))t.push(c.i,e.i,l.i),od(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ou(nu(e),t),ru(e,t,n,r,i,a,2)):o===2&&su(e,t,n,r,i,a):ru(nu(e),t,n,r,i,a,1);break}}}function iu(e){let t=e.prev,n=e.next;if(gu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&mu(r,o,i,s,a,c,p.x,p.y)&&gu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function au(e,t,n,r){let i=e.prev,a=e.next;if(gu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=du(f,p,t,n,r),_=du(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mu(o,l,s,u,c,d,v.x,v.y)&&gu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mu(o,l,s,u,c,d,y.x,y.y)&&gu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mu(o,l,s,u,c,d,v.x,v.y)&&gu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mu(o,l,s,u,c,d,y.x,y.y)&&gu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ou(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_u(r,i)&&ed(r,n,n.next,i)&&rd(r,i)&&rd(i,r)&&(t.push(r.i,n.i,i.i),od(n),od(n.next),n=e=i),n=n.next}while(n!==e);return nu(n)}function su(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hu(o,e)){let s=id(o,e);o=nu(o,o.next),s=nu(s,s.next),ru(o,t,n,r,i,a,0),ru(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function cu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function lu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_u(e,n))return n;do{if(_u(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);rd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&uu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=id(n,e);return nu(r,r.next),nu(n,n.next)}function uu(e,t){return gu(e.prev,e,t.prev)<0&&gu(t.next,e,e.next)<0}function du(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function fu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function mu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pu(e,t,n,r,i,a,o,s)}function hu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ed(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(rd(e,t)&&rd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(gu(e.prev,e,t.prev)||gu(e,t.prev,t))||_u(e,t)&&gu(e.prev,e,e.next)>0&&gu(t.prev,t,t.next)>0)}function gu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _u(e,t){return e.x===t.x&&e.y===t.y}function ed(e,t,n,r){let i=nd(gu(e,t,n)),a=nd(gu(e,t,r)),o=nd(gu(n,r,e)),s=nd(gu(n,r,t));return!!(i!==a&&o!==s||i===0&&td(e,n,t)||a===0&&td(e,r,t)||o===0&&td(n,e,r)||s===0&&td(n,t,r))}function td(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function nd(e){return e>0?1:e<0?-1:0}function rd(e,t){return gu(e.prev,e,e.next)<0?gu(e,t,e.next)>=0&&gu(e,e.prev,t)>=0:gu(e,t,e.prev)<0||gu(e,e.next,t)<0}function id(e,t){let n=sd(e.i,e.x,e.y),r=sd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ad(e,t,n,r){let i=sd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function od(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var cd=class{static triangulate(e,t,n=2){return eu(e,t,n)}},ld=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ud(e),dd(n,e);let a=e.length;t.forEach(ud);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,dd(n,t[e]);let o=cd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ud(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function dd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var fd=class e extends ha{constructor(e=new _l([new P(.5,.5),new P(-.5,.5),new P(-.5,-.5),new P(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ta(r,3)),this.setAttribute(`uv`,new ta(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?pd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new I,b=new I,x=new I}l||(f=d=u=p=0);let C=e.extractPoints(o),w=C.shape,T=C.holes;ld.isClockWise(w)||(w=w.reverse());for(let e=0,t=T.length;e<t;e++){let t=T[e];ld.isClockWise(t)&&(T[e]=t.reverse())}function E(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}E(w),T.forEach(E);let D=T.length,O=w;for(let e=0;e<D;e++){let t=T[e];w=w.concat(t)}function k(e,t,n){return t||S(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let A=w.length;function j(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new P(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new P(r/a,i/a)}let M=[];for(let e=0,t=O.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),M[e]=j(O[e],O[n],O[r]);let N=[],F,ee=M.concat();for(let e=0,t=D;e<t;e++){let t=T[e];F=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),F[e]=j(t[e],t[r],t[i]);N.push(F),ee=ee.concat(F)}let te;if(p===0)te=ld.triangulateShape(O,T);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=O.length;t<n;t++){let n=k(O[t],M[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=D;e<n;e++){let n=T[e];F=N[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=k(n[e],F[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=ld.triangulateShape(e,t)}let L=te.length,R=d+f;for(let e=0;e<A;e++){let t=l?k(w[e],ee[e],R):w[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<A;t++){let n=l?k(w[t],ee[t],R):w[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=O.length;e<t;e++){let t=k(O[e],M[e],r);re(t.x,t.y,c+n)}for(let e=0,t=T.length;e<t;e++){let t=T[e];F=N[e];for(let e=0,i=t.length;e<i;e++){let i=k(t[e],F[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=A*e;for(let e=0;e<L;e++){let n=te[e];z(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=A*e;for(let e=0;e<L;e++){let n=te[e];z(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<L;e++){let t=te[e];z(t[2],t[1],t[0])}for(let e=0;e<L;e++){let t=te[e];z(t[0]+A*s,t[1]+A*s,t[2]+A*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(O,t),t+=O.length;for(let e=0,n=T.length;e<n;e++){let n=T[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=A*e,a=A*(e+1);B(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function z(e,t,i){V(e),V(t),V(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[2])}function B(e,t,i,a){V(e),V(t),V(a),V(t),V(i),V(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);H(s[0]),H(s[1]),H(s[3]),H(s[1]),H(s[2]),H(s[3])}function V(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function H(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ml[i.type]().fromJSON(i)),new e(r,t.options)}};const pd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new P(a,o),new P(s,c),new P(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new P(o,1-c),new P(l,1-d),new P(f,1-m),new P(h,1-_)]:[new P(s,1-c),new P(u,1-d),new P(p,1-m),new P(g,1-_)]}};var md=class e extends ha{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ta(p,3)),this.setAttribute(`normal`,new ta(m,3)),this.setAttribute(`uv`,new ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hd=class e extends ha{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ta(p,3)),this.setAttribute(`normal`,new ta(m,3)),this.setAttribute(`uv`,new ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gd=class e extends ha{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new I,f=new I,p=new I;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ta(c,3)),this.setAttribute(`normal`,new ta(l,3)),this.setAttribute(`uv`,new ta(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_d=class e extends ha{constructor(e=new fl(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,s=new I,c=new P,l=new I,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ta(u,3)),this.setAttribute(`normal`,new ta(d,3)),this.setAttribute(`uv`,new ta(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ef=class extends ro{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new gn(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function tf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rf(i))i.isRenderTargetTexture?(x(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nf(e){let t={};for(let n=0;n<e.length;n++){let r=tf(e[n]);for(let e in r)t[e]=r[e]}return t}function rf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function af(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:z.workingColorSpace}const of={clone:tf,merge:nf};var sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lf=class extends ro{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new gn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new de().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uf=class extends lf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},df=class extends ro{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new gn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ct,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ff=class extends df{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new P(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new gn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return A(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return C(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){C(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pf=class extends ro{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mf=class extends ro{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _f=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ep=class extends _f{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},tp=class extends _f{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},np=class extends _f{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rp=class extends _f{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=op(n,t,g,y,r);i[p]=ip(x,o,_,b,m)}return i}};function ip(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ap(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function op(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ip(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ap(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hf(t,this.TimeBufferType),this.values=hf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hf(e.times,Array),values:hf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gf(e.settings)&&(n.settings={inTangents:hf(e.settings.inTangents,Array),outTangents:hf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case f:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return x(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return f;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gf(this.settings)&&(cp(this.settings.inTangents,e),cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gf(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(S(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(S(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){S(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){S(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){S(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function lp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sp.prototype.ValueTypeName=``,sp.prototype.TimeBufferType=Float32Array,sp.prototype.ValueBufferType=Float32Array,sp.prototype.DefaultInterpolation=2301;var up=class extends sp{constructor(e,t,n){super(e,t,n)}};up.prototype.ValueTypeName=`bool`,up.prototype.ValueBufferType=Array,up.prototype.DefaultInterpolation=f,up.prototype.InterpolantFactoryMethodLinear=void 0,up.prototype.InterpolantFactoryMethodSmooth=void 0;var dp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}};dp.prototype.ValueTypeName=`color`;var fp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}};fp.prototype.ValueTypeName=`number`;var pp=class extends _f{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)F.slerpFlat(i,0,a,c-o,a,c,s);return i}},mp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pp(this.times,this.values,this.getValueSize(),e)}};mp.prototype.ValueTypeName=`quaternion`,mp.prototype.InterpolantFactoryMethodSmooth=void 0;var hp=class extends sp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`string`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=f,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`vector`;var _p=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new gn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};const em=/*@__PURE__*/ new ge,tm=/*@__PURE__*/ new I,nm=/*@__PURE__*/ new I;var rm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=i,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(tm),nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){em.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(em,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};const im=/*@__PURE__*/ new I,am=/*@__PURE__*/ new F,om=/*@__PURE__*/ new I;var sm=class extends cn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(im,am,om),om.x===1&&om.y===1&&om.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(im,am,om.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(im,am,om),om.x===1&&om.y===1&&om.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(im,am,om.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};const cm=/*@__PURE__*/ new I,lm=/*@__PURE__*/ new P,um=/*@__PURE__*/ new P;var dm=class extends sm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=O*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(D*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return O*2*Math.atan(Math.tan(D*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cm.x,cm.y).multiplyScalar(-e/cm.z),cm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cm.x,cm.y).multiplyScalar(-e/cm.z)}getViewSize(e,t){return this.getViewBounds(e,lm,um),t.subVectors(um,lm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(D*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fm=class extends sm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pm=class extends rm{constructor(){super(new fm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mm=class extends _p{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new pm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hm=class extends ha{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},gm=class extends cn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dm(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new dm(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new dm(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new dm(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new dm(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new dm(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_m=class extends dm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};const eh=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),th=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),nh=[`material`,`materials`,`bones`,`map`],rh=[`__proto__`,`constructor`,`prototype`];var ih=class{constructor(e,t,n){let r=n||ah.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ah=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eh,``)}static parseTrackName(e){let t=th.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){x(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(rh.includes(r)||rh.includes(n.objectIndex)||rh.includes(i)||rh.includes(a)){S(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){S(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){S(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){S(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){S(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){S(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){S(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){S(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){S(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){S(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){S(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){S(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ah.Composite=ih,ah.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ah.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ah.prototype.GetterByBindingType=[ah.prototype._getValue_direct,ah.prototype._getValue_array,ah.prototype._getValue_arrayElement,ah.prototype._getValue_toArray],ah.prototype.SetterByBindingTypeAndVersioning=[[ah.prototype._setValue_direct,ah.prototype._setValue_direct_setNeedsUpdate,ah.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_array,ah.prototype._setValue_array_setNeedsUpdate,ah.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_arrayElement,ah.prototype._setValue_arrayElement_setNeedsUpdate,ah.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ah.prototype._setValue_fromArray,ah.prototype._setValue_fromArray_setNeedsUpdate,ah.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};const oh=/*@__PURE__*/ new P;var sh=class{constructor(e=new P(1/0,1/0),t=new P(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ch=class{constructor(){this.type=`ShapePath`,this.color=new gn,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new gl,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,i,a){return this.currentPath.bezierCurveTo(e,t,n,r,i,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(e,t){let n=!1,r=t.length;for(let i=0,a=r-1;i<r;a=i++){let r=t[i],o=t[a];r.y>e.y!=o.y>e.y&&e.x<(o.x-r.x)*(e.y-r.y)/(o.y-r.y)+r.x&&(n=!n)}return n}function t(t,n){let r=n.getCenter(new P);if(e(r,t))return r;let i=r.y,a=[],o=t.length;for(let e=0;e<o;e++){let n=t[e],r=t[(e+1)%o];if(n.y>i!=r.y>i){let e=n.x+(i-n.y)*(r.x-n.x)/(r.y-n.y);a.push(e)}}return a.length>1&&(a.sort((e,t)=>e-t),r.x=(a[0]+a[1])/2),r}let n=this.userData.style&&this.userData.style.fillRule||`nonzero`;n!==`nonzero`&&n!==`evenodd`&&(x(`Fill-rule "`+n+`" is not supported, falling back to "nonzero".`),n=`nonzero`);let r=n===`nonzero`?(e=>e!==0):(e=>!!(e&1)),i=[];for(let e of this.subPaths){let n=e.getPoints();if(n.length<3)continue;let r=ld.area(n);if(r===0)continue;let a=new sh;for(let e=0;e<n.length;e++)a.expandByPoint(n[e]);i.push({subPath:e,points:n,boundingBox:a,interiorPoint:t(n,a),absArea:Math.abs(r),winding:r<0?-1:1,container:null,exclude:!1,role:null})}i.sort((e,t)=>t.absArea-e.absArea);for(let t=0;t<i.length;t++){let n=i[t],a=0;for(let r=t-1;r>=0;r--){let t=i[r];if(t.boundingBox.containsBox(n.boundingBox)&&e(n.interiorPoint,t.points)){n.container=t.exclude?t.container:t,a=t.winding,n.winding+=a;break}}r(n.winding)===r(a)&&(n.exclude=!0)}for(let e of i)e.exclude||(e.role=e.container===null||e.container.role===`hole`?`outer`:`hole`);let a=[],o=/* @__PURE__ */ new Map;for(let e of i){if(e.exclude||e.role!==`outer`)continue;let t=new _l;t.curves=e.subPath.curves,a.push(t),o.set(e,t)}for(let e of i){if(e.exclude||e.role!==`hole`)continue;let t=o.get(e.container);if(!t)continue;let n=new gl;n.curves=e.subPath.curves,t.holes.push(n)}return a}};function lh(e,t,n,r){let l=function(e){switch(e){case i:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case s:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case a:case 1013:case o:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case 1021:return e*t;case 1028:case 1029:return e*t/l.components*l.byteLength;case d:case 1031:return e*t*2/l.components*l.byteLength;case 1022:return e*t*3/l.components*l.byteLength;case c:case 1033:return e*t*4/l.components*l.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?x(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function uh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dh(e){let t=/* @__PURE__ */ new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}const fh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`};var ph=class extends pe{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sc(5,5,5),i=new lf({name:`CubemapFromEquirect`,uniforms:tf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new us(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=mc),new gm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gm(1,10,null),this._boxMesh=new us(new sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(e,t,n){return new ph(e,{minFilter:hc,generateMipmaps:t,type:s,colorSpace:m,depthBuffer:n})}function gh(e,t,n){return new lf({name:e,uniforms:t,vertexShader:fh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _h(e){return gh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function eg(e){return gh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tg=class{constructor(e){this._cubeMapGenerator=new mh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(M(6/i),16),256),o=Math.min(2*a,256),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hh(a,!1,!1),n.texture.minFilter=mc);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(M(n),256),512);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};const G={common:{diffuse:{value:/*@__PURE__*/ new gn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new L},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new L},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new L}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new L},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new L}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new L}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new L},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new L},normalScale:{value:/*@__PURE__*/ new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new L},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new L}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new L}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new L}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new gn(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new gn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new L},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new L}},sprite:{diffuse:{value:/*@__PURE__*/ new gn(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new L},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new L},alphaTest:{value:0}}},ng={basic:{uniforms:/*@__PURE__*/ nf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:fh.meshbasic_vert,fragmentShader:fh.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ nf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:/*@__PURE__*/ new gn(0)},envMapIntensity:{value:1}}]),vertexShader:fh.meshlambert_vert,fragmentShader:fh.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ nf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:/*@__PURE__*/ new gn(0)},specular:{value:/*@__PURE__*/ new gn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fh.meshphong_vert,fragmentShader:fh.meshphong_frag},standard:{uniforms:/*@__PURE__*/ nf([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:/*@__PURE__*/ new gn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ nf([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:/*@__PURE__*/ new gn(0)}}]),vertexShader:fh.meshtoon_vert,fragmentShader:fh.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ nf([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:fh.meshmatcap_vert,fragmentShader:fh.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ nf([G.points,G.fog]),vertexShader:fh.points_vert,fragmentShader:fh.points_frag},dashed:{uniforms:/*@__PURE__*/ nf([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fh.linedashed_vert,fragmentShader:fh.linedashed_frag},depth:{uniforms:/*@__PURE__*/ nf([G.common,G.displacementmap]),vertexShader:fh.depth_vert,fragmentShader:fh.depth_frag},normal:{uniforms:/*@__PURE__*/ nf([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:fh.meshnormal_vert,fragmentShader:fh.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ nf([G.sprite,G.fog]),vertexShader:fh.sprite_vert,fragmentShader:fh.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new L},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fh.background_vert,fragmentShader:fh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new L}},vertexShader:fh.backgroundCube_vert,fragmentShader:fh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fh.cube_vert,fragmentShader:fh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fh.equirect_vert,fragmentShader:fh.equirect_frag},distance:{uniforms:/*@__PURE__*/ nf([G.common,G.displacementmap,{referencePosition:{value:/*@__PURE__*/ new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fh.distance_vert,fragmentShader:fh.distance_frag},shadow:{uniforms:/*@__PURE__*/ nf([G.lights,G.fog,{color:{value:/*@__PURE__*/ new gn(0)},opacity:{value:1}}]),vertexShader:fh.shadow_vert,fragmentShader:fh.shadow_frag}};ng.physical={uniforms:/*@__PURE__*/ nf([ng.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new L},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new L},clearcoatNormalScale:{value:/*@__PURE__*/ new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new L},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new L},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new L},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new L},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new gn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new L},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new L},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new L},transmissionSamplerSize:{value:/*@__PURE__*/ new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new L},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new gn(0)},specularColor:{value:/*@__PURE__*/ new gn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new L},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new L},anisotropyVector:{value:/*@__PURE__*/ new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new L}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag};const rg={r:0,b:0,g:0},ig=/*@__PURE__*/ new ge,ag=/*@__PURE__*/ new L;ag.set(-1,0,0,0,1,0,0,0,1);function og(e,t,n,r,i,a){let o=new gn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=/* @__PURE__ */ new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new tg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function _(t,r){t.getRGB(rg,af(e)),n.buffers.color.setClear(rg.r,rg.g,rg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new us(new sc(1,1,1),new lf({name:`BackgroundCubeMaterial`,uniforms:tf(ng.backgroundCube.uniforms),vertexShader:ng.backgroundCube.vertexShader,fragmentShader:ng.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ag),l.material.toneMapped=z.getTransfer(i.colorSpace)!==g,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new us(new md(2,2),new lf({name:`BackgroundMaterial`,uniforms:tf(ng.background.uniforms),vertexShader:ng.background.vertexShader,fragmentShader:ng.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=z.getTransfer(i.colorSpace)!==g,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=/* @__PURE__ */ new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(x(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&x(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&x(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ug(e){let t=this,n=null,r=0,i=!1,a=!1,o=new to,s=new L,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}const dg=/*@__PURE__*/ new I,fg=/*@__PURE__*/ new gn;var pg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fg));let h=new gm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,M(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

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
	`),this._integrationMaterial=gh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/16);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(256*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function mg(e){let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new pg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new pg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ph(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&C(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gg(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ea:_i)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _g(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function e_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:S(`WebGLInfo: Unknown draw mode:`,r)}}}}function t_(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new de;return{update:function(a,s,c){let l=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,a=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new me(g,m,h,d);_.type=o,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],o=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+c+0]=i.x,g[d+c+1]=i.y,g[d+c+2]=i.z,g[d+c+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+c+4]=i.x,g[d+c+5]=i.y,g[d+c+6]=i.z,g[d+c+7]=0),a===!0&&(i.fromBufferAttribute(s,t),g[d+c+8]=i.x,g[d+c+9]=i.y,g[d+c+10]=i.z,g[d+c+11]=s.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new P(m,h)},r.set(s,f),s.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function n_(e,t,n,r,i){let a=/* @__PURE__ */ new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=/* @__PURE__ */ new WeakMap}}}const r_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function i_(e,t,n,r,i,a){let o=new pe(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,d=null,f=new ha;f.setAttribute(`position`,new ta([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new ta([0,2,0,0,2,0],2));let p=new uf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new us(f,p),h=new fm(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&c===null&&(c=new pe(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}),l=new pe(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&d===null&&(d=new ic(t,n),a===!0&&(d.format=u,d.type=1020)),o.dispose(),o.depthTexture=r?d:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},z.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=r_[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}const a_=/*@__PURE__*/ new ue,o_=/*@__PURE__*/ new ic(1,1),s_=/*@__PURE__*/ new ac(1),c_=/*@__PURE__*/ new me,l_=/*@__PURE__*/ new e,u_=/*@__PURE__*/ new nc,d_=[],f_=[],p_=/* @__PURE__ */ new Float32Array(16),m_=/* @__PURE__ */ new Float32Array(9),h_=/* @__PURE__ */ new Float32Array(4);function g_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=d_[i];if(a===void 0&&(a=new Float32Array(i),d_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function __(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function e1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function t1(e,t){let n=f_[t];n===void 0&&(n=new Int32Array(t),f_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function n1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(__(n,t))return;e.uniform2fv(this.addr,t),e1(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(__(n,t))return;e.uniform3fv(this.addr,t),e1(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(__(n,t))return;e.uniform4fv(this.addr,t),e1(n,t)}}function o1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(__(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),e1(n,t)}else{if(__(n,r))return;h_.set(r),e.uniformMatrix2fv(this.addr,!1,h_),e1(n,r)}}function s1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(__(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),e1(n,t)}else{if(__(n,r))return;m_.set(r),e.uniformMatrix3fv(this.addr,!1,m_),e1(n,r)}}function c1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(__(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),e1(n,t)}else{if(__(n,r))return;p_.set(r),e.uniformMatrix4fv(this.addr,!1,p_),e1(n,r)}}function l1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(__(n,t))return;e.uniform2iv(this.addr,t),e1(n,t)}}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(__(n,t))return;e.uniform3iv(this.addr,t),e1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(__(n,t))return;e.uniform4iv(this.addr,t),e1(n,t)}}function p1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(__(n,t))return;e.uniform2uiv(this.addr,t),e1(n,t)}}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(__(n,t))return;e.uniform3uiv(this.addr,t),e1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(__(n,t))return;e.uniform4uiv(this.addr,t),e1(n,t)}}function _1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_1(o_):a_,n.setTexture2D(t||a,i)}function t0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||l_,i)}function n0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_1(s_):u_,n.setTextureCube(t||a,i)}function r0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||c_,i)}function i0(e,t){e.uniform1fv(this.addr,t)}function a0(e,t){let n=g_(t,this.size,2);e.uniform2fv(this.addr,n)}function o0(e,t){let n=g_(t,this.size,3);e.uniform3fv(this.addr,n)}function s0(e,t){let n=g_(t,this.size,4);e.uniform4fv(this.addr,n)}function c0(e,t){let n=g_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function l0(e,t){let n=g_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function u0(e,t){let n=g_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d0(e,t){e.uniform1iv(this.addr,t)}function f0(e,t){e.uniform2iv(this.addr,t)}function p0(e,t){e.uniform3iv(this.addr,t)}function m0(e,t){e.uniform4iv(this.addr,t)}function h0(e,t){e.uniform1uiv(this.addr,t)}function g0(e,t){e.uniform2uiv(this.addr,t)}function _0(e,t){e.uniform3uiv(this.addr,t)}function ev(e,t){e.uniform4uiv(this.addr,t)}function tv(e,t,n){let r=this.cache,i=t.length,a=t1(n,i),o;__(r,a)||(e.uniform1iv(this.addr,a),e1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_1(o_):a_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nv(e,t,n){let r=this.cache,i=t.length,a=t1(n,i);__(r,a)||(e.uniform1iv(this.addr,a),e1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||l_,a[e])}function rv(e,t,n){let r=this.cache,i=t.length,a=t1(n,i),o;__(r,a)||(e.uniform1iv(this.addr,a),e1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_1(s_):u_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function iv(e,t,n){let r=this.cache,i=t.length,a=t1(n,i);__(r,a)||(e.uniform1iv(this.addr,a),e1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||c_,a[e])}var av=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return n1;case 35664:return r1;case 35665:return i1;case 35666:return a1;case 35674:return o1;case 35675:return s1;case 35676:return c1;case 5124:case 35670:return l1;case 35667:case 35671:return u1;case 35668:case 35672:return d1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return h1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return r0}}(t.type)}},ov=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return i0;case 35664:return a0;case 35665:return o0;case 35666:return s0;case 35674:return c0;case 35675:return l0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return h0;case 36294:return g0;case 36295:return _0;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return iv}}(t.type)}},sv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};const cv=/(\w+)(\])?(\[|\.)?/g;function lv(e,t){e.seq.push(t),e.map[t.id]=t}function uv(e,t,n){let r=e.name,i=r.length;for(cv.lastIndex=0;;){let a=cv.exec(r),o=cv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lv(n,l===void 0?new av(s,e,t):new ov(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sv(s),lv(n,e)),n=e}}}var dv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let pv=0;const mv=/*@__PURE__*/ new L;function hv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}const gv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_v=/*@__PURE__*/ new I;function ey(e){return e!==``}function ty(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ny(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function iy(e){return e.replace(ry,ay)}function ay(e,t){let n=fh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return iy(n)}const oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sy(e){return e.replace(oy,cy)}function cy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ly(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}const uy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},dy={302:`ENVMAP_MODE_REFRACTION`},fy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function py(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return uy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:dy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:fy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ey).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ey).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ey).join(`
`)).length>0&&(v+=`
`)):(_=[ly(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ey).join(`
`),v=[ly(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=gv[t];return n===void 0?(x(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fh.colorspace_pars_fragment,function(e,t){let n=function(e){z._getMatrix(mv,z.workingColorSpace,e);let t=`mat3( ${mv.elements.map(e=>e.toFixed(4))} )`;switch(z.getTransfer(e)){case h:return[t,`LinearTransferOETF`];case g:return[t,`sRGBTransferOETF`];default:return x(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(z.getLuminanceCoefficients(_v),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_v.x.toFixed(4)}, ${_v.y.toFixed(4)}, ${_v.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ey).join(`
`)),o=iy(o),o=ty(o,n),o=ny(o,n),s=iy(s),s=ty(s,n),s=ny(s,n),o=sy(o),s=sy(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,C=y+v+s,w=fv(i,i.VERTEX_SHADER,b),T=fv(i,i.FRAGMENT_SHADER,C);i.attachShader(m,w),i.attachShader(m,T),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function E(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(w)||``,a=i.getShaderInfoLog(T)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,w,T);else{let e=hv(i,w,`vertex`),n=hv(i,T,`fragment`);S(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):x(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}i.deleteShader(w),i.deleteShader(T),D=new dv(i,m),O=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let O;this.getAttributes=function(){return O===void 0&&E(this),O};let k=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(m,37297)),k},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}let my=0;var hy=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gy(e),t.set(e,n)),n}},gy=class{constructor(e){this.id=my++,this.code=e,this.usedTimes=0}};function _y(e,t,n,r,i,a){let o=new lt,s=new hy,c=/* @__PURE__ */ new Set,l=[],u=/* @__PURE__ */ new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||y,b),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&x(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),C){let e=ng[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=m.isInstancedMesh===!0,F=m.isBatchedMesh===!0,I=!!i.map,ee=!!i.matcap,te=!!S,L=te&&S.isPMREMTexture===!0,R=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,V=!!i.displacementMap,H=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,et=ce&&!!i.diffuseRoughnessMap,tt=de&&!!i.iridescenceMap,nt=de&&!!i.iridescenceThicknessMap,rt=fe&&!!i.sheenColorMap,it=fe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=pe&&!!i.transmissionMap,lt=pe&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,U=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=L?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,W={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:F,batchingColor:F&&m._colorsTexture!==null,instancing:P,instancingColor:P&&m.instanceColor!==null,instancingMorph:P&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:z.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:I,matcap:ee,envMap:te,envMapMode:te&&S.mapping,envMapPMREM:L,envMapMaxLod:L?ht.length-1:null,envMapSize:L?ht[0].width:null,aoMap:R,lightMap:ne,bumpMap:re,normalMap:B,displacementMap:V,emissiveMap:H,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:et,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:fe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:pe,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:U,combine:i.combine,mapUv:I&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:V&&p(i.displacementMap.channel),emissiveMapUv:H&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(I||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:I&&i.map.isVideoTexture===!0&&z.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:H&&i.emissiveMap.isVideoTexture===!0&&z.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ng[t];n=of.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new py(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function e2(){let e=/* @__PURE__ */ new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function t2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t2),r.length>1&&r.sort(t||n2),i.length>1&&i.sort(t||n2)}}}function i2(){let e=/* @__PURE__ */ new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r2,e.set(t,[i])):n>=r.length?(i=new r2,r.push(i)):i=r[n],i},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function a2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new gn};break;case`SpotLight`:n={position:new I,direction:new I,color:new gn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new gn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new gn,groundColor:new gn};break;case`RectAreaLight`:n={color:new gn,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}let o2=0;function s2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c2(e){let t=new a2,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new ge,o=new ge;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l2(e){let t=new c2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u2(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l2(e),t.set(n,[a])):r>=i.length?(a=new l2(e),i.push(a)):a=i[r],a},dispose:function(){t=/* @__PURE__ */ new WeakMap}}}const d2=[/*@__PURE__*/ new I(1,0,0),/*@__PURE__*/ new I(-1,0,0),/*@__PURE__*/ new I(0,1,0),/*@__PURE__*/ new I(0,-1,0),/*@__PURE__*/ new I(0,0,1),/*@__PURE__*/ new I(0,0,-1)],f2=[/*@__PURE__*/ new I(0,-1,0),/*@__PURE__*/ new I(0,-1,0),/*@__PURE__*/ new I(0,0,1),/*@__PURE__*/ new I(0,0,-1),/*@__PURE__*/ new I(0,-1,0),/*@__PURE__*/ new I(0,-1,0)],p2=/*@__PURE__*/ new ge,m2=/*@__PURE__*/ new I,h2=/*@__PURE__*/ new I;function g2(e,t,n){let r=new _s,i=new P,c=new P,u=new de,f=new pf,p=new mf,m={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new lf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new ha;y.setAttribute(`position`,new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new us(y,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(t,n,f){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||t.length===0)return;this.type===2&&(x(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=C!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],g=m.shadow;if(g===void 0){x(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;i.copy(g.mapSize);let y=g.getFrameExtents();i.multiply(y),c.copy(g.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(c.x=Math.floor(h/y.x),i.x=c.x*y.x,g.mapSize.x=c.x),i.y>h&&(c.y=Math.floor(h/y.y),i.y=c.y*y.y,g.mapSize.y=c.y));let b=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=b,g.map===null||v===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){x(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new pe(i.x,i.y,{format:d,type:s,minFilter:mc,magFilter:mc,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new ic(i.x,i.y,o),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=l,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=co,g.map.depthTexture.magFilter=co}else m.isPointLight?(g.map=new ph(i.x),g.map.depthTexture=new ac(i.x,a)):(g.map=new pe(i.x,i.y),g.map.depthTexture=new ic(i.x,i.y,a)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=l,this.type===1?(g.map.depthTexture.compareFunction=b?518:515,g.map.depthTexture.minFilter=mc,g.map.depthTexture.magFilter=mc):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=co,g.map.depthTexture.magFilter=co);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==i.x||g.map.height!==i.y)&&g.map.setSize(i.x,i.y);let S=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,f);let C=g.camera.layers.mask&0xfffffffe?g.camera.layers:f.layers;for(let t=0;t<S;t++){let i=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m2.setFromMatrixPosition(m.matrixWorld),e.position.copy(m2),h2.copy(e.position),h2.add(d2[t]),e.up.copy(f2[t]),e.lookAt(h2),e.updateMatrixWorld(),n.makeTranslation(-m2.x,-m2.y,-m2.z),p2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(p2,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);u.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),_.viewport(u)}r=g.getFrustum(t),E(n,f,i,m,C,this.type)}g.isPointLightShadow!==!0&&this.type===3&&w(g,f),g.needsUpdate=!1}C=this.type,S.needsUpdate=!1,e.setRenderTarget(p,m,g)};function w(n,r){let a=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new pe(i.x,i.y,{format:d,type:s}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,v,b,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _2(e,t){let n=new function(){let t=!1,n=new de,r=null,i=new de(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=w[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=/* @__PURE__ */ new WeakMap,s={},c={},l={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new gn(0,0,0),C=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,I={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),L=new de().fromArray(ee),R=new de().fromArray(te);function ne(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),z(e.CULL_FACE),ie(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==T){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:S(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:S(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:S(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:S(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),C=0,m=t,T=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(V[n],V[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),C=l),m=t,T=!1}function ae(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function oe(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function se(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(k!==n||A!==i)&&(k=n,A=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==O&&(M&&e.lineWidth(t),O=t)},setPolygonOffset:se,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)},bindTexture:function(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},F=null,I={},l={},a={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new gn(0,0,0),C=0,T=!1,E=null,D=null,O=null,k=null,A=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function e4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new P,d=/* @__PURE__ */ new WeakMap,f=/* @__PURE__ */ new Set,p,m=/* @__PURE__ */ new WeakMap,g=/* @__PURE__ */ new Set,v=new FinalizationRegistry(e=>g.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):_(`canvas`)}function w(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=b(n,a));let o=t?b(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),x(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&x(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];x(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||x(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?h:z.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,x(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),v.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),v.unregister(t))}function N(e){I(e.target)}function F(e){ee(e.target)}function I(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function ee(t){t.removeEventListener(`dispose`,F),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}let L=0;function R(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)x(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)x(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(l);if(l.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=z.getPrimaries(z.workingColorSpace),r=o.colorSpace===``?null:z.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=w(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=me(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=O(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,S=d.__version===void 0||c===!0,C=l.dataReady,D=A(o,g),j;if(H(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=k(o.format===u,o.type),S){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,y,g.width,g.height);for(let t=0;t<6;t++){j=h[t].mipmaps;for(let r=0;r<j.length;r++){let i=j[r];o.format===1023?b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?C&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(j=o.mipmaps,b&&S){j.length>0&&D++;let t=ge(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<j.length;r++){let i=j[r];b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}T(o)&&o.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),d.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let re={1e3:e.REPEAT,[he]:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},B={[co]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[mc]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[hc]:e.LINEAR_MIPMAP_LINEAR},V={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function H(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&C(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=co,s=s!==1003&&s!==1006&&a.mipmaps.length>0?1004:co),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,B[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,B[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,V[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=z.getPrimaries(z.workingColorSpace),r=o.colorSpace===``?null:z.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=w(o.image,!1,i.maxTextureSize);r=me(o,r);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=O(o.internalFormat,m,h,o.normalized,o.colorSpace,o.isVideoTexture);H(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=p.__version===void 0||l===!0,S=d.dataReady,C=A(o,r);if(o.isDepthTexture)g=k(o.format===u,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,C,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,C,g,r.width,r.height),S&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],o.format!==1023){if(m!==null){if(y){if(S){if(o.layerUpdates.size>0){let r=lh(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,C,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,g,r.width,r.height,r.depth),S){if(o.layerUpdates.size>0){let t=lh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,h,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,C,g,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,C,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<C;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=ge(v[0]);n.texStorage2D(e.TEXTURE_2D,C,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);o.generateMipmaps=!1}else if(y){if(b){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,C,g,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);T(o)&&o.mipmapsAutoUpdate===!0&&E(c),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=O(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=O(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):R(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(z.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&x(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):S(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&x(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=R,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,F),j(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),H(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),H(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),T(a)&&E(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),H(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):I(t))}g.clear(),f.clear()}}function t4(e,t){return{convert:function(n,r=``){let i,a=z.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var n4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lf({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new us(new md(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r4=class extends T{constructor(e,t){super();let n=this,r=null,o=1,s=null,d=`local-floor`,f=1,p=null,m=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new n4,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],k=new P,A=null,j=null,M=new dm;M.viewport=new de;let N=new dm;N.viewport=new de;let F=[M,N],I=new _m,ee=null,te=null;function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,p||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}ee=null,te=null,b.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),_=null,g=null,h=null,r=null,T=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(k.width,k.height,!1),j!==null){let e=j.camera;e.fov=j.fov,e.zoom=j.zoom,e.updateProjectionMatrix(),j=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new dn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new dn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new dn,E[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&x(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){d=e,n.isPresenting===!0&&x(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return p||s},this.setReferenceSpace=function(e){p=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(m){if((r=m)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ne),C.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(k),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,s=null,d=null;C.depth&&(d=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?u:l,s=C.stencil?1020:a);let f={colorFormat:t.RGBA8,depthFormat:d,scaleFactor:o};h=this.getBinding(),g=h.createProjectionLayer(f),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new pe(g.textureWidth,g.textureHeight,{format:c,type:i,depthTexture:new ic(g.textureWidth,g.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new pe(_.framebufferWidth,_.framebufferHeight,{format:c,type:i,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),p=null,s=await r.requestReferenceSpace(d),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),I.near=N.near=M.near=t,I.far=N.far=M.far=n,(ee!==I.near||te!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),ee=I.near,te=I.far),I.layers.mask=e.layers.mask|6,M.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let i=e.parent,a=I.cameras;re(I,i);for(let e=0;e<a.length;e++)re(a[e],i);I.projectionMatrix.copy(M.projectionMatrix),I.projectionMatrixInverse.copy(M.projectionMatrixInverse),j===null&&e.isPerspectiveCamera&&(j={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=O*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,I,i)},this.getCamera=function(){return I},this.getFoveation=function(){if(g!==null||_!==null)return f},this.setFoveation=function(e){f=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(I)},this.getCameraTexture=function(e){return S[e]};let z=null,B=new uh;B.setAnimationLoop(function(t,i){if(m=i.getViewerPose(p||s),v=i,m!==null){let t=m.views;_!==null&&(e.setRenderTargetFramebuffer(T,_.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==I.cameras.length&&(I.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=F[n];o===void 0&&(o=new dm,o.layers.enable(n),o.viewport=new de,F[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(I.matrix.copy(o.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),i===!0&&I.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new oc,S[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,p||s)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}};const i4=/*@__PURE__*/ new ge,a4=/*@__PURE__*/ new L;a4.set(-1,0,0,0,1,0,0,0,1);function o4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,af(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function s4(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?x(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):x(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}const c4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let l4=null;var u4=class{constructor(e={}){let{canvas:t=function(){let e=_(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:v=i}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);b=n.getContextAttributes().alpha}else b=c;let C=v,w=/* @__PURE__ */ new Set([1033,1031,1029]),T=/* @__PURE__ */ new Set([i,a,1012,1020,1017,1018]),E=/* @__PURE__ */ new Uint32Array(4),D=/* @__PURE__ */ new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,j=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,ee=null,te=null,L=null,R=null;this._outputColorSpace=p;let ne=0,re=0,B=null,V=-1,H=null,ie=new de,ae=new de,oe=null,se=new gn(0),ce=0,le=t.width,ue=t.height,fe=1,me=null,_e=null,et=new de(0,0,le,ue),tt=new de(0,0,le,ue),nt=!1,rt=new _s,it=new tc,at=!1,ot=!1,st=new ge,ct=new I,lt=new de,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return B===null?fe:1}let U=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,W,gt,_t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,_n,er,tr;try{let e={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ir,!1),t.addEventListener(`webglcontextrestored`,ar,!1),t.addEventListener(`webglcontextcreationerror`,or,!1),U===null){let t=`webgl2`;if((U=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nr()}catch(e){throw t.removeEventListener(`webglcontextlost`,ir,!1),t.removeEventListener(`webglcontextrestored`,ar,!1),t.removeEventListener(`webglcontextcreationerror`,or,!1),S(`WebGLRenderer: `+e.message),e}function nr(){mt=new hg(U),mt.init(),_n=new t4(U,mt),ht=new lg(U,mt,e,_n),W=new _2(U,mt),ht.reversedDepthBuffer&&g&&W.buffers.depth.setReversed(!0),te=U.createFramebuffer(),L=U.createFramebuffer(),R=U.createFramebuffer(),gt=new e_(U),_t=new e2,en=new e4(U,mt,W,_t,ht,_n,gt),tn=new mg(P),nn=new dh(U),er=new sg(U,nn),rn=new gg(U,nn,gt,er),an=new n_(U,rn,nn,er,gt),pn=new t_(U,ht,en),un=new ug(_t),on=new _y(P,tn,mt,ht,er,un),sn=new o4(P,_t),cn=new i2,ln=new u2(mt),fn=new og(P,tn,W,an,b,u),dn=new g2(P,an,ht),tr=new s4(U,gt,ht,W),mn=new cg(U,mt,gt),hn=new _g(U,mt,gt),gt.programs=on.programs,P.capabilities=ht,P.extensions=mt,P.properties=_t,P.renderLists=cn,P.shadowMap=dn,P.state=W,P.info=gt}C!==1009&&(N=new i_(C,t.width,t.height,l,r,o));let rr=new r4(P,U);function ir(e){e.preventDefault(),y(`WebGLRenderer: Context Lost.`),F=!0}function ar(){y(`WebGLRenderer: Context Restored.`),F=!1;let e=gt.autoReset,t=dn.enabled,n=dn.autoUpdate,r=dn.needsUpdate,i=dn.type;nr(),gt.autoReset=e,dn.enabled=t,dn.autoUpdate=n,dn.needsUpdate=r,dn.type=i}function or(e){S(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function sr(e){let t=e.target;t.removeEventListener(`dispose`,sr),function(e){(function(e){let t=_t.get(e).programs;t!==void 0&&(t.forEach(function(e){on.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&on.releaseShaderCache(e)})(e),_t.remove(e)}(t)}function cr(e,t,n,r){ee!==null&&e.isNodeMaterial&&ee.setObject(r,e),at===!0&&un.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ti(e,t,r),e.side=0,e.needsUpdate=!0,ti(e,t,r),e.side=2):ti(e,t,r)}this.xr=rr,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){rr.isPresenting?x(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*fe,ue*fe).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)S(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){x(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),W.viewport(ie.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),W.scissor(ae.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){W.setScissorTest(nt=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(fn.getClearColor())},this.setClearColor=function(){fn.setClearColor(...arguments)},this.getClearAlpha=function(){return fn.getClearAlpha()},this.setClearAlpha=function(){fn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(B!==null){let t=B.texture.format;e=w.has(t)}if(e){let e=B.texture.type,t=T.has(e),n=fn.getClearColor(),r=fn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,U.clearBufferuiv(U.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,U.clearBufferiv(U.COLOR,0,D))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ee=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ir,!1),t.removeEventListener(`webglcontextrestored`,ar,!1),t.removeEventListener(`webglcontextcreationerror`,or,!1),N!==null&&N.dispose(),fn.dispose(),cn.dispose(),ln.dispose(),en.dispose(),_t.dispose(),tn.dispose(),an.dispose(),rn.dispose(),er.dispose(),tr.dispose(),on.dispose(),rr.dispose(),rr.removeEventListener(`sessionstart`,ur),rr.removeEventListener(`sessionend`,dr),fr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),en.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=B===null?P.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:z.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=tn.get(r.envMap||o,l),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=_t.get(r),x=A.state.lights;if(at===!0&&(ot===!0||e!==H)){let t=e===H&&r.id===V;un.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==un.numPlanes||b.numIntersection!==un.numIntersection)?S=!0:b.vertexAlphas===f&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===ei(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=_t.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ti(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):ti(r,t,i),ee&&r.isNodeMaterial&&ee.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(W.useProgram(w.program)&&(D=E=T=!0),r.id!==V&&(V=r.id,E=!0),T||H!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(U,`projectionMatrix`,e.projectionMatrix),k.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(U,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&k.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),H!==e&&(H=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(U,`sunShadowMap`,x.state.sunShadowMap,en),x.state.directionalShadowMap.length>0&&k.setValue(U,`directionalShadowMap`,x.state.directionalShadowMap,en),x.state.spotShadowMap.length>0&&k.setValue(U,`spotShadowMap`,x.state.spotShadowMap,en),x.state.pointShadowMap.length>0&&k.setValue(U,`pointShadowMap`,x.state.pointShadowMap,en)),i.isSkinnedMesh){k.setOptional(U,i,`bindMatrix`),k.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(U,`boneTexture`,e.boneTexture,en))}i.isBatchedMesh&&(k.setOptional(U,i,`batchingTexture`),k.setValue(U,`batchingTexture`,i._matricesTexture,en),k.setOptional(U,i,`batchingIdTexture`),k.setValue(U,`batchingIdTexture`,i._indirectTexture,en),k.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(U,`batchingColorTexture`,i._colorsTexture,en));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&pn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(l4===null&&(l4=new fs(c4,16,16,d,s),l4.name=`DFG_LUT`,l4.minFilter=mc,l4.magFilter=mc,l4.wrapS=he,l4.wrapT=he,l4.generateMipmaps=!1,l4.needsUpdate=!0),l4)),E){if(k.setValue(U,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&sn.refreshFogUniforms(j,a),sn.refreshMaterialUniforms(j,r,fe,ue,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}dv.upload(U,ni(b),j,en)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dv.upload(U,ni(b),j,en),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(U,`center`,i.center),k.setValue(U,`modelViewMatrix`,i.modelViewMatrix),k.setValue(U,`normalMatrix`,i.normalMatrix),k.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tr.update(n,w),tr.bind(n,w)}}return w}(e,t,n,r,i);W.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=rn.getWireframeAttribute(n))===void 0)return;u=2}let f=n.drawRange,p=n.attributes.position,m=f.start*u,h=(f.start+f.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;er.setup(i,r,c,n,l);let _,v=mn;if(l!==null&&(_=nn.get(l),(v=hn).setIndex(_)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(U.LINES)):v.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*ft()),i.isLineSegments?v.setMode(U.LINES):i.isLineLoop?v.setMode(U.LINE_LOOP):v.setMode(U.LINE_STRIP)}else i.isPoints?v.setMode(U.POINTS):i.isSprite&&v.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?nn.get(l).bytesPerElement:1,o=_t.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),ee!==null&&ee.renderStart(e,t,n),A=ln.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ee!==null&&ee.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=un.init(this.clippingPlanes,ot))===!0&&un.setGlobalState(this.clippingPlanes,t),ee!==null&&dn.render(A.state.shadowsArray,n,t);let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];cr(o,n,t,e),r.add(o)}else cr(i,n,t,e),r.add(i)}}),A=M.pop(),ee!==null&&ee.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=_t.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lr=null;function ur(){fr.stop()}function dr(){fr.start()}let fr=new uh;function pr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=an.update(e),a=e.material;a.visible&&k.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=an.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,lt.z,s,t)}}else a.visible&&k.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pr(i[e],t,n,r)}function mr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&un.setGlobalState(P.clippingPlanes,n),r&&W.viewport(ie.copy(r)),i.length>0&&gr(i,t,n),a.length>0&&gr(a,t,n),o.length>0&&gr(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function hr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new pe(1,1,{generateMipmaps:!0,type:e?s:i,minFilter:hc,samples:Math.max(4,ht.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:z.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],c=r.viewport||ie;a.setSize(c.z*P.transmissionResolutionScale,c.w*P.transmissionResolutionScale);let l=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(se),(ce=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),dt&&fn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&un.setGlobalState(P.clippingPlanes,r),gr(e,n,r),en.updateMultisampleRenderTarget(a),en.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_r(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(en.updateMultisampleRenderTarget(a),en.updateRenderTargetMipmap(a))}P.setRenderTarget(l,u,d),P.setClearColor(se,ce),p!==void 0&&(r.viewport=p),P.toneMapping=f}function gr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_r(o,t,n,s,l,c)}}function _r(e,t,n,r,i,a){ee!==null&&i.isNodeMaterial&&ee.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function ei(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ti(e,t,n){t.isScene!==!0&&(t=ut);let r=_t.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=on.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=on.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,sr),l=/* @__PURE__ */ new Map,r.programs=l,r.programVariants=/* @__PURE__ */ new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ri(e,s),d}else s.uniforms=on.getUniforms(e),ee!==null&&e.isNodeMaterial&&ee.build(e,n,s),e.onBeforeCompile(s,P),d=on.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=un.uniform),ri(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ei(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ni(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ri(e,t){let n=_t.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ii(e){let t=_t.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}fr.setAnimationLoop(function(e){lr&&lr(e)}),typeof self<`u`&&fr.setContext(self),this.setAnimationLoop=function(e){lr=e,rr.setAnimationLoop(e),e===null?fr.stop():fr.start()},rr.addEventListener(`sessionstart`,ur),rr.addEventListener(`sessionend`,dr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){S(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;ee!==null&&ee.renderStart(e,t);let n=rr.enabled===!0&&rr.isPresenting===!0,r=N!==null&&(B===null||n)&&N.begin(P,B);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rr.enabled===!0&&rr.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(rr.cameraAutoUpdate===!0&&rr.updateCamera(t),t=rr.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,B),A=ln.get(e,M.length),A.init(t),A.state.textureUnits=en.getTextureUnits(),M.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,2e3,t.reversedDepth),ot=this.localClippingEnabled,at=un.init(this.clippingPlanes,ot),k=cn.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,rr.enabled===!0&&rr.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&pr(e,t,-1/0,P.sortObjects)}pr(e,t,0,P.sortObjects),k.finish(),ee!==null&&ee.updateLights(A.state.lightsArray),P.sortObjects===!0&&k.sort(me,_e),(dt=rr.enabled===!1||rr.isPresenting===!1||rr.hasDepthSensing()===!1)&&fn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&un.beginShadows();let i=A.state.shadowsArray;if(dn.render(i,e,t),at===!0&&un.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hr(n,r,e,i[t]);dt&&fn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mr(k,e,n,n.viewport)}}else r.length>0&&hr(n,r,e,t),dt&&fn.render(e),mr(k,e,t)}B!==null&&re===0&&(en.updateMultisampleRenderTarget(B),en.updateRenderTargetMipmap(B)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),er.resetDefaultState(),V=-1,H=null,M.pop(),M.length>0?(A=M[M.length-1],en.setTextureUnits(A.state.textureUnits),at===!0&&un.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,ee!==null&&ee.renderEnd()},this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(e,t,n){let r=_t.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),_t.get(e.texture).__webglTexture=t,_t.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=_t.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){B=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=_t.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,W.viewport(ie),W.scissor(ae),W.setScissorTest(oe),V=-1;return}if(o.__webglFramebuffer===void 0)en.setupRenderTarget(e);else if(o.__hasExternalTextures)en.rebindTextures(e,_t.get(e.texture).__webglTexture,_t.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&_t.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);en.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=_t.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&en.useMultisampledRTT(e)===!1?_t.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(et).multiplyScalar(fe).round(),ae.copy(tt).multiplyScalar(fe).round(),oe=nt;if(n!==0&&(r=te),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(ie),W.scissor(ae),W.setScissorTest(oe),i){let r=_t.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=_t.get(e.textures[r]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=_t.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}V=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=ii(o);if(u.__formatReadable===!1){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,_n.convert(c),_n.convert(l),a)}finally{W.bindFramebuffer(U.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let f=ii(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,_n.convert(u),_n.convert(d),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(U.READ_FRAMEBUFFER,o);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(p),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;en.setTexture2D(e,0),W.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=_n.convert(t.format),_=_n.convert(t.type),v;t.isData3DTexture?(en.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(en.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(en.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=_t.get(e),r=_t.get(t),h=_t.get(n.__renderTarget),g=_t.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_t.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_t.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||_t.has(e)){let n=_t.get(e),r=_t.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,L),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,R);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){_t.get(e).__webglFramebuffer===void 0&&en.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?en.setTextureCube(e,0):e.isData3DTexture?en.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?en.setTexture2DArray(e,0):en.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){ne=0,re=0,B=null,W.reset(),er.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=z._getDrawingBufferColorSpace(e),t.unpackColorSpace=z._getUnpackColorSpace()}};const d4={paper:`#ece7da`,sheet:`#f3efe4`,ink:`#16150f`,blue:`#1d3fd8`},f4={enamel:[0xefe8d8,.34,0,.6,0,6],steel:[0xc2c5c6,.28,1,0,0,2],brass:[0xd29a45,.27,1,0,0,2],dark:[1776673,.46,.2,.15,0,6],blue:[2180572,.38,0,.55,0,6],paper:[0xf8f2e4,.92,0,0,0,5],wood:[0xa9703d,.56,0,.22,0,1],leaf:[3832396,.62,0,.1,0,6],screen:[725296,.18,0,.8,1,3],lamp:[0xfff4e0,.4,0,0,1,4],walnut:[6963494,.5,0,.35,0,1],cloth:[3359327,.95,0,0,0,5],coral:[0xe2573b,.42,0,.45,0,6],board:[1332543,.5,0,.5,0,6],rubber:[2368810,.85,0,0,0,6],skin:[0xf3ead9,.42,0,.4,0,6],copper:[0xc56f45,.3,1,0,0,2],sand:[0xdac7a2,.8,0,0,0,5],sky:[9417202,.4,0,.4,0,6],picture:[0xffffff,.3,0,.6,1,7],blade:[0xc9cdbf,.27,.92,0,1,8],slate:[1185300,.5,.3,.2,0,11],lime:[0xc8f04a,.4,0,0,1,9],tasks:[660544,.5,0,.15,1,10],core:[0xffffff,.3,0,.4,1,12],coal:[2896189,.42,.3,.3,0,6],alu:[0xb4bac4,.36,1,0,0,2],deck:[5068134,.5,.6,0,0,2],amber:[0xf0a02c,.38,0,.5,0,6],teal:[1874566,.4,0,.45,0,6]},p4=Object.fromEntries(Object.keys(f4).map((e,t)=>[e,t])),m4=Object.keys(f4).length,h4=[[1,.27,.045],[.05,.7,1],[.74,.86,1]],g4=`uniform highp sampler2D uBones; mat4 boneAt(float i) { int b = int(i + .5); ivec2 c = ivec2((b % 256) * 4, b / 256); return mat4(texelFetch(uBones, c, 0), texelFetch(uBones, c + ivec2(1, 0), 0), texelFetch(uBones, c + ivec2(2, 0), 0), texelFetch(uBones, c + ivec2(3, 0), 0)); }
vec3 boneNormal(mat4 b, vec3 n) { return mat3(b) * (n / max(vec3(1e-12), vec3(dot(b[0].xyz, b[0].xyz), dot(b[1].xyz, b[1].xyz), dot(b[2].xyz, b[2].xyz)))); }`,_4=Object.keys(f4).length,e3=Object.keys(f4).map(e=>({dark:.3,rubber:.3,screen:.42,tasks:.3,blue:.1,cloth:.14,walnut:.05,board:.12,coral:.05})[e]??0),t3=`vec2 octE(vec3 n) { n /= abs(n.x) + abs(n.y) + abs(n.z); return n.z >= 0. ? n.xy : (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); }
vec3 octD(vec2 e) { vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }`,n3=`uniform highp sampler2DShadow uShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float lit(vec3 w, float soft) { if (uShadowOn < .5) return 1.; vec4 s = uShadowM * vec4(w, 1.); s.z -= .0014; if (any(lessThan(s.xy, vec2(.003))) || any(greaterThan(s.xy, vec2(.997)))) return 1.; float a = 0.; for (int i = 0; i < 5; i++) { float t = float(i) * 2.4; a += textureLod(uShadow, vec3(s.xy + soft * sqrt((float(i) + .5) / 5.) * vec2(cos(t), sin(t)), s.z), 0.); } return a / 5.; }
// Engraver's lines: whatever the distance, they stay the same few pixels apart; new ones grow in between as you approach.
float ruled(float h, float w, float P) { if (w <= .002) return 0.; float f = max(fwidth(h), 1e-7), k = log2(1. / (f * P)), k0 = floor(k), t = k - k0, F = exp2(k0), u = h * F, px = 1. / (f * F), hw = w * P * .5; float d0 = abs(fract(u + .5) - .5) * px, d1 = abs(fract(u) - .5) * px; return max(smoothstep(hw + .55, hw - .55, d0) * min(1., hw * 2.4), smoothstep(hw * t + .55, hw * t - .55, d1) * min(1., hw * t * 2.4)); }`,r3=`${g4}
in vec4 aPart; in vec3 aUv; uniform float mid, uTone[${_4}]; out vec3 vN, vO, vW, vU; out float vZ; flat out vec4 vI; flat out float vP;
void main() { vP = aPart.w > 18.5 && aPart.w < 19.5 ? 1. : 0.; mat4 b = boneAt(aPart.y); vec4 w = b * vec4(position, 1.); vO = position; vN = boneNormal(b, normal); vW = w.xyz; vU = aUv; float tl = aPart.z; vI = vec4(aPart.x, floor(tl / 256.) * .01, mod(tl, 256.) * .01, uTone[int(aPart.w + .5)]); vec4 v = viewMatrix * w; vZ = -v.z - mid; gl_Position = projectionMatrix * v; }`,i3=`${t3}
${n3}
in vec3 vN, vO, vW, vU; in float vZ; flat in vec4 vI; flat in float vP; layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB; uniform sampler2D uPic; uniform vec3 uKey; uniform vec2 pen, pen2; uniform float period;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; if (vI.z < .02) discard;
  float t = dot(n, uKey), s = lit(vW + n * .02, .0011), l = t * mix(.0, 1., s), hw = clamp((.40 - l) * .42, 0., .24) + vI.w;
  float thrown = (1. - s) * step(.0, t); hw = max(hw, thrown * .17 + vI.w);
  // The project pictures are engraved too.
  if (vP > .5 && textureSize(uPic, 0).x > 1) { float ti = floor(vU.x * .5); vec2 p = clamp(vec2(vU.x - ti * 2., vU.y), .002, .998); vec3 q = textureLod(uPic, vec2((mod(ti, 4.) + p.x) / 4., 1. - (floor(ti / 4.) + 1. - p.y) / 3.), 4.2).rgb; hw = max(hw, .40 * clamp(1. - pow(dot(q, vec3(.25, .65, .1)), .45), 0., 1.)); }
  float h1 = ruled(dot(vO, vec3(.92, 1., .38)), hw, period), h2 = ruled(dot(vO, vec3(-.86, 1., .52)), clamp((-.12 - t) * .34 + vI.w * .8 - .06, 0., .34), period);
  float phase = vU.z + .10 * fract(atan(vW.z, vW.x) / 6.2832 + .31 * vI.x), r = vW.x > pen2.x ? (phase < pen2.y ? 1. : phase < pen2.y * 1.3 + .04 ? .5 : 0.) : phase < pen.x ? 1. : phase < pen.y ? .5 : 0.;
  oA = vec4(octE(n), vZ, r); oB = vec4(vI.xyz, max(h1, h2) * smoothstep(.3, .7, vI.z));
}`,a3=`${n3}
in vec3 vW; in float vZ; layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB; uniform vec2 pen, pen2; uniform float period;
void main() { float P = vW.x > pen2.x ? pen2.y * .9 : pen.x, s = 1. - lit(vW, .012); oA = vec4(0., 0., vZ, P > .02 ? 1. : 0.); oB = vec4(0., 1., 1., ruled(vW.z + vW.x * .02, s * .30, period * 1.15) * smoothstep(-.02, .1, P)); }`,o3=`${t3}
in vec2 vUv; out vec4 o; uniform sampler2D gA, gB; uniform vec2 px; uniform float line, part; uniform int taps;
#define G(t, q) textureLod(t, (q) * part, 0.)
float edge(vec2 p, vec2 a, vec2 b, vec4 mA, vec4 mB, float heavy) {
  vec4 A = G(gA, p + a), B = G(gA, p + b), iA = G(gB, p + a), iB = G(gB, p + b);
  float sil = step(.5, abs(iA.x - iB.x)), out0 = sil * step(min(iA.x, iB.x), .5), lite = max(min(iA.z, iB.z), out0);
  if (heavy > .5) return out0;
  if (max(iA.x, iB.x) < .5) return 0.;
  float dz = step(.05, abs(A.z + B.z - 2. * mA.z)) * step(.5, mB.x), cr = 1. - smoothstep(.70, .86, dot(octD(A.xy), octD(B.xy)));
  return max(max(sil, dz * .9) * mix(.55, 1., lite), cr * .72 * lite);
}
void main() {
  float ink = 0., hatch = 0., mask = 0., lead = 0.; float r = line * .62, R = line * 1.2;
  float share = 1. / float(taps);
  for (int n = 0; n < 4; n++) { if (n >= taps) break; int i = taps == 2 ? n * 2 : n;
    vec2 j = (i == 0 ? vec2(-.125, -.375) : i == 1 ? vec2(.375, -.125) : i == 2 ? vec2(.125, .375) : vec2(-.375, .125)), p = vUv + j * px;
    vec4 mA = G(gA, p), mB = G(gB, p); float w = max(mA.w, max(G(gA, p + vec2(R) * px).w, G(gA, p - vec2(R) * px).w));
    if (w < .25) continue;
    float e = max(edge(p, vec2(-r) * px, vec2(r) * px, mA, mB, 0.), edge(p, vec2(-r, r) * px, vec2(r, -r) * px, mA, mB, 0.));
    e = max(e, max(edge(p, vec2(-R) * px, vec2(R) * px, mA, mB, 1.), edge(p, vec2(-R, R) * px, vec2(R, -R) * px, mA, mB, 1.)));
    if (w > .75) { ink += e; hatch += mB.w * (mB.x > .5 ? .80 : .55); mask += step(.5, mB.x) * step(.75, mA.w); } else lead += e;
  }
  o = vec4(clamp(max(ink, hatch) * share, 0., 1.), 0., lead * share * .62, mask * share);
}`,s3=`uniform sampler2D tDepth; uniform mat4 iP; uniform vec2 scale; float rawZ(vec2 u) { return textureLod(tDepth, u * scale, 0.).r; } vec3 viewAt(vec2 u, float d) { vec4 q = iP * vec4(vec3(u, d) * 2. - 1., 1.); return q.xyz / q.w; }`,c3=`in vec2 vUv; out vec4 o; ${s3} uniform float radius, reach; uniform vec2 res;
void main() { float d = rawZ(vUv); if (d >= .99999) { o = vec4(1.); return; } vec3 p = viewAt(vUv, d), n = normalize(cross(dFdx(p), dFdy(p))); vec2 q = gl_FragCoord.xy; float a0 = fract(52.9829 * fract(dot(q, vec2(.06711, .00584)))) * 6.2832, k = 0.;
  for (int i = 0; i < AO_N; i++) { float f = (float(i) + .5) / float(AO_N), a = a0 + float(i) * 2.39996; vec2 u = vUv + vec2(cos(a), sin(a)) * f * reach * vec2(1., res.x / res.y); float e = rawZ(u); if (e >= .99999) continue; vec3 v = viewAt(u, e) - p; float vv = dot(v, v), vn = dot(v, n) - .012 * radius; k += max(0., vn) / (vv + .02 * radius * radius) * smoothstep(radius * radius, 0., vv) * radius; }
  o = vec4(clamp(1. - k * 1.9 / float(AO_N), 0., 1.), 0., 0., 1.); }`,l3=`in vec2 vUv; out vec4 o; ${s3} uniform sampler2D tLive, tAO; uniform vec2 px, apx; uniform float aoOn, xr;
vec3 P3(vec2 u) { return viewAt(u, min(rawZ(u), .99999)); }
vec4 L(vec2 u) { u = clamp(u, vec2(0.), vec2(1.)); vec4 c = textureLod(tLive, u * scale, 0.); c.rgb /= max(c.a < .99 ? .25 : .06, 1. - max(c.r, max(c.g, c.b)) / (c.a > .02 ? min(1., c.a + .02) : 1.)); return c; }
float ao(vec2 u) { vec2 s = u * scale; return (texture(tAO, s + apx * vec2(-.75, -.75)).r + texture(tAO, s + apx * vec2(.75, -.75)).r + texture(tAO, s + apx * vec2(-.75, .75)).r + texture(tAO, s + apx * vec2(.75, .75)).r + texture(tAO, s + apx * vec2(2., 0.)).r + texture(tAO, s - apx * vec2(2., 0.)).r + texture(tAO, s + apx * vec2(0., 2.)).r + texture(tAO, s - apx * vec2(0., 2.)).r) * .125; }
void main() { vec4 c = L(vUv);
  // Blueprint: the same view as a drawing in white. A line wherever a surface turns, ends, or changes colour.
  if (xr > .5) { vec2 e = px * xr * .8; vec3 p0 = P3(vUv), l = P3(vUv - vec2(e.x, 0.)), r = P3(vUv + vec2(e.x, 0.)), u = P3(vUv + vec2(0., e.y)), d = P3(vUv - vec2(0., e.y)); float z = -p0.z;
    float jump = max(abs(l.z + r.z - 2. * p0.z), abs(u.z + d.z - 2. * p0.z)) / z, bend = dot(normalize(cross(r - p0, u - p0)), normalize(cross(p0 - l, p0 - d))); float hue = distance(L(vUv + vec2(e.x, 0.)).rgb, L(vUv - vec2(e.x, 0.)).rgb) + distance(L(vUv + vec2(0., e.y)).rgb, L(vUv - vec2(0., e.y)).rgb);
    float ln = max(smoothstep(.004, .016, jump), max((1. - smoothstep(.55, .92, bend)) * .75, smoothstep(.35, 1.1, hue) * .42)), lum = dot(min(c.rgb, 1.), vec3(.3, .55, .15)); o = vec4(vec3(.80, .88, 1.) * ln * c.a + vec3(.02, .05, .16) * lum * c.a, clamp(ln, 0., 1.) * c.a); return; }
  if (aoOn > .02) { float a = mix(1., ao(vUv), aoOn); c.rgb *= mix(vec3(.10, .10, .17), vec3(1.), a); } o = c; }`,u3=new I;function d3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;u3.copy(t),u3[r]=0,u3.normalize();let l=.5*o/(o+s),u=1-u3.angleTo(e)/c;return Math.sign(u3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var f3=class e extends sc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new I,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=d3(m,c,`z`,`y`,i,n),f[a+1]=1-d3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-d3(m,c,`z`,`y`,i,n),f[a+1]=1-d3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-d3(m,c,`x`,`z`,i,e),f[a+1]=d3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-d3(m,c,`x`,`z`,i,e),f[a+1]=1-d3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-d3(m,c,`x`,`y`,i,e),f[a+1]=1-d3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=d3(m,c,`x`,`y`,i,e),f[a+1]=1-d3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};const K=Math.PI*2,p3={data:/* @__PURE__ */ new Float32Array(32768),count:1,texture:null};new ge().toArray(p3.data,0);const m3=(e,t,n)=>new I(e,t,n),q=(e=0,t=0,n=0,r=0,i=0,a=0,o=1)=>new ge().compose(m3(e,t,n),new F().setFromEuler(new ct(r,i,a)),typeof o==`number`?m3(o,o,o):m3(...o));var h3=class e extends cn{constructor(e,t){if(super(),this.world=e,p3.count>=2048)throw Error(`too many moving parts`);this.bone=p3.count++,e.parts.push(this),t?.add(this)}put(e,t,n=null,r={}){return this.world.collect(this,e,t,n,r),this}child(t=0,n=0,r=0,i=null){let a=new e(this.world,this);return a.position.set(t,n,r),i&&a.motion(i),a}motion(e){return this.world.motions.push(t=>e(t.t,this,t)),this}show(e){return this.scale.setScalar(e?e===!0?1:e:1e-5),this}};let g3=1;var _3=class{constructor(e){this.id=e,this.parts=[],this.motions=[],this.sets={solid:[],glass:[],flow:[]},this.meshes=[],this.root=new h3(this,null),this.defaults={},this.triangles=0}collect(e,t,n,r,i){i={...this.defaults,...i};let a=g3;g3=g3%1990+1,(n===`glass`?this.sets.glass:this.sets.solid).push({grp:this.group??``,geo:t,m:r,bone:e.bone,id:a,surf:p4[n]??0,tone:i.tone??1,line:i.line??1,uv:i.uv,order:i.order??0})}flow(e,t=0,{r:n=.016,part:r=this.root,seg:i=0,closed:a=!1}={}){let o=e.getPoint?e:new rl(e.map(e=>e.isVector3?e:m3(...e)),a,`catmullrom`,.5),s=o.getLength();return this.sets.flow.push({grp:this.group??``,geo:new _d(o,i||Math.max(12,Math.min(200,Math.round(s*16))),n,6,a),m:null,bone:r.bone,id:0,surf:t,tone:Math.min(60,s),line:1,order:0}),o}build(e){let t=Object.entries(this.sets).flatMap(([e,t])=>[...new Set(t.map(e=>e.grp))].map(n=>[e,n,t.filter(e=>e.grp===n)]));for(let[n,r,i]of t){let t=0,a=0;for(let e of i)t+=e.geo.attributes.position.count,a+=e.geo.index?e.geo.index.count:e.geo.attributes.position.count;let o=new Float32Array(t*3),s=new Int16Array(t*4),c=new Uint16Array(t*4),l=new Float32Array(t*3),u=t>65535?new Uint32Array(a):new Uint16Array(a),d=m3(),f=m3(),p=new L,m=0,h=a;for(let e of i){let t=e.geo.attributes.position,r=e.geo.attributes.normal,i=e.geo.attributes.uv,a=t.count,g=e.m&&e.m.determinant()<0;e.m&&p.getNormalMatrix(e.m);let _=Math.round(e.tone*100)*256+Math.round(e.line*100),v=n===`flow`?Math.round(e.tone*1e3):_;for(let n=0;n<a;n++){d.fromBufferAttribute(t,n),f.fromBufferAttribute(r,n),e.m&&(d.applyMatrix4(e.m),f.applyMatrix3(p).normalize());let a=m+n;o[a*3]=d.x,o[a*3+1]=d.y,o[a*3+2]=d.z,s[a*4]=f.x*32767,s[a*4+1]=f.y*32767,s[a*4+2]=f.z*32767,c[a*4]=e.id,c[a*4+1]=e.bone,c[a*4+2]=v,c[a*4+3]=e.surf;let u=i?i.getX(n):0,h=i?i.getY(n):0;l[a*3]=e.uv?e.uv[0]*2+Math.min(1,Math.max(0,u)):u,l[a*3+1]=e.uv?(e.uv[1]??0)*2+Math.min(1,Math.max(0,h)):h,l[a*3+2]=e.order}let y=e.geo.index,b=y?y.count:a,x=h-=b;for(let e=0;e<b;e+=3){let t=y?y.getX(e):e,n=y?y.getX(e+1):e+1,r=y?y.getX(e+2):e+2;u[x++]=m+t,u[x++]=m+(g?r:n),u[x++]=m+(g?n:r)}m+=a}let g=new ha;g.setAttribute(`position`,new gi(o,3)),g.setAttribute(`normal`,new gi(s,4,!0)),g.setAttribute(`aPart`,new gi(c,4)),g.setAttribute(`aUv`,new gi(l,3)),g.setIndex(new gi(u,1)),g.boundingSphere=new aa(m3(0,0,0),1e5);let _=new us(g,e[n]);_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.name=`${this.id}:${n}`,_.userData.kind=n,_.userData.group=r,n===`solid`&&(_.castShadow=_.receiveShadow=!0,_.customDepthMaterial=e.depth,this.triangles+=a/3),n===`glass`&&(_.renderOrder=2),n===`flow`&&(_.renderOrder=3),this.meshes.push(_)}return this.sets=null,this}pose(e){for(let t of this.motions)t(e);this.root.updateMatrixWorld(!0);let t=p3.data;for(let e of this.parts){let n=e.matrixWorld.elements,r=e.bone*16;for(let e=0;e<16;e++)t[r+e]=n[e];t[r+3]=e.heat||0}}hide(e,t){for(let n of this.meshes)n.userData.group===e&&(n.userData.off=t)}set visible(e){this.on=e,this.meshes.forEach(t=>{t.visible=e&&!t.userData.off})}get visible(){return this.on}free(){this.meshes.forEach(e=>e.geometry.dispose())}};const e6=(e,t,n=8)=>Math.min(t,Math.max(n,Math.round(62*Math.sqrt(Math.max(e,1e-4)))));function t6(e){let t=e.attributes.position.array,n=e.attributes.normal.array,r=e.attributes.uv.array,i=t.length/3,a=/* @__PURE__ */ new Map,o=Array(i),s=[];for(let e=0;e<i;e++){let i=e*3,c=e*2,l=`${Math.round(t[i]*2e4)},${Math.round(t[i+1]*2e4)},${Math.round(t[i+2]*2e4)},${Math.round(n[i]*200)},${Math.round(n[i+1]*200)},${Math.round(n[i+2]*200)},${Math.round(r[c]*2e3)},${Math.round(r[c+1]*2e3)}`,u=a.get(l);u===void 0&&(a.set(l,u=s.length),s.push(e)),o[e]=u}let c=(e,t)=>{let n=new Float32Array(s.length*t);return s.forEach((r,i)=>{for(let a=0;a<t;a++)n[i*t+a]=e[r*t+a]}),new gi(n,t)},l=new ha;return l.setAttribute(`position`,c(t,3)),l.setAttribute(`normal`,c(n,3)),l.setAttribute(`uv`,c(r,2)),l.setIndex(o),l}const J=(e,t,n,r=.02,i=2)=>(r=Math.min(r,e/2.01,t/2.01,n/2.01))<=.034?function(e,t,n,r){let i=[e/2,t/2,n/2],a=[],o=[],s=[],c=[],l={},u=(c,u,d,f)=>{let p=[0,0,0],m=[0,0,0],h=(c+1)%3,g=(c+2)%3;p[c]=u*i[c],p[h]=d*(i[h]-r),p[g]=f*(i[g]-r),m[c]=u,l[`${c}${u}${p.map(Math.sign)}`]=a.length/3,a.push(...p),o.push(...m);let[_,v,y]=[p[0]/e,p[1]/t,p[2]/n];s.push(...c===0?[.5-u*y,.5+v]:c===1?[.5+_,.5-u*y]:[.5+u*_,.5+v])};for(let e=0;e<3;e++)for(let t of[-1,1])for(let n of[-1,1])for(let r of[-1,1])u(e,t,n,r);let d=e=>[a[e*3],a[e*3+1],a[e*3+2]],f=(e,t,n)=>{let[r,i,a]=[e,t,n].map(d),s=i.map((e,t)=>e-r[t]),l=a.map((e,t)=>e-r[t]),u=[s[1]*l[2]-s[2]*l[1],s[2]*l[0]-s[0]*l[2],s[0]*l[1]-s[1]*l[0]],f=[e,t,n].reduce((e,t)=>e.map((e,n)=>e+o[t*3+n]),[0,0,0]);u[0]*f[0]+u[1]*f[1]+u[2]*f[2]>0?c.push(e,t,n):c.push(e,n,t)},p=(e,t)=>l[`${e}${t[e]}${t}`];for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let r of[-1,1]){let i=(i,a)=>{let o=[0,0,0];return o[e]=r,o[t]=i,o[n]=a,p(e,o)};f(i(-1,-1),i(1,-1),i(1,1)),f(i(-1,-1),i(1,1),i(-1,1));for(let i of[-1,1]){let a=(a,o)=>{let s=[0,0,0];return s[e]=r,s[t]=i,s[n]=o,p(a,s)};f(a(e,-1),a(e,1),a(t,1)),f(a(e,-1),a(t,1),a(t,-1))}}}for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1])f(p(0,[e,t,n]),p(1,[e,t,n]),p(2,[e,t,n]));let m=new ha;return m.setAttribute(`position`,new ta(a,3)),m.setAttribute(`normal`,new ta(o,3)),m.setAttribute(`uv`,new ta(s,2)),m.setIndex(c),m}(e,t,n,r):t6(new f3(e,t,n,i,r)),n6=(e,t,n)=>new sc(e,t,n);function Y(e,t=32){t>8&&(t=e6(Math.max(...e.map(e=>e[0])),t));let n=e.length-1,r=[],i=[],a=[],o=[],s=[];for(let t=0;t<n;t++){let n=e[t+1][0]-e[t][0],r=e[t+1][1]-e[t][1],i=Math.hypot(n,r)||1;s.push([r/i,-n/i])}let c=(e,t)=>{if(!t||e[0]*t[0]+e[1]*t[1]<.8)return e;let n=Math.hypot(e[0]+t[0],e[1]+t[1]);return[(e[0]+t[0])/n,(e[1]+t[1])/n]};for(let l=0;l<n;l++){let u=c(s[l],s[l-1]),d=c(s[l],s[l+1]),f=r.length/3;for(let s=0;s<=t;s++){let c=s/t*K,p=Math.sin(c),m=Math.cos(c);for(let[o,c,f]of[[e[l],u,l/n],[e[l+1],d,(l+1)/n]])r.push(o[0]*p,o[1],o[0]*m),i.push(c[0]*p,c[1],c[0]*m),a.push(s/t,f);if(s<t){let e=f+s*2;o.push(e,e+2,e+1,e+1,e+2,e+3)}}}let l=new ha;return l.setAttribute(`position`,new ta(r,3)),l.setAttribute(`normal`,new ta(i,3)),l.setAttribute(`uv`,new ta(a,2)),l.setIndex(o),l}const X=(e,t,n=32,r=e,i=Math.min(.012,t*.2,e*.3))=>Y([[0,-t/2],[e-i,-t/2],[e,-t/2+i],[r,t/2-i],[Math.max(0,r-i),t/2],[0,t/2]],n),r6=(e,t=24)=>(t=e6(e,t),new hd(e,t,Math.round(t*.66))),i6=(e,t,n=40,r=10)=>new gd(e,t,e6(t*1.6,r,6),e6(e+t,n,12)).rotateX(Math.PI/2),a6=(e,t,n=16)=>new cc(e,t,Math.max(3,n>>2),n),o6=(e,t=.03,n=0,r=10,i=!1)=>{let a=e.getPoint?e:new rl(e.map(e=>e.isVector3?e:m3(...e)),i,`catmullrom`,.5);return new _d(a,n||Math.max(10,Math.min(260,Math.round(a.getLength()*18))),t,r,i)},s6=(e,t,n)=>{let r=new _l,i=-e/2,a=-t/2;return r.moveTo(i+n,a),r.lineTo(i+e-n,a),r.absarc(i+e-n,a+n,n,-Math.PI/2,0),r.lineTo(i+e,a+t-n),r.absarc(i+e-n,a+t-n,n,0,Math.PI/2),r.lineTo(i+n,a+t),r.absarc(i+n,a+t-n,n,Math.PI/2,Math.PI),r.lineTo(i,a+n),r.absarc(i+n,a+n,n,Math.PI,Math.PI*1.5),r},c6=(e,t,n=.01,r=14,i=1)=>t6(new fd(e,{depth:Math.max(.001,t-n*2),bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:i,curveSegments:r})).translate(0,0,n),l6=(e,t,n,r,i=[],a=.012)=>{let o=s6(e,t,r);return i.forEach(([e,t,n])=>{let r=new gl;r.absarc(e,-t,n,0,K,!0),o.holes.push(r)}),c6(o,n,Math.min(a,n*.4),12,2).rotateX(-Math.PI/2)},u6=(e,t,n,r=0)=>e.child(0,0,0,(e,n,i)=>{let a=i.go??0;if(n.show(a>.002&&a<.998&&Math.min(1,a*14,(1-a)*14)),a>0&&a<1){t.getPointAt(r+(1-r)*a,n.position);let e=t.getTangentAt(r+(1-r)*a);n.rotation.y=Math.atan2(-e.z,e.x)}}).put(Y([[.05,-.15],[.1,-.13],[.125,-.09],[.125,-.07],[.05,-.07]],28),`brass`,q(0,0,0,0,0,-K/4),{name:`Parcel`}).put(Y([[.05,.07],[.125,.07],[.125,.09],[.1,.13],[.05,.15]],28),`brass`,q(0,0,0,0,0,-K/4)).put(Y([[.05,-.07],[.115,-.07],[.13,0],[.115,.07],[.05,.07]],28),`lamp`,q(0,0,0,0,0,-K/4),{uv:[0,n]}),d6=(e,t)=>Y([[0,-t/2],[e*.94,-t/2],[e,-t/2+e*.08],[e,t/2-e*.08],[e*.94,t/2],[0,t/2]],6);function f6(e,t,n,r=.08,i=0){let a=e*t/2,o=new _l,s=e*4;for(let e=0;e<=s;e++){let n=e%4,r=(e+(n===1?-.12:n===2?.12:0))/s*K,i=n===1||n===2?a+t*.95:a-t*1.1;o[e?`lineTo`:`moveTo`](Math.cos(r)*i,Math.sin(r)*i)}let c=new gl;c.absarc(0,0,r,0,K,!0),o.holes.push(c);for(let e=0;e<i;e++){let n=e/i*K+.16,s=(e+1)/i*K-.16,c=new gl,l=a-t*2.6,u=r+.09;c.absarc(0,0,l,n,s,!1),c.absarc(0,0,u,s-.1,n+.1,!0),c.closePath(),o.holes.push(c)}return c6(o,n,.008,16).translate(0,0,-n/2)}const p6=(e,t,n,r=.012)=>{let i=[],a=Math.round(n*14);for(let r=0;r<=a;r++){let o=r/a*n*K,s=Math.min(1,r/10,(a-r)/10);i.push(m3(Math.cos(o)*e,t*(.02+r/a*.96)*(s<1&&r<10?.4+.6*s:1),Math.sin(o)*e))}return new _d(new rl(i),a,r,6)},m6=(e,t,n=24)=>{let r=new _l,i=n*2;for(let t=0;t<=i;t++){let n=t/i*K,a=t%2?e:e*.93;r[t?`lineTo`:`moveTo`](Math.cos(n)*a,Math.sin(n)*a)}return c6(r,t,Math.min(.012,t*.2),4).rotateX(-Math.PI/2).translate(0,-t/2,0)},h6=(e,t,n=.03,r=`steel`)=>{e.put(Y([[0,0],[n,0],[n,n*.35],[n*.8,n*.6],[0,n*.62]],14),r,t,{line:.8}),e.put(n6(n*1.5,n*.12,n*.26),`dark`,t.clone().multiply(q(0,n*.6,0,0,.7)),{line:.5})},g6={high:{name:`high`,dpr:2,superInk:2,msaa:4,shadow:2048,coat:!0,ao:10,fringe:1,low:.8},balanced:{name:`balanced`,dpr:2,superInk:1.5,msaa:4,shadow:1536,coat:!0,ao:0,fringe:.5,low:.8},light:{name:`light`,dpr:1.25,superInk:1.25,msaa:2,shadow:1024,coat:!1,ao:0,fringe:0,low:.7}};function _6(e,t){if(e.locked)return;let n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER));if(e.chip=r,/swiftshader|llvmpipe|softpipe|basic render|software/i.test(r))throw Error(`no graphics chip`);e.name===`high`&&(/Intel/i.test(r)&&!/Arc\(?/i.test(r)||/Radeon(\(TM\))? (Vega \d+ )?Graphics/i.test(r))&&Object.assign(e,g6.balanced)}function eb(e,t=1,n=.8){let r=t,i=[],a=0,o=0,s=22,c=0,l=0,u=t=>{a=o=l=0,r=t,e(t)},d=()=>{let e=c;c=0,s=Math.min(176,s*2),u(e)};return{get scale(){return r},last:0,held:!1,set(t){r=t,e(t)},sample(e,t=7){if(e>250||this.held||(i.push(e),i.length<30))return;i.sort((e,t)=>e-t);let f=i[15],p=Math.max(12,t*1.15),m=f<p&&i[26]<p;if(this.last=f,i=[],f>19.5)o=0,(++a>=2||f>25)&&r>n&&(c?d():u(Math.max(n,r*Math.min(.92,Math.max(.68,Math.sqrt(17/f))))));else if(a=0,m){if(l=0,r<1&&++o>s){let e=r;u(Math.min(1,r*1.12)),c=e}}else c&&++l>1&&d()}}}const tb=e=>{let t=new gn;return t.setHex(parseInt(e.slice(1),16),m),t},nb=new I(-6,9,6.5).normalize(),rb=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Z=(e,t,n)=>e+(t-e)*n,Q=(e,[t,n])=>rb((e-t)/(n-t)),$=e=>e*e*(3-2*e),ib=e=>e*e*e*(e*(e*6-15)+10),ab=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,ob=e=>e>=1?1:e<.78?(e/.78)**2.2:1-.045*Math.sin((e-.78)/.22*Math.PI)*(1-(e-.78)/.22);function sb(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}const cb=(e,t)=>typeof OffscreenCanvas==`function`?new OffscreenCanvas(e,t):Object.assign(document.createElement(`canvas`),{width:e,height:t}),lb=e=>e<=0?0:e>=1?1:1-Math.exp(-6.6*e)*(Math.cos(6.8*e)+.97*Math.sin(6.8*e))*(1-e*e*e),ub=[.15,.47,.38,.29,.2,.17],db={solid:0,rise:e=>({y:0,h:.018}),hover:0,swing:1,lift:1,focus:0,amber:0,cyan:0,wake:0,bead:-1},fb=(e,t)=>e/t<.86,pb=e=>[0,.46,1.08,1.76,3][e]+[0,.95,1.95,2.95,3.75][e],mb=[[0,{x:0,y:2.72,z:0,H:9.05,yaw:.6,pitch:.44,fov:14,sx:.245,sy:.046}],[.1,{x:0,y:3.12,z:0,H:7.25,yaw:.595,pitch:.405,fov:13.8,sx:.222,sy:.034}],[.36,{x:0,y:4.725,z:0,H:5.2,yaw:.56,pitch:.3,fov:13,sx:.05,sy:0}],[.66,{x:0,y:4.745,z:-.05,H:3,yaw:.42,pitch:.2,fov:29,sx:0,sy:0}],[1,{x:0,y:4.845,z:-.35,H:2.36,yaw:.2,pitch:.13,fov:42,sx:0,sy:-.02}],[1.14,{x:0,y:4.8149999999999995,z:-.32,H:2.24,yaw:.13,pitch:.145,fov:42,sx:0,sy:-.02}],[1.36,{x:.05,y:4.595,z:.02,H:1.62,yaw:-.1,pitch:.25,fov:41,sx:0,sy:-.01}],[1.56,{x:0,y:4.225,z:.3,H:2.3,yaw:-.26,pitch:.12,fov:39,sx:0,sy:0}],[1.76,{x:0,y:4.55,z:.5,H:3.9,yaw:-.2,pitch:.07,fov:37,sx:0,sy:0}],[2.02,{x:0,y:pb(4)-.42,z:.6,H:3.5,yaw:-.12,pitch:.05,fov:36,sx:0,sy:0}],[2.1,{x:0,y:pb(4)-.5,z:.6,H:3.5,yaw:-.16,pitch:.07,fov:36,sx:0,sy:0}]],hb=mb.map(([e,t])=>[e,{...t}]),gb=(e,t)=>Object.assign(hb[e][1],t);gb(0,{H:15.8,sx:.03,sy:.055}),gb(1,{H:12.6,sx:.02,sy:.045}),gb(2,{H:8.6,sx:0,sy:.03}),gb(3,{H:4.6,sx:0}),gb(4,{H:4.2,y:5.145,sy:-.13}),gb(5,{H:4,y:5.125,sy:-.14}),gb(6,{H:2.9,y:4.645,sy:-.14}),gb(7,{H:4.2,y:4.225,sy:-.1}),gb(8,{H:6.6,sx:0,sy:0}),gb(9,{H:6.2,sx:0,sy:0}),gb(10,{H:6.2,sx:0,sy:0});const _b=(e,t)=>{mb.push(...e),mb.sort((e,t)=>e[0]-t[0]),hb.push(...t),hb.sort((e,t)=>e[0]-t[0])},e8=[`x`,`y`,`z`,`H`,`yaw`,`pitch`,`fov`,`sx`,`sy`],t8=/* @__PURE__ */ new Set([`H`,`fov`]),n8=(e,t,n,r,i,a)=>[e,t].flatMap(e=>[n,r].flatMap(t=>[i,a].map(n=>[e,t,n]))),r8=[],i8=(e,t,n,{tall:r={},area:i=`floors`,keep:a=1}={})=>r8.push({s:e,pts:t.flatMap(e=>n8(...e)),up:r.boxes?.flatMap(e=>n8(...e)),view:n,tall:r,area:i,keep:a}),a8=[[0,0],[-.05,-.025],[-.05,.025],[.05,-.025],[.05,.025]];function o8(e,t,[n,r,i,a],o,s){let c=t=>(Math.min(...e.map(e=>e[t]))+Math.max(...e.map(e=>e[t])))/2,l=[c(0),c(1),c(2)],u=Math.tan(t.fov*Math.PI/360),d=n=>{let r=n/2/u,i=[9,9,-9,-9];for(let[n,a]of a8){let c=t.yaw+n,d=t.pitch+a,f=Math.sin(c),p=Math.cos(c),m=Math.sin(d),h=Math.cos(d);for(let t of e){let e=t[0]-l[0],n=t[1]-l[1],a=t[2]-l[2],c=Math.max(.05,r-(e*f*h+n*m+a*p*h)),d=(e*p-a*f)/(c*u*o/s),g=(-e*f*m+n*h-a*p*m)/(c*u);i[0]=Math.min(i[0],d),i[1]=Math.min(i[1],g),i[2]=Math.max(i[2],d),i[3]=Math.max(i[3],g)}}return i},f=(i-n)/o*2,p=(a-r)/s*2,m=.3,h=60;for(let e=0;e<26;e++){let e=Math.sqrt(m*h),t=d(e);t[2]-t[0]>f||t[3]-t[1]>p?m=e:h=e}let g=d(h),_=(n+i)/o-1,v=1-(r+a)/s;return{...t,x:l[0],y:l[1],z:l[2],H:h,sx:(_-(g[0]+g[2])/2)/2,sy:((g[1]+g[3])/2-v)/2}}const s8={" ":[124,``],"&":[502,`M219 12Q155 12 112 -13Q68 -38 46 -84Q24 -129 24 -187Q24 -249 49 -292Q74 -335 114 -352V-356Q81 -376 58 -415Q35 -453 35 -506Q35 -562 58 -606Q80 -650 123 -674Q167 -699 229 -699Q287 -699 329 -678Q371 -657 394 -615Q416 -573 416 -511V-493H315V-504Q315 -539 305 -562Q295 -584 277 -595Q258 -606 235 -606Q215 -606 199 -600Q182 -593 171 -580Q160 -567 154 -547Q148 -527 148 -501Q148 -468 158 -444Q167 -419 185 -406Q203 -393 229 -393H254V-305H225Q202 -305 182 -295Q161 -285 149 -260Q136 -236 136 -195Q136 -157 147 -132Q159 -106 179 -94Q200 -81 227 -81Q257 -81 276 -94Q295 -106 305 -132Q315 -157 315 -196V-393H490V-305H417V-206Q417 -135 397 -86Q377 -38 334 -13Q291 12 219 12Z`],"+":[490,`M199 -38V-214H52V-305H199V-482H291V-305H438V-214H291V-38Z`],",":[202,`M44 163V103Q59 100 70 85Q81 71 88 49Q95 27 95 0H50V-136H154V-18Q154 45 137 83Q120 121 95 140Q70 159 44 163Z`],"-":[240,`M30 -222V-322H210V-222Z`],".":[202,`M49 0V-136H153V0Z`],0:[409,`M204 12Q151 12 116 -8Q81 -29 61 -72Q41 -115 33 -183Q24 -250 24 -343Q24 -437 33 -504Q42 -572 63 -615Q83 -658 118 -679Q154 -699 206 -699Q259 -699 294 -679Q328 -658 348 -615Q368 -572 377 -504Q385 -437 385 -343Q385 -250 376 -183Q367 -115 347 -72Q326 -29 291 -8Q256 12 204 12ZM205 -78Q234 -78 250 -100Q266 -122 271 -169Q277 -215 277 -288V-399Q277 -473 271 -519Q266 -565 250 -587Q234 -609 205 -609Q175 -609 160 -587Q144 -565 138 -519Q132 -473 132 -399V-288Q132 -215 138 -169Q144 -122 160 -100Q175 -78 205 -78Z`],1:[352,`M28 0V-90H131V-534H27V-609Q54 -611 84 -622Q115 -632 145 -649Q175 -666 199 -687H240V-90H341V0Z`],2:[408,`M30 0V-37Q30 -79 41 -114Q52 -149 70 -180Q88 -211 110 -238Q132 -266 155 -292Q188 -329 213 -363Q238 -396 252 -432Q266 -468 266 -511Q266 -541 261 -564Q256 -586 243 -597Q229 -609 205 -609Q178 -609 164 -594Q149 -578 144 -552Q138 -526 138 -493V-450H36Q35 -458 35 -469Q34 -480 34 -490Q34 -561 54 -607Q73 -653 112 -676Q151 -699 211 -699Q251 -699 282 -688Q312 -678 333 -656Q353 -633 364 -598Q374 -563 374 -514Q374 -471 366 -435Q358 -399 341 -368Q325 -336 301 -306Q277 -275 246 -240Q225 -216 204 -191Q183 -165 168 -140Q154 -116 149 -93H379V0Z`],3:[409,`M197 12Q136 12 96 -11Q56 -34 38 -77Q19 -121 19 -180V-200H126V-184Q126 -134 143 -106Q160 -79 197 -79Q235 -79 254 -108Q273 -137 273 -199Q273 -238 263 -260Q253 -283 236 -294Q219 -305 195 -305H143V-394H194Q215 -394 230 -406Q245 -419 252 -445Q260 -472 260 -514Q260 -547 253 -568Q247 -588 234 -599Q220 -609 200 -609Q180 -609 165 -598Q150 -587 143 -565Q135 -542 135 -509V-494H32V-512Q32 -569 52 -611Q72 -653 112 -676Q151 -699 207 -699Q261 -699 297 -678Q334 -657 352 -617Q371 -577 371 -521Q371 -477 360 -444Q348 -412 331 -392Q313 -371 296 -359V-354Q333 -337 359 -297Q384 -258 384 -192Q384 -129 363 -83Q342 -37 300 -13Q258 12 197 12Z`],4:[394,`M218 0V-158H9V-251Q35 -314 56 -384Q76 -455 92 -534Q107 -613 116 -699H226Q220 -655 209 -604Q198 -553 183 -500Q168 -447 153 -399Q137 -350 121 -311Q106 -273 92 -249H218V-393Q223 -409 231 -434Q238 -460 246 -490Q254 -521 261 -551Q268 -581 272 -606H326V-249H382V-158H326V0Z`],5:[416,`M209 12Q152 12 111 -12Q71 -35 50 -85Q29 -135 29 -213H136Q136 -167 144 -137Q151 -107 167 -92Q183 -78 207 -78Q233 -78 249 -94Q264 -111 271 -143Q279 -176 279 -225Q279 -267 273 -298Q267 -329 253 -345Q240 -362 214 -362Q196 -362 181 -352Q166 -342 156 -326Q145 -309 138 -289L50 -305L69 -687H358V-593H161L152 -413Q163 -423 176 -432Q189 -440 205 -445Q221 -450 240 -450Q288 -450 321 -428Q354 -406 371 -356Q388 -307 388 -226Q388 -148 366 -95Q345 -42 305 -15Q266 12 209 12Z`],6:[408,`M209 12Q161 12 127 -3Q92 -17 69 -55Q47 -92 35 -158Q24 -224 24 -325Q24 -436 35 -508Q47 -581 69 -622Q92 -664 127 -682Q163 -699 210 -699Q264 -699 299 -675Q334 -650 350 -601Q367 -552 367 -477H266Q266 -524 261 -553Q256 -582 243 -595Q230 -609 206 -609Q174 -609 158 -583Q142 -557 136 -503Q130 -450 130 -367Q140 -393 158 -409Q175 -425 195 -432Q216 -440 238 -440Q287 -440 319 -415Q351 -391 367 -343Q384 -296 384 -228Q384 -145 362 -92Q341 -39 302 -13Q263 12 209 12ZM206 -78Q237 -78 252 -95Q267 -113 272 -145Q278 -178 278 -221Q278 -261 272 -290Q267 -319 252 -335Q237 -351 208 -351Q180 -351 164 -335Q147 -319 141 -289Q134 -259 134 -218Q134 -176 140 -144Q146 -113 162 -95Q177 -78 206 -78Z`],7:[363,`M67 0Q67 -89 82 -173Q96 -257 121 -332Q146 -408 175 -473Q204 -539 234 -593H2V-687H356V-625Q330 -579 305 -527Q279 -474 256 -417Q233 -360 215 -299Q198 -239 188 -177Q178 -115 178 -52V0Z`],8:[398,`M199 12Q139 12 99 -11Q59 -34 39 -77Q19 -121 19 -185Q19 -245 40 -287Q61 -329 101 -350Q64 -376 46 -418Q28 -461 28 -507Q28 -571 49 -614Q70 -656 109 -678Q147 -699 199 -699Q251 -699 289 -678Q327 -656 348 -614Q370 -571 370 -507Q370 -461 353 -418Q336 -376 298 -350Q338 -329 359 -287Q379 -245 379 -185Q379 -121 359 -77Q339 -34 298 -11Q258 12 199 12ZM199 -77Q241 -77 255 -109Q269 -141 269 -194Q269 -247 255 -278Q240 -308 199 -308Q157 -308 143 -278Q129 -247 129 -194Q129 -141 143 -109Q157 -77 199 -77ZM199 -392Q235 -392 249 -420Q263 -448 263 -502Q263 -554 249 -582Q234 -610 199 -610Q163 -610 149 -582Q136 -554 136 -502Q136 -448 149 -420Q163 -392 199 -392Z`],9:[408,`M199 12Q145 12 110 -12Q75 -37 58 -86Q41 -136 41 -210H142Q142 -163 147 -134Q152 -104 165 -91Q178 -78 202 -78Q234 -78 250 -104Q266 -130 271 -184Q277 -237 277 -320Q267 -295 250 -279Q234 -262 213 -255Q192 -247 169 -247Q121 -247 89 -271Q57 -296 41 -343Q25 -390 25 -459Q25 -542 46 -595Q67 -648 107 -674Q146 -699 200 -699Q247 -699 282 -684Q317 -670 339 -633Q362 -595 373 -529Q384 -464 384 -362Q384 -251 373 -179Q362 -106 339 -65Q315 -23 281 -6Q246 12 199 12ZM201 -335Q229 -335 244 -351Q260 -368 267 -398Q274 -428 274 -469Q274 -512 268 -543Q262 -574 247 -592Q231 -609 202 -609Q172 -609 156 -592Q140 -574 135 -542Q130 -510 130 -465Q130 -426 135 -396Q141 -367 156 -351Q172 -335 201 -335Z`],A:[470,`M0 0 154 -687H314L470 0H342L309 -154H155L123 0ZM172 -257H293L252 -470Q251 -476 249 -488Q247 -499 245 -513Q242 -527 240 -541Q238 -555 236 -567H230Q228 -553 225 -534Q222 -516 219 -498Q216 -481 214 -470Z`],B:[467,`M51 0V-687H257Q316 -687 356 -668Q395 -648 415 -612Q435 -575 435 -524Q435 -481 422 -448Q410 -415 389 -393Q368 -371 340 -359V-355Q370 -346 394 -327Q419 -309 433 -277Q447 -244 447 -192Q447 -121 420 -79Q392 -37 340 -19Q287 0 214 0ZM171 -105H241Q288 -105 306 -129Q325 -154 325 -204Q325 -233 317 -254Q310 -275 292 -287Q274 -298 244 -298H171ZM171 -397H238Q266 -397 282 -410Q299 -422 307 -444Q316 -467 316 -497Q316 -536 296 -559Q277 -583 239 -583H171Z`],C:[497,`M251 12Q171 12 123 -26Q75 -65 54 -144Q34 -223 34 -344Q34 -527 88 -613Q143 -699 267 -699Q333 -699 377 -671Q422 -643 444 -582Q467 -521 467 -423H349Q349 -478 341 -517Q333 -555 314 -575Q294 -594 260 -594Q225 -594 202 -572Q179 -551 168 -505Q158 -459 158 -386V-298Q158 -226 168 -181Q178 -135 200 -114Q222 -93 257 -93Q291 -93 312 -112Q333 -130 342 -168Q352 -205 352 -262H466Q466 -165 441 -105Q416 -44 369 -16Q321 12 251 12Z`],D:[497,`M51 0V-687H244Q324 -687 373 -652Q421 -616 442 -540Q463 -465 463 -345Q463 -226 442 -150Q420 -73 371 -37Q322 0 241 0ZM173 -105H229Q257 -105 277 -114Q298 -123 312 -144Q326 -165 333 -203Q340 -241 340 -300V-376Q340 -434 333 -474Q326 -514 312 -537Q299 -561 278 -572Q257 -582 229 -582H173Z`],E:[443,`M51 0V-687H415V-582H173V-402H382V-296H173V-105H419V0Z`],F:[388,`M51 0V-687H376V-582H173V-387H343V-280H173V0Z`],G:[521,`M255 12Q140 12 87 -75Q34 -162 34 -343Q34 -465 59 -544Q85 -622 138 -661Q192 -699 272 -699Q323 -699 363 -683Q402 -667 429 -636Q455 -604 469 -556Q482 -508 482 -444H365Q365 -479 360 -507Q355 -534 344 -554Q333 -573 314 -584Q295 -594 266 -594Q238 -594 217 -582Q196 -570 183 -544Q170 -519 164 -480Q158 -441 158 -386V-298Q158 -227 169 -181Q180 -135 204 -114Q228 -93 266 -93Q306 -93 328 -112Q350 -131 358 -167Q367 -203 367 -254V-270H254V-366H481V0H415L406 -69Q392 -44 370 -26Q349 -7 320 2Q292 12 255 12Z`],H:[496,`M51 0V-687H173V-401H324V-687H445V0H324V-296H173V0Z`],I:[224,`M51 0V-687H173V0Z`],J:[399,`M173 12Q121 12 83 -6Q45 -24 25 -63Q4 -102 4 -163V-206H122V-173Q122 -134 133 -113Q145 -93 175 -93Q208 -93 220 -115Q233 -137 233 -183V-687H354V-175Q354 -108 330 -67Q307 -25 266 -7Q226 12 173 12Z`],K:[493,`M51 0V-687H173V-360L354 -687H480L318 -406L487 0H354L240 -287L173 -186V0Z`],L:[391,`M51 0V-687H173V-106H378V0Z`],M:[649,`M53 0V-687H226L302 -314Q304 -302 308 -281Q312 -260 316 -238Q320 -216 323 -197H329Q331 -210 335 -229Q338 -249 342 -270Q346 -292 349 -313L424 -687H597V0H479V-404Q479 -421 480 -439Q480 -458 482 -475Q483 -492 483 -503H476Q475 -493 472 -478Q469 -464 466 -447Q463 -431 460 -416L372 0H275L187 -416Q185 -425 182 -441Q179 -456 176 -473Q173 -490 170 -503H165Q166 -490 166 -472Q166 -454 167 -436Q167 -419 167 -404V0Z`],N:[499,`M51 0V-687H167L306 -339Q309 -332 313 -321Q317 -309 321 -296Q325 -283 328 -271H333Q332 -291 332 -310Q332 -329 332 -339V-687H448V0H333L193 -351Q188 -363 182 -383Q176 -403 170 -426H166Q167 -411 167 -390Q167 -369 167 -351V0Z`],O:[532,`M266 12Q189 12 138 -25Q86 -63 60 -141Q34 -220 34 -343Q34 -466 60 -545Q86 -623 138 -661Q189 -699 266 -699Q344 -699 395 -661Q447 -623 473 -545Q498 -466 498 -343Q498 -220 473 -141Q447 -63 395 -25Q344 12 266 12ZM266 -93Q295 -93 315 -106Q336 -119 349 -145Q362 -171 368 -210Q375 -248 375 -300V-388Q375 -440 368 -478Q362 -517 349 -542Q336 -568 315 -581Q295 -594 266 -594Q238 -594 217 -581Q196 -568 183 -542Q170 -517 164 -478Q158 -440 158 -388V-300Q158 -248 164 -210Q170 -171 183 -145Q196 -119 217 -106Q238 -93 266 -93Z`],P:[459,`M51 0V-687H264Q334 -687 374 -660Q413 -633 430 -584Q447 -536 447 -473Q447 -406 428 -355Q408 -304 369 -275Q329 -246 268 -246H173V0ZM173 -350H243Q286 -350 305 -382Q323 -414 323 -467Q323 -510 315 -535Q307 -561 288 -572Q269 -583 235 -583H173Z`],Q:[532,`M364 130 286 11Q282 11 276 12Q271 12 266 12Q189 12 138 -25Q86 -63 60 -141Q34 -220 34 -343Q34 -466 60 -545Q86 -623 138 -661Q189 -699 266 -699Q344 -699 395 -661Q447 -623 473 -545Q498 -466 498 -343Q498 -218 472 -139Q445 -60 391 -22L488 130ZM266 -93Q295 -93 315 -106Q336 -119 349 -145Q362 -171 368 -210Q375 -248 375 -300V-388Q375 -440 368 -478Q362 -517 349 -542Q336 -568 315 -581Q295 -594 266 -594Q238 -594 217 -581Q196 -568 183 -542Q170 -517 164 -478Q158 -440 158 -388V-300Q158 -248 164 -210Q170 -171 183 -145Q196 -119 217 -106Q238 -93 266 -93Z`],R:[486,`M51 0V-687H263Q338 -687 379 -660Q420 -634 437 -589Q453 -544 453 -489Q453 -423 435 -373Q418 -323 379 -298L480 0H353L268 -257H173V0ZM173 -360H245Q293 -360 312 -391Q330 -422 330 -477Q330 -514 322 -537Q314 -561 295 -572Q276 -583 239 -583H173Z`],S:[439,`M222 12Q180 12 144 3Q108 -6 82 -29Q55 -52 41 -93Q26 -133 26 -197Q26 -201 26 -207Q26 -212 26 -216H143Q143 -211 143 -206Q143 -201 143 -196Q143 -157 151 -134Q159 -112 176 -102Q192 -93 219 -93Q234 -93 246 -96Q258 -100 267 -107Q277 -115 283 -126Q289 -137 292 -152Q294 -167 294 -187Q294 -215 284 -234Q273 -253 254 -266Q235 -279 212 -290Q189 -301 165 -312Q140 -324 117 -339Q94 -354 75 -375Q57 -397 46 -428Q35 -458 35 -502Q35 -555 50 -592Q65 -630 92 -653Q118 -677 152 -688Q186 -699 223 -699Q264 -699 298 -689Q331 -679 356 -657Q380 -635 393 -599Q406 -563 406 -511V-489H291V-505Q291 -534 285 -553Q279 -573 265 -584Q251 -594 225 -594Q206 -594 191 -586Q175 -579 167 -562Q159 -544 159 -516Q159 -488 170 -469Q180 -449 199 -436Q218 -423 241 -412Q264 -401 289 -390Q313 -379 336 -364Q359 -349 378 -328Q397 -306 407 -275Q418 -244 418 -200Q418 -126 394 -79Q370 -33 326 -10Q282 12 222 12Z`],T:[440,`M160 0V-581H13V-687H427V-581H282V0Z`],U:[487,`M243 12Q182 12 138 -9Q94 -29 70 -80Q46 -131 46 -219V-687H168V-208Q168 -149 185 -121Q202 -93 243 -93Q285 -93 302 -121Q320 -149 320 -208V-687H442V-219Q442 -131 417 -80Q393 -29 349 -9Q304 12 243 12Z`],V:[455,`M147 0 10 -687H137L201 -308Q205 -287 209 -258Q213 -229 218 -199Q223 -169 226 -146H232Q233 -156 236 -178Q240 -201 245 -233Q250 -266 257 -308L320 -687H444L307 0Z`],W:[677,`M125 0 11 -687H135L175 -355Q184 -294 187 -260Q191 -227 193 -212Q194 -196 194 -190H201Q202 -195 204 -214Q206 -233 210 -259Q214 -285 218 -310Q222 -336 225 -355L278 -687H408L453 -355Q456 -328 460 -301Q463 -273 466 -246Q470 -218 472 -190H479Q479 -195 481 -213Q483 -231 487 -256Q491 -281 495 -308Q498 -334 501 -355L550 -687H666L543 0H410L362 -333Q355 -379 350 -413Q346 -446 344 -467Q342 -488 342 -496H335Q334 -487 330 -457Q325 -428 320 -393Q315 -359 310 -332L257 0Z`],X:[474,`M-2 0 158 -361 14 -687H145L237 -460H242L334 -687H458L316 -361L476 0H345L237 -259H232L122 0Z`],Y:[478,`M178 0V-275L8 -687H135L237 -410H243L349 -687H468L300 -275V0Z`],Z:[451,`M23 0V-54L273 -582H39V-687H428V-633L176 -105H433V0Z`],a:[408,`M144 12Q116 12 94 3Q72 -6 57 -24Q41 -42 34 -69Q26 -96 26 -131Q26 -171 38 -203Q50 -236 75 -261Q101 -285 144 -298Q188 -312 250 -312V-381Q250 -402 244 -417Q239 -432 227 -440Q216 -449 199 -449Q177 -449 165 -439Q154 -428 150 -411Q146 -395 146 -374V-366H45Q44 -370 44 -374Q44 -378 44 -383Q44 -439 65 -473Q85 -507 122 -523Q158 -539 206 -539Q250 -539 284 -525Q318 -510 338 -474Q357 -439 357 -373V-112Q357 -96 364 -88Q370 -79 383 -79H406V-5Q391 2 372 7Q353 11 334 11Q310 11 295 2Q279 -7 270 -22Q262 -38 260 -57H255Q245 -38 230 -23Q215 -7 194 3Q173 12 144 12ZM186 -78Q198 -78 210 -86Q221 -94 230 -108Q240 -122 245 -143Q250 -163 250 -190V-245Q202 -245 178 -232Q154 -218 146 -197Q138 -176 138 -150Q138 -127 143 -111Q148 -95 159 -86Q169 -78 186 -78Z`],b:[405,`M247 12Q204 12 179 -11Q155 -34 144 -64H139L131 0H44V-724H151V-468H156Q164 -490 177 -506Q190 -522 209 -530Q227 -539 251 -539Q296 -539 323 -511Q350 -483 363 -424Q376 -364 376 -267Q376 -169 363 -107Q349 -46 321 -17Q292 12 247 12ZM209 -85Q230 -85 242 -100Q254 -115 260 -148Q265 -180 265 -231V-290Q265 -342 259 -374Q253 -406 241 -421Q229 -436 210 -436Q195 -436 183 -427Q172 -419 165 -401Q158 -384 154 -356Q151 -328 151 -290V-231Q151 -183 156 -150Q162 -118 174 -101Q187 -85 209 -85Z`],c:[385,`M195 12Q135 12 98 -18Q62 -47 46 -108Q29 -169 29 -263Q29 -362 47 -423Q66 -484 103 -511Q141 -539 198 -539Q241 -539 272 -527Q302 -514 321 -489Q339 -463 348 -422Q356 -381 356 -323H250Q250 -369 246 -397Q243 -425 232 -437Q221 -449 198 -449Q180 -449 167 -436Q154 -423 147 -391Q140 -358 140 -297V-227Q140 -188 144 -154Q148 -120 161 -99Q173 -78 197 -78Q218 -78 230 -89Q242 -100 247 -128Q252 -155 252 -203H356Q356 -154 348 -114Q340 -75 321 -47Q303 -18 272 -3Q241 12 195 12Z`],d:[405,`M157 12Q113 12 84 -17Q56 -46 42 -107Q29 -169 29 -267Q29 -364 42 -424Q54 -483 82 -511Q110 -539 154 -539Q179 -539 197 -530Q215 -522 228 -506Q241 -490 249 -468H254V-724H361V0H274L267 -64H262Q251 -34 226 -11Q201 12 157 12ZM196 -85Q218 -85 230 -101Q243 -118 248 -150Q254 -183 254 -231V-290Q254 -328 250 -356Q247 -384 240 -401Q232 -419 221 -427Q210 -436 194 -436Q176 -436 164 -421Q152 -406 146 -374Q140 -342 140 -290V-231Q140 -180 146 -148Q151 -115 163 -100Q176 -85 196 -85Z`],e:[401,`M201 12Q140 12 102 -16Q64 -43 46 -104Q29 -165 29 -263Q29 -365 48 -426Q66 -486 105 -513Q145 -539 207 -539Q263 -539 300 -516Q336 -493 354 -437Q371 -381 371 -282V-241H140Q140 -184 145 -148Q150 -111 163 -94Q177 -77 202 -77Q217 -77 228 -83Q239 -89 246 -101Q254 -113 258 -134Q261 -154 262 -184H369Q369 -134 358 -97Q347 -60 327 -36Q306 -12 274 0Q243 12 201 12ZM140 -305H260Q260 -345 258 -372Q256 -400 250 -417Q244 -435 233 -442Q221 -450 204 -450Q178 -450 165 -433Q151 -416 146 -384Q140 -352 140 -305Z`],f:[240,`M60 0V-437H15V-527H60V-608Q60 -658 73 -686Q86 -713 109 -724Q132 -734 164 -734Q171 -734 183 -733Q195 -731 208 -729Q220 -727 227 -723V-644H195Q180 -644 174 -634Q168 -624 168 -607V-527H227V-437H168V0Z`],g:[380,`M131 197Q92 197 63 179Q33 161 17 130Q1 99 1 62Q1 23 20 -8Q39 -39 72 -56Q47 -70 34 -93Q21 -116 21 -143Q21 -173 39 -200Q57 -226 94 -236Q64 -260 49 -294Q33 -328 33 -368Q33 -419 51 -458Q69 -496 104 -518Q139 -539 190 -539Q209 -539 226 -535Q242 -531 255 -525Q272 -537 284 -560Q296 -584 300 -619H383Q383 -580 372 -554Q362 -528 344 -512Q326 -497 305 -489Q325 -466 336 -436Q346 -406 346 -371Q346 -322 329 -284Q312 -246 280 -224Q248 -202 201 -202H160Q139 -202 126 -192Q114 -182 114 -159Q114 -139 129 -129Q143 -118 165 -118H255Q317 -118 349 -76Q380 -33 380 30Q380 75 363 113Q347 151 314 174Q281 197 231 197ZM165 119H213Q233 119 247 109Q262 100 270 83Q277 66 277 45Q277 12 262 -8Q247 -27 219 -27H165Q138 -27 121 -7Q104 13 104 45Q104 78 121 99Q137 119 165 119ZM190 -276Q217 -276 229 -299Q242 -321 242 -370Q242 -418 229 -441Q217 -464 190 -464Q163 -464 150 -441Q137 -418 137 -370Q137 -338 143 -317Q149 -296 160 -286Q172 -276 190 -276Z`],h:[400,`M44 0V-724H151V-472H156Q167 -495 182 -510Q197 -525 216 -532Q236 -539 259 -539Q295 -539 317 -525Q339 -511 350 -481Q360 -451 360 -405V0H253V-374Q253 -387 251 -399Q249 -410 245 -419Q241 -427 233 -432Q224 -437 212 -437Q193 -437 179 -423Q165 -409 158 -380Q151 -351 151 -307V0Z`],i:[196,`M44 -616V-724H151V-616ZM44 0V-527H151V0Z`],j:[194,`M44 -616V-724H152V-616ZM53 197Q45 197 30 196Q15 194 1 191Q-13 188 -20 185V105H19Q37 105 41 95Q44 85 44 56V-527H152V88Q152 130 140 155Q128 179 106 188Q84 197 53 197Z`],k:[394,`M44 0V-724H151V-317L271 -527H384L260 -322L389 0H273L188 -213L151 -151V0Z`],l:[195,`M44 0V-724H151V0Z`],m:[605,`M44 0V-527H136L143 -462H147Q159 -489 175 -506Q191 -523 211 -531Q231 -539 255 -539Q295 -539 319 -521Q342 -502 351 -462H355Q367 -489 382 -506Q397 -523 417 -531Q437 -539 462 -539Q498 -539 521 -525Q543 -511 554 -481Q565 -451 565 -405V0H458V-374Q458 -387 456 -399Q455 -410 451 -419Q446 -427 438 -432Q430 -437 418 -437Q398 -437 385 -423Q372 -409 365 -380Q358 -351 358 -307V0H251V-374Q251 -387 250 -399Q248 -410 244 -419Q240 -427 232 -432Q224 -437 211 -437Q192 -437 178 -423Q165 -409 158 -380Q151 -351 151 -307V0Z`],n:[400,`M44 0V-527H136L143 -462H147Q159 -489 175 -506Q191 -523 211 -531Q232 -539 256 -539Q293 -539 316 -525Q339 -511 350 -481Q360 -451 360 -405V0H253V-374Q253 -387 251 -399Q249 -410 245 -419Q241 -427 233 -432Q224 -437 212 -437Q193 -437 179 -423Q165 -409 158 -380Q151 -351 151 -307V0Z`],o:[404,`M201 12Q144 12 106 -16Q67 -43 48 -104Q29 -165 29 -263Q29 -362 48 -422Q67 -483 106 -511Q144 -539 201 -539Q259 -539 298 -511Q336 -483 355 -422Q375 -362 375 -263Q375 -165 355 -104Q336 -43 298 -16Q259 12 201 12ZM201 -78Q224 -78 238 -92Q251 -107 257 -140Q263 -173 263 -229V-297Q263 -354 257 -387Q251 -420 238 -435Q224 -449 201 -449Q179 -449 166 -435Q152 -420 146 -387Q140 -354 140 -297V-229Q140 -173 146 -140Q152 -107 166 -92Q179 -78 201 -78Z`],p:[405,`M44 186V-527H131L139 -463H144Q155 -494 179 -517Q204 -539 247 -539Q292 -539 321 -510Q349 -481 363 -420Q376 -359 376 -260Q376 -164 363 -104Q350 -44 323 -16Q296 12 251 12Q227 12 209 3Q190 -5 177 -21Q164 -37 156 -59H151V186ZM210 -91Q229 -91 241 -106Q253 -121 259 -153Q265 -185 265 -237V-296Q265 -347 260 -380Q254 -412 242 -427Q230 -442 209 -442Q187 -442 174 -426Q162 -409 156 -377Q151 -344 151 -296V-237Q151 -199 154 -171Q158 -144 165 -126Q172 -108 183 -100Q195 -91 210 -91Z`],q:[405,`M254 186V-59H249Q241 -37 228 -21Q215 -5 197 3Q179 12 154 12Q110 12 82 -16Q55 -44 42 -104Q29 -164 29 -260Q29 -359 42 -420Q56 -481 85 -510Q114 -539 158 -539Q201 -539 226 -517Q251 -494 262 -463H267L274 -527H361V186ZM195 -91Q210 -91 222 -100Q233 -108 240 -126Q248 -144 251 -171Q254 -199 254 -237V-296Q254 -344 249 -377Q244 -409 231 -426Q218 -442 196 -442Q176 -442 163 -427Q151 -412 146 -380Q140 -347 140 -296V-237Q140 -185 146 -153Q152 -121 164 -106Q176 -91 195 -91Z`],r:[252,`M44 0V-527H134L141 -456H145Q154 -484 166 -502Q178 -520 194 -530Q209 -539 228 -539Q235 -539 241 -538Q248 -537 255 -534V-419H218Q202 -419 189 -411Q177 -403 168 -386Q160 -370 155 -345Q151 -319 151 -283V0Z`],s:[353,`M171 12Q126 12 96 1Q67 -10 50 -31Q33 -51 26 -79Q19 -107 19 -140Q19 -145 20 -152Q20 -159 21 -167H117Q116 -159 116 -154Q116 -148 116 -142Q116 -122 122 -106Q127 -90 139 -80Q151 -70 169 -70Q189 -70 201 -79Q213 -87 219 -102Q224 -118 224 -141Q224 -167 212 -182Q200 -197 182 -207Q164 -218 142 -228Q122 -237 102 -248Q82 -260 65 -278Q47 -296 37 -323Q27 -350 27 -391Q27 -428 38 -456Q49 -484 70 -502Q91 -521 118 -530Q146 -539 177 -539Q210 -539 237 -531Q263 -522 282 -505Q300 -488 310 -464Q319 -440 319 -409Q319 -401 319 -391Q318 -382 317 -374H222V-398Q222 -419 216 -432Q210 -444 199 -450Q189 -457 175 -457Q163 -457 154 -452Q145 -448 139 -440Q133 -432 130 -421Q127 -411 127 -397Q127 -375 139 -360Q150 -346 169 -336Q188 -327 209 -318Q230 -309 252 -298Q273 -286 291 -269Q309 -251 320 -225Q331 -198 331 -158Q331 -113 319 -81Q307 -50 286 -29Q265 -8 236 2Q207 12 171 12Z`],t:[235,`M143 12Q108 12 89 -2Q69 -17 62 -43Q54 -70 54 -104V-437H15V-527H56L75 -681H161V-527H219V-437H161V-121Q161 -99 166 -89Q171 -79 186 -79H219V-3Q206 1 192 5Q179 8 167 10Q155 12 143 12Z`],u:[400,`M144 12Q90 12 65 -20Q40 -53 40 -122V-527H147V-153Q147 -140 149 -128Q151 -117 156 -108Q160 -100 168 -95Q176 -90 188 -90Q208 -90 222 -104Q235 -119 242 -148Q249 -177 249 -220V-527H357V0H265L257 -65H253Q242 -39 226 -21Q210 -4 190 4Q169 12 144 12Z`],v:[347,`M102 0 5 -527H118L161 -241Q163 -230 165 -208Q167 -187 169 -163Q171 -139 172 -119H180Q181 -121 182 -143Q183 -164 185 -193Q187 -221 190 -242L235 -527H341L245 0Z`],w:[549,`M103 0 5 -527H115L151 -270Q153 -255 155 -233Q158 -211 160 -189Q162 -168 163 -151H171Q173 -170 174 -192Q176 -215 179 -236Q181 -257 183 -270L218 -527H340L374 -270Q376 -255 378 -232Q381 -210 383 -189Q386 -168 387 -151H394Q396 -169 398 -191Q400 -214 403 -235Q405 -256 407 -270L443 -527H544L446 0H328L291 -257Q289 -274 286 -296Q284 -317 282 -339Q280 -360 278 -376H271Q270 -359 267 -337Q264 -315 262 -294Q260 -273 258 -257L222 0Z`],x:[382,`M8 0 121 -274 16 -527H134L193 -357H197L255 -527H367L262 -272L375 0H257L190 -189H186L120 0Z`],y:[345,`M94 197Q74 197 53 194Q32 190 21 186V105H52Q75 105 88 95Q101 84 108 61Q115 37 121 0L7 -527H120L164 -242Q166 -230 168 -212Q169 -194 171 -177Q172 -160 173 -146H181Q183 -159 186 -177Q188 -194 190 -212Q192 -230 194 -246Q197 -262 199 -274L237 -527H343L234 1Q225 46 214 83Q203 119 187 144Q171 170 149 183Q127 197 94 197Z`],z:[353,`M17 0V-49L193 -437H30V-527H325V-481L151 -92H332V0Z`]},c8=1180,l8=e=>[...e].reduce((e,t)=>e+s8[t][0]+-14,14);function u8(e,t=2048){let n=Math.max(...e.map(l8))+80,r=Math.min(t/n,4096/(c8*e.length)),i=Math.ceil(c8*e.length*r);t=Math.min(t,Math.ceil(n*r));let a=cb(t,i),o=a.getContext(`2d`),s=t/r;return o.fillStyle=`#000`,o.fillRect(0,0,t,i),o.fillStyle=`#fff`,{canvas:a,boxes:e.map((t,n)=>{let i=40,a=n*c8+860;for(let e of t){let[t,n]=s8[e];n&&(o.setTransform(r,0,0,r,i*r,a*r),o.fill(new Path2D(n))),i+=t+-14}return o.setTransform(1,0,0,1,0,0),{width:l8(t),u0:0,u1:(l8(t)+80)/s,v0:n/e.length,v1:(n+1)/e.length}})}}function d8(e,t,n,r,i=1){let a=r/686;return[t-40*a*i,n-860*a,(e.width+80)*a*i,c8*a]}function f8(e,t=5){let n=[],r=0;for(let i of e){let[e,a]=s8[i],o=new ch,s=0,c=0,l=0,u=0;for(let[,e,t]of a.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)){let n=t.trim()?t.trim().split(/[\s,]+/).map(Number):[],i=e=>r+e,a=e=>-e,d={M:2,L:2,H:1,V:1,Q:4,C:6,Z:0}[e];if(e===`Z`)s=l,c=u;else for(let t=0;t<n.length;t+=d)e===`M`&&t===0?([s,c]=n,l=s,u=c,o.moveTo(i(s),a(c))):e===`M`||e===`L`?(s=n[t],c=n[t+1],o.lineTo(i(s),a(c))):e===`H`?(s=n[t],o.lineTo(i(s),a(c))):e===`V`?(c=n[t],o.lineTo(i(s),a(c))):e===`Q`&&(o.quadraticCurveTo(i(n[t]),a(n[t+1]),i(n[t+2]),a(n[t+3])),s=n[t+2],c=n[t+3])}n.push(...p8(o,t)),r+=e+-14}return{shapes:n,width:r}}function p8(e,t){let n=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n.x*i.y-i.x*n.y},0),r=(e,t)=>{let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++)t[r].y>e.y!=t[i].y>e.y&&e.x<(t[i].x-t[r].x)*(e.y-t[r].y)/(t[i].y-t[r].y)+t[r].x&&(n=!n);return n},i=e.subPaths.map(e=>e.getPoints(t)).filter(e=>e.length>2&&Math.abs(n(e))>50).sort((e,t)=>Math.abs(n(t))-Math.abs(n(e))),a=[];for(let e of i){let t=a.find(t=>r(e[0],t.pts));t?t.shape.holes.push(new gl(e)):a.push({pts:e,shape:new _l(e)})}return a.map(e=>e.shape)}function m8(e=170,t={}){let{c2:n,k:r,damping:i}={c2:1150,k:46,damping:4.4,...t},a=new Float32Array(e),o=new Float32Array(e),s=new Float32Array(e),c={angle:0,energy:0},l=0,u=1/240;function d(t){for(let s=0;s<e;s++){let c=a[s?s-1:0],l=a[s<e-1?s+1:e-1];o[s]+=(n*(c-2*a[s]+l)-r*a[s]-i*o[s])*t}for(let n=0;n<e;n++)a[n]+=o[n]*t,s[n]+=(Math.min(1.6,Math.abs(o[n])*.34+Math.abs(a[n])*.55)-s[n])*(Math.abs(o[n])*.34>s[n]?26:2.6)*t}return{n:e,u:a,v:o,set(e){({c2:n,k:r,damping:i}={c2:n,k:r,damping:i,...e})},strum(t,n,r=.022){let i=t*(e-1),a=r*e;for(let t=Math.max(0,Math.floor(i-3*a));t<=Math.min(e-1,i+3*a);t++)o[t]+=n*Math.exp(-(((t-i)/a)**2))},update(e){for(l=Math.min(l+e,.05);l>=u;)d(u),l-=u},at(t){let n=Math.min(e-1.001,Math.max(0,t*(e-1))),r=n|0,i=n-r;return c.angle=Math.max(-1.1,Math.min(1.1,a[r]+(a[r+1]-a[r])*i)),c.energy=s[r]+(s[r+1]-s[r])*i,c},calm(t=0){for(let n=0;n<e;n++)a[n]*=t,o[n]*=t,s[n]*=t},rest(){let t=0;for(let n=0;n<e;n++)t=Math.max(t,Math.abs(a[n]),Math.abs(o[n])*.12);return t&&t<.001?(a.fill(0),o.fill(0),s.fill(0),0):t},energy(){let t=0;for(let n=0;n<e;n++)t+=o[n]*o[n];return t/e}}}const h8={cx:0,cz:.2,ax:1.12,az:.46,r:.34,y:.425},{ax:g8,az:_8,r:ex}=h8,tx=g8-ex,nx=_8-ex,rx=Math.PI/2*ex,ix=4*tx+4*nx+4*rx;function ax(e,t={}){e=(e%ix+ix)%ix;let n,r,i,a=(e,t,a,o)=>{let s=a+o/ex;n=e+Math.cos(s)*ex,r=t+Math.sin(s)*ex,i=s};return e<nx?(n=-g8,r=-e,i=Math.PI):(e-=nx)<rx?a(-tx,-nx,Math.PI,e):(e-=rx)<2*tx?(n=-tx+e,r=-_8,i=-Math.PI/2):(e-=2*tx)<rx?a(tx,-nx,-Math.PI/2,e):(e-=rx)<2*nx?(n=g8,r=-nx+e,i=0):(e-=2*nx)<rx?a(tx,nx,0,e):(e-=rx)<2*tx?(n=tx-e,r=_8,i=Math.PI/2):(e-=2*tx)<rx?a(-tx,nx,Math.PI/2,e):(e-=rx,n=-g8,r=nx-e,i=Math.PI),t.x=h8.cx+n,t.z=h8.cz+r,t.yaw=-i,t}const ox=nx+rx,sx=[{id:`desk`,x:-1.66,z:.2,yaw:Math.PI/2,u:0},{id:`second`,x:1.66,z:.2,yaw:-Math.PI/2,u:ix/2},{id:`lead`,x:-.8,z:-.8,yaw:0,u:ox-.02},{id:`builder`,x:0,z:-.8,yaw:0,u:ox+tx},{id:`reviewer`,x:.8,z:-.8,yaw:0,u:ox+2*tx+.02}],cx=[`Claude`,`Codex`],lx=[`Plan`,`Build`,`Review`],ux=[2,3,4],dx=e=>{let t=sx[e];return[t.x+Math.sin(t.yaw)*.27,.435,t.z+Math.cos(t.yaw)*.27]},fx=[[-1.74,1.9,-.42],[-1.74,1.42,-.42],[-1.72,1.12,-.36],[-1.62,.92,-.16],[-1.5,.74,-.02],[-1.44,.52,.02]],px=e=>{let t=fx.length-1,n=rb(e)*t,r=Math.min(t-1,n|0),i=n-r;return fx[r].map((e,t)=>Z(e,fx[r+1][t],i))},mx=e=>e.tube===void 0?e.desk===void 0?(()=>{let t=ax(e.rail);return[t.x,h8.y+.075,t.z]})():dx(e.desk):px(e.tube);function hx(e){let t=[],n=[],r=[[],[],[],[],[]],i=[],a=[],o=[],s=[],c=[],l=[[0,0]],u=[[0,-.42]],d=0,f=(e,t)=>a.push([d,e,t]),p=e=>{d+=e},m=(e,t)=>{r[e].push([d,d+t]),d+=t},h=e=>c.push([d,e]),g=(e,t,n=.8,r=0)=>{s.push({t0:d,t1:d+n,from:e,to:t,tone:r})},_=(e,n,r,i,a)=>{if(e.push({t0:d,t1:d+i,from:n,to:r,...a}),r.rail!==void 0){let a=e===t?l:u;n.rail===void 0?a.push([d-.5,a.at(-1)[1]],[d,r.rail]):a.push([d,n.rail],[d+i,r.rail])}d+=i},v=(e,t,n)=>{let r=Math.abs(n-t);_(e,{rail:t},{rail:n},.45+r/2.7)},y=e=>sx[e].u,b=e=>({role:e}),x=e=>({seat:e}),S=e=>{for(let t=0;t<6&&(i.push([d+.3+t*.3,t,t===e?2:1]),t!==e);t++);};h(0),f(`A task arrives. {0} plans it.`,`{0} plans`),d=.35,g(b(0),x(2),1.1),d=0,_(t,{tube:0},{tube:1},1),_(t,{tube:1},{desk:0},.3),m(0,.3),_(t,{desk:0},{rail:0},.35),v(t,0,y(2)),g(b(0),x(2)),_(t,{rail:y(2)},{desk:2},.4),p(.35),f(`{0} has the planner split the task in two.`,`{0} plans`),m(2,1.7);let C=d-.5;g(x(2),b(0),.6),p(.5),h(1),f(`{1} takes over and starts both builders.`,`{1} builds`),g(b(0),b(1),.75),p(.65),g(b(1),x(3)),g(b(1),x(1),1);{let e=d;_(t,{desk:2},{rail:y(2)},.35),v(t,y(2),y(3)),_(t,{rail:y(3)},{desk:3},.35),f(`One robot builds, the other writes the checks.`,`{1} builds`),m(3,3.4);let r=d;d=e+1.1,_(n,{desk:2},{rail:y(2)},.35),v(n,y(2),y(1)-ix),_(n,{rail:y(1)-ix},{desk:1},.35),m(1,1.7),d=Math.max(r,d)}g(x(3),b(1),.6),g(x(1),b(1),.7),p(.55),h(2),f(`{2} reviews. The two halves meet again.`,`{2} reviews`),g(b(1),b(2),.75),p(.6),g(b(2),x(4));{let e=d;_(t,{desk:3},{rail:y(3)},.35),v(t,y(3),y(4)),_(t,{rail:y(4)},{desk:4},.35);let r=d;d=e+.15,_(n,{desk:1},{rail:y(1)-ix},.35),v(n,y(1)-ix,y(4)-ix+.17),_(n,{rail:y(4)-ix+.17},{desk:4,side:1},.35),d=Math.max(r,d)}m(4,.7);let w=d-.25;e?(f(`{2} runs the six checks.`,`{2} reviews`),S(3),m(4,1.5),o.push([d-.25,2]),f(`Check 4 fails, so {2} sends it back to {1}.`,`Check 4 failed`),g(x(4),b(2),.5,1),p(.5),g(b(2),b(1),.8,1),p(.7),h(1),g(b(1),x(3)),_(t,{desk:4},{rail:y(4)},.35),v(t,y(4),y(3)),_(t,{rail:y(3)},{desk:3},.35),f(`{1} finds the cause and fixes it.`,`{1} fixes it`),m(3,2.2),o.push([d-.4,0]),i.push([d,-1,0]),g(x(3),b(1),.5),p(.4),h(2),f(`{2} reviews it again, from the first check.`,`{2} reviews`),g(b(1),b(2),.75),p(.3),g(b(2),x(4)),_(t,{desk:3},{rail:y(3)},.35),v(t,y(3),y(4)),_(t,{rail:y(4)},{desk:4},.35)):f(`{2} runs the six checks.`,`{2} reviews`),S(-1),m(4,2.3),o.push([d-.3,1]),g(x(4),b(2),.6),h(3),f(`All six pass. The work goes home.`,`All 6 passed`),p(.3),_(t,{desk:4},{rail:y(4)},.35),v(t,y(4),0),_(t,{rail:0},{desk:0},.35),m(0,.4),_(t,{desk:0},{tube:1},.3);let T=d;return f(`Done. {0} planned, {1} built, {2} reviewed.`,`Crew done`),_(t,{tube:1},{tube:0},1),p(2.2),{A:t,B:n,work:r,lamps:i,says:a,tint:o,sig:s,phase:c,split:C,merge:w,cheer:T,cartA:l,cartB:u,total:d}}const gx={task:hx(!1),fail:hx(!0)},_x=(e,t)=>{let n=0;for(;n<e.length-1&&e[n+1][0]<=t;)n++;let r=e[n],i=e[n+1];return i?Z(r[1],i[1],ab(Q(t,[r[0],i[0]]))):r[1]},e5=(e,t)=>{let n=null;for(let r of e)r.t0<=t&&(n=r);return n},t5=(e,t,n,r=.28)=>$(Q(e,[t-r,t]))*(1-$(Q(e,[n-r*.4,n+r])));function n5(e,t,n){let r=e5(e,t);if(!r)return n.on=0,n;let i=ab(Q(t,[r.t0,r.t1])),a=r.from.rail!==void 0&&r.to.rail!==void 0;if(a){let e=ax(Z(r.from.rail,r.to.rail,i));n.p=[e.x,h8.y+.075,e.z],n.yaw=e.yaw}else if(r.from.tube!==void 0&&r.to.tube!==void 0)n.p=px(Z(r.from.tube,r.to.tube,i)),n.yaw=0;else{let e=mx(r.from),t=mx(r.to),a=Math.sin(i*Math.PI)*.1;n.p=e.map((e,n)=>Z(e,t[n],i)+(n===1?a:0)),r.to.side&&(n.p[0]+=.1*i),n.yaw=r.to.rail===void 0?0:ax(r.to.rail).yaw*i}return n.on=1,n.hands=a||r.from.tube!==void 0&&r.to.tube!==void 0?-1:r.to.desk??r.from.desk,n.moving=t<r.t1,n}function r5(e,t,n){let r=gx[e]??gx.task;n.total=r.total,n.A??={},n.B??={},n.work??=/* @__PURE__ */ new Float32Array(5),n.lamps??=/* @__PURE__ */ new Float32Array(6),n.cart??=[0,0],n5(r.A,t,n.A),n5(r.B,t,n.B),!n.B.on&&t>r.split&&(n.B.on=1,n.B.p=mx({desk:2}).slice(),n.B.p[0]+=.11,n.B.yaw=0,n.B.hands=-1),t>r.merge&&(n.B.on=0),(t>r.cheer+1||t<.02)&&(n.A.on=0),n.size=t<r.split?1:t<r.merge?.74:Z(.74,1,$(Q(t,[r.merge,r.merge+.3])));let i=0;for(let[e,n]of r.tint)e<=t&&(i=n);n.tint=i;for(let e=0;e<5;e++){let i=0;for(let[n,a]of r.work[e])i=Math.max(i,t5(t,n,a));n.work[e]=i}n.lamps.fill(0);for(let[e,i,a]of r.lamps)e<=t&&(i<0?n.lamps.fill(0):n.lamps[i]=a);n.cart[0]=_x(r.cartA,t),n.cart[1]=_x(r.cartB,t);let a=0;r.says.forEach(([e],n)=>{e<=t&&(a=n)}),n.step=a;let o=0;for(let[e,n]of r.phase)e<=t&&(o=n);n.phase=o,n.cheer=t5(t,r.cheer,r.cheer+2.2),n.party=t-r.cheer;let s=r.work[1][0][0]-.9;n.wake=$(Q(t,[s,s+.5]))*(1-$(Q(t,[r.work[1][0][1]+1.6,r.work[1][0][1]+2.4])))+n.cheer,n.sig??=[],n.sig.length=0;for(let e of r.sig)t>=e.t0&&t<e.t1+.25&&n.sig.push({from:e.from,to:e.to,tone:e.tone,k:ab(Q(t,[e.t0,e.t1])),fade:1-$(Q(t,[e.t1,e.t1+.25]))});return n}const i5=(e,t)=>e.replace(/\{(\d)\}/g,(e,n)=>cx[t[n]]);function a5(e,t,n,r,i=1,a=0){e.put(Y([[0,0],[.085*i,0],[.11*i,.15*i],[.12*i,.16*i],[.12*i,.19*i],[.1*i,.19*i],[.095*i,.165*i],[0,.165*i]],24),a?`coral`:`enamel`,q(t,n,r),{name:`Plant`});let o=e.child(t,n+.16*i,r,(e,n)=>{n.rotation.z=Math.sin(e*.8+t*3)*.02,n.rotation.x=Math.cos(e*.63+r*5)*.018});if(a===1)for(let e=0;e<9;e++){let t=e*2.4,n=(.16+e%4*.05)*i;o.put(o6([[0,0,0],[Math.cos(t)*.03*i,n*.6,Math.sin(t)*.03*i],[Math.cos(t)*.09*i,n,Math.sin(t)*.09*i]],.005*i,8,5),`leaf`,null,{line:.4}),o.put(r6(.05*i,12),`leaf`,q(Math.cos(t)*.1*i,n,Math.sin(t)*.1*i,.4,-t,.5,[1.25,.22,.85]))}else for(let e=0;e<10;e++){let t=e*2.4,n=(.2+e%3*.07)*i;o.put(new dc(.036*i,n*2,5).translate(0,n*.92,0),`leaf`,q(0,0,0,.58*Math.cos(t),0,.58*Math.sin(t),[1,1,.55]))}}const o5=(e,t,n=`coral`)=>{e.put(Y([[0,0],[.022,0],[.025,.004],[.025,.05],[.021,.05],[.021,.008],[0,.008]],18),n,t,{line:.8}),e.put(i6(.014,.004,14,6).rotateX(K/4),n,t.clone().multiply(q(.03,.026,0)),{line:.7})};function s5(e,t,n,r=1){let i=[`blue`,`coral`,`enamel`,`dark`,`brass`,`cloth`,`sand`],a=0;for(let o=0;o<n;o++){let n=.018+o*7*r%5*.005,s=.12+o*3*r%4*.018;e.put(J(n,s,.1,.003,1),i[(o*5+r)%i.length],t.clone().multiply(q(a+n/2,s/2,0)),{line:.8}),a+=n+.002}}function c5(e,t,n,r,i,a,{base:o=!0,name:s=`Screen`}={}){let c=(n,r,i,a)=>e.put(n,r,t.clone().multiply(i),a);c(J(n+.022,r+.022,.014,.01,2),`dark`,q(0,r/2+.06,0),{name:s});for(let e of[1,-1])c(n6(n,r,.002),`screen`,q(0,r/2+.06,e*.0085,0,e<0?Math.PI:0),{uv:[i,a],line:.55});o&&(c(X(.012,.07,12),`steel`,q(0,.035,0)),c(X(.06,.008,24),`steel`,q(0,.004,0)))}const l5=(e,t)=>[[2,3,4,5],[6,7,16,17]][e][t],u5=new I(0,1,0),d5=new I,f5=new I,p5=new I,m5=new I,h5=(e,t,n)=>{e.position.copy(t),m5.copy(n).sub(t).normalize(),e.quaternion.setFromUnitVectors(u5,m5)},g5=e=>new rl(e.map(e=>new I(...e)),!1,`centripetal`),_5=g5([[1.12,.47,.06],[1.12,.47,.32],[1.02,.47,.56],[.78,.47,.66],[.3,.47,.66],[-.3,.47,.66],[-.78,.47,.66],[-1.02,.455,.72],[-1.24,.37,.88],[-1.5,.25,1.02],[-1.82,.19,1.12]]),e7=g5([[-1.82,.17,1.12],[-1.81,.17,1],[-1.76,.21,.9],[-1.72,.26,.8]]),t7=[.035,.3],n7=[1.185,1.6,2.03,2.115],r7=[1,2.3],i7=new I;function a7(e,t,n,r,i={}){let a=Q(e,[n7[0],n7[1]]),o=Q(e,[n7[1],n7[2]]),s=Q(e,[n7[2],n7[3]]);return i.a=Z(t7[+r],1,a),i.b=o,i.c=s,o<=0?(_5.getPointAt(i.a,i7),i.x=i7.x,i.y=i7.y+t,i.z=i7.z):s<=0?(i.x=-1.82,i.z=1.12,i.y=Z(t+.19,n+.17,o*o*(1.6-.6*o))):(e7.getPointAt(s,i7),i.x=i7.x,i.y=i7.y+n,i.z=i7.z),i.size=Z(1,1.9,$(Q(e,[1.4,1.66])))*Z(1,.62,s),i}const o7=[{id:`shell`,y:0,lift:0},{id:`reader`,y:.46,lift:.95},{id:`linker`,y:1.08,lift:1.95},{id:`replay`,y:1.76,lift:2.95},{id:`office`,y:3,lift:3.75},{id:`cover`,y:3.08,lift:5.2}],s7={w:4.3,d:2.9,r:.28,t:.07},c7=[1.82,1.12],l7=[[-9,0,.42],[-10,-5,.3],[8,9,.18],[9,-8,.08],[9,5,0],[9,0,0]],u7=new rl([[-2.3,.2,-.7],[-2.8,.15,-.72],[-3.12,.05,-.1],[-2.85,.05,.95],[-2.35,.05,2.1],[-1.9,.05,3.4],[-.6,.05,4.7],[1.9,.05,5.3],[4.6,.05,4.9],[6.9,.05,3.4],[8.2,.05,1.7],[9,.06,.4],[9.55,.16,.05]].map(e=>new I(...e))),d7=e=>{let t=(e/4.4+.28)%1;return t<.36?{leg:0,u:$(t/.36)}:t<.74?{leg:1,u:$(rb((t-.42)/.32))}:{leg:2,u:Q(t,[.74,1])}},f7=e=>{for(let t of[-1,1])for(let n of[-1,1])e(t*c7[0],n*c7[1],t,n)},p7=[];f7((e,t)=>p7.push([e,t,.1]));function m7(){let e=new _3(`machine`),t={},n=sb(5);o7.forEach((n,r)=>{t[n.id]=e.root.child(0,n.y,0),t[n.id].userData.i=r});let r=e=>({order:.06+e*.13});e.group=`floors`;{let n=t.shell;e.defaults=r(0),n.put(l6(s7.w+.5,s7.d+.46,.3,.38,[],.03),`enamel`,q(0,.08,0),{name:`Case`}),n.put(l6(s7.w+.2,s7.d+.16,.05,.32),`walnut`,q(0,.38,0),{name:`Walnut deck`}),n.put(l6(s7.w+.53,s7.d+.49,.022,.39,[],.006),`brass`,q(0,.215,0));for(let e of[-1.85,1.85])for(let t of[-1.2,1.2])n.put(Y([[0,0],[.17,0],[.21,.02],[.23,.06],[.2,.1],[0,.1]],28),`rubber`,q(e,-.005,t));f7((e,t)=>{n.put(X(.062,2.62,24),`steel`,q(e,1.72,t),{name:`Post`}),n.put(d6(.12,.07),`brass`,q(e,.465,t)),n.put(X(.15,.018,28),`steel`,q(e,.438,t)),n.put(p6(.095,.3,5,.0125),`steel`,q(e,.5,t),{line:.7}),n.put(Y([[.062,0],[.062,.02],[.05,.05],[0,.062]],24),`brass`,q(e,3.03,t))});for(let e of[-2.06,2.06])for(let t of[-1.38,1.38])h6(n,q(e,.43,t),.05,`brass`);let i=e=>o7[4].y+o7[4].lift*e.open;f7((e,r)=>{n.child(e,2.9,r,(n,r,a)=>{let o=(a.rise?t.office.position.y-t.shell.position.y:i(a))-2.9;r.scale.set(1,Math.max(.001,o),1),r.position.x=e}).put(Y([[0,0],[.04,0],[.04,1],[0,1]],20),`brass`,null,{name:`Pin`})}),n.child(0,0,0,(e,t,n)=>{let r=n.bead??-1;t.show(r>0&&r<1),r>0&&t.position.set(c7[0],.45+(i(n)-.4)*r,c7[1]+.02)}).put(r6(.1,18),`lamp`,null,{uv:[0,16],name:`Signal`}),n.put(J(1.27,.19,.02,.02),`dark`,q(1.2,.225,1.675)),n.put(J(1.25,.17,.5,.03),`blue`,q(1.2,.225,1.62),{name:`Tray`}),n.put(X(.05,.1,24),`brass`,q(1.2,.225,1.91,K/4)),n.put(J(1.05,.02,.34,.008),`paper`,q(1.2,.31,1.66));for(let e of[.68,1.72])h6(n,q(e,.225,1.87,K/4),.022);for(let e=0;e<5;e++)n.put(X(.042,.02,20),`brass`,q(-1.95+e*.16,.225,1.68,K/4)),n.put(r6(.026,14),`lamp`,q(-1.95+e*.16,.225,1.695),{uv:[+(e===1),16],line:.7});n.put(X(.075,.03,6),`steel`,q(-.98,.225,1.685,K/4)),n.put(a6(.018,.09,10),`steel`,q(-.98,.25,1.74,.9)),n.put(m6(.07,.07,20),`dark`,q(-.7,.225,1.71,K/4)),n.put(n6(.012,.05,.004),`paper`,q(-.7,.245,1.746));for(let e=0;e<9;e++)n.put(J(.022,.13,.02,.008),`dark`,q(-.38+e*.06,.225,1.676),{line:.6});for(let e=0;e<12;e++)n.put(J(.02,.12,.05,.008),`dark`,q(2.395,.225,-.9+e*.07),{line:.6});n.put(o6(u7,.047,260,12),`blue`,null,{name:`Cable`,order:.02}),u6(n,u7,19,.5),n.put(Y([[.05,0],[.075,.01],[.075,.06],[.055,.1],[.05,.16]],20),`dark`,q(-2.36,.2,-.7,0,0,K/4)),n.put(d6(.11,.05),`brass`,q(-2.385,.2,-.7,0,0,K/4)),n.put(X(.032,.5,18),`steel`,q(1.5,.6,-1.2)),n.put(f6(18,.02,.05,.03),`brass`,q(1.5,.5,-1.2,K/4))}{let n=t.reader;e.defaults=r(1),n.put(l6(s7.w,s7.d,s7.t,s7.r,p7),`enamel`,null,{name:`Floor`}),n.put(J(.56,.4,.36,.05,3),`dark`,q(0,.27,1),{name:`Reading head`}),n.put(J(.44,.05,.06,.012),`brass`,q(0,.49,1.03)),n.put(J(.12,.28,.1,.01),`steel`,q(0,.22,.79)),n.put(J(.3,.12,.012,.006),`screen`,q(0,.3,1.185),{uv:[3,17]});for(let e of[-.22,.22])h6(n,q(e,.4,1.18,K/4),.02);for(let e of[-.62,.62])n.put(Y([[0,.07],[.085,.07],[.085,.13],[.066,.14],[.066,.36],[.085,.37],[.1,.4],[.1,.42],[0,.43]],28),`steel`,q(e,0,.86),{name:`Roller`}),n.put(X(.03,.06,6),`brass`,q(e,.45,.86));for(let e of[-1.05,1.05]){n.put(Y([[0,.07],[.76,.07],[.76,.095],[.72,.1],[0,.1]],56),`dark`,q(e,0,-.28));for(let t=0;t<3;t++)h6(n,q(e+Math.cos(t*2.1)*.86,.07,-.28+Math.sin(t*2.1)*.86*.9),.03)}let i=(e,t,r,i)=>{let a=Math.hypot(r-e,i-t);n.put(n6(a,.2,.012),`paper`,q((e+r)/2,.25,(t+i)/2,0,-Math.atan2(i-t,r-e)),{name:`Tape`})};i(-1.55,.06,-.66,.94),i(-.62,.95,.62,.95),i(.66,.94,1.55,.06);for(let[e,t]of[[-1.05,1],[1.05,1]]){let r=n.child(e,0,-.28,(e,n)=>{n.rotation.y=-e*1.15*t}),i=e<0?.6:.42;r.put(Y([[.17,.15],[i,.15],[i,.35],[.17,.35]],64),`paper`,null,{name:`Log tape`});for(let e=1;e<5;e++)r.put(i6(.17+(i-.17)*e/5,.0025,48,4),`dark`,q(0,.351,0),{line:.35});r.put(X(.17,.3,32),`steel`,q(0,.27,0)),r.put(d6(.07,.42),`brass`,q(0,.3,0));let a=new _l;a.absarc(0,0,.72,0,K);for(let e=0;e<5;e++){let t=e/5*K,n=new gl;n.absarc(0,0,.6000000000000001,t+.2,t+K/5-.2,!1),n.absarc(0,0,.26,t+K/5-.34,t+.34,!0),n.closePath(),a.holes.push(n)}r.put(c6(a,.025,.006,40).rotateX(-K/4),`steel`,q(0,.37,0),{name:`Reel`});for(let e=0;e<5;e++)h6(r,q(Math.cos(e*K/5)*.2,.395,Math.sin(e*K/5)*.2),.018,`brass`)}for(let e=0;e<13;e++)n.child(0,.25,.963,(t,n)=>{n.position.x=Z(-.6,.6,(t*.42+e/13)%1)}).put(J(.022+e*5%3*.02,.11,.006,.002),`dark`,null,{line:.5});let a=n.child(-1.62,.12,.62,(e,t)=>{t.rotation.y=.35+Math.sin(e*1.9)*.06});a.put(J(.5,.035,.07,.015),`brass`,q(.22,.06,0)),a.put(X(.06,.2,20),`steel`,q(.45,.1,0)),a.put(m6(.06,.08,16),`dark`,q(0,.1,0)),n.put(p6(.03,.34,8,.008),`steel`,q(-1.62,.16,.6,K/4*0,.6,K/4),{line:.6}),n.put(Y([[0,0],[.2,0],[.2,.1],[.17,.13],[.17,.115],[0,.115]],36),`brass`,q(1.5,.07,.82),{name:`Level meter`}),n.put(X(.168,.006,36),`paper`,q(1.5,.188,.82));for(let e=0;e<7;e++){let t=-1+e/3;n.put(n6(.006,.004,.04),`dark`,q(1.5+Math.sin(t)*.14,.193,.82-Math.cos(t)*.14,0,-t),{line:.3})}n.child(1.5,.197,.82,(e,t)=>{t.rotation.y=-(.25+.5*Math.sin(e*5.1)*Math.sin(e*1.7))}).put(n6(.008,.006,.13),`coral`,q(0,0,-.06),{line:.5}),n.put(X(.02,.03,12),`steel`,q(1.5,.2,.82)),n.put(X(.032,.62,18),`steel`,q(1.5,.3,-1.2)),n.put(f6(22,.02,.05,.03),`brass`,q(1.5,.16,-1.2,K/4)),e.flow([[-1.05,.27,.4],[-1.5,.27,.1],[-.62,.27,.97],[0,.27,.98],[.62,.27,.97],[1.5,.27,.1],[1.05,.27,.4]],8,{part:n})}{let n=t.linker;e.defaults=r(2),n.put(l6(s7.w,s7.d,s7.t,s7.r,p7),`enamel`,null,{name:`Floor`}),n.put(l6(3.1,2.1,.07,.1),`dark`,q(0,.065,0),{name:`Patch board`,tone:.8});for(let e of[-1.47,1.47])for(let t of[-.97,.97])h6(n,q(e,.135,t),.035,`brass`);let i=e=>-1.3+e*.52,a=e=>-.78+e*.52;for(let e=0;e<6;e++)for(let t=0;t<4;t++)n.put(Y([[.062,.135],[.105,.135],[.105,.155],[.085,.175],[.062,.16]],28),`brass`,q(i(e),0,a(t)),{name:`Socket`}),n.put(n6(.09,.003,.03),`paper`,q(i(e),.138,a(t)+.17),{line:.4});let o=[[0,1,`agent`,61],[2,3,`command`,62],[5,1,`service`,64]],s=([t,r,o,s,c,l=0],u)=>{let d=new I(i(t),.16,a(r)),f=new I(i(o),.16,a(s)),p=.3+d.distanceTo(f)*.15+l,m=new rl([d,d.clone().setY(.34),d.clone().lerp(f,.28).setY(p),d.clone().lerp(f,.72).setY(p-.03),f.clone().setY(.34),f],!1,`catmullrom`,.6);n.put(o6(m,.03,64,12),c,null,{name:`Link`});for(let e of[d,f]){n.put(Y([[.05,-.06],[.055,.02],[.05,.08],[.034,.11],[.034,.15]],20),`steel`,q(e.x,.2,e.z));for(let t=0;t<3;t++)n.put(i6(.051,.004,18,4),`dark`,q(e.x,.19+t*.022,e.z),{line:.4})}return u!==void 0&&e.flow(m,9+u,{part:n,r:.037}),m};for(let e of[[1,0,3,1,`blue`],[3,0,5,0,`cloth`],[4,3,5,2,`steel`],[0,3,1,2,`cloth`]])s(e);let c=[s([0,1,2,3,`amber`,.1],0),s([2,3,5,1,`amber`,.12],1)];for(let[e,t,r,s]of o){n.put(Y([[.1,.137],[.152,.137],[.152,.15],[.1,.156]],40),`lamp`,q(i(e),0,a(t)),{uv:[0,s],line:.5,name:`Socket`});let o=f8(r,3),c=.082/686,l=o.width*c+.1,u=rb(i(e),-1.5+l/2,1.5-l/2),d=a(t)+.235;n.put(J(l,.014,.155,.006),`enamel`,q(u,.139,d),{name:r});for(let e of o.shapes)n.put(c6(e,6,0,3),`dark`,q(u-o.width*c/2,.1465,d+.041,-K/4,0,0,c),{line:0})}n.child(0,0,0,(e,t)=>{let n=d7(e);t.show(n.leg<2),n.leg<2&&c[n.leg].getPoint(n.u,t.position)}).put(r6(.062,18),`lamp`,null,{uv:[0,63],name:`Signal`});for(let e=0;e<8;e++)n.put(X(.04,.03,18),`brass`,q(-1.05+e*.3,.085,1.24)),n.child(-1.05+e*.3,.115,1.24).put(r6(.028,12),`lamp`,null,{uv:[+(e%3==1),18+e%2],line:.7});n.put(X(.032,.62,18),`steel`,q(1.5,.36,-1.2)),n.put(f6(18,.02,.05,.03),`brass`,q(1.5,.18,-1.2,K/4))}{let i=t.replay,a=Array.from({length:150},()=>[n(),Math.floor(n()*22)]);e.defaults=r(3),i.put(l6(s7.w,s7.d,s7.t,s7.r,p7),`enamel`,null,{name:`Floor`});for(let e of[-1.32,1.32]){i.put(J(.12,.74,.5,.05,3),`steel`,q(e,.4,-.12),{name:`Bearing`}),i.put(X(.13,.16,28),`brass`,q(e,.6,-.12,0,0,K/4));for(let t of[-.28,.04])h6(i,q(e,.77,t),.03,`brass`);i.put(J(.3,.05,.62,.02),`steel`,q(e,.09,-.12))}i.put(J(2.4,.12,.34,.02),`steel`,q(0,.4,.82),{name:`Comb bed`}),i.put(J(2.4,.3,.16,.02),`dark`,q(0,.2,.84));for(let e of[-.9,-.3,.3,.9])i.put(d6(.05,.05),`brass`,q(e,.485,.86)),i.put(X(.065,.01,20),`steel`,q(e,.463,.86));let o=i.child(0,.6,-.12,(e,t,n)=>{t.rotation.x=(n.play??e)*.75});o.put(X(.4,2.36,72),`brass`,q(0,0,0,0,0,K/4),{name:`Session drum`});for(let e of[-1.19,1.19])o.put(Y([[.1,-.03],[.43000000000000005,-.03],[.445,-.015],[.445,.015],[.43000000000000005,.03],[.1,.03]],72),`steel`,q(e,0,0,0,0,K/4));for(let e=0;e<23;e++)e%4==0&&o.put(X(.402,.004,60),`dark`,q(-1.1+e*.1,0,0,0,0,K/4),{line:.3});for(let[e,t]of a){let n=e*K;o.put(X(.013,.07,6),`dark`,q(-1.05+t*.1,Math.cos(n)*.42500000000000004,Math.sin(n)*.42500000000000004,n),{line:.4})}o.put(X(.05,3,20),`steel`,q(.1,0,0,0,0,K/4)),o.put(f6(28,.036,.09,.07,5),`brass`,q(1.56,0,0,0,K/4),{name:`Drive gear`});for(let e=0;e<22;e++)i.child(-1.05+e*.1,.47,.68,(t,n,r)=>{t=r.play??t;let i=0;for(let[n,r]of a)if(r===e){let e=Math.abs((n+t*.75/K)%1-.25);e<.03&&(i=Math.max(i,1-e/.03))}n.rotation.x=-i*.1}).put(J(.07,.018,.42-e*.006,.004),`steel`,q(0,0,-.2),{line:.7,name:`Comb tooth`});let s=i.child(1.56,.58,.655,(e,t,n)=>{t.rotation.x=-(n.play??e)*1.5+.22});s.put(f6(14,.036,.09,.05),`steel`,q(0,0,0,0,K/4)),s.put(X(.045,1.15,20),`steel`,q(.5,0,0,0,0,K/4)),s.put(J(.07,.62,.13,.03,3),`steel`,q(1.06,.24,0),{name:`Crank`}),s.put(Y([[0,-.19],[.06,-.19],[.08,-.15],[.07,0],[.085,.12],[.06,.18],[0,.19]],24),`blue`,q(1.27,.48,0,0,0,-K/4),{name:`Crank`}),s.put(d6(.06,.05),`brass`,q(1.12,0,0,0,0,K/4)),i.put(J(.3,.34,.22,.03),`brass`,q(-1.72,.24,.66),{name:`Governor`});let c=i.child(-1.72,.47,.66,(e,t,n)=>{t.rotation.y=(n.play??e)*11});c.put(X(.014,.22,10),`steel`,q(0,0,0));for(let e of[0,1])c.put(J(.3,.1,.008,.003),`steel`,q(0,.07,0,0,e*K/4));e.flow([[-1.3,.6,.3],[-1,1.02,-.1],[0,1.04,-.12],[1,1.02,-.1],[1.56,.62,.3]],12,{part:i}),i.put(X(.032,.6,18),`steel`,q(1.5,.1,-1.2)),i.put(f6(18,.02,.05,.03),`brass`,q(1.5,.16,-1.2,K/4))}e.group=`office`,e.defaults=r(4),t.office.put(l6(s7.w,s7.d,s7.t,s7.r,p7),`enamel`,null,{name:`Floor`});let i=function(e,t){let n=(e,n,r,i)=>t.put(e,n,r,i);n(l6(3.98,2.62,.012,.06),`dark`,q(0,.07,0));for(let e=0;e<13;e++){let t=-1.2+e*.2,r=[-.4,.55,-1,.1,1.05][e%5];for(let[e,i]of[[-1.97,r],[r,1.97]])n(J(i-e-.006,.02,.194,.004,1),`wood`,q((e+i)/2,.09,t),{line:.5,name:`Floorboard`})}n(J(3.98,1.24,.06,.012),`enamel`,q(0,.71,-1.31),{name:`Wall`}),n(J(.06,1.24,2.66,.012),`sky`,q(-1.98,.71,0),{name:`Wall`}),n(J(4,.035,.09,.01),`walnut`,q(0,1.34,-1.31)),n(J(.09,.035,2.7,.01),`walnut`,q(-1.98,1.34,0)),n(J(3.9,.07,.02,.006),`walnut`,q(0,.14,-1.27)),n(J(.02,.07,2.6,.006),`walnut`,q(-1.94,.14,0));{let e=t.child(0,1.1500000000000001,-1.262,(e,t,n)=>t.scale.setScalar(Math.max(1e-4,1-(n.bare||0))));e.put(J(1.31,.47,.016,.01,2),`walnut`,null,{name:`Task board`}),e.put(n6(1.28,.44,.002),`tasks`,q(0,0,.0095),{uv:[0,0],line:.55,name:`Task board`})}s5(t,q(1.52,.45999999999999996,-1.14),6,3);{let e=1.2200000000000002;n(Y([[0,0],[.1,0],[.105,.02],[.09,.032],[.088,.022],[0,.022]],36),`brass`,q(1.78,e,-1.265,K/4),{name:`Clock, set to your time`}),n(X(.087,.004,36),`paper`,q(1.78,e,-1.2409999999999999,K/4));for(let[n,r,i]of[[.045,.006,1/43200],[.068,.004,1/3600],[.074,.002,1/60]])t.child(1.78,e,-1.2349999999999999+r,(e,t,n)=>{t.rotation.z=-((n.now??36600)*i)*K}).put(n6(r*1.6,n,.003),i>.01?`coral`:`dark`,q(0,n/2-.008,0),{line:.5})}n(J(.03,.66,1,.01),`walnut`,q(-1.945,.84,.56)),n(n6(.012,.58,.92),`lamp`,q(-1.932,.84,.56),{uv:[4,54],line:.4,name:`Window`}),n(J(.02,.58,.014,.003),`walnut`,q(-1.925,.84,.56));for(let e=0;e<4;e++)n(J(.03,.004,.92,.001),`paper`,q(-1.905,1.1-e*.026,.56,0,0,.5),{line:.5});{let r=new rl(fx.map(e=>new I(...e)),!1,`catmullrom`,.5);n(o6(r,.062,60,18),`glass`);for(let e of[.34,.62,.97]){let t=r.getPoint(e),i=r.getTangent(e),a=q(t.x,t.y,t.z);a.multiply(q().makeRotationFromQuaternion(new F().setFromUnitVectors(u5,i))),n(Y([[.062,-.018],[.076,-.012],[.076,.012],[.062,.018]],24),`brass`,a,{name:`Tube`})}n(J(.05,.04,.06,.01),`brass`,q(-1.93,1.12,-.36)),e.flow(r,0,{part:t,r:.012})}let r=(e,t)=>{let n=new _l;for(let t=0;t<=96;t++){let r=ax(t/96*ix),i=-r.yaw,a=r.x+Math.cos(i)*e,o=r.z-h8.cz+Math.sin(i)*e;n[t?`lineTo`:`moveTo`](a,-o)}return n};{let i=r(.11);i.holes.push(r(-.11)),n(c6(i,.03,.006,4).rotateX(-K/4),`enamel`,q(0,.375,h8.cz),{name:`Railway`});for(let e of[-.05,.05]){let t=[];for(let n=0;n<72;n++){let r=ax(n/72*ix),i=-r.yaw;t.push([r.x+Math.cos(i)*e,h8.y-.008,r.z+Math.sin(i)*e])}n(o6(t,.008,220,6,!0),`steel`,null,{name:`Rail`})}for(let e=0;e<58;e++){let t=ax(e/58*ix);n(n6(.15,.012,.026),`walnut`,q(t.x,.41100000000000003,t.z,0,t.yaw),{line:.6})}for(let e=0;e<10;e++){let t=ax((e+.5)/10*ix);n(X(.016,.275,12),`steel`,q(t.x,.23800000000000002,t.z)),n(X(.034,.012,16),`brass`,q(t.x,.10600000000000001,t.z))}let a=[];for(let e=0;e<60;e++){let t=ax(e/60*ix);a.push([t.x,h8.y+.02,t.z])}e.flow(a,1,{part:t,r:.012,closed:!0})}let i=e=>e.moment,a=e=>{let n=t.child(0,0,0,(t,n,r)=>{let a=ax(i(r).cart[e]);n.position.set(a.x,h8.y,a.z),n.rotation.y=a.yaw});n.put(J(.12,.016,.13,.005),`brass`,q(0,.018,0),{name:`Cart`}),n.put(J(.13,.02,.012,.004),`dark`,q(0,.034,.06)),n.put(J(.13,.02,.012,.004),`dark`,q(0,.034,-.06));for(let e of[-.05,.05])for(let t of[-.04,.04])n.put(X(.016,.012,14),`dark`,q(e,.006,t,0,0,K/4),{line:.6});return n};a(0),a(1);let o=(e,n)=>{let r=t.child(0,0,0,(t,r,a)=>{let o=i(a),s=o[e],c=s.on&&o.tint===n;r.show(c?o.size:0),c&&(r.position.set(...s.p),r.rotation.y=s.yaw+(e===`B`?.2:0))});return r.put(J(.092,.092,.092,.014,3),[`blue`,`brass`,`coral`][n],null,{name:`Task`}),r.put(J(.094,.018,.094,.004),`paper`,null,{line:.6}),r.put(J(.018,.094,.094,.004),`paper`,null,{line:.6}),r};for(let e of[0,1,2])o(`A`,e);o(`B`,0),o(`B`,1),o(`B`,2);let s=t.child(0,0,0,(e,t,n)=>{let r=i(n).A;t.show(r.on&&r.p[1]>.6),r.on&&t.position.set(...r.p)});for(let e of[-.055,.055])s.put(X(.052,.022,22),`rubber`,q(0,e,0));s.put(X(.05,.1,22),`glass`);let c=[`front`,`pair`,`lead`,`build`,`test`];sx.forEach((e,r)=>{let a=q(e.x,.1,e.z,0,e.yaw),o=(e,t,r,i)=>n(e,t,a.clone().multiply(r),i),s=c[r];o(J(.7,.026,.32,.01),`enamel`,q(0,.272,.285),{name:`Desk`}),o(J(.7,.012,.33,.004),`walnut`,q(0,.254,.285));for(let e of[-.31,.31])o(J(.022,.25,.022,.005),`steel`,q(e,.125,.16)),o(J(.022,.25,.022,.005),`steel`,q(e,.125,.41)),o(J(.022,.018,.27,.005),`steel`,q(e,.03,.285));o(X(.115,.035,28),`cloth`,q(0,.205,0),{name:`Chair`}),o(X(.016,.16,12),`steel`,q(0,.11,0));for(let e=0;e<5;e++){let t=e*K/5;o(J(.13,.016,.022,.006),`dark`,q(Math.cos(t)*.06,.03,Math.sin(t)*.06,0,-t)),o(r6(.017,10),`dark`,q(Math.cos(t)*.12,.017,Math.sin(t)*.12),{line:.6})}o(J(.19,.13,.024,.04,3),`cloth`,q(0,.34,-.115,-.12)),o(J(.026,.16,.016,.006),`steel`,q(0,.27,-.125,-.1)),o(J(.21,.012,.075,.004),`dark`,q(0,.291,.235,0),{line:.8,name:`Keyboard`});for(let e=0;e<3;e++)for(let t=0;t<9;t++)o(n6(.017,.006,.016),t===8&&e===1?`coral`:`enamel`,q(-.086+t*.0215,.299,.213+e*.022),{line:0});let l=r===3?1:r===1||r===2||r===0?-1:1;if(c5(t,a.clone().multiply(q(l*.245,.285,.27,0,-l*.55)),.21,.145,[0,1,1,0,3][r],r,{name:[`Inbox`,`Editor`,`Plan`,`Terminal`,`Results`][r]}),s===`front`&&(o(J(.13,.05,.1,.01),`walnut`,q(.22,.31,.27)),o(J(.11,.035,.08,.006),`paper`,q(.22,.345,.27,0,.1)),o5(t,a.clone().multiply(q(.12,.286,.36)),`blue`)),s===`pair`&&(o5(t,a.clone().multiply(q(.24,.286,.33)),`coral`),o(J(.12,.008,.15,.002),`paper`,q(.22,.29,.2,0,.3)),o(X(.005,.1,6),`coral`,q(.23,.298,.2,K/4,.6),{line:.6})),s===`lead`){for(let e=0;e<3;e++)o(n6(.05,.004,.05),[`coral`,`sky`,`sand`][e],q(.16+e*.058,.288,.19+e%2*.02,0,.1*e));o(X(.012,.16,12),`steel`,q(.29,.36,.37)),o(Y([[0,.05],[.02,.05],[.055,0],[.051,0],[0,.04]],22),`coral`,q(.27,.425,.36,.5,0,.5),{name:`Desk lamp`}),o(r6(.018,10),`lamp`,q(.262,.422,.35),{uv:[0,2],line:.4})}if(s===`build`){o(J(.12,.24,.24,.014),`dark`,q(-.25,.405,.28),{name:`Tower`}),o(n6(.003,.2,.2),`glass`,q(-.188,.405,.28));for(let e=0;e<2;e++){let n=a.clone().multiply(q(-.25,.355+e*.1,.402)),r=t.child();r.applyMatrix4(n);let i=r.quaternion.clone(),s=new F,c=new I(0,0,1);r.motion((e,t,n)=>{t.quaternion.copy(i).multiply(s.setFromAxisAngle(c,e*3+(n.fan??0)))});for(let e=0;e<5;e++)r.put(J(.012,.032,.003,.001),`sky`,q(Math.sin(e*K/5)*.02,Math.cos(e*K/5)*.02,0,.4,0,-e*K/5),{line:.5});o(i6(.04,.004,26,6).rotateX(K/4),`lamp`,q(-.25,.355+e*.1,.402),{uv:[1,3],line:.7,name:`Fan`})}}if(s===`test`){o(J(.4,.035,.1,.008),`dark`,q(-.1,.303,.4),{name:`Test rig`});for(let e=0;e<6;e++){o(X(.018,.014,16),`brass`,q(-.26+e*.064,.326,.4));for(let n of[3,2])t.child().put(r6(.0155,12),`lamp`,a.clone().multiply(q(-.26+e*.064,.337,.4)),{uv:[n,8+e],line:.6,name:`Check`}).motion((t,r,a)=>{let o=i(a).lamps[e];r.show(o===2?n===2:n===3)})}for(let e of[-.15,.15])o(X(.009,.2,10),`steel`,q(e,.385,.27));o(J(.33,.02,.03,.006),`steel`,q(0,.485,.27))}});{let e=sx[4],n=t.child(0,0,0,(t,n,r)=>{let a=i(r).work[4];n.position.set(e.x+Math.sin(e.yaw)*.27,.555-a*Math.max(0,Math.sin(t*8.3))*.028,e.z+Math.cos(e.yaw)*.27),n.rotation.y=e.yaw});n.put(X(.012,.07,12),`steel`,q(0,.03,0)),n.put(Y([[0,-.02],[.035,-.02],[.035,0],[.02,.012],[0,.012]],22),`brass`,null,{name:`Press`})}{n(J(.46,.4,.26,.012),`dark`,q(.34,.32,.2),{name:`Server`});for(let e=0;e<5;e++){n(J(.41,.058,.012,.004),`steel`,q(.34,.185+e*.07,.331),{line:.8});for(let t=0;t<4;t++)n(n6(.012,.012,.006),`lamp`,q(.44000000000000006+t*.024,.185+e*.07,.339),{uv:[t%3?1:3,14+(e+t)%2],line:.3});for(let t=0;t<6;t++)n(n6(.014,.03,.004),`dark`,q(.17+t*.024,.185+e*.07,.339),{line:.4})}for(let e of[-.18,.18])for(let t of[-.08,.08])n(X(.018,.02,12),`rubber`,q(.34+e,.11,.2+t));n(J(.44,.13,.2,.02),`walnut`,q(-.46,.165,.2),{name:`Planter`});for(let e=0;e<3;e++)a5(t,-.6+e*.14,.12000000000000001,.2+e%2*.04,.62+e%2*.12,e%2);n(Y([[.05,0],[.09,0],[.09,.012],[.075,.02],[.05,.02]],26),`brass`,q(-.05,.1,.2),{name:`The way out`}),n(o6([[.11000000000000001,.2,.2],[.040000000000000036,.15000000000000002,.22],[0,.2,.2],[-.05,.13,.2],[-.05,-.1,.2]],.022,40),`blue`,null,{name:`Cable`});for(let e of[2,4]){let t=sx[e];n(o6([[t.x*.72,.33999999999999997,t.z+.3],[t.x*.7,.12000000000000001,t.z+.42],[t.x*.4,.115,.12],[t.x*.1+.1,.12000000000000001,.1],[.24000000000000002,.16,.1]],.009,40,6),e===2?`coral`:`sky`,null,{line:.7})}t.child(.36000000000000004,.52,.2,(e,t)=>{t.scale.set(1,1+Math.sin(e*1.5)*.025,1)}).put(r6(.075,22),`coral`,q(0,.042,0,0,0,0,[1.45,.72,1]),{name:`Cat`}),t.child(.27,.55,.23,(e,t)=>{t.rotation.y=Math.sin(e*.9)*.25,t.rotation.z=Math.max(0,Math.sin(e*.37))*.3}).put(o6([[0,0,0],[-.05,-.005,.05],[-.02,-.012,.09],[.06,-.012,.1]],.014,20,8),`coral`,null,{name:`Cat`});let e=t.child(.45500000000000007,.5650000000000001,.23500000000000001,(e,t,n)=>{let r=n.live?rb(n.near??0):0;t.position.y=.5650000000000001+r*.035,t.rotation.set(-.1-r*.35,.55+Math.sin(e*.3)*.12,0)});e.put(r6(.046,20),`coral`,q(0,0,0,0,0,0,[1.12,.92,1]),{name:`Cat`});for(let t of[-1,1])e.put(Y([[0,0],[.018,0],[0,.032]],4),`coral`,q(t*.028,.032,0,0,.8,-t*.15)),e.put(r6(.0055,8),`dark`,q(t*.017,.006,.044),{line:.6});e.put(r6(.012,10),`paper`,q(0,-.012,.04),{line:.5})}n(J(.42,.34,.3,.012),`walnut`,q(1.7,.27,-1.02)),n(J(.44,.02,.32,.005),`enamel`,q(1.7,.44999999999999996,-1.02)),n(J(.15,.19,.16,.02,3),`coral`,q(1.64,.555,-1.05),{name:`Coffee machine`}),n(J(.11,.02,.1,.004),`steel`,q(1.64,.47,-.95)),n(X(.012,.03,10),`steel`,q(1.64,.545,-.95)),n(r6(.01,8),`lamp`,q(1.69,.61,-.968),{uv:[0,6],line:.4}),o5(t,q(1.64,.48,-.95),`enamel`);for(let e=0;e<3;e++)o5(t,q(1.8,.45999999999999996+e*0,-1.1+e*.07),[`blue`,`sand`,`sky`][e]);for(let e of[.1,.24])n(J(.012,.02,.06,.004),`brass`,q(1.484,.1+e,-1.02));a5(t,-1.8,.1,-1.06,1.06,0),a5(t,1.76,.1,1.08,1.25,1),n(J(.9,.012,.5,.006,1),`sand`,q(-.1,.10600000000000001,1),{name:`Rug`,line:.8});for(let e=0;e<5;e++)n(n6(.88,.003,.022),e%2?`coral`:`blue`,q(-.1,.113,.82+e*.09),{line:.35});{let e=t.child(0,.1,0,(e,t)=>{let n=e*.1,r=Math.sin(n*K)*1.25,i=1.06+Math.sin(n*K*2)*.1;t.position.set(r,.1,i),t.rotation.y=Math.atan2(Math.cos(n*K)*1.25,Math.cos(n*K*2)*.2)});e.put(Y([[0,.008],[.085,.008],[.09,.015],[.09,.04],[.08,.05],[0,.052]],32),`enamel`,null,{name:`Floor robot`}),e.put(X(.03,.012,20),`dark`,q(0,.056,0)),e.put(r6(.007,8),`lamp`,q(0,.054,.055),{uv:[1,6],line:.4})}let l=[`coral`,`leaf`,`blue`,`brass`,`cloth`],u=.118;sx.forEach((e,r)=>{let a=l[r]===`brass`?`sand`:l[r],o=new I(Math.sin(e.yaw),0,Math.cos(e.yaw)),s=new I(Math.cos(e.yaw),0,-Math.sin(e.yaw)),c=(t,n,r,i)=>t.set(e.x,.1+r,e.z).addScaledVector(s,n).addScaledVector(o,i),d=q(e.x,.1,e.z,0,e.yaw);for(let e of[-1,1])n(a6(.036,.11,14),`cloth`,d.clone().multiply(q(e*.048,.235,.075,K/4))),n(a6(.03,.12,12),`cloth`,d.clone().multiply(q(e*.05,.13,.15,-.1))),n(J(.052,.036,.1,.016,3),`dark`,d.clone().multiply(q(e*.05,.025,.175)),{name:`Shoe`});let f=t.child(),p=t.child(),m=t.child(),h=m.child(0,.004,.098),g=[t.child(),t.child()],_=[t.child(),t.child()],v=[t.child(),t.child()];if(f.put(Y([[0,0],[.055,0],[.082,.02],[.092,.07],[.09,.13],[.075,.185],[.045,.215],[.034,.222],[0,.224]],28),a,null,{name:`Agent`}),f.put(i6(.04,.01,24,8),r===1?`brass`:`paper`,q(0,.218,0)),f.put(J(.05,.035,.01,.004),`paper`,q(.036,.125,.086,-.05,.38),{line:.7}),r===2&&f.put(J(.016,.12,.01,.004),`coral`,q(0,.13,.09,-.12)),r===3)for(let e of[-1,1])f.put(J(.018,.18,.012,.004),`coral`,q(e*.042,.125,.081,-.13,e*.3));p.put(X(.024,.05,14),`skin`),m.put(J(.205,.18,.19,.082,5),`skin`,null,{name:`Agent`}),m.put(J(.16,.098,.05,.036,4),`dark`,q(0,0,.074));for(let e of[-1,1])h.put(a6(.0095,.017,10),`lamp`,q(e*.032,0,0),{uv:[4,7],line:0,name:`Eyes`}),m.put(X(.034,.024,22),a===`cloth`?`coral`:a,q(e*.108,-.004,0,0,0,K/4));r===0&&(m.put(o6([[-.115,.02,0],[-.08,.108,0],[0,.128,0],[.08,.108,0],[.115,.02,0]],.0085,24,8),`dark`),m.put(o6([[.112,-.02,.01],[.1,-.066,.07],[.05,-.07,.108]],.005,14,6),`dark`),m.put(r6(.011,10),`coral`,q(.046,-.07,.11))),r===1&&(m.put(Y([[.104,0],[.108,.02],[.092,.062],[.05,.092],[0,.1]],26),`leaf`,q(0,.032,-.006,-.16,0,0,[1,1,.95])),m.put(Y([[.1,0],[.115,.006],[.115,.03],[.1,.036]],26),`enamel`,q(0,.026,-.004,-.16,0,0,[1,1,.95])),m.put(r6(.024,12),`enamel`,q(0,.136,-.026))),r===2&&(m.put(X(.005,.07,8),`steel`,q(0,.12,0)),m.put(r6(.016,12),`lamp`,q(0,.16,0),{uv:[0,2]}),m.put(Y([[.03,0],[.036,.006],[.024,.016],[0,.02]],20),`blue`,q(0,.086,0))),r===3&&(m.put(Y([[.112,0],[.112,.012],[.1,.058],[.055,.088],[0,.094]],28),`coral`,q(0,.03,-.004,-.06)),m.put(J(.2,.01,.1,.04,3),`coral`,q(0,.035,.085,.1)),m.put(J(.03,.016,.16,.006),`coral`,q(0,.112,-.01,-.05))),r===4&&(m.put(Y([[.028,0],[.036,0],[.036,.028],[.028,.028]],24),`brass`,q(.034,.004,.096,K/4),{name:`Magnifier`}),m.put(o6([[.06,.03,.09],[.1,.05,.03],[.108,.02,-.05]],.005,12,6),`dark`),m.put(a6(.03,.06,12),`dark`,q(0,.096,-.03,0,0,K/4)));for(let e of[0,1])g[e].put(a6(.029,.09799999999999999,14).translate(0,u/2,0),a),_[e].put(a6(.024,.092,14).translate(0,.056,0),r===3?`sand`:a),v[e].put(r6(.027,14),`skin`,q(0,0,0,0,0,0,[1,.85,1.15]),{name:`Agent`}),v[e].put(i6(.023,.007,16,6).rotateX(K/4),`paper`,q(0,0,-.02),{line:.5});let y=[new I,new I],b=new I,x=new I,S=new I,C=new I,w=r*2.13;f.motion((t,n,a)=>{let l=i(a),d=l.work[r],T=r===1&&a.task?rb(1-l.wake):0,E=l.cheer*(r===2||r===3||r===4?1:.6),D=.05+d*.13+T*.2-E*.12,O=Math.sin(t*.7+w)*.025*(1-d),k=E*Math.abs(Math.sin(t*9+w))*.035,A=Math.sin(t*1.6+w)*.003,j=(e,t,n,r)=>c(e,t+O*(n-.22)*2,n+k+A*+(n>.3),r+Math.sin(D)*(n-.22));j(d5,0,.215,-.005),j(f5,0,.5,0),f.position.copy(d5),f.rotation.set(0,0,0),f.quaternion.setFromAxisAngle(u5,e.yaw);{let e=new F().setFromAxisAngle(p5.set(1,0,0),D);f.quaternion.multiply(e),e.setFromAxisAngle(p5.set(0,0,1),-O*1.6),f.quaternion.multiply(e)}j(d5,0,.435,0),p.position.copy(d5);let M=j(f5,0,.54,.012);m.position.copy(M);let N=0;C.copy(c(p5,(r===3||r===4?1:-1)*.2,.4,.3)),c(p5,0,.33,.27),C.lerp(p5,.35+.5*d);for(let e of[l.A,l.B])if(e.on){S.set(...e.p);let t=S.distanceTo(M),n=$(rb(1.55-t/.62))*(e.hands===r?.9:.75)*(1-d*.5);C.lerp(S,n)}if(a.live&&a.gaze){S.copy(a.gaze);let e=S.distanceTo(M);N=$(rb(1.35-e/.75))*.9*(1-d*.35),C.lerp(S,N)}let P=r===2&&a.live&&a.cue;P&&(C.lerp(P.at,P.follow),S.copy(M).add(P.eye),C.lerp(S,P.up),N=Math.max(N,P.up*.9)),S.copy(C).sub(M);let I=Math.atan2(S.x,S.z)-e.yaw;I=Math.atan2(Math.sin(I),Math.cos(I));let ee=Math.atan2(S.y,Math.hypot(S.x,S.z));m.rotation.set(rb(-ee,-.55,.62)+T*.45+Math.sin(t*2.3+w)*.02,e.yaw+rb(I,-1.15,1.15)+Math.sin(t*.41+w)*.1*(1-d),Math.sin(t*.53+w*2)*.05+N*Math.sin(t*2.1)*.06,`YXZ`);let te=(t*.29+w)%1;h.scale.set(1+E*.3,T>.5?.16:te>.965?.12:1-E*.35+N*.22,1);for(let n of[0,1]){let i=n?1:-1;j(y[n],i*.088,.392,.004);let f=l.A.hands===r?l.A:l.B.hands===r?l.B:null,p=r===(a.greet??2)&&n===1?P?Math.max(N*(1-Math.ceil(P.up)),P.wave):N:0;if(c(b,i*(.052+.012*Math.sin(t*5+n)),.312+Math.max(0,Math.sin(t*(9+d*9)+n*1.9+w))*.02*(d+.12),.225+.012*Math.sin(t*6.1+n*2)),T>.3&&(c(p5,i*.07,.3,.2),b.lerp(p5,T)),f){p5.set(...f.p),S.copy(p5).addScaledVector(s,i*.056);let e=f.moving?1:d*(.5+.5*Math.sin(t*3.1+n*3))*.8;b.lerp(S,e)}E>.01&&(c(p5,i*.15,.6+.02*Math.sin(t*11+n),.05),b.lerp(p5,E)),p>.01&&(c(p5,.17+Math.sin(t*9)*.03,.56,.1),b.lerp(p5,p)),S.copy(b).sub(y[n]);let m=Math.min(S.length(),.22699999999999998);S.normalize(),b.copy(y[n]).addScaledVector(S,m);let h=(u*u-.112*.112+m*m)/(2*m),C=Math.sqrt(Math.max(0,u*u-h*h));p5.copy(u5).multiplyScalar(-1).addScaledVector(s,i*.75).addScaledVector(o,-.25),p5.addScaledVector(S,-p5.dot(S)).normalize(),x.copy(y[n]).addScaledVector(S,h).addScaledVector(p5,C),h5(g[n],y[n],x),h5(_[n],x,b),v[n].position.copy(b),v[n].rotation.y=e.yaw}})});for(let e=0;e<7;e++)t.child(0,0,0,(t,n,r)=>{let i=r.live&&r.cue;if(n.show(i&&i.v>.01?i.v*(1-e*.125):!1),i){let t=ax(i.u-e*.042);n.position.set(t.x,h8.y+.062,t.z)}}).put(r6(.034,e?12:20),`lamp`,null,{uv:[5,e?68:67],line:0});let d={wide:[[-1.2,1.12,-1.03],[1.2,1.12,-1.03]],tall:[[-.5,1.7000000000000002,-.98],[.5,1.7000000000000002,-.98]]},f=e=>[sx[ux[e]].x,.875,sx[ux[e]].z+.06],p=(e,t,n,r,i,a,o,s={})=>{let c=f8(t);for(let t of c.shapes)e.put(c6(t,40,0,5),o,q(n-c.width*a/2,r,i,0,0,0,a),{line:.6,...s})};cx.forEach((e,n)=>{let r=t.child(0,0,0,(e,t,r)=>{t.position.set(...(r.tall?d.tall:d.wide)[n]),t.scale.setScalar(r.tall?1.06:1)}),i=5+n,a=52+n;r.put(Y([[0,-.05],[.2,-.045],[.262,-.02],[.283,.02],[.272,.02],[.245,-.004],[.18,-.026],[0,-.034]],64),`dark`,q(0,0,-.12,K/4)),r.put(i6(.283,.0125,64,10).rotateX(K/4),`brass`,q(0,0,-.1));for(let e of[.165,.222])r.put(i6(e,.0016,60,5).rotateX(K/4),`steel`,q(0,0,-.135),{line:.25});for(let e=0;e<12;e++){let t=e/12*K;r.put(n6(.004,e%3?.014:.026,.004),`brass`,q(Math.sin(t)*.254,Math.cos(t)*.254,-.105,0,0,-t),{line:.3})}r.child(0,0,.02,(e,t,r)=>{let i=r.brain?.[n]??.3;t.scale.setScalar(1+.035*Math.sin(e*2.1+n*2)+.13*i)}).put(r6(.098,36),`core`,null,{uv:[n,a],line:.8});let o=r.child(0,0,.13,(e,t,r)=>{t.rotation.z=n?0:-(r.turn?.[0]??e*.2)*.35,t.scale.setScalar(1+.16*(r.brain?.[n]??0))});if(n){for(let e of[1,-1])o.put(J(.056,.017,.012,.004),`lamp`,q(-.024,e*.0165,0,0,0,-e*.72),{uv:[4,55],line:.8});o.put(J(.046,.016,.012,.004),`lamp`,q(.036,-.034,0),{uv:[4,55],line:.8})}else{let e=new _l;for(let t=0;t<=22;t++){let n=t/22*K,r=t%2?.017:t%4?.066:.056;e[t?`lineTo`:`moveTo`](Math.sin(n)*r,Math.cos(n)*r)}o.put(c6(e,.012,.002,4),`lamp`,q(0,0,-.006),{uv:[4,55],line:.8})}[[.165,.95,.3,1],[.212,-.62,-.5,-.7],[.246,1.18,-.2,.5]].forEach(([e,t,o,s],c)=>{let l=r.child(0,0,.02,(e,n,r)=>{n.rotation.set(t+Math.sin(e*.4+c)*.08,o,0)}),u=l.child(0,0,0,(e,t,r)=>{t.rotation.y=(r.turn?.[n]??e*.5)*s+c*2});l.put(i6(e,.0042,64,6),n?`steel`:`brass`,null,{line:.5}),u.put(r6(.0145,12),`lamp`,q(e,0,0),{uv:[i,a],line:.6}),c&&u.put(r6(.01,10),`lamp`,q(-e,0,0),{uv:[i,a],line:.6})}),r.put(J(.36,.112,.026,.012),`dark`,q(0,.3,.015)),r.put(J(.372,.124,.016,.012),`brass`,q(0,.3,.006)),p(r,e,0,.269,.028,9e-5,`lamp`,{uv:[i,56]})}),lx.forEach((e,n)=>{let[r,i,a]=f(n),o=t.child(r,i,a,(e,t,r)=>{let a=r.live!==!1&&r.moment?.phase===n;t.scale.setScalar(Math.max(1e-4,(r.tall?1.24:1)*(a?1.14:1)*(1-(r.bare||0)))),t.position.y=i+(r.tall?.03:0)+(a?.008:0)});o.put(X(.006,.3,8),`steel`,q(0,-.17,-.1,-.22)),o.put(J(.262,.108,.018,.012),`dark`,q(0,0,-.012));for(let e of[0,1])o.child(0,0,0,(t,r,i)=>r.show((i.crew?.[n]??0)===e)).put(J(.25,.096,.014,.01),`lamp`,null,{uv:[5+e,57+n],line:.7});p(o,e,0,-.026,.0075,76e-6,`dark`,{line:.8})});let m=[sx[1].x+.05,.965,sx[1].z-.02];{let[e,n,r]=m,i=t.child(0,0,0,(e,t,n)=>t.show(!n.tall));i.put(o6([[e+.1,.44000000000000006,r],[e+.12,.72,r],[e+.07,n-.06,r],[e,n-.035,r]],.0065,24,8),`steel`),i.put(Y([[0,-.04],[.018,-.04],[.036,-.012],[.036,.004],[.031,.004],[.029,-.01],[0,-.018]],26),`brass`,q(e,n,r),{name:`Call lamp`});for(let t of[0,1])i.child(0,0,0,(e,n,r)=>n.show((r.crew?.[1]??1)===t)).put(r6(.027,18),`lamp`,q(e,n+.008,r),{uv:[5+t,60],line:.8})}let h=(e,t,n=.16,r=.1)=>{let i=new I(...e),a=new I(...t),o=i.distanceTo(a);return new rl([i,i.clone().lerp(a,.28).add(new I(0,r*o,n+.1*o)),i.clone().lerp(a,.72).add(new I(0,r*o*.9,n+.08*o)),a],!1,`catmullrom`,.5)},g={};for(let n of[`wide`,`tall`]){let r=d[n],i=t.child(0,0,0,(e,t,r)=>t.show(!!r.tall==(n===`tall`))),a=n===`tall`?.03:0;g[n]={box:i,to:cx.map((e,t)=>[0,1,2,3].map(e=>{let i=r[t],o=e<3?f(e):m,s=Math.sign(o[0]-i[0])||(t?-1:1),c=n===`tall`?1.3:1,l=new I(i[0]+s*.1,i[1]-.1,i[2]+.06),u=new I(o[0],o[1]+(e<3?.055*c+a:0),o[2]-.012);if(n===`tall`&&e===3&&u.set(f(1)[0],f(1)[1]+.055*c+a,f(1)[2]-.012),n===`tall`&&Math.abs(u.x-l.x)>.25){let n=t?1:-1,r=.972+e*.008;return l.x=i[0]+n*.1,new rl([l,new I(n*.715,1.37,u.z-.08),new I(n*.715,1.05,u.z-.05),new I(n*.6,r,u.z-.02),new I(Z(n*.6,u.x,.6),r,u.z-.01),u],!1,`catmullrom`,.5)}if(n===`tall`||Math.abs(u.x-l.x)<.4)return h(l.toArray(),u.toArray(),.1,n===`tall`?.04:.02);let d=u.y+.034+e*.008,p=u.x-s*.16;return new rl([l,new I(l.x+s*.13,Z(l.y,d,.72),l.z+.05),new I(l.x+s*.27,d,u.z-.05),new I(Z(l.x+s*.27,p,.5),d,u.z-.03),new I(p,d+.004,u.z-.02),u],!1,`catmullrom`,.5)})),join:h([r[0][0]+.12,r[0][1]+.05,r[0][2]+.05],[r[1][0]-.12,r[1][1]+.05,r[1][2]+.05],.1,.1)},g[n].to.forEach((t,n)=>t.forEach((t,r)=>e.flow(t,l5(n,r),{part:i,r:.0062}))),e.flow(g[n].join,18,{part:i,r:.0062})}let _=(e,t,n)=>{let r=g[n],i=e=>e.role===void 0?-1:t[e.role],a=i(e.from),o=i(e.to);if(a>=0&&o>=0)return a===o?null:{curve:r.join,ch:18,back:a===1,hue:a};let s=a>=0?a:o,c=a>=0?e.to.seat:e.from.seat,l=c===1?3:ux.indexOf(c);return{curve:r.to[s][l],ch:l5(s,l),back:a<0,hue:s}};for(let e=0;e<3;e++)for(let n of[0,1,2])t.child(0,0,0,(t,r,i)=>{let a=i.moment?.sig[e],o=a&&_(a,i.crew??[0,1,0],i.tall?`tall`:`wide`),s=o?a.tone?2:o.hue:-1;!o||s!==n||a.fade<.02?r.show(!1):(o.curve.getPoint(o.back?1-a.k:a.k,r.position),r.scale.setScalar(a.fade*(.8+.5*Math.sin(a.k*Math.PI))*(1+.7*(i.bare||0))))}).put(r6(.03,16),`lamp`,null,{uv:[[5,6,2][n],55],line:.8});for(let e=0;e<46;e++){let n=t=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},r=e%2?1:-1,i=r*1.25,a=-r*(.35+n(1)*1.35),o=1.5+n(2)*1.35,s=.15+n(3)*1.15,c=n(4)*.35;t.child(0,0,0,(t,r,l)=>{let u=(l.moment?.party??-1)-c;if(u<=0||u>3.2){r.show(!1);return}let d=(1-Math.exp(-u*1.1))/1.1,f=.95+o*d-.62*u*u*.62;r.position.set(i+a*d+Math.sin(u*5+e)*.03,Math.max(.12000000000000001,f),-.75+s*d),r.rotation.set(u*(4+n(5)*5),e,u*(3+n(6)*4)),r.scale.setScalar(1-$(rb((u-2.6)/.6)))}).put(n6(.03,.046,.003),[`coral`,`sky`,`brass`,`leaf`,`enamel`][e%5],null,{line:.5})}return{node:t,seats:sx,rail:ax,HOME:d,path:_}}(e,t.office);{let n=t.office,r=t.replay;n.put(o6(g5(_5.getSpacedPoints(60).filter(e=>e.x<-.74).map(e=>[e.x,e.y-.036-.01,e.z])),.011,60,8),`brass`,null,{name:`Rail for the light`,line:.7});for(let e of[.83,.92]){let t=_5.getPointAt(e),r=t.y-.036-.02-.1;n.put(X(.009,r,10),`steel`,q(t.x,.1+r/2,t.z),{line:.6}),n.put(X(.026,.012,16),`brass`,q(t.x,.106,t.z),{line:.6})}e.flow(_5.getSpacedPoints(60).map(e=>[e.x,e.y-.018,e.z]),24,{part:n,r:.01}),r.put(o6(((e,t)=>g5(e.getSpacedPoints(26).map(e=>[e.x,e.y-t,e.z])))(e7,.055),.013,40,8),`brass`,null,{name:`Rail for the light`,line:.7}),r.put(Y([[.03,0],[.062,0],[.062,.022],[.05,.034],[.03,.028]],28),`brass`,q(-1.72,.26,.768,K/4),{name:`Port`}),r.put(r6(.034,16),`lamp`,q(-1.72,.26,.772),{uv:[4,65],line:.4,name:`Port`}),e.root.child(0,0,0,(e,t,n)=>{let r=n.pilot;t.show(r&&r.v>.01?r.size*Math.min(1,.35+r.v):!1),r&&t.position.set(r.x,r.y,r.z)}).put(r6(.036,20),`lamp`,null,{uv:[4,66],name:`Light`})}{let n=t.cover,i=s7.w-.1,a=s7.d-.1,o=1.36,s=.035;e.defaults=r(5.1);for(let e of[.05,o]){for(let t of[-a/2,a/2])n.put(J(i,s*1.5,s,.01),`brass`,q(0,e,t),{name:`Lid`});for(let t of[-i/2,i/2])n.put(J(s,s*1.5,a,.01),`brass`,q(t,e,0))}for(let e of[-i/2,i/2])for(let t of[-a/2,a/2])n.put(J(s,o,s,.01),`brass`,q(e,o/2,t)),n.put(r6(.045,16),`brass`,q(e,1.3900000000000001,t));n.put(J(i,.05,.16,.012),`brass`,q(0,o,0));let c=[];for(let e=0;e<=16;e++){let t=Math.PI*e/16;c.push([Math.cos(t)*.62,Math.sin(t)*.46,0])}n.put(o6(c,.036,48,14),`brass`,q(0,1.4400000000000002,0)),n.put(o6(c.slice(5,12),.056,24,16),`walnut`,q(0,1.4400000000000002,0),{name:`Handle`});for(let e of[-.62,.62])n.put(X(.085,.1,24),`brass`,q(e,1.4200000000000002,0)),n.put(d6(.05,.05),`steel`,q(e,1.4900000000000002,0));for(let[e,t,r,s,c,l,u]of[[i,o,0,o/2,a/2,0,0],[i,o,0,o/2,-a/2,0,0],[a,o,i/2,o/2,0,K/4,0],[a,o,-i/2,o/2,0,K/4,0],[i,a,0,o,0,0,-K/4]])n.put(n6(e,t,.008),`glass`,q(r,s,c,u,l))}for(let n of[`reader`,`linker`,`replay`,`office`])e.group=n===`office`?`office`:`floors`,e.defaults=r(o7.findIndex(e=>e.id===n)),f7((e,r)=>{t[n].put(Y([[.1,0],[.14,0],[.14,.02],[.12,.035],[.1,.035]],28),`brass`,q(e,s7.t,r)),t[n].put(Y([[.1,-.02],[.13,-.02],[.13,0],[.1,0]],28),`steel`,q(e,0,r))});return e.defaults={},e.motion=e=>o7.forEach((n,r)=>{let i=e.drop?e.drop(r):0,a=e.rise?.(r),o=n.y+n.lift*e.open+(r===5?(e.lid||0)*5.4:0);t[n.id].position.y=(a?Z(.006+r*.034,o,a.y)+e.hover:o)+i;let s=e.gone||0,c=$(rb((s-l7[r][2])/(1-l7[r][2])));t[n.id].position.y+=l7[r][0]*c*c,t[n.id].position.x=l7[r][1]*c*c,t[n.id].rotation.set(0,0,l7[r][1]*.05*c),t[n.id].scale.set(1,a?a.h:1,1),r===5&&e.bare>0&&t[n.id].scale.setScalar(1e-4)}),e.motions.unshift(e.motion),Object.assign(e,{L:t,office:i,height:(e,t)=>o7[e].y+o7[e].lift*t})}const h7=e=>(e=rb(e),1-(1-e)**3*Math.cos(e*5.2));function g7(e,t,n,{face:r=`enamel`,body:i=`coral`,deep:a=.3,y:o=0}={}){let s=n/686,c=[],l=0;for(let e of t){let{shapes:t,width:n}=f8(e,3);e!==` `&&c.push({shapes:t,x:l+n/2,width:n}),l+=n+60-14}let u=l-60+14;return{width:u*s,cap:n,letters:c.map((t,c)=>{let l=e.root.child(),d=l.child();for(let e of t.shapes){let o=q(-t.width*s/2,0,0,0,0,0,s);d.put(c6(e,n*a/s,0,3),i,o),d.put(c6(e,16,4,3),r,q(-t.width*s/2,0,n*a-.002,0,0,0,s),{line:.5})}return{n:l,t:d,x:(t.x-u/2)*s,u:t.x/u,i:c,y:o}})}}const _7=(e,t,n,r,i,a=1)=>{e.n.position.set(t+Math.cos(i)*e.x*a,n,r-Math.sin(i)*e.x*a),e.n.rotation.set(0,i,0),e.n.scale.setScalar(a)};function e9(e,t,{wide:n,tall:r,face:i,body:a,bead:o,when:s=[-9,99]}){let c=new _3(e),l=n.lines[0][0].split(` `),u=g7(c,l.join(` `),1,{face:i,body:a});c.root.position.set(t,0,0);let d=e=>{let t=e.cap,n=e.lines.length===1,r=[],i=0;return l.forEach((a,o)=>{let s=u.letters.slice(i,i+=a.length),[,c,l,d]=e.lines[n?0:o],f=n?0:(s[0].x+s.at(-1).x)/2;s.forEach(n=>r.push({n:n.n,t:n.t,x:n.x-f,X:c,y:l,z:d,s:t,yaw:e.yaw}))}),r},f=[d(n),d(r)];return c.root.motion((e,t,n)=>{let r=o(n);for(let e of f[+!!n.tall]){let t=rb((r-(e.X+e.x*e.s)+1.3)/1.3)*$(Q(n.S,[s[0],s[0]+.035]))*(1-$(Q(n.S,[s[1],s[1]+.035])));_7(e,e.X,e.y,e.z,e.yaw,e.s),e.t.rotation.x=-(1-h7(t))*1.52,e.t.scale.setScalar(t<.015?1e-5:1)}}),c}const t9=13.6,n9=-1.62,r9=.605,i9=[[0,.125],[.125,.35],[.35,.52],[.52,.635],[.635,.79],[.79,1.01]];function a9(e,t=new I){if(e<.08)return t.set(-2.86,r9+.3*(1-$(Q(e,[.03,.08]))),.55);if(e<.17)return t.set(Z(-2.86,-2.06,$(Q(e,[.08,.17]))),r9,.55);if(e<.3){let n=ib(Q(e,[.17,.3]))*Math.PI;return t.set(n9-Math.cos(n)*.44,r9,.55-Math.sin(n)*.44)}return e<.4?t.set(Z(-1.1800000000000002,.1,$(Q(e,[.3,.4]))),r9+.13*$(Q(e,[.36,.4])),.55):e<.48?t.set(.1,.735,.55):e<.56?t.set(Z(.1,1.42,$(Q(e,[.48,.56]))),r9+.13*(1-$(Q(e,[.48,.52]))),.55):e<.64?t.set(Z(1.42,2.3,$(Q(e,[.56,.64]))),r9,.55):e<.78?t.set(2.95,Z(r9,1.25,$(Q(e,[.64,.7]))),0):s9(e,t)}const o9=new rl([[2.33,1.28,.1],[2,2.02,.1],[1,2.16,.1],[.1,2.12,.1],[-1.4,2.16,.1],[-2.62,2.06,-.06],[-2.72,1.7,-.5],[-2.98,1.42,-.6]].map(e=>new I(...e))),s9=(e,t)=>(o9.getPointAt(ib(Q(e,[.79,.935])),t),t.y-=.17,t),c9=[[0,.62],[.09,.62],[.17,.42],[.3,.42],[.4,.46],[.48,.46],[.57,.3],[.64,.3],[.7,.1],[.8,.04],[.92,0],[1.01,0]],l9=e=>{let t=Math.max(1,c9.findIndex(t=>e<=t[0])),n=c9[t-1],r=c9[t];return Z(n[1],r[1],$(Q(e,[n[0],r[0]])))};function u9(e,t=new I){a9(e,t),t.y+=l9(e),t.x-=.3*(1-$(Q(e,[.06,.14])));let n=ib(Q(e,[.885,.945]));return t.x=Z(t.x,-3.38,n),t.setY(Z(t.y,1.46,n))}const d9={z:2.34,cap:.34,lift:.093},f9=new rl([[4.45,.2,0],[4.9,.12,0],[5.4,.05,.4],[6.4,.05,1.6],[7.8,.05,1.9],[8.9,.05,1],[9.9,.06,.24]].map(e=>new I(...e)));function p9(){let e=new _3(`hardware`),t=e.root;t.position.set(t9,0,0);let n=e=>({order:e});e.defaults=n(.1);for(let[e,n,r]of[[-4.45,-.22,`enamel`],[.42,4.5,`steel`]]){let i=n-e,a=(e+n)/2;t.put(l6(i,2.7,.26,.22,[],.025),r===`enamel`?`enamel`:`dark`,q(a,.1,0),{name:r===`enamel`?`Managed side`:`Hardware side`}),t.put(l6(i-.2,2.5,.05,.16),r===`enamel`?`walnut`:`steel`,q(a,.355,0)),t.put(l6(i+.02,2.72,.02,.22,[],.006),`brass`,q(a,.2,0));for(let r of[e+.3,n-.3])for(let e of[-1.05,1.05])t.put(Y([[0,0],[.14,0],[.18,.02],[.2,.06],[.17,.1],[0,.1]],24),`rubber`,q(r,-.004,e));for(let r of[e+.16,n-.16])for(let e of[-1.18,1.18])h6(t,q(r,.4,e),.035,`brass`)}for(let e=0;e<14;e++)t.put(J(.02,.11,.03,.008),`dark`,q(-4.1+e*.06,.235,1.352),{line:.5});for(let e=0;e<10;e++)t.put(J(.02,.11,.03,.008),`steel`,q(3.6+e*.06,.235,1.352),{line:.5});e.defaults=n(.22);let r=(e,n,r)=>{for(let r of[-.06,.06])t.put(J(n-e,.028,.024,.008),`steel`,q((e+n)/2,.48500000000000004,.55+r),{name:`Rail`});for(let i=0;i<r;i++)t.put(J(.05,.05,.24,.01),e<0?`wood`:`dark`,q(Z(e+.05,n-.05,i/(r-1)),.45,.55),{line:.6})};r(-3.05,-2.12,7),r(-1.12,-.32,7),r(.5,1.36,6),e.defaults=n(.16),t.put(J(1.42,.3,1.5,.07,3),`enamel`,q(-3.52,.55,-.1),{name:`App`});let i=q(-3.52,1.4300000000000002,-.42,-.13);t.put(J(1.4,1.02,.16,.07,3),`enamel`,i,{name:`Window`}),t.put(J(1.2,.82,.03,.03),`dark`,i.clone().multiply(q(0,0,.078))),t.put(J(1.12,.74,.012,.012),`screen`,i.clone().multiply(q(0,0,.095)),{uv:[5,20],name:`Screen`}),t.put(J(.5,.3,.14,.03),`steel`,q(-3.52,.8200000000000001,-.46));for(let e of[-.62,.62])h6(t,i.clone().multiply(q(e,-.44,.08,K/4)),.02);t.put(Y([[0,0],[.19,0],[.19,.03],[.165,.045],[0,.045]],36),`brass`,q(-2.98,.7,.4)),t.child(-2.98,.745,.4,(e,t,n)=>{t.position.y=.745-.05*$(Q(n.test,[0,.02]))*(1-$(Q(n.test,[.05,.08])))}).put(Y([[0,0],[.14,0],[.14,.06],[.12,.085],[0,.095]],36),`coral`,null,{name:`Run`}),t.put(Y([[0,0],[.17,0],[.17,.02],[0,.02]],36),`paper`,q(-3.52,.7,.36));for(let e=0;e<11;e++){let n=-2.2+e*.44;t.put(n6(.008,.004,.035),`dark`,q(-3.52+Math.sin(n)*.145,.7230000000000001,.36-Math.cos(n)*.145,0,-n),{line:.3})}t.child(-3.52,.76,.36,(e,t)=>{t.rotation.y=-.44}).put(m6(.095,.08,20),`dark`,null,{name:`Target speed`}).put(n6(.012,.004,.07),`paper`,q(0,.041,-.045)),t.put(r6(.085,20),`lamp`,q(-3.1,2.1,-.4),{uv:[3,21],name:`Pass`}),t.put(X(.105,.05,28),`brass`,q(-3.1,2.0100000000000002,-.4));let a=(e,n,r)=>{let i=t.child(-3.52,2,-.46),a=f8(e);a.width;for(let e of a.shapes??a)i.put(c6(e,90,8,8),n,q(0,0,0,0,0,0,42e-5),{name:r,...n===`lamp`&&{uv:[3,21]}});return i},o=a(`40`,`enamel`,`Asked for`),s=a(`39.8`,`lamp`,`Measured`);for(let[e,t]of[[o,-.74],[s,-.36]])e.position.x=-3.52+t;o.motion((e,t,n)=>t.show(n.test>.015)),s.motion((e,t,n)=>{let r=ob(Q(n.test,[.935,.985]));t.show(r>.01&&r)}),e.defaults=n(.3),t.put(X(.7,.06,64),`steel`,q(n9,.43000000000000005,.55));let c=t.child(n9,.5,.55,(e,t,n)=>{t.rotation.y=-(e=>ib(Q(e.test,[.17,.3]))*Math.PI)(n)});{let e=new _l;e.absarc(0,0,.56,0,K);for(let t=0;t<6;t++){let n=t/6*K,r=new gl;r.absarc(Math.cos(n)*.44,Math.sin(n)*.44,.1,0,K,!0),e.holes.push(r)}c.put(c6(e,.06,.01,40,2).rotateX(-K/4),`blue`,null,{name:`.NET runtime`}),c.put(Y([[0,.06],[.2,.06],[.2,.09],[.12,.13],[.06,.3],[.075,.33],[0,.36]],32),`brass`,null,{name:`Hub`});for(let e=0;e<6;e++){let t=e/6*K;c.put(i6(.1,.012,24,8),`brass`,q(Math.cos(t)*.44,.06,Math.sin(t)*.44)),e&&e!==3&&c.put(r6(.085,20),e%2?`sky`:`paper`,q(Math.cos(t)*.44,.105,Math.sin(t)*.44),{name:`Object`})}}t.put(X(.09,.9,24),`steel`,q(n9,.8500000000000001,-.55)),t.put(i6(.1,.02,24,8),`brass`,q(n9,.7,-.55));let l=t.child(n9,1.32,-.55,(e,t,n)=>{t.rotation.y=Math.sin(e*.7)*.34});l.put(r6(.13,24),`enamel`,null,{name:`Garbage collector`}),l.put(a6(.05,.66,14),`enamel`,q(0,.1,.4,1.32));let u=l.child(0,.16,.76,(e,t)=>{t.rotation.x=Math.sin(e*1.4)*.15});u.put(X(.05,.16,18),`brass`,q(0,-.04,0));for(let e of[-1,1])u.put(J(.02,.15,.05,.008),`steel`,q(e*.055,-.17,0,0,0,e*.15));l.put(r6(.03,12),`lamp`,q(0,.06,.12),{uv:[1,22]}),e.defaults=n(.42);{let e=new _l;e.moveTo(-.56,-.02),e.lineTo(-.56,.12),e.quadraticCurveTo(0,.3,.56,.12),e.lineTo(.56,-.02),e.quadraticCurveTo(0,.14,-.56,-.02),t.put(c6(e,.52,.015,24),`copper`,q(.1,.43000000000000005,.29000000000000004),{name:`C++ bridge`});for(let e of[-.25,.25]){let n=[];for(let t=0;t<=8;t++){let r=-.56+t*.14;n.push([.1+r,.74+.13*(1-(r/.56)**2),.55+e])}t.put(o6(n,.013,30,8),`brass`,null);for(let e=0;e<=8;e+=2){let r=n[e];t.put(X(.01,.22,8),`brass`,q(r[0],r[1]-.1,r[2]),{line:.6})}}}for(let e of[-1,1])for(let n of[-1,1])t.put(X(.035,1.42,18),`steel`,q(.1+e*.3,1.2000000000000002,.55+n*.36),{name:`Press column`});t.put(J(.84,.14,.92,.04,3),`dark`,q(.1,1.92,.55),{name:`Press head`});for(let e of[-1,1])for(let n of[-1,1])t.put(d6(.055,.05),`brass`,q(.1+e*.3,2.0100000000000002,.55+n*.36));let d=t.child(.1,0,.55,(e,t,n)=>{t.position.y=1.22+.34*(1-$(Q(n.test,[.4,.435]))*(1-$(Q(n.test,[.45,.48]))))});d.put(X(.07,.62,24),`steel`,q(0,.32,0)),d.put(J(.34,.1,.34,.02),`steel`,q(0,-.02,0),{name:`Marshaller`}),d.put(J(.26,.16,.26,.015),`coral`,q(0,-.12,0)),t.put(p6(.1,.3,5,.012),`brass`,q(.1,1.52,.55),{line:.6}),t.put(r6(.03,12),`lamp`,q(.1,1.92,1.02),{uv:[0,23]}),e.defaults=n(.54),t.put(J(.3,.34,.5,.05,3),`dark`,q(1.52,.5700000000000001,.55),{name:`Driver`}),t.put(J(.03,.16,.26,.01),`steel`,q(1.365,.6000000000000001,.55));let f=[];for(let n=0;n<8;n++){let r=.37500000000000006+n*.05,i=.22-n*.062,a=new rl([[1.66,.5800000000000001,r],[1.8,.7,r],[1.98,.68,Z(r,i,.6)],[2.1,.53,i],[2.24,.52,i]].map(e=>new I(...e)));f.push(a),t.put(o6(a,.017,34,8),n===0?`coral`:n%2?`sky`:`enamel`,null,{name:`Data wire`,line:.7}),t.child(0,0,0,(e,t,r)=>{let i=Q(r.test,[.565+n*.004,.625+n*.004]);t.show(i>0&&i<1),a.getPoint(i,t.position)}).put(r6(.032,12),`lamp`,null,{uv:[n&1?1:0,24]}),e.flow(a,14,{r:.008})}let p=t.child(2.95,.4,0);e.defaults=n(.68),p.put(l6(1.62,1.62,.06,.1),`board`,q(0,.06,0),{name:`Controller board`});for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.put(X(.045,.07,6),`brass`,q(e*.7,.03,t*.7)),h6(p,q(e*.7,.12,t*.7),.035);p.put(J(.34,.06,.34,.01),`dark`,q(-.46,.15,.44),{name:`Processor`});for(let e=0;e<6;e++)for(let t of[-1,1])p.put(n6(.03,.012,.05),`steel`,q(-.585+e*.05,.125,.44+t*.19),{line:.4}),p.put(n6(.05,.012,.03),`steel`,q(-.46+t*.19,.125,.315+e*.05),{line:.4});for(let e=0;e<4;e++)p.put(X(.065,.16,20),e%2?`blue`:`dark`,q(.12+e*.17,.2,.6),{name:`Capacitor`}),p.put(X(.05,.005,18),`steel`,q(.12+e*.17,.282,.6),{line:.4});for(let e=0;e<7;e++)p.put(J(.07,.035,.035,.006),e%3?`sand`:`dark`,q(-.62+e%2*.12,.135,-.62+e*.1),{line:.5});for(let e=0;e<6;e++)p.put(J(.012,.004,.5+e%3*.14,.002),`brass`,q(-.18+e*.055,.121,.3+e%3*.02),{line:.3});p.put(J(.1,.07,.56,.01),`paper`,q(-.72,.155,0)),p.put(r6(.026,12),`lamp`,q(.66,.15,.34),{uv:[3,25]}),p.put(r6(.026,12),`lamp`,q(.66,.15,.24),{uv:[0,26]});let m=(e,t,n)=>p.child(0,e,0,(r,i,a)=>{i.position.y=e+t*a.apart,n?.(r,i,a)});{let e=m(.14,.34);e.put(X(.13,.3,32),`steel`,q(0,.13,0)),e.put(Y([[0,0],[.58,0],[.58,.03],[0,.03]],56),`steel`,null,{name:`Stator`});for(let t=0;t<9;t++){let n=t/9*K,r=q(Math.sin(n)*.33,.14,Math.cos(n)*.33,0,n);e.put(J(.11,.15,.3,.02),`steel`,r);for(let t=0;t<6;t++)e.put(J(.165,.195,.028,.02),`copper`,r.clone().multiply(q(0,0,-.095+t*.036)),{line:.55,name:`Coil`});e.put(J(.2,.19,.035,.02),`dark`,r.clone().multiply(q(0,0,.16)))}}{let e=m(.17,.92,(e,t,n)=>{t.rotation.y=n.spin||0}),t=new _l;t.absarc(0,0,.62,0,K);for(let e=0;e<6;e++){let n=e/6*K,r=new gl;r.absarc(0,0,.5,n+.14,n+K/6-.14,!1),r.absarc(0,0,.22,n+K/6-.26,n+.26,!0),r.closePath(),t.holes.push(r)}e.put(c6(t,.04,.008,48).rotateX(-K/4),`steel`,q(0,.27,0),{name:`Rotor`}),e.put(Y([[.575,0],[.62,0],[.62,.28],[.575,.28]],64),`steel`,null,{name:`Rotor`});for(let t=0;t<12;t++){let n=t/12*K;e.put(J(.26,.22,.03,.008),t%2?`blue`:`coral`,q(Math.sin(n)*.555,.13,Math.cos(n)*.555,0,n),{name:`Magnet`})}e.put(X(.045,.62,24),`steel`,q(0,.34,0),{name:`Shaft`}),e.put(Y([[.045,.29],[.16,.29],[.16,.33],[.1,.37],[.045,.37]],32),`brass`,null)}{let e=m(.17,1.36);for(let t of[.6,.6+K/3,.6+K*2/3])e.put(J(.1,.05,.72,.015),`enamel`,q(Math.sin(t)*.36,.47,Math.cos(t)*.36,0,t)),e.put(J(.1,.52,.06,.015),`enamel`,q(Math.sin(t)*.71,.22,Math.cos(t)*.71,0,t),{name:`Frame`});e.put(Y([[.055,.43],[.15,.43],[.15,.5],[.055,.5]],32),`enamel`,null,{name:`Bearing`}),e.put(J(.13,.1,.14,.015),`dark`,q(.2,.55,.13),{name:`Speed sensor`}),e.put(r6(.022,12),`lamp`,q(.2,.61,.13),{uv:[2,27]})}{let e=m(.17,1.8,(e,t,n)=>{t.rotation.y=n.spin||0});e.put(Y([[0,.53],[.15,.53],[.16,.56],[.15,.66],[.09,.72],[0,.73]],36),`coral`,null,{name:`Fan`});for(let t=0;t<7;t++){let n=t/7*K,r=new _l;r.moveTo(-.055,0),r.quadraticCurveTo(-.13,.28,-.1,.56),r.quadraticCurveTo(.02,.6,.13,.54),r.quadraticCurveTo(.1,.25,.055,0),e.put(c6(r,.018,.006,12),`coral`,q(Math.sin(n)*.13,.6,Math.cos(n)*.13,0,n).multiply(q(0,0,0,K/4,0,0)).multiply(q(0,0,0,0,.48)),{name:`Fan blade`})}}m(.17,2.1).put(Y([[0,.74],[.06,.74],[.075,.77],[.05,.82],[0,.83]],6),`brass`,null,{name:`Lock nut`}),e.defaults=n(.84),t.put(o6(o9,.012,120,8),`dark`,null,{name:`Return line`});for(let[e,n]of[[1.86,2.06],[-.52,2.16],[-2.42,2.12]])t.put(X(.032,n-.4+.1,16),`steel`,q(e,(n+.4)/2,-.28)),t.put(J(.05,.05,.46,.012),`steel`,q(e,n+.04,-.09)),t.put(X(.05,.035,20),`brass`,q(e,n,.1,K/4)),t.put(X(.1,.03,24),`brass`,q(e,.41500000000000004,-.28));let h=t.child(0,0,0,(e,t,n)=>{t.show(n.test>.775&&n.test<.95&&$(Q(n.test,[.775,.795]))*(1-$(Q(n.test,[.935,.95])))),s9(n.test,t.position),t.rotation.z=Math.sin(n.test*60)*.06});for(let e of[-.09,.09])h.put(X(.035,.02,18),`brass`,q(e,.19,0,K/4));h.put(J(.26,.02,.03,.006),`steel`,q(0,.155,0)),h.put(J(.34,.22,.05,.025),`paper`,q(0,.02,0),{name:`Reading`});{let e=f8(`39.8`);for(let t of e.shapes??e)h.put(c6(t,60,0,8),`blue`,q(-.125,-.035,.024,0,0,0,16e-5),{line:.5})}let g=t.child(0,0,0,(e,t,n)=>{t.show(n.test>.025&&n.test<.565&&1.3*(1-$(Q(n.test,[.545,.565])))),a9(n.test,t.position),t.rotation.z=-(t.position.x+2.86)/.11*(1-Q(n.test,[.38,.4]))});e.defaults={order:.3},g.child(0,0,0,(e,t,n)=>{let r=+(n.test<.425);t.show(r),t.scale.y=Math.max(1e-5,r*(1-.45*$(Q(n.test,[.41,.425]))))}).put(r6(.11,28),`blue`,null,{name:`Request (an object)`}).put(i6(.111,.008,28,8),`brass`,q(0,0,0,K/4));let _=g.child(0,0,0,(e,t,n)=>{t.show(n.test>=.425)});_.put(J(.19,.15,.19,.012),`coral`,null,{name:`Request (bytes)`});for(let e=0;e<8;e++)_.put(n6(.016,.05+e*3%4*.02,.006),`paper`,q(-.07+e*.02,0,.096),{line:.3});t.put(o6([[-4.05,.16,.05],[-4.3,.16,.05],[-4.6,.15,.05]],.047,12,12),`blue`,null,{name:`Cable`}),t.put(Y([[.05,0],[.085,.01],[.085,.08],[.05,.12]],20),`brass`,q(-4.44,.16,.05,0,0,K/4)),u6(t,f9,27),t.put(o6(f9,.047,110,12),`blue`,null,{name:`Cable`,order:.95}),t.put(Y([[.05,0],[.085,.01],[.085,.08],[.05,.12]],20),`brass`,q(4.52,.2,0,0,0,-K/4));{let n=d9.z,r=d9.cap/686,i=[[`App`,-3.05,i9[0]],[`.NET`,n9,i9[1]],[`C++`,.1,i9[2]],[`Device`,2.95,[i9[3][0],i9[4][1]]]],a=[];e.defaults={order:.2},i.forEach(([e,i,[o,s]],c)=>{let l=f8(e),u=l.width*r,d=-Math.min(0,...l.shapes.flatMap(e=>e.getPoints(6).map(e=>e.y)))*r,f=e=>{let t=c===0?$(Q(e.test,[.93,.96])):0;return Math.max(t,$(Q(e.test,[o-.02,o+.015]))*(1-$(Q(e.test,[s-.015,s+.02]))))*(e.test>.001||c?1:0)};a.push([i-u/2,i+u/2]);let p=t.child(i,0,n,(e,t,r)=>{let i=f(r);t.position.z=n+.22*i,t.scale.setScalar(1+.22*i)});for(let e of l.shapes)p.put(c6(e,.11/r,0,6),`dark`,q(-u/2,d,-.11,0,0,0,r));for(let e of[0,1]){let t=p.child(0,0,0,(t,n,r)=>n.show(+(f(r)>.5)===e));for(let n of l.shapes)t.put(c6(n,16,4,6),e?`coral`:`enamel`,q(-u/2,d,-.004,0,0,0,r),e?{line:1,tone:.95}:{line:.8})}});for(let e=0;e<3;e++){let r=a[e][1]+.14,i=a[e+1][0]-.16,o=i-r,s=[.08,.3,.56][e],c=[.17,.4,.64][e];t.put(J(o,.02,.035,.008),`steel`,q((r+i)/2,.011,n),{line:.5}),t.child(r,.024,n,(e,t,n)=>{let r=$(Q(n.test,[s,c]));t.scale.set(Math.max(1e-4,r),r>.001?1:1e-4,1)}).put(J(o,.03,.07,.008),`blue`,q(o/2,0,0),{line:.7});let l=new _l;l.moveTo(.13,0),l.lineTo(-.06,.11),l.lineTo(-.06,-.11),l.closePath(),t.put(c6(l,.03,.004,4).rotateX(-K/4),`blue`,q(i+0,.01,n),{line:.7})}}let v=[];for(let e=0;e<=40;e++)v.push(a9(.08+.48*e/40).clone());return e.flow(new rl(v),13,{r:.014}),e.flow(o9,15,{r:.012}),e.defaults={},e}const m9=28.4,h9=e=>-1.02+e*1.36,g9=e=>.8200000000000001+e*.6,_9=[1.02,3.02,-.62],eS=[-2.02,.92,.62],tS=(e,t,n)=>new I(e,t,n),nS=new rl([[4.2,.2,.1],[4.7,.12,.1],[5.2,.05,.5],[6,.05,1.5],[7.2,.05,1.7],[8.2,.05,.9],[9.3,.06,.2]].map(e=>tS(...e))),rS=[.525,1.5,.5];function iS(e){let t=new _3(`yard`),n=t.root;n.position.set(m9,0,0),t.defaults={order:.1};let r=e=>{t.defaults={order:e}},i=(e,t,n,r,i,a,o,s=0,c=7)=>{let l=f8(t,4),u=n/686;for(let t of l.shapes)e.put(c6(t,c,0,4),r,q(i-l.width*u/2,a,o,s,0,0,u),{line:0})},a=t=>e.pods.some(e=>e.node===t&&(e.state===`move`||e.state===`boot`));n.put(l6(8.3,3.3,.25,.26,[],.03),`coal`,q(.12,.1,.1),{name:`Yard`}),n.put(l6(8.312,3.312,.014,.262,[],.004),`brass`,q(.12,.262,.1)),n.put(l6(8.12,3.12,.05,.2),`deck`,q(.12,.352,.1));for(let e of[-3.6,0,3.84])for(let t of[-1.2,1.4])n.put(Y([[0,0],[.14,0],[.18,.02],[.2,.06],[.17,.1],[0,.1]],24),`rubber`,q(e,-.004,t));for(let e of[-3.82,4.06])for(let t of[-1.33,1.53])h6(n,q(e,.405,t),.035,`brass`);for(let e=0;e<4;e++){let t=h9(e);for(let e of[-1,1])n.put(n6(.014,.003,1.12),`paper`,q(t+e*.6,.404,1.06),{line:.3});for(let e of[-1,1])n.put(n6(.16,.003,.014),`paper`,q(t+e*.527,.404,1.613),{line:.3});i(n,String(e+1),.17,`paper`,t,.403,1.42,-K/4,4),n.put(J(.74,.02,.05,.008),`dark`,q(t,.406,1.613));for(let[r,i]of[[3,()=>!a(e)],[0,()=>a(e)]])n.child(t,.41800000000000004,1.613,(e,t)=>t.show(i())).put(J(.68,.012,.022,.005),`lamp`,null,{uv:[r,r?48+e:29],line:.4,name:`Bay light`})}for(let o=0;o<4;o++){r(.25+o*.06);for(let e of[-1,1])n.put(J(.045,.034,2.16,.008),`alu`,q(h9(o)+e*.34,.41800000000000004,.44),{name:`Slide rail`}),n.put(J(.07,.07,.05,.012),`brass`,q(h9(o)+e*.34,.43000000000000005,1.52),{line:.7});let s=n.child(h9(o),.4,0,(t,n)=>{n.position.z=e.nodes[o].out*1.3+e.nodes[o].lean});s.put(J(1.14,.12,.98,.03,3),`coal`,q(0,.11,-.05),{name:`Rack`});for(let e of[-1,1])for(let t of[-1,1])s.put(J(.075,1.96,.075,.02,3),`coal`,q(e*.525,1.1,-.05+t*.44),{name:`Rack`});for(let e of[-1,1]){s.put(J(.02,1.74,.8,.006),`coal`,q(e*.535,1.06,-.05));for(let t=0;t<9;t++)s.put(J(.012,.026,.56,.005),`dark`,q(e*.5485,.52+t*.13,-.05),{line:.5})}s.put(J(1,1.8,.02,.006),`dark`,q(0,1.05,-.48)),s.put(J(1.18,.075,1.02,.03,3),`coal`,q(0,2.125,-.05),{name:`Server`});for(let e=0;e<6;e++)s.put(J(.6,.012,.03,.006),`dark`,q(0,2.163,.1+e*.07),{line:.4});s.put(Y([[.062,0],[.098,0],[.098,.05],[.062,.06]],28),`brass`,q(0,2.16,-.3),{name:`Socket`}),s.put(J(1,.2,.05,.012),`coal`,q(0,1.985,.385)),s.put(J(.23,.185,.02,.01),`enamel`,q(-.36,1.985,.415),{name:`Server number`}),i(s,String(o+1),.145,`dark`,-.36,1.9125,.4245),s.put(J(.62,.042,.012,.006),`dark`,q(.135,1.985,.412));for(let[e,t]of[[3,()=>!a(o)],[0,()=>a(o)]])s.child(.135,1.985,.4215,(e,n)=>n.show(t())).put(J(.58,.018,.01,.004),`lamp`,null,{uv:[e,e?48+o:29],line:.5,name:`Server light`});for(let e=0;e<3;e++){let t=g9(e)-.4;s.put(J(1,.022,.84,.006),`deck`,q(0,t-.228,-.05),{name:`Shelf`}),s.put(J(.98,.036,.018,.006),`alu`,q(0,t-.228,.378));for(let e of[-1,1])s.put(J(.022,.028,.78,.006),`brass`,q(e*.44,t-.198,-.05),{line:.5});s.put(J(.036,.15,.012,.005),`dark`,q(-.525,t,.427)),s.put(J(.014,.1,.01,.004),`lamp`,q(-.525,t,.434),{uv:[3,30+o*3+e],line:.5})}for(let e of[-1,1]){s.put(X(.024,.62,20),`brass`,q(e*rS[0],rS[1]-.4,rS[2]),{name:`Handle`});for(let t of[-.25,.25])s.put(X(.016,.09,14),`steel`,q(e*rS[0],rS[1]-.4+t,rS[2]-.045,K/4));for(let t of[-.31,.31])s.put(r6(.03,16),`brass`,q(e*rS[0],rS[1]-.4+t,rS[2]))}n.put(o6(e.ramps[o],.05,72,16),`glass`,null);for(let t of[.03,.97]){let r=e.ramps[o].getPoint(t),i=e.ramps[o].getTangent(t),a=q(r.x,r.y,r.z);a.multiply(q().makeRotationFromQuaternion(new F().setFromUnitVectors(tS(0,1,0),i))),n.put(Y([[.05,-.03],[.066,-.024],[.066,.024],[.05,.03]],26),`brass`,a,{name:`Route`})}t.flow(e.ramps[o],20+o,{r:.012})}r(.62),n.put(o6(e.chute,.05,100,16),`glass`,null);for(let t of[.02,.5,.985]){let r=e.chute.getPoint(t),i=e.chute.getTangent(t),a=q(r.x,r.y,r.z);a.multiply(q().makeRotationFromQuaternion(new F().setFromUnitVectors(tS(0,1,0),i))),n.put(Y([[.05,-.03],[.066,-.024],[.066,.024],[.05,.03]],26),`brass`,a,{name:`Incoming requests`})}n.put(Y([[.05,0],[.07,.06],[.19,.24],[.2,.26],[.185,.265],[.06,.08]],40),`copper`,q(-2.93,3.6,-.62,0,0,.9),{name:`Incoming requests`});{let e=n.child(..._9,(e,t)=>{t.rotation.z=-e*1.6}),t=new _l;t.absarc(0,0,.25,0,K);for(let e=0;e<8;e++){let n=e/8*K,r=new gl;r.absarc(Math.cos(n)*.17,Math.sin(n)*.17,.05,0,K,!0),t.holes.push(r)}e.put(c6(t,.06,.01,44,2),`brass`,q(0,0,.1),{name:`Load balancer`}),e.put(X(.055,.18,28),`steel`,q(0,0,.13,K/4)),e.put(d6(.04,.05),`dark`,q(0,0,.235,K/4))}n.put(Y([[.215,-.09],[.3,-.09],[.31,-.07],[.31,.07],[.3,.09],[.215,.09]],56),`coal`,q(_9[0],_9[1],_9[2],K/4),{name:`Load balancer`});for(let e of[-1.72,3.76])n.put(X(.034,2.9,22),`steel`,q(e,1.85,-.98),{name:`Mast`}),n.put(X(.1,.035,28),`brass`,q(e,.41800000000000004,-.98));n.put(J(5.6,.05,.05,.012),`steel`,q(1.02,3.28,-.98),{name:`Beam`}),n.put(J(.05,.05,.36,.01),`steel`,q(_9[0],3.28,-.8)),r(.74);for(let e of[-2.8,3.98]){for(let t of[1.36,-1.14]){n.put(J(.085,2.86,.085,.016),`brass`,q(e,1.85,t),{name:`Gantry`}),n.put(J(.22,.05,.22,.014),`coal`,q(e,.42500000000000004,t)),n.put(J(.15,.15,.15,.02),`coal`,q(e,3.34,t));for(let r of[-.075,.075])h6(n,q(e+r,.45,t+.075),.014)}n.put(J(.075,.085,2.4,.014),`brass`,q(e,3.34,.11))}for(let e of[.47,.77])n.put(J(6.72,.07,.045,.012),`brass`,q(.59,3.36,e),{name:`Gantry`});for(let e of[-2.68,3.86])n.put(J(.06,.11,.4,.012),`coal`,q(e,3.36,.62));let o=e.crane,s=n.child(0,3.4499999999999997,.62,(e,t)=>{t.position.x=o.x});s.put(J(.4,.13,.5,.03,3),`coal`,null,{name:`Scheduler`}),s.put(X(.07,.32,28),`brass`,q(0,.09,0,K/4)),s.put(J(.26,.016,.012,.004),`lamp`,q(0,0,.254),{uv:[0,28]});for(let e of[-.13,.13])for(let t of[-.15,.15])s.put(X(.036,.03,18),`steel`,q(e,-.055,t,K/4));let c=n.child(0,0,.62,(e,t)=>{t.position.set(o.x,(3.4+o.y)/2,.62),t.scale.set(1,Math.max(.05,3.4-o.y),1)});for(let e of[-.09,.09])c.put(X(.009,1,8,.009,0),`steel`,q(e,0,0),{line:.8});let l=n.child(0,0,0,(e,t)=>{t.position.set(o.x,o.y,.62)}),u=n.child(0,0,0,(e,t)=>{t.position.set(o.x,o.y,(o.z+.62)/2),t.scale.z=Math.max(.02,Math.abs(o.z-.62))});l.put(J(.34,.06,.15,.018),`coal`,null,{name:`Gripper`}),u.put(J(.1,.036,1,.01),`steel`,null,{line:.7});let d=n.child(0,0,0,(e,t)=>{t.position.set(o.x,o.y,o.z)});d.put(J(.54,.036,.12,.012),`brass`,q(0,-.035,0),{name:`Gripper`});for(let e of[-1,1])d.put(J(.026,.11,.1,.008),`brass`,q(e*.26,-.075,0));r(.5);for(let t=0;t<16;t++){let r=n.child(0,0,0,(n,r)=>{let i=e.pods[t];if(!i||i.state===`wait`&&e.pods.findIndex(e=>e.state===`wait`)!==t){r.show(!1);return}let a=i.state===`going`?1-$(i.t/.5):i.state===`wait`?$(rb(i.t/.3)):1;r.show(Math.max(.001,a)),r.position.copy(i.pos)});r.put(J(.78,.38,.66,.022,3),`alu`,null,{name:`Tray`}),r.put(J(.74,.34,.02,.012),`alu`,q(0,0,.334));for(let e=0;e<5;e++)r.put(J(.022,.2,.008,.006),`dark`,q(-.31+e*.044,0,.3445),{line:.35});r.put(J(.425,.272,.01,.014),`dark`,q(.115,0,.3425));for(let e of[-.145,.145])h6(r,q(-.345,e,.3445,K/4),.011);[`blue`,`amber`,`teal`,`dark`].forEach((n,i)=>r.child(0,0,0,(n,r)=>{let a=e.pods[t];r.show(!!a&&(a.state===`lost`?3:a.ver%3)===i)}).put(J(.395,.242,.008,.012),n,q(.115,0,.3475),{name:`Version`}));for(let n=0;n<6;n++)i(r.child(0,0,0,(r,i)=>{let a=e.pods[t];i.show(!!a&&a.ver===n)}),`v`+(n+1),.172,n%3==1?`dark`:`paper`,.115,-.086,.3508)}for(let t=0;t<44;t++)n.child(0,0,0,(n,r)=>{let i=e.marbles[t];r.show(!!i),i&&e.spot(i,r.position)}).put(r6(.036,14),`lamp`,null,{uv:[6,27],line:.6,name:`Request`});r(.86),n.put(J(1.36,.09,.6,.02),`coal`,q(-3.12,.62,.62),{name:`Pipeline`});for(let e of[.335,.905])n.put(J(1.36,.06,.022,.008),`alu`,q(-3.12,.675,e));for(let e of[-3.7,-2.56])for(let t of[.4,.84])n.put(X(.026,.2,14),`steel`,q(e,.5,t));for(let t=0;t<9;t++)n.child(-3.7+t*.146,.675,.62,(t,n)=>{n.rotation.z=e.ship>=0&&e.ship<1?-t*4:0}).put(X(.034,.52,16),`alu`,q(0,0,0,K/4),{line:.6});for(let e of[.27,.97])n.put(J(.36,.8,.05,.014),`coal`,q(-3.52,1.02,e),{name:`Tests`});n.put(J(.44,.13,.8,.025,3),`coal`,q(-3.52,1.46,.62),{name:`Tests`}),n.put(J(.36,.05,.012,.006),`dark`,q(-3.52,1.46,1.022));for(let e=0;e<4;e++)n.put(r6(.018,12),`lamp`,q(-3.64+e*.08,1.46,1.03),{uv:[3,42+e],line:.6});let f=n.child(-3.52,1.24,.62,(t,n)=>{let r=e.ship;n.position.y=1.28-(r>=0&&r<.36?.16*Math.abs(Math.sin(r*34)):0)});for(let e of[-.1,0,.1])f.put(X(.012,.22,10),`brass`,q(e,0,0));f.put(J(.3,.04,.12,.01),`alu`,q(0,.1,0));for(let e of[.29,.95])for(let t of[-.17,.17])n.put(X(.022,.94,16),`steel`,q(-2.94+t,1.1,e));n.put(J(.46,.14,.84,.028,3),`coal`,q(-2.94,1.62,.62),{name:`Build`}),n.put(J(.36,.022,.012,.005),`amber`,q(-2.94,1.62,1.041)),n.put(X(.085,.18,28),`brass`,q(-2.94,1.7600000000000002,.62));let p=n.child(-2.94,1.38,.62,(t,n)=>{let r=e.ship;n.position.y=1.38-.24*$(Q(r,[.46,.54]))*(1-$(Q(r,[.6,.68])))});p.put(J(.4,.06,.6,.015),`alu`,null,{name:`Build`}),p.put(X(.042,.3,20),`steel`,q(0,.16,0));let m=n.child(0,0,0,(t,n)=>{let r=e.ship;n.show(r>0&&r<1),n.position.set(Z(-3.52,-2.94,$(Q(r,[.36,.46]))),.76,.62),r>.7&&(n.position.x=Z(-2.94,-2.4,$(Q(r,[.7,.9])))),n.scale.multiplyScalar(1-$(Q(r,[.92,.99]))*.99)});m.child(0,0,0,(t,n)=>n.show(e.ship<.53)).put(J(.26,.02,.2,.004),`paper`,q(0,-.02,0),{name:`Source code`}).put(J(.24,.02,.18,.004),`paper`,q(.01,.005,.01,0,.12),{line:.6}).put(J(.25,.02,.19,.004),`sky`,q(0,.03,0,0,-.1),{line:.6});let h=m.child(0,0,0,(t,n)=>n.show(e.ship>=.53));h.put(J(.34,.2,.32,.018,3),`alu`,q(0,.05,0),{name:`Image`}),[`blue`,`amber`,`teal`].forEach((t,n)=>h.child(0,0,0,(t,r)=>r.show((e.next??1)%3===n)).put(J(.24,.12,.01,.008),t,q(0,.05,.163))),n.put(J(.84,.035,.74,.012),`deck`,q(eS[0],eS[1]-.222,eS[2]),{name:`Registry`}),n.put(J(.86,.05,.03,.01),`coal`,q(eS[0],eS[1]-.23,eS[2]+.37));for(let e of[-.36,.36])for(let t of[-.3,.3])n.put(X(.022,.28,12),`steel`,q(eS[0]+e,.54,eS[2]+t));let g=n.child(-3.45,.8,-.62,(t,n)=>{n.rotation.z=Math.sin(t*.3)*.25+(e.ship>0?e.ship*K:0),n.scale.setScalar(.82)});g.put(i6(.34,.032,56,12),`walnut`,q(0,.34,0,K/4),{name:`Helm`});for(let e=0;e<8;e++){let t=e/8*K;g.put(Y([[0,0],[.018,0],[.014,.26],[.018,.3],[.026,.42],[.014,.47],[0,.47]],14),`walnut`,q(0,.34,0,0,0,t),{name:`Helm`})}g.put(X(.09,.09,28),`brass`,q(0,.34,0,K/4)),n.put(J(.1,.8,.1,.02),`coal`,q(-3.45,.78,-.72)),n.put(X(.18,.04,32),`brass`,q(-3.45,.42000000000000004,-.72)),n.put(o6([[-5,.06,.3],[-4.6,.1,.15],[-4.2,.2,.1],[-3.95,.2,.1]],.047,24,12),`blue`,null,{name:`Cable`}),n.put(Y([[.05,0],[.085,.01],[.085,.08],[.05,.12]],20),`brass`,q(-4.05,.2,.1,0,0,K/4));let _=nS;return u6(n,_,27),n.put(o6(_,.047,100,12),`blue`,null,{name:`Cable`,order:.95}),n.put(Y([[.05,0],[.085,.01],[.085,.08],[.05,.12]],20),`brass`,q(4.3,.2,.1,0,0,-K/4)),t.defaults={},t.pick=(t,n)=>{let r=-1,i=1e9;for(let a=0;a<4;a++){let o=m9+h9(a)-.6,s=m9+h9(a)+.6,c=-.5+e.nodes[a].out*1.3,l=.5+e.nodes[a].out*1.3,u=[o,.4,c],d=[s,2.6,l],f=[t.x,t.y,t.z],p=[n.x,n.y,n.z],m=0,h=1e9;for(let e=0;e<3;e++){let t=(u[e]-f[e])/p[e],n=(d[e]-f[e])/p[e];t>n&&([t,n]=[n,t]),m=Math.max(m,t),h=Math.min(h,n)}m<h&&m<i&&(i=m,r=a)}return r},t}const aS={x:39.15,y:1.92,z:0,r:1.22};function oS(){let e=new _3(`door`),t=e.root,n=aS.r*1.17;t.position.set(aS.x,0,aS.z),e.defaults={order:.1},t.put(Y([[0,0],[.92,0],[.96,.03],[.95,.08],[.7,.12],[.62,.17],[.3,.2],[.17,.26],[.13,.34],[0,.34]],72),`brass`,q(0,0,0),{name:`Foot`}),t.put(i6(.955,.012,90,8),`copper`,q(0,.055,0));for(let e=0;e<6;e++){let n=e/6*K+.3;t.put(X(.035,.03,18),`steel`,q(Math.sin(n)*.78,.115,Math.cos(n)*.78))}e.defaults={order:.4};let r=aS.y,i=[];for(let e=0;e<=40;e++){let t=Math.PI+.12+(Math.PI-.24)*e/40;i.push([Math.cos(t)*n,r+Math.sin(t)*n,0])}t.put(o6(i,.052,120,14),`brass`,null,{name:`Cradle`}),t.put(Y([[0,0],[.13,0],[.15,.04],[.1,.1],[.09,r-n-.3],[.14,r-n-.24],[0,r-n-.22]],36),`brass`,q(0,.3,0),{name:`Stem`});for(let e of[-1,1])t.put(X(.085,.2,28),`steel`,q(e*n,r-.16,0,0,0,K/4),{name:`Pivot`}),t.put(r6(.075,20),`brass`,q(e*(n+.14),r-.16,0));return e.defaults={order:.7},t.put(o6([[-1.45,.06,.2],[-1.25,.06,.2],[-1.02,.07,.12],[-.8,.1,.04]],.047,24,12),`blue`,null,{name:`Cable`}),t.put(Y([[.05,0],[.085,.01],[.085,.1],[.05,.14]],20),`copper`,q(-.93,.085,.08,0,-.3,-K/4)),t.put(J(.16,.05,.16,.015),`dark`,q(0,.355,0)),e.defaults={},e}const sS=8.620000000000001,cS=e=>5+.95*e/sS;cS(1),cS(7.82),cS(sS);const lS=[cS(0)-.13,cS(.16)],uS=[cS(.15),cS(.36)],dS=[cS(.3),cS(.9)],fS={n:2.12,stroke:.178,rx:.535,ry:.5,gx:.535,bar:.388,barT:.152,ax:1.385,half:.525,apex:.088,cut:.05,openTop:.705,dot:{x:2.035,y:.062,r:.062}},pS=fS.ax+fS.half,mS=fS,hS=(e,t,n,r)=>Math.abs(e/n)**mS.n+Math.abs(t/r)**mS.n<1,gS=e=>mS.half+(mS.apex-mS.half)*e,_S=Math.hypot(1,mS.half-mS.apex),eC=mS.bar+mS.barT/2,tC=mS.bar-mS.barT/2;function nC(e,t){if(t<0||t>1)return!1;let n=Math.abs(e-mS.ax);if(n<gS(t)&&n>(e=>gS(e)-mS.stroke*1.06*_S)(t)||t>tC&&t<eC&&e>mS.gx+.03&&n<gS(t)||t>tC&&t<eC&&e>mS.gx+.03&&e<mS.ax)return!0;let r=e-mS.gx,i=t-.5;return!hS(r,i,mS.rx,mS.ry)||hS(r,i,mS.rx-mS.stroke*1.04,mS.ry-mS.stroke*.94)||e>mS.ax-gS(t)-mS.cut?!1:!(r>0&&t>eC&&t<mS.openTop)}function rC(e,t=260){let n=[],r=null,i=!1,a=(t,n,r)=>{for(let i=0;i<18;i++){let i=(t+n)/2;nC(e,i)===r?n=i:t=i}return(t+n)/2};for(let o=0;o<=t;o++){let s=-.002+o/t*1.004,c=nC(e,s);c&&!i&&(r=a(s-1.004/t,s,!0)),!c&&i&&n.push([r,a(s-1.004/t,s,!1)]),i=c}return n.filter(([e,t])=>t-e>.006)}const iC=3.35,aC={y:2.835,dist:15.5},oC=(pS+.16)/2,sC=[(fS.dot.x-oC)*iC,1.16+fS.dot.y*iC,0],cC=fS.dot.r*iC,lC=aC.dist,uC=.003206,dC=1.87024,fC=[146,20,880,1200],pC=[[983,1044],[235,416,975,1051],[235,436,484,504,687,697,967,1055],[229,511,675,708,804,838,925,1060],[221,516,667,712,796,842,917,1065],[215,519,637,1069],[195,524,635,1074],[168,528,638,733,748,1078],[148,532,597,729,765,859,885,1082],[130,536,597,734,757,1087],[114,540,593,1092],[102,543,602,1096],[91,548,605,1101],[81,552,597,1105],[73,555,590,1110],[65,1114],[59,1119],[54,1123],[49,1128],[46,1132],[43,1137],[41,1147],[40,1152],[40,1157],[40,1162],[41,1169],[42,1171],[44,1176],[47,1180],[51,1185],[55,1190],[61,1191],[67,1191],[75,1196],[84,1199],[94,1200],[106,1200],[120,1200],[135,1198],[155,1194],[178,1185],[207,1176],[211,1167],[215,1157],[218,584,623,1150],[222,576,645,1139],[225,568,644,1130],[229,560,653,1121],[233,552,651,1111],[236,543,653,742,812,870,933,1102],[240,536,687,732,817,861,937,1093],[244,527,691,723,821,852,942,1084],[244,446,500,517,987,1075],[244,276,991,1067],[998,1056]],mC={at:[0,aC.y+dC-312*uC,54*uC],r:272*uC,tall:1181*uC,wide:850*uC,mid:dC-609.5*uC},hC={},gC=e=>hC[e]??=new Path2D(s8[e][1]),_C=`#0a1440`,ew=[`#ff8a3c`,`#35cdf5`],tw=`#ff6a52`,nw=`#e9b85c`,rw=e=>rb((e-3.3)/.56);{let e=[],t=[],n=(n,r,i,a,o,s,c,l,u,d,f)=>{let p={x:r,y:i,z:a,H:o,yaw:s,pitch:c,fov:l,sx:u,sy:d};e.push([n,p]),t.push([n,{...p,sx:0,...f}])},r=(e,t,r,i,a,o,s,c,l,u)=>n((e=>3.3+.56*e)(e),t9+t,r,i,a,o,s,c,l,-.1,{sy:-.188,...u});n(3.03,4.5,.85,3,5.5,.2,.2,24,0,-.02,{x:3.85,H:10,sy:.02}),n(3.12,5.3,.85,2.7,5.7,.26,.22,24,0,-.02,{x:4.1,H:10.2,sy:.02}),n(3.25,13.65,1.4,.3,6.7,.26,.33,20,0,-.1,{x:11.399999999999999,H:9.6,yaw:.36,sy:-.17}),r(0,-.1,1.3,.3,6.5,.22,.34,20,0,{x:11.3,H:9,yaw:.32}),r(.13,-.15,1.25,.4,6.3,.18,.34,21,0,{x:11.399999999999999,H:8.4,yaw:.3}),r(.24,-.15,1.2,.5,6.1,.12,.35,22,0,{x:11.9,H:7.2}),r(.44,.15,1.2,.5,6,.1,.34,22,0,{H:7.2}),r(.6,.55,1.25,.3,6.5,.07,.32,22,0,{x:15.5,H:7.6}),r(.72,.55,1.32,0,6.8,.06,.31,20,0,{x:16.3,H:8.6}),r(.88,.1,1.35,0,6.8,.06,.31,18,0,{x:13,H:9.4}),r(.975,-.2,1.4,0,6.7,.14,.31,20,0,{x:10.7,H:7.8}),n(3.9,15.5,1.05,.3,6.6,.3,.26,18,0,-.06,{H:12.5,sy:-.14}),n(4,20.7,.85,.7,5,.26,.22,22,0,-.02,{H:8.6,sy:-.02}),n(4.07,21.5,.95,.6,5.6,.3,.24,22,0,-.03,{H:9,sy:-.04}),n(4.92,35.3,.95,.5,5,.12,.22,24,0,-.02,{H:8.6,sy:-.02}),n(cS(.02),38.15,1.62,.2,5,.07,.1,22,0,0,{x:aS.x-.1,H:7.4,sy:-.02}),n(cS(.34),aS.x-.72,1.74,0,4.7,.03,.06,22,0,0,{x:aS.x,H:6.8,sy:-.02}),n(cS(.95),aS.x,aS.y,0,3.3,0,0,22,0,0,{H:5.4}),n(5.999,aS.x,aS.y,0,3.3,0,0,22,0,0,{H:5.4}),n(6,0,2.9,0,9,.62,.4,7,0,.03,{H:14.4,sy:0}),n(6.1,0,2.95,0,9,.62,.4,7,0,.03,{H:14.4,sy:0}),n(6.32,0,3.4,0,10,.42,.24,14,0,.02,{H:18,sy:0}),n(6.58,0,aC.y,0,7.2,.52,.1,24,0,-.05,{x:.12,H:18.9,sy:-.19}),n(6.8,0,aC.y,0,6.5,0,0,24,0,-.115,{x:.12,H:17.03,sy:-.19}),n(6.999,0,aC.y,0,6.5,0,0,24,0,-.115,{x:.12,H:17.03,sy:-.19}),_b(e,t)}{let e=e=>o7[e].y+o7[e].lift,t=(t,n=.1)=>[-2.15,2.15,e(t)-.03,e(t)+n,-1.45,1.45],n=t=>[-1.95,1.95,e(t)-.42,e(t),-1.24,1.24],r=e=>[t(e,.5),t(e-1)];i8(2.22,[t(3),[-1.6,2.95,e(3),e(3)+1.08,-.6,.95]],{yaw:-.3,pitch:.3,fov:30},{tall:{yaw:-.24,pitch:.4}}),i8(2.35,r(3),{yaw:-.12,pitch:.4,fov:30},{keep:.55,tall:{pitch:.46}}),i8(2.46,[t(2),n(2),[-1.42,1.42,e(2),e(2)+.92,-.9,.9]],{yaw:.12,pitch:.5,fov:30},{tall:{pitch:.62}}),i8(2.57,r(2),{yaw:.3,pitch:.42,fov:30},{keep:.55,tall:{pitch:.46}}),i8(2.68,[t(1,.5),n(1)],{yaw:.44,pitch:.5,fov:30},{tall:{yaw:.34,pitch:.62}}),i8(2.79,[t(1,.5),[-2.4,2.4,0,.45,-1.68,1.7]],{yaw:.44,pitch:.38,fov:30},{keep:.55,tall:{pitch:.44}}),i8(2.895,[[-2.42,2.42,0,.45,-1.7,1.95],[-1.95,1.95,.4,1.2,-1.24,1.24]],{yaw:.4,pitch:.34,fov:28},{tall:{yaw:.34,pitch:.42}})}{let e=[[24.349999999999998,32.69,0,.4,-1.57,1.8],[25.5,32.46,.4,3.6,-.9,1.1]],t=[[26.68,32.16,.1,3.5,-.5,1.76]],n=(n,r,i)=>i8(n,e,{yaw:r,pitch:i,fov:22},{area:`yard`,tall:{boxes:t,pitch:i+.04,yaw:r*.7}});n(4.2,.3,.24),n(4.5,.06,.21),n(4.8,-.24,.24)}const iw=e=>e>=2.93&&e<4.2,aw=e=>Q(e,[2.93,3.19]),ow=e=>$(Q(e,[3.88,4.12])),sw=e=>Q(e,lS),cw=[[2.94,0,2.4,0,5.2],[3.02,4.6,.8,2.6,5.2],[3.14,4.8,.8,2.6,5.2],[3.24,t9,1.2,0,5.4],[3.9,t9,1.2,0,5.4],[3.98,20.9,.8,.4,5.4],[4.07,21.2,.8,.4,5.4],[4.15,m9,1.5,0,5.4],[4.88,m9,1.5,0,5.4],[4.94,35.6,.8,.4,5],[5,aS.x-.6,1.2,.2,5],[5.1,aS.x,1.2,0,4.6]],lw=e=>{let t=0;for(;t<cw.length-2&&cw[t+1][0]<=e;)t++;let n=cw[t],r=cw[t+1],i=$(Q(e,[n[0],r[0]]));return n.slice(1).map((e,t)=>Z(e,r[t+1],i))},uw=[0,1].flatMap(e=>[0,1,2,3].map(t=>[l5(e,t),e,t])),dw=[1,.1,.04],fw=[-.875,.635,-.62],pw=sx[2].u,mw=[{at:.42,wide:.084,go:4.7,turn:3.6},{at:.2,wide:.046,go:2.45,turn:-5.2},{at:.62,wide:.026,go:1.25,turn:7.4}];function hw({R:e,send:t,touch:n,lens:r,opening:i}){let a=[`Georgio`,`Abi Aad`,`4.80`],o=e.shared.ch.value,s=e.pulses,c=[],l=new I;new I;let u=new I,d=m8(),f=e.add(m7()),m={machine:f},h=0,g=!1,_=i===`film`?1.02:3.4,v=.3,y=0,b=0,x=null,S=null,C={},w={},T=``,E=0,D=0,O=-2,k=0,A=0,j=0,M=aC.y,N=0,P=[0,1,0],ee=[.3,.3],te=[0,0],L=!1,R=1,ne=!1,re=!1,z=0,B=0,V=0,H=3.4,ie=9,ae={},oe={at:new I,eye:new I},se=7.2*(i===`film`?-.3:-.22),ce=function(){let e=cb(1280,440),t=e.getContext(`2d`,{willReadFrequently:!0}),n=new rc(e);n.colorSpace=p,n.minFilter=hc,n.magFilter=mc,n.anisotropy=8;let r=``;function i(e,n,r,i,a,o=1e9){let s=Math.min(i/686,o/(e=>[...e].reduce((e,t)=>e+s8[t][0],0))(e));t.fillStyle=a;for(let i of e){let[e,a]=s8[i];a&&(t.setTransform(s,0,0,s,n,r),t.fill(gC(i))),n+=e*s}return t.setTransform(1,0,0,1,0,0),n}let a=(e,n,r,i,a,o=10)=>{t.fillStyle=a,t.beginPath(),t.roundRect(e,n,r,i,o),t.fill()};return{texture:n,get line(){return r},update(e,o,s){let c=gx[e].says[o.step][2],l=i5(c,s),u=[l,o.phase,s].join();if(u===r)return!1;r=u;let d=/failed/.test(l),f=o.phase===3?nw:d?tw:ew[s[o.phase]];return t.fillStyle=_C,t.fillRect(0,0,1280,440),a(34,58,26,104,f,5),i(l,88,162,104,d?tw:`#fbf4e2`,1150),t.fillStyle=`#26358c`,t.fillRect(0,207,1280,14),lx.forEach((e,t)=>{let n=o.phase===t,r=o.phase>t,c=t*426.6666666666667+16;n&&a(c,240,394.6666666666667,180,ew[s[t]],14),i(e,c+22,304,42,n?_C:r?nw:`#8fa0e6`,350.6666666666667),i(cx[s[t]],c+22,390,58,n?_C:ew[s[t]],350.6666666666667)}),n.needsUpdate=!0,!0}}}();e.shared.board.value=ce.texture;let le=function(e){let t=Array.from({length:4},()=>({on:!0,out:0,lean:0})),n=[],r=[],i=0,a=0,o=0,s=``,c=0,l=0,u=0,d=0,f=0,p=-1,m=0,h=null,g=8,_=0,v={x:eS[0],y:3,z:eS[2],job:null,t:0,idle:!0},y=(e,t,r,a)=>{let o={id:i++,node:e,slot:t,ver:r,state:a,t:0,flash:0,pos:tS(0,0,0),dark:0};return n.push(o),o};for(let e=0;e<8;e++)y(e%4,Math.floor(e/4),0,`ready`);let b=e=>e.state!==`lost`&&e.state!==`going`,x=(e,t)=>n.some(n=>n.node===e&&n.slot===t&&n.state!==`wait`),S=()=>n.filter(e=>e.state===`ready`&&t[e.node].on),C=()=>n.filter(e=>e.ver===f&&e.state===`ready`).length,w=()=>!v.job&&n.some(e=>e.state===`wait`)&&!E(),T=e=>t[e].on&&n.some(t=>t.node===e&&t.state===`ready`),E=()=>{let e=null,r=9;return t.forEach((t,i)=>{if(!t.on||t.out>.02)return;let a=n.filter(e=>e.node===i&&b(e)&&e.state!==`wait`).length;if(a<r){for(let t=0;t<3;t++)if(!x(i,t)){e=[i,t],r=a;break}}}),e},D=(e,n)=>n.set(h9(e.node),g9(e.slot),-.05+t[e.node].out*1.3+t[e.node].lean),O=e=>[tS(..._9),tS(Z(_9[0],h9(e),.55),2.99,-.55),tS(h9(e),2.82,-.37),tS(h9(e),2.6,-.35)],k=Array.from({length:4},(e,t)=>new rl(O(t),!1,`catmullrom`,.3)),A=new rl([tS(-2.9,3.62,-.62),tS(-1.6,3.5,-.62),tS(.2,3.38,-.62),tS(.86,3.28,-.62),tS(1.02,3.1,-.62)]);return{nodes:t,pods:n,marbles:r,crane:v,ramps:k,chute:A,get ship(){return p},get next(){return d+1},get served(){return c},room:E,home:D,toggle(r,i=!t[r].on){if(t[r].on!==i){if(!i&&!t.some((e,t)=>t!==r&&T(t)))s=``,e({type:`yard`,text:`One server has to stay in, or nobody gets an answer.`,up:S().length,vers:S().map(e=>e.ver).sort((e,t)=>t-e),next:d+2,nodes:t.map(e=>e.on),busy:this.rolling}),m=2.6,h={kind:`stay`,n:r,t:2.6};else if(t[r].on=i,l=0,h=i?{kind:`back`,n:r,t:3}:{kind:`gone`,n:r,t:3.4},!i){let e=n.filter(e=>e.node===r&&b(e)&&e.state!==`wait`);l=e.length,u=1.9,e.forEach(e=>{v.job===e&&(v.job=null),e.state=`lost`,e.t=0,y(-1,-1,f,`wait`).pos.set(...eS)})}}},release(){p>=0&&p<1||d!==f||(p=0,g=8,h=null)},call:function(){let e=Math.min(8,S().length),r=t.map((e,t)=>T(t)?t+1:0).filter(Boolean),i=t.findIndex(e=>!e.on),a=`${e} of 8 answering`,o=[_9[0],_9[1]+.3,_9[2]+.2],s=e=>[h9(e),2.6,.3+t[e].out*1.3],c=[v.x,3.56,.62],l=(e,t,n,r=``)=>({id:e,at:t,text:n,sub:r});return h?.kind===`stay`?l(`stay`+h.n,s(h.n),`One has to stay in`):h?.kind===`gone`?l(`gone`+h.n,o,r.length>1?`Requests go to ${r.length>1?`${r.slice(0,-1).join(`, `)} and ${r.at(-1)}`:r[0]}`:r.length?`Requests all go to ${r[0]}`:`Requests wait`,a):p>=0&&p<1?p<.36?l(`test`,[-3.52,1.5,.6],`Testing v${d+2}`):p<.72?l(`build`,[-2.94,1.92,.62],`Building v${d+2}`):l(`store`,[Z(-2.94,-2.4,$(Q(p,[.7,.9]))),1,.62],`v${d+2} ready to go`):h?.kind===`back`?l(`back`+h.n,s(h.n),`Server ${h.n+1} is back`,n.some(e=>e.state===`wait`||e.state===`move`)?`copies move in`:`empty until needed`):f===d?h?.kind===`live`?l(`live`,o,`v${d+1} live`,g>=8?`all 8 kept answering`:`never under ${g} answering`):n.some(e=>e.state===`move`||e.state===`boot`)||!w()&&n.some(e=>e.state===`wait`)?l(`heal`,c,`Restarting lost copies`,a):w()?l(`full`,s(i<0?0:i),`No room for the rest`,a):h?.kind===`whole`?l(`whole`,o,`All 8 answering again`,r.length>1?`on ${r.length} servers`:`on one server`):null:w()?l(`stuck`,[eS[0],eS[1]+.3,eS[2]],`v${f+1} waits for room`,a):l(`roll`,c,`Replacing old copies`,`${C()} of 8 are v${f+1}`)},get rolling(){return p>=0&&p<1||d!==f},reset(){t.forEach((e,t)=>this.toggle(t,!0))},update(i){if(h&&(h.t-=i)<0&&(h=null),m-=i,l&&(u-=i)<0&&(l=0),t.forEach(e=>{let t=+!e.on;e.out+=(t-e.out)*(1-Math.exp(-i*6)),Math.abs(t-e.out)<.002&&(e.out=t)}),t.forEach((e,t)=>{if(e.on&&e.out<.5)for(let e=n.length-1;e>=0;e--)n[e].node===t&&n[e].state===`lost`&&n.splice(e,1)}),p>=0&&p<1&&(p+=i/5.2)>=1&&(p=1,f=d+1,n.forEach(e=>{e.state===`wait`&&(e.ver=f)})),f!==d&&!n.some(e=>e.state===`wait`||e.state===`move`||e.state===`boot`)){let e=n.filter(e=>e.ver!==f&&e.state===`ready`),t=n.filter(e=>e.ver===f&&e.state===`ready`).length,r=e.length+t;if(!e.length&&t>=8)d=f,p=-1,h={kind:`live`,t:5};else if(r>8||r===8&&!E()){let t=e[0];t&&(t.state=`going`,t.t=0)}else n.some(e=>e.state===`going`)||y(-1,-1,f,`wait`).pos.set(...eS)}for(let e=n.length-1;e>=0;e--){let t=n[e];t.t+=i,t.flash*=Math.exp(-i*5),t.state===`boot`&&t.t>.55&&(t.state=`ready`,t.flash=1.4),t.state===`going`&&t.t>.5&&n.splice(e,1),(t.state===`ready`||t.state===`boot`||t.state===`lost`||t.state===`going`)&&D(t,t.pos)}let x=n.filter(e=>e.state===`wait`),T=1+Math.min(1,x.length*.22);if(!v.job&&x.length){let e=E();if(e){let t=x[0];v.job=t,v.t=0,v.to=e,[t.node,t.slot]=e,t.state=`move`,t.pos.set(...eS),v.from=[v.x,v.y]}}if(v.job){let e=v.job,t=v.t+=i*T/1.75,n=h9(e.node),r=g9(e.slot)+.3;if(t<.24){let e=ib(t/.24);v.x=Z(v.from[0],eS[0],e),v.y=Z(v.from[1],eS[1]+.3,e)}else t<.4?v.y=Z(eS[1]+.3,2.95,$(Q(t,[.24,.4]))):t<.62?v.x=Z(eS[0],n,ib(Q(t,[.4,.62]))):t<.82&&(v.y=Z(2.95,r,ib(Q(t,[.62,.82]))));v.z=Z(eS[2],-.05,$(Q(t,[.82,1]))),t>=.24?e.pos.set(v.x,v.y-.3,v.z):e.pos.set(...eS),t>=1&&(e.state=`boot`,e.t=0,v.job=null,v.rest=0)}else{let e=1-Math.exp(-i*5);v.z+=(eS[2]-v.z)*e,v.z>.4&&(v.y+=(2.95-v.y)*e,x.length||(v.x+=(eS[0]-v.x)*e*.5))}let O=S();for(o+=i*(O.length?5.2:0);o>1;)o--,r.length<44&&r.push({d:0,leg:0,node:-1,pod:null,v:0,back:!1});for(let e=r.length-1;e>=0;e--){let o=r[e];if(o.v=Math.min(3.1,o.v+i*5),o.leg===0&&(o.d+=i*1.9,o.d>=A.L&&(o.leg=1,o.d=0,o.v=.8,o.pod=null)),o.leg===1&&!o.pod){if(!O.length){o.d=0;continue}let e=O[a++%O.length];o.pod=e,o.node=e.node}if(o.leg===1)t[o.node].on&&n.includes(o.pod)&&o.pod.state===`ready`||(o.back=!0),o.back?(o.d-=i*3.4,o.d<=0&&(o.back=!1,o.d=0,o.pod=null,o.v=.5)):(o.d+=i*o.v,o.d>=k[o.node].L&&(o.leg=2,o.d=0));else if(o.leg===2){if(o.d+=i*3,!t[o.node].on){r.splice(e,1);continue}o.d>=2.4-g9(o.pod.slot)&&(o.pod.flash=Math.min(1.5,o.pod.flash+.8),c++,r.splice(e,1))}}{let e=O.length;p>=0&&(g=Math.min(g,e)),_&&e>=8&&d===f&&!t.every(e=>e.on)&&(h={kind:`whole`,t:4.5}),_=+(e<8)}m<0&&function(){let r=S().length,i=t.map((e,t)=>e.on?0:t+1).filter(Boolean),a=n.filter(e=>e.state===`wait`).length,o=n.filter(e=>e.state===`move`||e.state===`boot`).length,c;c=p>=0&&p<1?p<.36?`Testing v${d+2}.`:p<.72?`Tests passed. Building v${d+2}.`:`v${d+2} is packed and stored.`:f!==d||n.some(e=>e.ver!==f&&b(e))?w()?`v${f+1} waits for room. Put a server back.`:`Replacing old copies: ${C()} of 8 are v${f+1}.`:i.length?`${i.length>1?`Servers ${i.slice(0,-1).join(`, `)} and ${i.at(-1)} are out.`:`Server ${i[0]} is out.`} ${o||l&&r<8?`The others take over.`:a&&r<8?`The rest wait for room.`:`Nothing is missing.`}`:a||o?`There is room again. The waiting copies start.`:d?`v${d+1} is live.`:`Pull a server out, or ship a new version. The service stays up.`;let u=S().map(e=>e.ver).sort((e,t)=>t-e).slice(0,8),m=c+r+u.join(``);m!==s&&(s=m,e({type:`yard`,text:c,up:r,vers:u,next:d+2,nodes:t.map(e=>e.on),busy:p>=0&&p<1||d!==f}))}()},spot(e,t){return e.leg===0?A.getPointAt(rb(e.d/A.L),t):e.leg===1?k[e.node]?.getPointAt(rb(e.d/k[e.node].L),t)??t.set(..._9):t.set(h9(e.node),2.56-e.d,-.35),t},prime(){[A,...k].forEach(e=>{e.L=e.getLength()});for(let e=0;e<260;e++)this.update(1/60)}}}(t),ue={hardware:p9,yard:()=>(le.prime(),iS(le)),door:oS,mark:()=>(e.picture(new URL(new URL(`turn-BCYmYGeB.webp`,import.meta.url).href,``+import.meta.url).href),function(e){let t=new _3(`mark`),n=t.root,r=sb(7),i=Math.round(pS/.0142),a=pS/i,o=a*.7/2,s=[],c=pC.length,l=e=>(e-(c-1)/2)*.047,u=(e,t)=>{let n=l(t),r=e*(1+n/lC)/(1+e*n/lC/lC),i=-n*(1-r/lC);return{x:r,z:i,f:(1-i/lC)/(1-r/lC)}},d=1200*uC/128,f=pC.map(e=>{let t=/* @__PURE__ */ new Uint8Array(128);for(let n=0;n<e.length;n+=2)t.fill(1,Math.max(0,Math.floor((e[n]-20)*uC/d)),Math.min(128,Math.ceil((e[n+1]-20)*uC/d)));return t}),p=dC-20*uC,m=e=>(p-e)/d,h=(e,t)=>[Math.max(0,Math.ceil(m((e.b-.5)*iC*t)-.35)),Math.min(128,Math.floor(m((e.a-.5)*iC*t)+.35))],g=[],_=[],v=(e,t)=>{let n=u(e.X,t),[r,i]=h(e,n.f);f[t].fill(0,r,Math.max(r,i)),g.push({...e,m:t,...n})};for(let e=0;e<i;e++){let t=(e+.5)*a,n=rC(t-o),r=rC(t+o);rC(t).forEach(([i,a])=>{let s=e=>e.find(e=>e[0]<a&&e[1]>i)||[i,a],c=s(n),l=s(r),u=(e,t)=>rb((t-e)/(2*o),-2.6,2.6)*+(Math.abs(t-e)<.12);_.push({c:e,u:t,X:(t-oC)*iC,y0:i,y1:a,ts:u(c[1],l[1]),bs:u(c[0],l[0])})})}_.flatMap(e=>{let t=Math.max(1,Math.ceil((e.y1-e.y0)/.19));return Array.from({length:t},(n,r)=>({...e,a:e.y0+(e.y1-e.y0)*r/t,b:e.y0+(e.y1-e.y0)*(r+1)/t}))}).map(e=>({q:e,o:-Math.abs((e.a+e.b)/2-.5)+r()*.3})).sort((e,t)=>e.o-t.o).forEach(({q:e})=>{let t=Math.floor(r()*c),n=0;for(let i=0;i<c;i++){let[a,o]=h(e,u(e.X,i).f),s=0;for(let e=a;e<o;e++)s+=f[i][e];(s+=s?r()*1.5:0)>n&&(n=s,t=i)}v(e,t)});for(let e=0;e<c;e++)for(let t=0;t<128;t++)if(f[e][t]){let n=t;for(;n<128&&f[e][n];)n++;let i=null,a=0;for(let o of _){let s=u(o.X,e).f,c=Math.min(o.y1,(p-t*d)/s/iC+.5+.004),l=Math.max(o.y0,(p-n*d)/s/iC+.5-.004),f=Math.min(n,Math.floor(m((l-.5)*iC*s)+.35))-Math.max(t,Math.ceil(m((c-.5)*iC*s)-.35)),h=f*(+(m((c-.5)*iC*s)<t+.4)?1:.2)+r()*.8;f>0&&h>a&&(a=h,i={...o,a:l,b:c})}if(i){let n=t;v(i,e),f[e][t]&&(f[e][t]=0),t=n}else f[e][t]=0}for(let e of g){let t=.047*(1-e.x/lC)*.535,n=1-(e.z+t)/lC,i=(e.a+e.b)/2-.5,a=new I(e.X*n,aC.y+i*iC*n,e.z);s.push({x:e.u/pS,home:aC.y+i*iC,to:a,hd:t,hw:o*iC*n,hh:(e.b-e.a)/2*iC*n+.003,top:e.b>e.y1-1e-4?e.ts:0,bottom:e.a<e.y0+1e-4?e.bs:0,r:r(),r2:r()})}let y=Math.ceil(s.length/5),b=s.slice().sort((e,t)=>t.to.y-e.to.y||e.x-t.x),x=new F,S=new I(0,1,0);for(let e=0;e<5;e++){let t=b.slice(e*y,(e+1)*y).sort((e,t)=>e.x-t.x),n=o7[4-e];t.forEach((r,i)=>{let a=Math.floor(i/3),o=i%3,s=Math.ceil(t.length/3);r.from=new I(((a+.5)/s-.5)*3.7,n.y+n.lift*.3+.1,(o-1)*.82),r.floor=e,r.q=new F().setFromAxisAngle(new I(1,0,0),-K/4)})}s.forEach((e,t)=>{e.part=n.child(0,0,0),e.part.put(function(e,t,n,r,i,a){let o=e*.34,s=[[-e+o,n],[e-o,n],[e,n-o],[e,-n+o],[e-o,-n],[-e+o,-n],[-e,-n+o],[-e,n-o]],c=s.length,l=[],u=[],d=[],f=[],p=e=>t+r*e,m=e=>-t+i*e,h=(e,t,n)=>{let r=1-(a.x+e)/lC;return[(586-(a.z+n)/r/uC-fC[0])/fC[2],((dC-(a.y+t-aC.y)/r)/uC-fC[1])/fC[3]]};for(let e=0;e<c;e++){let t=s[e],n=s[(e+1)%c],r=n[0]-t[0],i=n[1]-t[1],a=Math.hypot(r,i),o=l.length/3,g=-i/a>.3;for(let[e,o]of[[t,m(t[0])],[n,m(n[0])],[n,p(n[0])],[t,p(t[0])]])l.push(e[0],o,e[1]),u.push(-i/a,0,r/a),f.push(...g?h(e[0],o,e[1]):[-9,-9]);d.push(o,o+1,o+2,o,o+2,o+3)}for(let[e,t]of[[p,1],[m,-1]]){let n=l.length/3;s.forEach(n=>{l.push(n[0],e(n[0]),n[1]),u.push(0,t,0),f.push(...h(n[0],e(n[0]),n[1]))});for(let e=1;e<c-1;e++)t>0?d.push(n,n+e+1,n+e):d.push(n,n+e,n+e+1)}let g=new ha;return g.setAttribute(`position`,new ta(l,3)),g.setAttribute(`normal`,new ta(u,3)),g.setAttribute(`uv`,new ta(f,2)),g.setIndex(function(e,t,n){let r=e=>new I(t[e*3],t[e*3+1],t[e*3+2]);for(let t=0;t<e.length;t+=3){let[i,a,o]=[e[t],e[t+1],e[t+2]],s=r(a).sub(r(i)).cross(r(o).sub(r(i)));s.x*n[i*3]+s.y*n[i*3+1]+s.z*n[i*3+2]<0&&(e[t+1]=o,e[t+2]=a)}return e}(d,l,u)),g}(e.hw,e.hh,e.hd,e.top,e.bottom,e.to),`blade`,null,{line:.55,name:`Blade`})});let C=n.child(0,0,0);C.put(J(8.6,.05,3.6,.02),`slate`,q(0,1.0599999999999998,-.1),{line:0}),n.child(...sC,(e,t,n)=>{t.show(n.fold>.872&&!(n.turn>.02)&&1)}).put(X(cC,.1,48),`lime`,q(0,0,0,K/4),{line:.5});let w=new F;new I;let T={angle:0,energy:0};return t.motions.push(t=>{let n=t.fold;C.show($(Q(n,[.35,.7]))||!1),C.scale.x*=1-.36*$(t.turn||0);for(let r of s){let i=.34*r.x+.1*r.r,a=ib(Q(n,[i*.9,i*.9+.56])),o=r.part,s=Math.sin(a*Math.PI),c=t.live?e.at(r.x,T):T;t.live||(T.angle=0,T.energy=0),o.position.lerpVectors(r.from,r.to,a),o.position.z+=s*(.5+r.r*1.5),o.position.y+=s*(.25+.5*r.r2),o.position.x+=s*(r.r-.5)*.9;let l=.22+.78*Math.exp(-(((r.home-(t.hand??aC.y))/.82)**2)),u=c.angle*l*a*(1-.94*$(Q(t.turn||0,[.1,.8])));w.setFromAxisAngle(S,u+s*(r.r-.5)*5),o.quaternion.slerpQuaternions(r.q,x,a).multiply(w);let d=Z(.34,1,a)*+(n>.004)*$(Q(n,[.004,.06]));o.scale.setScalar(Math.max(1e-5,d)),o.heat=t.live?rb(s*.5*t.dark+Math.abs(u)*1.5,0,1):0}}),t.blades=s,t}(d)),within:()=>function(e){let t=new _3(`within`),n=g7(t,`Inside CrewBay`,.56,{face:`brass`,body:`walnut`,deep:.22});return t.root.motion((t,r,i)=>{let a=i.S,[o,s]=e(i.open),c=i.tall?.485:1,l=rb((s-o-.12)/(.56*c+.08));for(let e of n.letters){let t=h7(Q(a,[1.9+e.u*.05,1.99+e.u*.06]))*$(l)*(1-$(Q(a,[2.072+e.u*.03,2.122+e.u*.03])));_7(e,i.tall?-.4:0,s-.2-.56*c,1.36,0,c),e.n.position.y+=(1-Math.min(1,t))*.5,e.t.rotation.x=(1-t)*1.5,e.t.scale.setScalar(t<.02?1e-5:1)}}),t}(e=>[o7[3].y+o7[3].lift*e+1.16,o7[4].y+o7[4].lift*e-.06]),toBench:()=>e9(`toBench`,0,{face:`enamel`,body:`coral`,wide:{cap:.92,yaw:.18,lines:[[`Hardware testing`,4.55,0,3]]},tall:{cap:.92,yaw:.18,lines:[[`Hardware`,3.75,1.02,2.7],[`testing`,3.75,0,3]]},when:[2.9,3.15],bead:e=>(u7.getPointAt(.5+.5*e.go1,u),u.x-2.6*(1-$(rb(e.go1/.16))))}),toYard:()=>e9(`toYard`,t9,{face:`enamel`,body:`sky`,wide:{cap:.92,yaw:.24,lines:[[`Server room`,7.25,0,.55]]},tall:{cap:.92,yaw:.24,lines:[[`Server`,7.2,1.02,.2],[`room`,7.2,0,.5]]},when:[3.925,4.155],bead:e=>(f9.getPointAt(e.go2,u),u.x)}),toLab:()=>e9(`toLab`,m9,{face:`enamel`,body:`leaf`,wide:{cap:1.15,yaw:.08,lines:[[`The Lab`,7.3,0,.35]]},tall:{cap:.92,yaw:.08,lines:[[`The`,7,1.02,.2],[`Lab`,7,0,.5]]},bead:e=>(nS.getPointAt(e.go3,u),u.x)})},de=t=>(m[t]||(m[t]=e.add(ue[t]()),m[t].visible=!1),m[t]),fe=e=>o7[4].y+o7[4].lift*e,pe=(e,t)=>{t&&de(e);let r=m[e];return r&&r.on!==t&&(r.visible=t,n()),t},me=(e,t,n,r)=>n/r*t.H*.5/Math.tan(e.fov*Math.PI/360),he={machine:[[0,3.2],[6,6.63]],within:[[1.88,2.36]],toBench:[[2.93,3.3]],hardware:[[3.02,4.1]],toYard:[[3.86,4.24]],yard:[[3.98,5.02]],toLab:[[4.85,5.13]],door:[[4.86,5.13]],mark:[[6,7]]},ge={},_e=Object.keys(he),et=(e,t)=>Math.min(...he[e].map(([e,n])=>t<e?e-t:t>n?t-n:0)),tt=e=>{let t=e.project(0,.2,0),n=e.project(3.4,.2,0);return[t[0],t[1],Math.max(40,Math.hypot(n[0]-t[0],n[1]-t[1])*1.15)]},nt={get ready(){return!c.length&&Object.keys(m).every(t=>m[t].on||et(t,0)>.9&&!(e.tile[0]>768&&x?.tall===!1)||m[t].meshes.every(e=>e.userData.up))},get parts(){return Object.values(m).filter(e=>!e.on&&e.meshes.every(e=>e.userData.up))},words:a,clock:_,changed:!1,force:void 0,layout(e){x=e},first(){pe(`machine`,!0),this.pose(!0,{S:0,pen:0,q:{},first:!0})},later(e){c.push(e);for(let e of[`hardware`,`toBench`,`yard`,`door`,`within`,`toYard`,`toLab`,`mark`])c.push(()=>de(e))},lines:e=>e<2.94?[0,32]:e<3.95?[13,16]:e<5?[13,32]:e<6.62?[0,32]:[0,0],flows:e=>e>3.95&&e<5||e>3&&e<4&&s[14].z>0,inside:e=>e>.72&&e<2||e>2.16&&e<2.93||e>4.2&&e<4.9,glow:e=>e>.3&&e<2.93?.62:e>2.95&&e<4.9?.5:0,steer(e,t,n,r){if(t<.25&&fb(r.W,r.H)&&r.H<760){let n=rb((760-r.H)/93)*(1-$(Q(t,[.02,.22])));e.H*=1+.15*n,e.sy+=.045*n}if(t>6.4&&!fb(r.W,r.H)&&r.H<720){let n=$(Q(t,[6.45,6.75]))*rb((720-r.H)/120);e.H*=1+.17*n,e.sy-=.012*n}if(t>6.4&&x?.end){let n=$(Q(t,[6.45,6.75])),i=r.H/e.H,a=Math.min(i,Math.max(24,(x.end-x.top-14)/3.78)),o=Math.min((.5+e.sy)*r.H,x.end-6-2.04*a);e.H=Z(e.H,r.H/a,n),e.sy=Z(e.sy,o/r.H-.5,n)}if(this.side){let n=this.side*$(Q(t,[6.64,6.8])),i=$(n),a=x?.top??60,o=Math.max(60,(x?.end??r.H*.74)-a-26),s=Math.min(o/mC.tall,r.W*.8/mC.wide);this.turned=n,e.yaw+=n*Math.PI/2,e.x*=1-n,e.H=Z(e.H,r.H/s,i),e.sy=Z(e.sy,(a+12+o/2+mC.mid*s)/r.H-.5,i)}else this.turned=0;let i=ib(Q(t,[6.58,6.8]));if(i>0&&(e.fov=Z(e.fov,2*Math.atan(e.H/2/aC.dist)*180/Math.PI,i)),fb(r.W,r.H)){{let n=$(Q(t,[2.12,2.2]))*(1-$(Q(t,[2.26,2.35])))*(r.W<560),i=rb((r.H-640)/100)*n;if(e.H*=1+.07*i,e.sy-=.036*i,n>0&&x?.first){let t=x.top+6,i=(r.H-65-x.first-t)/9.45;i>20&&r.H/e.H>i&&(e.H=Z(e.H,r.H/i,n),e.sy=Z(e.sy,(t+3.99*i)/r.H-.5,n))}}e.x-=.42*$(Q(t,[1.5,1.7]))*(1-$(Q(t,[2.02,2.16])));let i=$(Q(t,[.86,1.02]))*(1-$(Q(t,[1.2,1.4])));if(e.x+=N*i,m.yard?.on&&t>4.1&&t<4.95){let r=$(Q(t,[4.18,4.26]))*(1-$(Q(t,[4.84,4.92]))),i=le.ship>=0&&le.ship<1?-2.45:le.rolling||le.pods.some(e=>e.state===`move`||e.state===`wait`)?-.45:0;j+=(i-j)*(1-Math.exp(-n*3.2)),Math.abs(i-j)>.002&&(A=Math.max(A,.2)),e.x+=j*r,e.H*=1+.07*r*rb(-j/.45)}}this.fit(e,t,r)},fit(e,t,n){if(n.H<480&&n.W>n.H&&t<.6){let n=1-$(Q(t,[.3,.6]));e.H*=1+.13*n,e.sy+=.045*n}let r=x?.panels;if(!r)return;let i=fb(n.W,n.H),a=x.top,o=n.H,s=e=>(a+o-e)/2/o-.5,c=(t,n)=>{if(t<=0)return;let r=Math.max(.2,(o-a-n)/o);e.H*=Z(1,rb((i?.45:.7)/r,1,1.9),t),e.sy+=rb(s(n)-(i?-.16:-.065),-.16,.1)*t};c($(Q(t,[.78,1]))*(1-$(Q(t,[1.56,1.76]))),r.crew),c($(Q(t,[3.13,3.24]))*(1-$(Q(t,[3.9,3.98]))),r.hardware)},rest(e){if(e<1){let t=ib(Q(e,[.1,.46]));return{p:[Z(fw[0],-.05,t),fe(v)+Z(fw[1],.56,t),Z(fw[2],-.35,t)],low:x?.tall?.024*(1-t):0}}if(e<4.2){let t=rw(e),n=ib(Q(e,[3.165,3.262])),r=ib(Q(e,[3.872,3.955])),i=n*(1-r);u9(t,u);let a=t9+u.x,o=u.y,s=u.z;return r>0?(f9.getPointAt(ow(e),u),u.x+=t9):u7.getPointAt(.5+.5*aw(e),u),{p:[Z(u.x,a,i),Z(u.y+.1,o,i)+(r>0?.5*Math.sin(r*Math.PI):0),Z(u.z,s,i)],size:Z(1,(e=>1.12+.16*$(Q(e,[.6,.68]))*(1-$(Q(e,[.8,.88]))))(t),i)}}return e<6?{p:[aS.x,aS.y,aS.z]}:{p:[0,fe(v)+.5,0]}},glass(t,n,r,i,a){let o={x:n.x,y:n.y,r:n.r,glass:1,mag:1.34,own:!0,rim:.078,hoops:null},s=a.W+a.H,c=iw(t);if(c){let e=nt.rest(t),r=i(...e.p);n={...n,r:n.base*(e.size??1),x:r[0],y:r[1]},o.own=!1,o.still=!0,Object.assign(o,{x:n.x,y:n.y,r:n.r})}if(t>2.93&&t<5&&x?.panels){let e=a.H-Z(Z(16,x.panels.hardware,$(Q(t,[3.12,3.2]))),Z(16,x.panels.yard,$(Q(t,[4.03,4.1]))),Q(t,[3.91,3.93]))-10,r=c?$(Q(t,[3.14,3.22]))*(1-$(Q(t,[3.9,3.96]))):0,s=r?Math.min(e,i(nt.rest(t).p[0],(d9.cap+d9.lift)*1.24,d9.z+.22)[1]-5):e,l=Z(e,s,r),u=l-x.top,d=Math.min(n.r,u/2.24),f=d*1.09;n={...n,r:d,x:rb(n.x,f,a.W-f),y:rb(n.y,x.top+f,l-f)},Object.assign(o,{x:n.x,y:n.y,r:d})}if(o.grip=t<1?1-$(Q(t,[.03,.13])):t>=6?1-$(Q(t,[6.08,6.2])):0,t<3){let c=Q(t,[0,.3]),l=Z(c,ib(c),c),u=t<1?i(...nt.rest(t).p):null;if(o.mag=u?Math.exp(Math.log(Z(Z(3.15,1.5,$(Q(Math.hypot(n.x-u[0],n.y-u[1])/n.base,[.45,1.7]))),3.15,l))*(1-Q(t,[.02,.62])))*(1-.2*(1-(nt.film?.focus??1))):1,t>0&&t<.64&&(o.hoops=mw),l>0){let e=r.d-2.9,n=e<.35,i=o.r*(1+2.6*t),c=n?s*4:Math.max(i,me(r,a,1.55,e)),d=ib(Q(t,[.14,.46]));o.x=Z(o.x,Z(u?u[0]:0,(.5+r.sx)*a.W,d),l),o.y=Z(o.y,Z(u?u[1]:0,(.5+r.sy)*a.H,d),l),o.r=Math.exp(Z(Math.log(Math.max(1,i)),Math.log(c),l)),o.glass=1-$(Q(o.r,[s*.55,s*1.1])),o.own=t<.05,(n||t>1)&&(o.r=s*4,o.glass=0)}if(o.hoops){let n=(.5+r.sx)*a.W,i=(.5+r.sy)*a.H,c=Math.hypot(a.W,a.H)*.62,l=Math.min(1,t/.008);mw.forEach((r,a)=>{let u=Math.exp(r.go*t),d=o.r*(1+o.rim*r.at)*u,f=o.x+(o.x-n)*(u-1)*.26,p=o.y+(o.y-i)*(u-1)*.26,m=$(Q(d,[c*.42,c*1.05]));e.u.hoopA.value[a].set(f,p,d,d*r.wide*(1+m*.35)),e.u.hoopB.value[a].set(t*r.turn,o.r<s&&d<c*1.35?l:0,m*m*11,2+o.r*(u-1)*.2)})}}if(!o.hoops)for(let t of e.u.hoopB.value)t.y=0;let l=(e,t,n,r)=>{o.r=Math.exp(Z(Math.log(s*1.25),Math.log(Math.max(1,t)),e)),o.x=Z(a.W/2,n,e),o.y=Z(a.H/2,r,e),o.mag=Z(1,o.mag,$(Q(e,[.5,1]))),o.glass=$(Q(e,[0,.4])),o.own=e>.98&&o.own};if(t>=2.93&&t<3.2&&l(ib(Q(t,[2.99,3.17])),n.r,n.x,n.y),t>4.05&&t<5&&l(t<4.5?1-ib(Q(t,[4.07,4.19])):0,n.r,n.x,n.y),t>=4.94&&t<6){let e=i(aS.x,aS.y,aS.z),n=me(r,a,aS.r,r.d),c=ib(Q(t,[4.945,cS(.02)])),u=ib(Q(t,dS));o.mag=1,o.own=!1,o.rim=fb(a.W,a.H)?.06:.07,l(c,n,e[0],e[1]),u>0&&(o.r=Math.exp(Z(Math.log(o.r),Math.log(s*1.1),u)),o.x=Z(o.x,a.W/2,u),o.y=Z(o.y,a.H/2,u),o.glass=1-$(Q(u,[.7,1])))}if(t>=6){let s=i(...sC),c=ib(Q(t,[6.12,6.76])),l=me(r,a,cC,r.d);o.own=c<.02,o.x=Z(n.x,s[0],c),o.y=Z(n.y,s[1],c),o.r=Math.exp(Z(Math.log(Math.max(1,n.r)),Math.log(Math.max(.5,l)),c)),o.rim=Z(.078,.16,c),o.mag=Z(1.34,1,c),c>.995&&(o.r=0),o.all=e.u.flood.value>.001;let u=this.turned||0;if(u>.004&&c>.995){let t=ib(Q(u,[.05,.97])),n=ib(Q(u,[.16,.97])),c=i(...mC.at);o.r=Math.exp(Z(Math.log(l),Math.log(me(r,a,mC.r,r.d)),n)),o.x=Z(s[0],c[0],t),o.y=Z(s[1],c[1],t),o.rim=Z(.16,.078,n),o.mag=1,o.glass=$(Q(u,[.1,.5])),o.grip=$(Q(u,[.55,.95]));let d=Q(u,[.8,1]);e.u.glint.value.set(Z(-2.7,.4,d),Math.sin(d*Math.PI)**2)}else e.u.glint.value.y=0;let d=i(-1.72,o7[3].y+o7[3].lift*v+.26,.8),f=ib(Q(t,[6.21,6.37]));e.u.spark.value.set(Z(Z(o.x,d[0],o.mag),o.x,f),Z(Z(o.y,d[1],o.mag),o.y,f),Math.min(o.r*.42,me(r,a,.11,r.d)),$(Q(t,[6.19,6.24]))*(1-$(Q(t,[6.5,6.56]))))}else e.u.spark.value.w=0;return o},optics(t,n,r,i=1){let a=t>.7&&t<2.02,o=e.shared.night.value;return{focus:n.d*Z(.72,1,i),shade:t<2.02?1-o:1,aoR:a?.16:t>5&&t<6?.2:.3,glow:Z(t>=6?.55:a?.26:.16,.58,o)}},update(r){let{S:i,dt:a,moving:l,pen:u,c:p,q:j}=r;h=i,_+=a,nt.clock=_;for(let e of _e)e!==`mark`&&pe(e,et(e,i)===0);pe(`mark`,i>=6);{let e=i>=6,t=e?Z(.3,1.12,$(Q(i,[6.06,6.34]))):Z(.3,1,$(Q(i,[1.54,1.94]))),r=$(e?Q(i,[6.08,6.3]):Q(i,[.06,.42])),a=e?Q(i,[6.27,6.56]):0;(t!==v||r!==y||a!==b)&&(v=t,y=r,b=a,n()),k=e?Q(i,[6.24,6.77]):0}if(S?.playing&&(S.s+=a,S.s>=gx[S.kind].total&&(S.s=gx[S.kind].total,S.playing=!1,S.done=!0)),r5(S?.kind??`task`,S?S.s:(_+4)%gx.task.total,C),r5(`task`,9.6,w),S){let e=`${S.kind}:${C.step}:${S.playing}:${Math.round(S.s*8)}:${P.join(``)}`;e!==T&&(T=e,t({type:`task`,kind:S.kind,s:S.s,total:gx[S.kind].total,step:C.step,text:i5(gx[S.kind].says[C.step][1],P),phase:C.phase,marks:gx[S.kind].phase,playing:S.playing,done:!!S.done}))}if(i>.7&&i<2.05){let e=C.A.on?C.A.p:[0,.5,-.4],t=C.work.findIndex(e=>e>.5),n=t>=0?sx[t].x:e[0],r=C.phase<3?sx[ux[C.phase]].x:0;N+=(rb((n+r)*.08,-.13,.13)-N)*(1-Math.exp(-a*1.5))}if(i>.25&&i<2.1||!ce.line){let t=S?.kind??`task`,n=S?S.s:(_+4)%gx.task.total;ce.update(t,C,P),e.shared.bar.value.set(n/gx[t].total,C.tint===2?3:C.phase===3?2:P[C.phase])}let F=i>.62&&i<2.02;if(i<2.94||i>=6){let t=F?$(Q(i,[1.58,1.98])):0;e.light(0,F?Z(fe(v)+.3,2.4,t):i>=6.2?3.2:2.4,0,F?Z(2.9,5.2,t):i>=6.2?6.4:5.2)}else e.light(...lw(i));{let t=e.u,n=Math.max(j.H,j.W*.5),a=i<2.98?[0,0,2.42,1.7,(1-$(Q(i,[2.95,3.03])))*(nt.film?.rise?nt.film.rise(0).h*(1-nt.film.hover*1.5):1)]:i<3.97?[13.62,0,4.5,1.36,$(Q(i,[3,3.1]))]:i<4.93?[28.52,.1,4.16,1.66,$(Q(i,[3.98,4.1]))]:i<5.999?[aS.x,0,.9,.6,.7]:[0,0,1,1,0];e.stand(...a);let o=r.project(p.x,0,p.z),s=me(p,j,i<3||i>=6?4.2:6.2,p.d);t.pool.value.set(o[0],Math.min(o[1],j.H*3),s,Math.max(s*.16,s*Math.sin(Math.max(.1,p.pitch)))),t.studio.value=1+.42*$(Q(i,[4,4.16]))*(1-$(Q(i,[4.86,4.95]))),t.halo.value.set((.5+p.sx)*j.W,(.46+p.sy)*j.H,n*.72)}{let e=j.H-(x?.panels?.crew??0),t=Math.min(r.project(0,fe(v)-.5,1.4)[1],r.project(-2,fe(v)-.5,1.4)[1],r.project(2,fe(v)-.5,1.4)[1]),n=Math.max(r.project(-2.2,fe(v)-.08,1.5)[1],r.project(2.2,fe(v)-.08,1.5)[1]);f.hide(`floors`,r.cover&&i>1&&i<1.9&&t>e),f.hide(`office`,r.cover&&i>2.1&&i<2.93&&n<-10||i>=2.93&&i<3.3)}let I=C;for(let e=0;e<5;e++)o[e]=.12+I.work[e]*.88;o[5]=.4,o[6]=1,o[7]=.95;for(let e=0;e<6;e++)o[8+e]=I.lamps[e]?1:.1;o[14]=Math.sin(_*7)>.1?.9:.15,o[15]=Math.sin(_*4.3+1)>-.2?.9:.2,o[16]=.85,o[17]=.5+.4*Math.sin(_*5),o[18]=.9,o[19]=i>2.9&&i<3.3?1.1:Math.sin(_*3)>0?.9:.3;let ue=I.A,de=ue.on&&ue.p[1]>.49&&ue.p[1]<.51;s[0].set(ue.on&&ue.p[1]>.53?1-(ue.p[1]-.52)/1.38:-9,1,0,0),s[1].set((I.cart[0]%ix+ix)%ix/ix,de?1.2:0,0,0);{let t=d7(_);for(let n=0;n<2;n++)e.tints[9+n].set(1,.56,.12,t.leg>n||t.leg===2?.55:.3),s[9+n].set(t.leg===n?t.u:-9,1.5,0,0);let n=t.leg===2?t.u:0;o[61]=t.leg===0?1-.6*t.u:.4,o[62]=t.leg===0?.06:t.leg===1?1-.55*t.u:.4,o[63]=1.5,o[64]=t.leg===2?1.25-.7*n:.06}s[8].set(-9,0,0,0),s[12].set(-9,0,0,0);{let t=i>r7[0]&&i<r7[1],n=i>=n7[3]-.004&&i<6;z+=((re&&i<n7[0]?1:0)-z)*(1-Math.exp(-a*11)),B=i>=n7[0]||ne?1:Math.max(0,B-a*9);let c=a7(i,fe(v),o7[3].y+o7[3].lift*v,fb(j.W,j.H),ae);c.v=!t||n?0:Math.max(B,z*(.42+.1*Math.sin(_*9))),o[66]=1.35*Math.min(1,c.v*1.2);let l=n||i<.7||i>=6?1:0;(V+=(l-V)*(1-Math.exp(-a*(l?4.2:2.6))))<.002&&(V=0),H+=a*V,ie=n?ie+a:0,o[65]=n?1.15+1.3*Math.exp(-ie*2.4):i>=6&&i<6.21?1.15:.03,s[12].set(n&&ie<1.5?ie/1.15:-9,1.5,0,0),e.tints[12].set(.74,.86,1,0),e.tints[24].set(.74,.86,1,0),s[24].set(c.v>.02&&c.b<=0?c.a:c.b>0&&c.b<.5?1+c.b*1.6:-9,c.v*1.05,0,0);let u=n?.9*Math.exp(-ie*3)+.16:0,d=(c.v+u)/Z(.055,.3,e.shared.night.value);if(t?e.shared.orb.value[2].set(c.x,c.y+.02,c.z+(n?.1:0),.085*d):e.shared.orb.value[2].w=0,i>.9&&i<1.4){let e=r.project(c.x,c.y,c.z),t=r.project(c.x,c.y+.036,c.z);nt.beadAt=[e[0],e[1],Math.max(3,e[1]-t[1])]}else nt.beadAt=null}{let t=i<.78?1-$(Q(i,[.56,.74])):0;if(t>0){se+=a;let n=se/7.2,r=n-Math.round(n),i=$(Q(r,[.075,.15]))*(1-$(Q(r,[.34,.42])));oe.u=pw+ix*(n-.78*Math.sin(n*Math.PI*2)/(Math.PI*2)),oe.v=t*(nt.film?nt.film.wake:1),oe.p=r;let s=ax(oe.u);oe.at.set(s.x,.49,s.z),oe.follow=.92*$(Q(r,[-.24,-.14]))*(1-$(Q(r,[.06,.11])))*t,oe.up=i*t,oe.wave=$(Q(r,[.17,.22]))*(1-$(Q(r,[.31,.36])))*t,oe.eye.set(Math.sin(p.yaw),Math.tan(p.pitch)*1.1,Math.cos(p.yaw)),o[67]=1.5*oe.v,o[68]=.8*oe.v,e.shared.orbC.value[2].setRGB(...h4[0]),e.shared.orb.value[2].set(s.x,fe(v)+.55,s.z+.03,.3*oe.v),nt.cue=oe;let c=Q(r,[-.13,.05]);e.u.glint.value.set(Z(-3,-.25,c),Math.sin(c*Math.PI)**2)}else nt.cue&&(nt.cue=null,e.shared.orbC.value[2].setRGB(...h4[2])),e.u.glint.value.y=0}if(i<2.4||i>=6){let t=fb(j.W,j.H)?f.office.HOME.tall:f.office.HOME.wide,n=1-Math.exp(-a*7);for(let r=0;r<2;r++){let s=I.phase<3&&P[I.phase]===r?.75:.12;for(let e of I.sig)[e.from.role,e.to.role].some(e=>e!==void 0&&P[e]===r)&&(s=1);s=Math.max(s,I.cheer),ee[r]+=(s-ee[r])*n,te[r]+=a*(.35+2.3*ee[r]),o[52+r]=ee[r],e.shared.orb.value[r].set(t[r][0],t[r][1]+fe(v),t[r][2]+.12,i<2.1?(.35+.75*ee[r])*(i<.4?Z(1.9,1,$(Q(i,[.14,.4])))*(i<.2?e.shared.night.value:1):1):0)}o[54]=1,o[55]=.8,o[56]=.62,o[60]=.16+.55*(I.phase===1);for(let e=0;e<3;e++)o[57+e]=I.phase===e?.34:I.phase===3?.26:.14;for(let[t,n,r]of uw){let a=P[r===3?1:r]===n,o=r===3?I.phase===1:I.phase===r;e.tints[t].set(...h4[n],Z(.92,.02,$(Q(i,[1.18,1.38])))),s[t].set(-9,0,a&&o?2.2:0,a?.55:-1)}e.tints[18].set(.5,.55,.6,.8),s[18].set(-9,0,0,P.some(e=>e!==P[0])?0:-1);for(let t of I.sig){let n=f.office.path(t,P,fb(j.W,j.H)?`tall`:`wide`);n&&(s[n.ch].set(n.back?1-t.k:t.k,(n.back?-1.4:1.4)*t.fade,0,0),t.tone?e.tints[n.ch].set(...dw,n.ch===18?1:Z(1,.02,$(Q(i,[1.18,1.38])))):n.ch===18&&e.tints[18].set(...h4[n.hue],1))}}if(nt.film){let t=nt.film,n=e.shared.orb.value;o[52]*=t.amber,o[53]*=t.cyan,n[0].w*=t.amber,n[1].w*=t.cyan;for(let e=0;e<20;e++)o[e]*=t.wake;for(let e=54;e<61;e++)o[e]*=t.wake}{let t=tt(r);e.u.deskMid.value.set(...t)}let he=rw(i),rt=$(Q(he,[.665,.765]));if(D+=a*rt*24,nt.apart=1-ib(Q(he,[.575,.675])),o[20]=rt,o[21]=he>.945?1.2:.06,o[22]=.4+.4*Math.sin(_*2),o[23]=he>.39&&he<.49?1.4:.08,o[24]=1.1,o[25]=he>.6?1:.08,o[26]=he>.62&&Math.sin(_*16)>0?1:.1,o[27]=i>3.87?1.1:rt*(Math.sin(D*2)>0?1.2:.2),s[13].set((he-.08)/.48,1.3,0,0),s[14].set(he>.56&&he<.64?.5:-9,0,he>.56&&he<.8?2.2:0,2.6),s[15].set(Q(he,[.79,.935]),he>.78?1.2:0,0,0),m.yard?.on){for(let e=a;e>.001;e-=.05)le.update(Math.min(e,.05));{let e=1-Math.exp(-a*9),t=_%3.6/3.6,n=L?0:Math.max(0,Math.sin(rb(t/.34)*Math.PI*2))*.11;le.nodes.forEach((t,r)=>{t.lean=(t.lean||0)+((t.on?O===r?.15:r===R?n:0:0)-(t.lean||0))*e}),le.nodes[R].on&&!le.nodes.every(e=>e.on)&&(R=le.nodes.findIndex(e=>!e.on))}o[28]=le.crane.job?1.2:.12,o[29]=.8;for(let e=30;e<42;e++)o[e]=.05;for(let e of le.pods)e.node>=0&&e.state!==`move`&&e.state!==`wait`&&(o[30+e.node*3+e.slot]=e.state===`ready`?.42+e.flash*.75:e.state===`boot`?Math.sin(_*20)>0?.5:.1:e.state===`lost`?-(.55+.45*Math.sin(_*9)):.04);for(let t=0;t<4;t++)e.tints[20+t].set(.1,.75,1,0),o[48+t]=le.nodes[t].on?.42+7*(le.nodes[t].lean||0):-(1+.5*Math.sin(_*9)),o[42+t]=le.ship>.05+t*.075?1.1:.08,s[20+t].set(-9,0,le.nodes[t].on?1.6+3.2/le.nodes.filter(e=>e.on).length:0,1.1);(!le.nodes.every(e=>e.on)||le.crane.job||le.ship>=0)&&(A=1.2),A-=a,!r.cover&&A>0&&n()}if(m.mark?.on){if(i<6.7?g=!1:i>6.757&&!g&&(g=!0,d.strum(1,-9,.05)),i>6.7){if(j.px>=0&&!(this.turned>.25)){let e=this.strum(r);if(e!==null){let t=Math.max(1,e[2]),n=rb((j.px-(this.lx??j.px)+.4*(j.py-(this.ly??j.py)))/t/Math.max(a,.004),-2.4,2.4);Math.abs(n)>.015&&d.strum(e[0],n*5.6*(a*60),.036),M+=(e[1]-M)*(1-Math.exp(-a*14))}this.lx=j.px,this.ly=j.py}else this.lx=this.ly=void 0;d.update(a)}else d.calm();nt.twist=d.rest(),nt.twist&&n();let t=$(Q(i,[6.33,6.66]))*1.04;e.u.flood.value=t,e.u.night.value=$(Q(i,[6.34,6.46]));let o=r.project(...sC);e.u.dot4.value.set(o[0],o[1],1,$(Q(i,[6.41,6.54]))*(1-$(Q(this.turned||0,[.1,.48])))),e.shared.turn.value=this.turned||0}else e.u.flood.value=0,e.u.night.value=0,e.u.dot4.value.w=0;nt.loading=u>=9&&(function(t,n,r){let i=e.tile[0]>768&&x?.tall===!1,a=!1;for(let o in m){let s=et(o,t),l=m[o];ge[o]=s>1.25&&!i?(ge[o]||0)+n:0,!a&&s>0&&(s<.95||i&&!r&&!c.length)&&l.meshes.some(e=>!e.userData.up)&&(a=e.warm(l)),ge[o]>4&&!r&&(e.release(l),ge[o]=0)}return a}(i,a,l)||c.length>0),!l&&u>=9&&c.length&&(E+=a)>(r.still?.1:1.6)&&(E=0,c.shift()())},strum({q:e,project:t}){let n=t(-3.35,aC.y,0)[0],r=t(3,aC.y,0)[0],i=t(0,aC.y+1.9,0)[1],a=t(0,aC.y-1.9,0)[1];if(e.py<i||e.py>a)return null;let o=(e.px-n)/(r-n);return o>-.05&&o<1.05?[rb(o),Z(aC.y+1.9,aC.y-1.9,(e.py-i)/(a-i)),r-n]:null},shadowOnly(){e.drawLive(4,4,3,{focus:1})},left(e){return h>.02?0:Math.min(...[[-3.3,.05,1],[-3.3,.05,-1],[-2.4,0,1.7],[-2.3,.05,3.4],[-.6,.05,5]].map(t=>e(...t)[0]))-120},pose(e,t){let n=t.S,a=t.pen>=9?9:1-(1-rb((t.pen??9)/1.12))**3,o=e?_:3.4;if(m.machine.on){let s={t:o,live:e,moment:e?C:w,open:v,lid:y,gone:b,bare:e?1-$(Q(n,[.14,.4])):0,go:aw(n),task:!0,crew:P,brain:ee,turn:te,tall:fb(t.q?.W??2,t.q?.H??1),now:e?(Date.now()/1e3-(/* @__PURE__ */ new Date()).getTimezoneOffset()*60)%86400:36600,fan:0};if(t.first&&(r5(`task`,9.6,C),r5(`task`,9.6,w)),nt.film?.rise&&(s.rise=nt.film.rise,s.hover=nt.film.hover,s.bead=nt.film.bead),e&&(s.play=H,s.pilot=ae,s.cue=nt.cue),i===`assembly`&&(t.pen??9)<9?s.drop=e=>9*(1-ob(rb((t.pen/1.12-e*.13)/.34))):a<1.05&&!e&&(s.drop=e=>.15*(1-ob(rb((a*.92-(.06+e*.13)+.06)/.15)))),e&&t.lens){let e=t.cover,i=e?t.q.px:t.lens.x,a=e?t.q.py:t.lens.y;if(i>=0&&n<2){let n=t.ray(i,a),o=fe(v),c=l.set(Math.sin(t.c.yaw),0,Math.cos(t.c.yaw)),u=(c.z*-.2-(n.o.x*c.x+n.o.z*c.z))/(n.d.x*c.x+n.d.z*c.z);s.gaze=new I(n.o.x+n.d.x*u+c.x*.55,n.o.y+n.d.y*u-o,n.o.z+n.d.z*u+c.z*.55),!e&&r.s.by===`self`&&!r.touched&&s.gaze.addScaledVector(c,1.2),s.near=rb(1.6-Math.hypot(s.gaze.x-.36,s.gaze.y-.55)/.35)}}f.pose(s)}{let e={t:o,S:n,open:v,go1:aw(n),go2:ow(n),go3:sw(n),tall:fb(t.q?.W??2,t.q?.H??1)};for(let t of[`within`,`toBench`,`toYard`,`toLab`])m[t]?.on&&m[t].pose(e)}m.hardware?.on&&m.hardware.pose({t:o,test:rw(n),go:ow(n),apart:nt.apart??1,spin:e?D:0}),m.yard?.on&&m.yard.pose({t:o,go:sw(n)}),m.door?.on&&m.door.pose({t:o}),m.mark?.on&&m.mark.pose({t:o,live:e,hand:M,fold:k,turn:this.turned||0,dark:$(Q(n,[6.4,6.6]))})},sheet(t){let{S:n,q:r,setWord:i,project:a,pen:o}=t,s=fb(r.W,r.H);if(!x)return;let c=n<3.6?[9,Q(n,[3.06,3.27])]:n<4.5?[23.299999999999997,Q(n,[4,4.17])]:n<6?[37.3,Q(n,[4.93,5])]:[1e6,1];e.pen2.set(c[0],c[1]>=1?9:c[1]*1.25);let l=n>=6?1:ib(Q(n,[.035,.2])),u=ib(rb(l*1.15)),d=ib(rb(l*1.15-.15));for(let t=0;t<2;t++){let r=x.hero[t],a=x.brand,o=a.parts[t],s=o.w/(e.words[t].userData.box.width*a.cap/686);i(t,Z(r.x,o.x,u),Z(r.y,a.y,t?d:u),Z(r.cap,a.cap,u),n>.206?0:1,0,Z(1,s,u))}if(t.dbg?.bare){e.words.forEach(e=>{e.visible=!1}),e.guides([]);return}let f=[],p=(o>=9?1:$(Q(o,[0,.35])))*(n<1?1-$(Q(n,[.05,.3])):n>=6?1-$(Q(n,[6.05,6.2])):0);if(p>0){if(t.flat)for(let e of[1,2,3,4]){let t=o7[e].y+o7[e].lift*v;f.push([[-2,t,1.3],[2,t,1.3],1,p*.7],[[2,t,1.3],[2,t,-1.3],1,p*.7],[[2,t,-1.3],[-2,t,-1.3],1,p*.7],[[-2,t,-1.3],[-2,t,1.3],1,p*.7])}for(let[e,t]of[[[-2.56,0,1.84],[2.56,0,1.84]],[[2.56,0,1.84],[2.56,0,-1.84]],[[2.56,0,-1.84],[-2.56,0,-1.84]],[[-2.56,0,-1.84],[-2.56,0,1.84]]])f.push([e,t,1,p]);for(let e of[-1,1])for(let t of[-1,1])f.push([[e*c7[0],n<1?.1:3.05,t*c7[1]],[e*c7[0],o7[5].y+o7[5].lift*v+1.7+y*5.4,t*c7[1]],0,p]);f.push([[-2.4,0,1.68],[-2.4,0,2.62],1,p],[[2.4,0,1.68],[2.4,0,2.62],1,p],[[-2.4,0,2.5],[2.4,0,2.5],1,p]);let e=a(0,0,2.5);i(2,e[0]-10,e[1]-6,8.5,s?0:$(Q(p,[.6,1])),1)}else i(2,0,0,1,0);if(n>3.2&&n<4&&nt.apart>.02){let e=$(Q(n,[3.36,3.5]))*nt.apart;for(let[t,n]of[[0,0],[-.7,.7],[.7,.7]])f.push([[16.55+t,.5,n],[16.55+t,t?1.5:3.7,n],0,e])}e.guides(f)},tag(e,t){if(!m.yard?.on||e<4.17||e>4.87)return null;let n=le.nodes[R];if(n.on&&(le.rolling||le.call()))return null;let r=m9+h9(R)+rS[0],i=n.out*1.3+(n.lean||0),a=t(r,rS[1],rS[2]+i),o=t(r,rS[1],rS[2]+(n.on?1.3:0));return[a[0],a[1],R,+!!n.on,o[0]-a[0],o[1]-a[1],+(Math.abs(+!n.on-n.out)<.06),...t(r,.24,1.78).slice(0,2)]},call(e,t){let n=m.yard?.on&&e>4.17&&e<4.87?le.call():null;if(!n)return null;let r=t(m9+n.at[0],n.at[1],n.at[2]);return[r[0],r[1],n.id,n.text,n.sub]},after(e){if(m.yard?.on&&e.cover&&e.q.px>=0&&e.q.py<e.q.H-(x?.panels?.yard??0)){let n=e.ray(e.q.px,e.q.py),r=m.yard.pick(n.o,n.d);r!==O&&(O=r,t({type:`hot`,n:r}))}else O!==-1&&(O=-1,t({type:`hot`,n:-1}));let n=m.hardware?.on?i9.findIndex(([t,n])=>rw(e.S)>=t&&rw(e.S)<n):-1;n>=0&&n!==nt.step&&(nt.step=n,t({type:`step`,n}))},pull(e,t){L=!0;let n=le.nodes[e].on;le.toggle(e,t),n!==le.nodes[e].on&&n&&(R=e)},command(e){switch(e.type){case`bead`:e.on!==void 0&&(ne=e.on),e.nod!==void 0&&(re=e.nod);break;case`crew`:P=e.crew,T=``;break;case`task`:P=e.crew??P,T=``,S={kind:e.kind,s:0,playing:!0};break;case`scrub`:S&&(S.s=e.s,S.playing=!1,S.done=!1);break;case`play`:S&&((S.done||S.s>=gx[S.kind].total-.05)&&(S.s=0),S.playing=e.on,S.done=!1);break;case`tap`:{let t=e.env.ray(e.x,e.y),n=m.yard?.on?m.yard.pick(t.o,t.d):-1;n>=0&&this.pull(n);break}case`server`:this.pull(e.n,e.on);break;case`ship`:le.release();break;case`side`:nt.side=e.v,e.calm!==void 0&&d.calm(e.calm);break;case`strum`:d.strum(e.x,e.v,.04)}},quiet:/* @__PURE__ */ new Set([`bead`,`side`,`strum`,`scrub`,`play`,`task`,`crew`]),debug(e){if(e?.crew&&(P=e.crew),e?.task&&(S={kind:e.task[0],s:e.task[1],playing:!1}),e?.clock&&(_=e.clock),e?.tick)for(let t=0;t<e.tick*60;t++)le.update(1/60)},stats:()=>({bones:p3.count,letters:m.mark?.blades?.length,parts:e.worlds.reduce((e,t)=>e+t.parts.length,0),modelled:e.worlds.reduce((e,t)=>e+t.triangles,0),worlds:e.worlds.filter(e=>e.on).map(e=>e.id),built:e.worlds.length})};return nt}const gw=()=>{let e=new _3(`seed`);return e.root.put(n6(1,1,1),`steel`).put(n6(1,1,1),`glass`),e.flow([[0,0,0],[1,0,0],[2,1,0]],0),e.on=!0,e};async function _w(e,{tier:t,quick:n=!1,opening:r=`pen`},i){let l=0,u=!1,d=0,f=!1,m=performance.now(),h={},g=e=>{h[e]=Math.round(performance.now()-m)},_=(e,t)=>{u||(u=!0,cancelAnimationFrame(d),f=!1,i({type:`fail`,why:e,stack:t}))};e.addEventListener(`webglcontextlost`,e=>{e.preventDefault?.(),_(`context lost`)}),g(`start`);let v=function(e,t,n){let r=new u4({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1,depth:!1});if(r.debug.onShaderError=n,!r.capabilities.isWebGL2||!(r.extensions.has(`EXT_color_buffer_float`)||r.extensions.has(`EXT_color_buffer_half_float`)))throw r.dispose(),Error(`float targets missing`);try{_6(t,r.getContext())}catch(e){throw r.dispose(),e}r.autoClear=!1,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.shadowMap.autoUpdate=!1,r.setPixelRatio(1),r.info.autoReset=!1;let i=new dm,l=new dm,u=new fm(-1,1,1,-1,0,1),d={glslVersion:`300 es`},f=new er,m=Array.from({length:32},()=>new de),h=new fs(new Uint8Array([20,24,40,255]),1,1);h.needsUpdate=!0;let g=Array.from({length:32},()=>new de(.62,.88,.18,0)),_={bones:{value:function(){let e=new fs(p3.data,1024,8,c,o);return e.needsUpdate=!0,p3.texture=e,e}()},ch:{value:/* @__PURE__ */ new Float32Array(72)},time:{value:0},mode:{value:0},night:{value:0},orb:{value:[new de,new de,new de]},tints:g,pulse:{value:m},glow:{value:0},picture:{value:h},picMix:{value:.92},film:{value:h},filmAt:{value:-1},filmMix:{value:0},board:{value:h},bar:{value:new P},turn:{value:0},turnPic:{value:h},turnOn:{value:0}},v=function(e,t){let n=[],r=[];for(let[e,t,i,a,o,s]of Object.values(f4)){let c=new gn(e);n.push(new de(c.r,c.g,c.b,t)),r.push(new de(i,a,o,s))}let i=(e,i)=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uBones:t.bones,uA:{value:n},uB:{value:r},uCh:t.ch,uTime:t.time,uNight:t.night,uOrb:t.orb,uOrbC:t.orbC??={value:h4.map(e=>new gn(...e))},uPic:t.picture,uPicMix:t.picMix,uFilm:t.film,uFilmAt:t.filmAt,uFilmMix:t.filmMix,uBoard:t.board,uBar:t.bar,uTurn:t.turn,uTurnPic:t.turnPic,uTurnOn:t.turnOn}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${g4}
attribute vec4 aPart; attribute vec3 aUv; uniform vec4 uA[${m4}], uB[${m4}]; varying vec3 vO, vUvo, vLn, vWp, vWn; flat varying vec4 vA, vB; flat varying vec2 vK; flat varying float vId, vHeat;`).replace(`#include <beginnormal_vertex>`,`mat4 bone = boneAt(aPart.y); vHeat = bone[0][3]; vec3 objectNormal = normalize(boneNormal(bone, normal.xyz));`).replace(`#include <begin_vertex>`,`vec3 transformed = (boneAt(aPart.y) * vec4(position, 1.)).xyz; int sf = int(aPart.w + .5); vA = uA[sf]; vB = uB[sf]; vO = position; vLn = normal.xyz; vWp = transformed; vWn = normalize(boneNormal(boneAt(aPart.y), normal.xyz)); vUvo = aUv; vK = floor(aUv.xy * .5); vId = aPart.x;`),i&&(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO, vUvo, vLn, vWp, vWn; flat varying vec4 vA, vB; flat varying vec2 vK; flat varying float vId, vHeat; uniform float uCh[72], uTime, uPicMix, uFilmAt, uFilmMix, uNight; uniform vec4 uOrb[3]; uniform vec3 uOrbC[3]; uniform sampler2D uPic, uFilm, uBoard, uTurnPic; uniform vec2 uBar; uniform float uTurn, uTurnOn;
float h11(float p) { p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); } float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n21(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + 1.), f.x), f.y); }
// Grain finer than a pixel is left out: it would only crawl.
float calm(float v, vec2 g) { vec2 w = fwidth(g); return mix(v, .5, smoothstep(.45, 1.3, max(w.x, w.y))); }
float bx(vec2 p, vec2 a, vec2 b) { vec2 w = fwidth(p) * .75 + 1e-5, q = smoothstep(a - w, a + w, p) * (1. - smoothstep(b - w, b + w, p)); return q.x * q.y; }
// Screens draw themselves: 0 terminal, 1 editor, 2 board of cards, 3 chart, 4 progress, 5 instrument, 6 eyes.
vec3 screenAt(int type, vec2 p, float act, float seed) {
  vec3 bg = vec3(.022, .036, .13), ink = vec3(.62, .75, 1.), warm = vec3(1., .80, .48), c = bg; float t = uTime;
  if (type == 0) { float rows = 9., s = floor(t * (.6 + act * 5.)), y = (1. - p.y) * rows, r = floor(y), k = h11(r + s + seed * 7.), len = .18 + .62 * k, cur = step(rows - 1.5, r) * fract(t * (.6 + act * 5.)); len = mix(len, len * cur, step(rows - 1.5, r)); c += bx(vec2(p.x, fract(y)), vec2(.07 + .06 * step(.6, h11(r + s + 3.)), .32), vec2(.07 + len, .66)) * mix(ink, k > .8 ? warm : ink * .6, .5) * (.35 + act * .8); }
  else if (type == 1) { float rows = 11., y = (1. - p.y) * rows, r = floor(y), k = h11(r * 1.7 + seed), ind = .05 * floor(h11(r * 3.1 + seed) * 4.), typed = mod(t * 1.4 + seed, rows * 1.3); float shown = act > .05 ? clamp((typed - r) * 1.4, 0., 1.) : 1.; float a = bx(vec2(p.x, fract(y)), vec2(.14 + ind, .30), vec2(.14 + ind + .22 * k * shown + .02, .68)), b = bx(vec2(p.x, fract(y)), vec2(.40 + ind + .1 * k, .30), vec2(.40 + ind + .1 * k + .32 * h11(r + seed * 2.) * shown, .68)); c += a * vec3(.36, .52, 1.) * (.5 + act) + b * vec3(.86, .86, .80) * (.35 + act * .6); c += bx(vec2(p.x, fract(y)), vec2(.05, .36), vec2(.075, .62)) * .10; }
  else if (type == 2) { float col = floor(p.x * 4.), x = fract(p.x * 4.), y = (1. - p.y) * 5., r = floor(y); float on = step(r, 1. + floor(3. * h11(col + seed))) * step(.5, r); c = vec3(.030, .05, .17); c += bx(vec2(x, fract(y)), vec2(.1, .14), vec2(.9, .86)) * on * mix(vec3(.18, .30, .86), vec3(.92, .88, .78), step(.72, h11(col * 5. + r + seed))) * .8; }
  else if (type == 3) { float x = p.x * 14., i = floor(x), v = .18 + .62 * n21(vec2(i * .6 + floor(t * (1. + act * 5.)) * .6 + seed, seed)); c += bx(vec2(fract(x), p.y), vec2(.18, .12), vec2(.82, .12 + v * .75)) * mix(vec3(.30, .46, 1.), warm, step(12.5, i)) * (.5 + act * .6); c += bx(p, vec2(.03, .10), vec2(.97, .115)) * .5; }
  else if (type == 4) { c += bx(p, vec2(.1, .40), vec2(.9, .60)) * .10 * ink + bx(p, vec2(.12, .43), vec2(.12 + .76 * clamp(act, 0., 1.), .57)) * mix(vec3(.4, .58, 1.), warm, step(.995, act)) * 1.3; vec2 r = vec2(mod(p.x - .1, .22) + .1, p.y); c += bx(r, vec2(.1, .74), vec2(.26, .80)) * step(p.x, .74) * .3 * ink; }
  else if (type == 5) { vec2 g = fract(p * vec2(10., 6.)); c += (step(.965, g.x) + step(.955, g.y)) * .035; float y = .22 + .52 * act * (1. - exp(-p.x * 5.)) * (1. + .10 * sin(p.x * 34. - t * 6.) * exp(-p.x * 3.)); c += smoothstep(.030, .012, abs(p.y - y)) * warm * 1.2 + bx(p, vec2(0., .74), vec2(1., .75)) * ink * .35; }
  else { c = vec3(.012, .014, .03); }
  return c;
}`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vA.rgb; int kind = int(vB.w + .5); if (kind == 8) diffuseColor.rgb *= .14 + .44 * h11(vId * 2.9); float vary = h11(vId * .73); diffuseColor.rgb *= .955 + .09 * vary; vec3 aN = abs(vLn); vec2 q = aN.y > max(aN.x, aN.z) ? vO.xz : aN.x > aN.z ? vO.zy : vO.xy; float rough = vA.w;
  if (kind == 1) { vec2 g = (aN.y > .6 ? q : q.yx) * vec2(5., 60.) + vary * 40.; float w = calm(n21(g + n21(q * 7.) * 1.6), g); float l = n21(g * vec2(.35, .22)); diffuseColor.rgb *= .70 + .34 * w * .6 + .34 * l; rough += .14 * (w - .5); }
  else if (kind == 2) { float b = calm(n21(q * vec2(9., 260.)), q * vec2(9., 260.)); rough += .16 * (b - .5) + .05 * n21(q * 6.); diffuseColor.rgb *= .94 + .1 * b; }
  else if (kind == 5) { float b = calm(n21(q * 190.), q * 190.) * .5 + calm(n21(q * 60.), q * 60.) * .5; diffuseColor.rgb *= .86 + .26 * b; }
  else if (kind == 6) { rough += .07 * (n21(q * 22.) - .5); }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(rough, .05, 1.), bare = 1., held = 0.;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vB.x;`).replace(`#include <emissivemap_fragment>`,`if (kind == 3) { vec2 k = vK, p = vUvo.xy - k * 2.; float act = uCh[int(k.y)]; totalEmissiveRadiance = screenAt(int(k.x), p, act, vId) * 1.9; diffuseColor.rgb = vec3(.01); }
  else if (kind == 4) { vec2 k = vK; float v = uCh[int(k.y)]; if (v < 0.) { v = -v; k.x = 2.; } vec3 tint = k.x < .5 ? vec3(1., .80, .50) : k.x < 1.5 ? vec3(.40, .58, 1.) : k.x < 2.5 ? vec3(1., .22, .12) : k.x < 3.5 ? vec3(.24, 1., .36) : k.x < 4.5 ? vec3(.86, .93, 1.) : uOrbC[int(k.x) - 5]; totalEmissiveRadiance = tint * v * 3.4; diffuseColor.rgb = mix(tint, vec3(1.), .45) * .55;
    if (int(k.y) == 54) { vec2 p = vUvo.xy - k * 2., m = (p - vec2(.30, .60)) * vec2(1.586, 1.); float d = length(m), hill = .16 + .05 * sin(p.x * 9. + 1.) + .03 * sin(p.x * 23.); vec2 g = p * vec2(26., 17.), c = floor(g); float block = step(p.y, .10 + .22 * h11(floor(p.x * 9.) * 3.7)), pane = step(.78, h21(c + 4.)) * bx(fract(g), vec2(.25), vec2(.70));
      vec3 sky = mix(vec3(.055, .105, .30), vec3(.010, .020, .085), smoothstep(.1, .95, p.y)) + vec3(.85, .92, 1.) * (smoothstep(.092, .084, d) * 1.15 + exp(-d * 9.) * .16) + vec3(.7, .8, 1.) * step(.955, h21(floor(p * vec2(30., 19.)) + 7.)) * smoothstep(.16, .05, length(fract(p * vec2(30., 19.)) - .5)) * .55 * step(.36, p.y); sky = mix(sky, vec3(.006, .010, .034) + vec3(1., .62, .24) * pane * .85, block);
      vec3 noon = mix(vec3(1.10, 1.12, 1.08), vec3(.52, .76, 1.18), smoothstep(.0, .9, p.y)) * mix(1., .78, block); totalEmissiveRadiance = mix(noon, sky, uNight); diffuseColor.rgb = vec3(.02); } }
  else if (kind == 7) { float ti = floor(vUvo.x * .5); vec2 p = clamp(vec2(vUvo.x - ti * 2., vUvo.y), .002, .998), a = vec2((mod(ti, 4.) + p.x) / 4., 1. - (floor(ti / 4.) + 1. - p.y) / 3.); vec3 pic = texture2D(uPic, a).rgb; if (abs(ti - uFilmAt) < .5) pic = mix(pic, texture2D(uFilm, p).rgb, uFilmMix); totalEmissiveRadiance = pic * uPicMix; diffuseColor.rgb = vec3(.02); }
  // Fins: brushed metal in a dark studio with one tall soft light and three thin ones. The fins at the back stand in shadow and take
  // on the green that lives behind them; the full stop lights its neighbours. A fin that turns finds another light, so a ripple is
  // seen as reflections running along the metal, never as a glow.
  else if (kind == 8) { float near = smoothstep(-1.55, 1.45, vWp.z), turn = (h11(vId * 1.37) - .5) * .07 + (near - .5) * .11; vec3 bn = normalize(vNormal), bv = normalize(vViewPosition); bn = normalize(vec3(bn.x * cos(turn) + bn.z * sin(turn), bn.y, bn.z * cos(turn) - bn.x * sin(turn))); vec3 br = reflect(-bv, bn); float az = atan(br.x, br.z), face = smoothstep(.80, .98, abs(vLn.z)), rise = smoothstep(1.0, 4.7, vWp.y);
    float soft = exp(-pow((az + .16) / .30, 2.)), thin = exp(-pow((az + .27) / .030, 2.)) * .9 + exp(-pow((az - .03) / .022, 2.)) * .55 + exp(-pow((az - .21) / .034, 2.)) * .8, slow = exp(-pow((az - .55 * sin(uTime * .19)) / .05, 2.)), brush = .90 + .20 * h11(vId * 5.1), run = .84 + .32 * smoothstep(-.26, .26, vO.y);
    float rim = smoothstep(.35, .70, abs(vLn.x)) * smoothstep(.95, .80, abs(vLn.x)) * step(0., vLn.z), wall = smoothstep(.84, .98, abs(vLn.x)); vec3 dp = vWp - vec3(3.35, 1.37, 0.); float lit = exp(-dot(dp, dp) * .62) * (1. - smoothstep(.10, .5, uTurn));
    vec3 metal = mix(vec3(.74, .86, .74), vec3(1., .965, .90), near), lime = vec3(.50, .92, .09);
    totalEmissiveRadiance = metal * brush * ((soft * .74 + .06) * run * (.70 + .5 * rise) + thin * (.26 + 2.6 * vHeat) + slow * .30) * face * mix(.13, 1.06, near * near * .6 + near * .4) + vec3(1., 1., .93) * rim * (.16 + .62 * near) * (.6 + .6 * rise) + lime * (wall * (.05 + .62 * (1. - near)) + step(.9, abs(vLn.y)) * .16 * (1. - near) + face * .030 * (1. - near)) + lime * lit * (face * .30 + rim * .8 + wall * .5); diffuseColor.rgb *= .8;
    // The right-hand edge of every blade carries a piece of a picture: the one that lies behind it from the side (worlds/mark.js).
    float eye = uTurn > .001 ? normalize(cameraPosition - vWp).x : 0.; bare = 1. - smoothstep(.84, .985, eye) * uTurnOn;
    if (vUvo.x > -4. && uTurnOn > .5 && uTurn > .001) { float on = smoothstep(.12, .36, eye) * mix(smoothstep(.62, .92, eye), 1., smoothstep(.90, .98, abs(vLn.x))); vec3 pic = texture2D(uTurnPic, clamp(vUvo.xy, 0., 1.), -.6).rgb; float ink = max(pic.r, max(pic.g, pic.b)), out_ = smoothstep(.035, .008, ink); vec3 edge = pic * (.93 + .12 * h11(vId * 3.3)) * 1.12 + out_ * lime * .055 * (1. - smoothstep(.55, .95, eye)); totalEmissiveRadiance = mix(totalEmissiveRadiance, edge, on); held = on; bare = mix(bare, 1. - out_ * smoothstep(.80, .97, eye), on); } }
  else if (kind == 10) { vec3 bar = uBar.y < 1.5 ? uOrbC[int(uBar.y + .5)] : uBar.y < 2.5 ? vec3(.80, .46, .12) : vec3(.85, .10, .04); totalEmissiveRadiance = mix(texture2D(uBoard, vUvo.xy, -.8).rgb, bar, bx(vUvo.xy, vec2(-.01, .498), vec2(uBar.x, .5295))) * .98; diffuseColor.rgb = vec3(.012); }
  // The tray under the letters keeps a soft picture of what stands on it.
  else if (kind == 11 && vLn.y > .5) { vec2 e = vO.xz; float back = smoothstep(1.8, -.4, e.y), g = 0.; g += exp(-pow((e.x + 1.62) / .55, 2.)) + .75 * exp(-pow((e.x + .16) / .24, 2.)) + .75 * exp(-pow((e.x - 2.52) / .24, 2.)); float comb = .55 + .45 * n21(vec2(e.x * 21., e.y * .7)); totalEmissiveRadiance = vec3(.80, .86, .66) * g * comb * back * .26 + (1. - smoothstep(.10, .5, uTurn)) * vec3(.50, .92, .09) * exp(-dot((e - vec2(3.32, .15)) * vec2(1.5, .85), (e - vec2(3.32, .15)) * vec2(1.5, .85))) * .55; }
  // A brain: slow weather inside a ball of light, quicker the harder it is thinking.
  else if (kind == 12) { vec2 k = vK; float v = uCh[int(k.y)], t = uTime * .55; vec3 cc = uOrbC[int(k.x)], p = normalize(vLn); float f = n21(p.xy * 3.4 + vec2(t, -t * .6)) + .5 * n21(p.yz * 6.3 - t * 1.3) + .28 * n21(p.zx * 13. + t * 1.7); f = smoothstep(.45, 1.32, f); float rm = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 1.7); totalEmissiveRadiance = (cc * (.34 + 1.05 * f + .95 * rm) + mix(cc, vec3(1., .93, .80), .5) * f * f * f * .38) * (.62 + .75 * v); diffuseColor.rgb = vec3(.01); }
  else if (kind == 9) { totalEmissiveRadiance = vec3(.56, .92, .10) * 1.5; }`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat = vB.y;
#endif`).replace(`#include <opaque_fragment>`,`if (uNight > .001) { float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.2); outgoingLight = mix(outgoingLight, (outgoingLight - totalEmissiveRadiance) * vec3(.125, .15, .25) + diffuseColor.rgb * vec3(.020, .029, .066) + vec3(.16, .22, .34) * fr * .20 + totalEmissiveRadiance * .92, uNight); }
  for (int i = 0; i < 3; i++) if (uOrb[i].w > .001) { vec3 od = uOrb[i].xyz - vWp; float o2 = dot(od, od); outgoingLight += diffuseColor.rgb * (1. - .75 * vB.x) * uOrbC[i] * uOrb[i].w * (.25 + .75 * max(0., dot(normalize(vWn), od) / sqrt(o2))) / (.05 + o2) * mix(.055, .30, uNight); }
  if (kind == 8) outgoingLight = mix(outgoingLight, totalEmissiveRadiance, held); if (kind == 11) bare = 1. - smoothstep(.45, .92, uTurn); /* the tray belongs to the letters */ outgoingLight = max(outgoingLight, 0.); outgoingLight /= 1. + max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
#include <opaque_fragment>
 gl_FragColor *= bare; /* what is not part of a picture is not there: the ground shows */`))},e),a=i(new(e.coat?ff:df)({color:0xffffff,...e.coat?{clearcoat:1,clearcoatRoughness:.22}:{}}),!0),o=i(new pf,!1),s=i(new df({color:0xe6eeff,roughness:.05,metalness:0,transparent:!0,opacity:.09,side:2,depthWrite:!1,envMapIntensity:2.4}),!1);{let e=s.onBeforeCompile;s.onBeforeCompile=n=>{e(n),n.uniforms.uNight=t.night,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight;`).replace(`#include <opaque_fragment>`,`float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.); diffuseColor.a = mix(diffuseColor.a, .62, fr); outgoingLight += vec3(.75, .86, 1.) * fr * .55; outgoingLight *= 1. - .72 * uNight; diffuseColor.a *= 1. - .4 * uNight; outgoingLight /= 1. + max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
#include <opaque_fragment>`)}}return{solid:a,depth:o,glass:s,flow:new lf({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uBones:t.bones,uPulse:t.pulse,uTint:{value:t.tints},uTime:t.time,uGlow:t.glow,uNight:t.night},vertexShader:`${g4}
attribute vec4 aPart; attribute vec3 aUv; varying float vU, vL; flat varying int vC; void main() { vU = aUv.x; vL = aPart.z / 1000.; vC = int(aPart.w + .5); gl_Position = projectionMatrix * viewMatrix * boneAt(aPart.y) * vec4(position, 1.); }`,fragmentShader:`uniform vec4 uPulse[32], uTint[32]; uniform float uTime, uGlow, uNight; varying float vU, vL; flat varying int vC; vec3 sq(vec3 c) { return c / (1. + max(c.r, max(c.g, c.b))); } void main() { vec4 p = uPulse[vC], tc = uTint[vC]; float d = (p.x - vU) * vL * (p.y < 0. ? -1. : 1.), head = d > 0. ? exp(-d * 3.2) : exp(d * 60.); float train = p.z > 0. ? pow(max(0., 1. - fract(vU * p.z - uTime * p.w)), 7.) : 0.; float a = abs(p.y) * head * 1.5 + train * .75; if (tc.a < .01) { a += mix(.055, .012, uNight); gl_FragColor = vec4(sq(mix(tc.rgb, vec3(.95, 1., .70), clamp(a - .4, 0., 1.)) * a * 2.2 * uGlow), 0.); return; } a += .055; if (p.w < 0.) discard; float s = clamp(.38 + a, 0., 1.) * tc.a; gl_FragColor = vec4(sq(tc.rgb * (.75 + a * 2.6) + vec3(1.) * smoothstep(.8, 1.6, a) * .7) * s, s); }`}),CH:72}}(t,_),y=new er;{let e=new us(new sc(24,16,24),new lo({color:0xa5a6a8,side:1}));e.position.y=5,y.add(e);let t=(e,t,n,r,i,a,o)=>{let s=new us(new md(n,r),new lo({color:new gn(e).multiplyScalar(t),side:2}));s.position.set(i,a,o),s.lookAt(0,2,0),y.add(s)};t(0xfff0d8,8.5,4.2,6,-8,9,5),t(0xfff0d8,8.5,4.2,6,-3,10,7.6),t(0xffffff,3,1.6,12,10,4,5),t(0xe8eeff,2.4,14,3,0,12,-5),t(3359884,.5,24,24,0,-2.9,0),t(0xffffff,2.4,2.4,9,3,1,11),t(0xfff3df,1.6,2,9,-5,1,10),t(1381916,1,5,4,7,1,8)}let b=new pg(r);f.environment=b.fromScene(y,.02).texture,f.environmentIntensity=.72,b.dispose();let x=new mm(0xffeed6,3.7);x.castShadow=!0,x.shadow.mapSize.setScalar(t.shadow),x.shadow.bias=-5e-4,x.shadow.normalBias=.016,x.shadow.radius=t.name===`high`?3.4:2.6,x.shadow.camera.near=1,x.shadow.camera.far=40,f.add(x,x.target);let S=new mm(0xa9c2ff,1.35);S.position.set(6,5,-7);let C=new mm(0xffffff,.55);C.position.set(3,1.2,9),f.add(S,C);let w=new us(new md(400,90).rotateX(-Math.PI/2),new ef({color:66056,opacity:.62}));w.receiveShadow=!0;let T={value:new de(0,0,1,1)},E={value:0};w.material.onBeforeCompile=e=>{Object.assign(e.uniforms,{uBase:T,uSits:E}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFl;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFl = position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vFl; uniform vec4 uBase; uniform float uSits;`).replace(/gl_FragColor = vec4\( color, opacity[^;]*;/,`vec2 sd = abs(vFl - uBase.xy) - uBase.zw + .25; float so = length(max(sd, 0.)) - .25; gl_FragColor = vec4(color, 1. - (1. - opacity * (1. - getShadowMask()) * mix(.12, 1., exp(-max(so, 0.) * .85))) * (1. - uSits * (.78 * exp(-max(so, 0.) * 6.5) + .22 * exp(-max(so, 0.) * 1.3))));`)},f.add(w);let D={value:1},O={value:0},k={value:new P(2,2)},A={value:new P(1e6,9)},j={value:6},M={uShadow:{value:null},uShadowM:{value:x.shadow.matrix},uShadowOn:{value:0}},N=new lf({...d,vertexShader:r3,fragmentShader:i3,side:2,uniforms:{mid:O,pen:k,pen2:A,period:j,uBones:_.bones,uTone:{value:e3},uKey:{value:nb},uPic:_.picture,...M}}),F=new er,ee=new us(new md(400,90).rotateX(-Math.PI/2),new lf({...d,vertexShader:`uniform float mid; out vec3 vW; out float vZ; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vec4 v = viewMatrix * w; vZ = -v.z - mid; gl_Position = projectionMatrix * v; }`,fragmentShader:a3,uniforms:{mid:O,pen:k,pen2:A,period:j,...M}}));F.add(ee);let te={minFilter:co,magFilter:co,type:s},L={type:s,depthBuffer:!1},R=new pe(4,4,{...te,count:2}),ne=new pe(4,4,{depthBuffer:!1}),re=(e,t)=>{let n=new pe(4,4,{samples:e,colorSpace:p,resolveDepthBuffer:t});return t&&(n.depthTexture=new ic(4,4,a)),n},z=re(t.msaa,!!t.ao),B=t.ao?z:re(0,!0),V=z,H=re(t.msaa,!1),ie=new pe(4,4,{depthBuffer:!1,format:1028}),ae=new pe(4,4,L),oe=[0,1,2,3].map(()=>new pe(4,4,L)),se=[0,1,2].map(()=>new pe(4,4,L)),ce=new us(new md(2,2));ce.frustumCulled=!1;let le=new er;le.add(ce);let fe=(e,t,n={})=>new lf({...d,vertexShader:`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:e,depthTest:!1,depthWrite:!1,uniforms:t,defines:n}),me=fe(o3,{gA:{value:R.textures[0]},gB:{value:R.textures[1]},px:{value:new P},line:{value:1},part:D,taps:{value:4}}),he={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100},_e=/* @__PURE__ */ new Float32Array(160),et=/* @__PURE__ */ new Float32Array(160),tt=new hm;tt.setAttribute(`position`,ce.geometry.attributes.position),tt.setIndex(ce.geometry.index),tt.setAttribute(`a`,new ps(_e,4)),tt.setAttribute(`b`,new ps(et,4)),tt.instanceCount=0;let nt=new lf({vertexShader:`attribute vec4 a, b; uniform vec2 size; varying float vD, vO, vS, vK, vL; varying vec3 vC; void main() {
  vec4 A = projectionMatrix * viewMatrix * vec4(a.xyz, 1.), B = projectionMatrix * viewMatrix * vec4(b.xyz, 1.); vec2 pa = A.xy / A.w * .5 * size, pb = B.xy / B.w * .5 * size, d = pb - pa; float l = max(length(d), .001); vec2 n = vec2(-d.y, d.x) / l; float t = position.x * .5 + .5;
  vec4 C = mix(A, B, t); vec2 off = n * position.y * 1.5 / size * 2.; vD = l * t; vL = l; vO = b.w; vS = position.y * 1.5; vK = a.w; vC = vec3(C.w, (C.xy / C.w + off) * .5 + .5); gl_Position = vec4((C.xy / C.w + off), 0., 1.); }`,fragmentShader:`uniform sampler2D gA, gB; uniform float mid, part; varying float vD, vO, vS, vK, vL; varying vec3 vC; void main() { float d = mod(vD, 26.), dash = vK < .5 ? max(step(d, 15.), step(19., d) * step(d, 21.5)) : 1.; if (vD > vL * vO) discard; if (texture2D(gB, vC.yz * part).x > .5 && texture2D(gA, vC.yz * part).z < vC.x - mid - .02) discard; gl_FragColor = vec4(0., 0., dash * (1. - smoothstep(.35, 1.1, abs(vS))), 0.); }`,...he,uniforms:{size:{value:new P},gA:{value:R.textures[0]},gB:{value:R.textures[1]},mid:O,part:D}}),rt=new us(tt,nt);rt.frustumCulled=!1;let it=new er;it.add(rt);let at=new er,ot=[],st=null,ct={tDepth:{value:B.depthTexture},iP:{value:new ge},scale:{value:new P(1,1)}},lt=fe(c3,{...ct,radius:{value:.3},reach:{value:.05},res:{value:new P}},{AO_N:t.ao||6}),ut={...ct,tLive:{value:V.texture},tAO:{value:ie.texture},px:{value:new P},apx:{value:new P},aoOn:{value:+!!t.ao},xr:{value:0}},dt=fe(l3,ut),ft=fe(`vec3 LIT(vec4 c) { return c.rgb / max(c.a < .99 ? .25 : .06, 1. - max(c.r, max(c.g, c.b)) / (c.a > .02 ? min(1., c.a + .02) : 1.)); }
in vec2 vUv; out vec4 o; uniform sampler2D t; uniform vec2 px, scale; uniform float cut, raw; void main() { vec2 m = scale - px; vec3 s = vec3(0.); for (int i = 0; i < 4; i++) { vec2 d = vec2(i % 2 == 0 ? -1. : 1., i < 2 ? -1. : 1.); vec4 q = texture(t, clamp(vUv * scale + d * px, px, m)); if (raw > .5) q.rgb = LIT(q); s += min(q.rgb, vec3(8.)); } s *= .25; if (cut > 0.) { float l = max(s.r, max(s.g, s.b)); s *= max(0., l - cut) / max(l, .001); } o = vec4(s, 1.); }`,{t:{value:null},px:{value:new P},scale:ct.scale,cut:{value:0},raw:{value:0}}),U=fe(`in vec2 vUv; out vec4 o; uniform sampler2D t, base; uniform vec2 px, scale; void main() { vec2 m = scale - px, u = vUv * scale; vec3 s = texture(t, clamp(u, px, m)).rgb * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i % 2 == 0 ? -1. : 1., i < 2 ? -1. : 1.); s += texture(t, clamp(u + d * px, px, m)).rgb * 2. + texture(t, clamp(u + (i < 2 ? vec2(d.x, 0.) : vec2(0., d.x)) * px * 1.4, px, m)).rgb; } o = vec4(texture(base, u).rgb + s / 16., 1.); }`,{t:{value:null},base:{value:null},px:{value:new P},scale:ct.scale}),pt={at:{value:new de}},mt=new er;{let e=new us(new lc(1,40),new lf({...d,vertexShader:`uniform vec4 at; void main() { gl_Position = vec4(at.xy + position.xy * at.zw, -1., 1.); }`,fragmentShader:`layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB; void main() { oA = vec4(0.); oB = vec4(0.); }`,uniforms:pt}));e.frustumCulled=!1,mt.add(e)}let ht=(e=0,t=0)=>({value:new P(e,t)}),W=()=>({value:new de}),gt=e=>({value:e}),_t=new pe(4,4,{depthBuffer:!1}),en=fe(`
in vec2 vUv; out vec4 o; uniform vec2 size;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
void main() { vec2 p = vec2(vUv.x, 1. - vUv.y) * size; o = vec4(noise(p * vec2(.9, .5)) * .5 + noise(p * .13 + 7.) * .5, noise(p * .0035 + 3.), noise(p * 1.7), 1.); }`,{size:{value:new P}}),tn={grain:{value:_t.texture},ink:{value:ne.texture},live:{value:ae.texture},bloom:{value:se[0].texture},size:ht(),lens:W(),region:W(),dot4:W(),spark:W(),hoopA:gt([0,1,2].map(()=>new de)),hoopB:gt([0,1,2].map(()=>new de)),glint:ht(),grip:gt(0),liveScale:ht(),tilt:ht(),PAPER:gt(tb(d4.paper)),SHEET:gt(tb(d4.sheet)),INKC:gt(tb(d4.ink)),BLUE:gt(tb(d4.blue)),mag:gt(1.35),dpr:gt(1),fringe:gt(t.fringe),glow:gt(0),shutter:gt(0),dial:gt(0),lift:gt(0),flood:gt(0),rimK:gt(.075),raw:gt(0),open:ht(1,1),pool:W(),halo:gt(new I(0,0,1)),studio:gt(1),day:{value:null},deskAt:W(),deskScale:ht(1,1),deskMid:gt(new I(0,0,1)),solid:gt(0),wake:gt(1),swing:gt(0),trace:gt(1),uTime:_.time,night:gt(0),dusk:_.night,mode:_.mode},nn=fe(`vec3 LIT(vec4 c) { return c.rgb / max(c.a < .99 ? .25 : .06, 1. - max(c.r, max(c.g, c.b)) / (c.a > .02 ? min(1., c.a + .02) : 1.)); }

in vec2 vUv; out vec4 o; uniform sampler2D ink, live, bloom, grain, day; uniform vec2 size, liveScale, tilt; uniform vec4 lens, region, dot4, spark, hoopA[3], hoopB[3]; uniform vec2 glint; uniform float grip; float dark; uniform vec3 PAPER, SHEET, INKC, BLUE; uniform float mag, dpr, fringe, glow, shutter, dial, lift, flood, rimK, uTime, night, dusk, raw; uniform vec2 open; uniform vec4 pool; uniform vec3 halo; uniform float studio, solid, wake, swing, trace; uniform vec4 deskAt; uniform vec2 deskScale; uniform vec3 deskMid; uniform int mode;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
vec3 neutral(vec3 c) { float s = .8 - .04, d = .15, x = min(c.r, min(c.g, c.b)), f = x < .08 ? x - 6.25 * x * x : .04; c -= f; float p = max(c.r, max(c.g, c.b)); if (p < s) return c; float dd = 1. - s, np = 1. - dd * dd / (p + dd - s); c *= np / p; float g = 1. - 1. / (d * (p - np) + 1.); return mix(c, vec3(np), g); }
vec3 oetf(vec3 c) { c = clamp(c, 0., 1.); return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); }
vec3 world(vec2 p, vec2 dir, float disperse); vec4 inkAt(vec2 p) { vec2 q = p / size; return texture(ink, vec2(q.x, 1. - q.y)); }
vec2 liveUv(vec2 p) { vec2 q = (p - region.xy) / region.zw; return clamp(vec2(q.x, 1. - q.y), vec2(.001), vec2(.999)) * liveScale; }
vec4 liveAt(vec2 p) { if (region.z < 1.5) return vec4(0.); /* nothing of the world was drawn: only the dark it stands in */ vec4 l = texture(live, liveUv(p)); if (raw > .5) l.rgb = LIT(l); return l; }
vec3 paper(vec2 p) {
  vec4 k = inkAt(p); vec3 gr = texture(grain, vec2(p.x, size.y - p.y) / size).rgb; float fibre = gr.r, cloud = gr.g - .5; vec3 c = PAPER * (1. + (fibre - .5) * .026 + cloud * .012);
  // Pressed into the sheet: big letters catch a little light along their lower edge.
  float press = inkAt(p - vec2(.8)).g - inkAt(p + vec2(.8)).g; c *= 1. - .045 * press; float dry = .955 + .045 * gr.b;
  c = mix(c, INKC, k.g * (1. - k.a) * .97 * dry); c = mix(c, SHEET * (1. + (fibre - .5) * .016), k.a); c = mix(c, BLUE, k.b * .8); return mix(c, INKC, k.r * .94 * dry * trace);
}
vec3 ground(vec2 p) { vec2 v = p / size - .5; float q = dot(v, v); if (mode == 1) { vec2 g = abs(fract(p / 24.) - .5); return vec3(.050, .165, .60) * (1. - .3 * q) + (step(.478, max(g.x, g.y))) * .030; } vec2 fl = (p - pool.xy) / max(pool.zw, vec2(1.)), wl = (p - halo.xy) / max(halo.z, 1.); vec3 day = vec3(.027, .038, .098) * (1. - .5 * q) + (vec3(.026, .060, .200) * exp(-dot(wl, wl) * 1.9) + vec3(.034, .060, .140) * exp(-dot(fl, fl) * 1.4)) * studio; day = mix(day, vec3(.022, .032, .085) * (1. - q), dusk); return mix(day, vec3(.020, .026, .022) * (1. - q), dark); }
vec3 world(vec2 p, vec2 dir, float disperse) {
  float text = inkAt(p).g; vec4 l = liveAt(p); if (disperse > 0.) { l.r = liveAt(p + dir * disperse).r; l.b = liveAt(p - dir * disperse).b; }
  vec3 g = ground(p); g = mix(g, vec3(.945, .930, .885), text * (1. - dark)); vec3 c = max(l.rgb, 0.) + texture(bloom, liveUv(p)).rgb * glow * step(1.5, region.z); return oetf(neutral(c)) + g * (1. - clamp(l.a, 0., 1.));
}
// The machine that stands on the first page. While it is still a drawing, its colours run into the lines from the middle out.
vec3 desk(vec3 c, vec2 p) { if (solid <= 0.) return c; vec2 q = (p - deskAt.xy) / deskAt.zw; if (q.x <= 0.) return c; vec4 l = texture(day, vec2(q.x, 1. - q.y) * deskScale); float a = clamp(l.a, 0., 1.); if (a < .002) return c; l.rgb /= a; l.rgb = LIT(l); if (deskAt.x > 1.) a *= smoothstep(0., 90., p.x - deskAt.x); /* no edge where the picture of it begins */ float k = solid >= 1. ? 1. : smoothstep(0., .22, solid * 1.24 - length((p - deskMid.xy) * vec2(1., 1.7)) / deskMid.z); return mix(c, oetf(neutral(max(l.rgb, 0.))), a * k); }
// Ink runs over the sheet as thickening engraver's lines, out from the full stop, until the paper is night.
vec3 sheet(vec2 p) {
  vec3 q = vec3(0.); float m = 0.; if (flood > 0.) { float far = length((p - dot4.xy) / size.y), t = flood * 6.4 - far * 2.9 - .10 * noise(p * .012), P = 7., row = abs(fract((p.y + p.x * .02) / P) - .5) * 2.; float w = clamp(t * 1.15, 0., 1.); m = smoothstep(1. - w - .16, 1. - w + .16, row); m = mix(m * step(.001, w), 1., smoothstep(.86, 1., w)); }
  if (m < 1.) q += desk(paper(p), p) * (1. - m); if (m > 0.) { dark = 1.; q += world(p, vec2(0.), 0.) * m; } return q;
}
// The room the glass is in: a tall window to the upper left and a lamp behind you. Only ever seen as a reflection.
float room(vec3 d) { vec2 w = d.xy / max(.15, d.z + .35); vec2 a = (w - vec2(-.62, -.78)) * vec2(1.7, 1.15); a.x += a.y * .16; float win = smoothstep(.54, .42, max(abs(a.x), abs(a.y))) * smoothstep(.02, .055, abs(a.x)) * smoothstep(.02, .055, abs(a.y + .08)); return win + .5 * smoothstep(.34, .0, length(w - vec2(.85, .72))); }
float iris(vec2 d, float r, float R) { if (shutter <= 0.) return 0.; float open = R * (1. - shutter) * .98, a = atan(d.y, d.x) + shutter * 1.1, s = 6.28318 / 7., m = mod(a, s) - s * .5, e = r * cos(m) - open * cos(s * .5); return smoothstep(-.8 / dpr, .8 / dpr, e); }
// One ring of the barrel, somewhere between the glass and the eye. at: middle, inner edge, width. how: how far it is turned, how much of it is there, how far out of focus, how high above the sheet.
// 0 a ribbed focus ring with a brass lip, 1 a brass scale, 2 a thin steel ring with one amber mark.
vec3 hoop(vec3 q, vec2 p, vec4 at, vec4 how, int kind) {
  vec2 d = p - at.xy; float r = length(d), w = at.w, e = (r - at.z) / w, soft = max(.75 / dpr, how.z), hs = 3. + how.w * .55, rs = length(d - vec2(.5, .92) * how.w);
  q *= 1. - .36 * how.y * exp(-how.z * .12) * smoothstep(at.z - hs, at.z + hs, rs) * (1. - smoothstep(at.z + w - hs, at.z + w + hs, rs)) / (1. + how.w * .012);
  float on = smoothstep(-soft, soft, r - at.z) * (1. - smoothstep(-soft, soft, r - at.z - w)) * how.y; if (on <= 0.) return q;
  e = clamp(e, 0., 1.); vec2 dir = d / max(r, .001); float ang = atan(d.y, d.x), a = ang + how.x, det = exp(-how.z * .35), lip = kind == 0 ? smoothstep(.17, .15, e) : kind == 1 ? 1. : 0., slope = kind == 0 ? (e < .16 ? cos(e / .16 * 3.1416) : cos((e - .16) / .84 * 3.1416) * .7) : cos(e * 3.1416) * (kind == 1 ? .55 : .9);
  vec3 n = normalize(vec3(dir * -slope, .75)), v = reflect(vec3(0., 0., -1.), n); float groove = 0., rib = 0., mark = 0., amber = 0.;
  if (kind == 0) { float k = sin(a * 84.); rib = smoothstep(.30, .36, e) * smoothstep(.92, .86, e); v = normalize(v + vec3(dir.yx * vec2(-1., 1.) * k * .7 * rib * det, 0.)); groove = smoothstep(.03, 0., abs(e - .19)) + .55 * smoothstep(.02, 0., abs(e - .945)); rib *= .5 - .5 * k; float m = abs(atan(sin(a - .9), cos(a - .9))) * r; mark = (1. - smoothstep(w * .045, w * .045 + 1., m)) * smoothstep(.22, .25, e) * smoothstep(.34, .31, e); }
  else if (kind == 1) { float s = a * 100. / 6.28318, f = abs(fract(s) - .5) / 100. * 6.28318 * r, ten = 1. - step(.5, mod(floor(s), 10.)), five = 1. - step(.5, mod(floor(s), 5.)); groove = (1. - smoothstep(.55, 1.25, f)) * step(mix(mix(.60, .46, five), .24, ten), e) * step(e, .86) + smoothstep(.05, .0, abs(e - .93)); }
  else { float s = a * 24. / 6.28318, f = abs(fract(s) - .5) / 24. * 6.28318 * r; groove = (1. - smoothstep(.8, 1.6, f)) * step(.45, e) * step(e, .85); float m = abs(atan(sin(a + 2.2), cos(a + 2.2))) * r; amber = (1. - smoothstep(w * .22, w * .22 + 1., m)) * smoothstep(.2, .28, e) * smoothstep(.8, .72, e); }
  float l = .16 + .55 * pow(max(0., dot(v.xy, normalize(vec2(-.6, -.8)))), 2.) + 1.1 * room(v) + .16 * max(0., dot(v.xy, vec2(.6, .8))), g = ang - glint.x - how.x * .12; g = glint.y * exp(-pow(atan(sin(g), cos(g)) / .10, 2.));
  vec3 m = mix(kind == 2 ? vec3(.34, .35, .38) : vec3(.125, .13, .155), vec3(.86, .62, .30), lip) * (l * 1.35 + .10); m += (1. - lip) * room(v) * .3; m *= 1. - .75 * clamp(groove * det, 0., 1.); m *= 1. - .5 * rib * det; m = mix(m, vec3(.92, .90, .84), mark * det); m = mix(m, vec3(1., .46, .10), amber * det); m += g * vec3(1., .95, .84) * (1.6 + lip);
  return mix(q, oetf(m), on);
}
void main() {
  vec2 p = vec2(vUv.x, 1. - vUv.y) * size, d = p - lens.xy; float r = length(d), R = lens.z, aa = .75 / dpr; vec2 dir = d / max(r, .001); vec3 c; dark = night; float Rb = min(R, 280.);
  if (R < 1.) c = sheet(p);
  else {
    float rim = R * rimK, glass = lens.w;
    if (r < R + aa) {
      // Magnified in the middle, squeezed back towards the rim, so drawn and real edges still meet where the glass ends.
      float x = clamp(r / R, 0., 1.), f = mix(1. / mag, 1., pow(x, 5.)), bev = smoothstep(.945, .985, x) * glass; vec2 q = lens.xy + d * f - dir * bev * Rb * .035 * (1. - smoothstep(.985, 1., x));
      if (r < R * .985 || glass < .01 || shutter > 0.) c = world(q, dir, (fringe * pow(x, 6.) * Rb * .007 + bev * Rb * .003) * glass); else c = world(q, dir, 0.);
      if (wake < 1.) c *= mix(vec3(.42, .27, .20), vec3(1.), wake);
      if (glass > .01) {
        // A little soft towards the edge, as a thick lens is.
        if (x > .80 && fringe > .5) { float b = smoothstep(.80, .97, x) * Rb * .012; c = (c + world(q + dir.yx * vec2(-1., 1.) * b, dir, 0.) + world(q - dir.yx * vec2(-1., 1.) * b, dir, 0.)) / 3.; }
        c *= 1. - glass * (.34 * smoothstep(.80, 1., x) + .10 * bev);
        vec3 n = normalize(vec3(d / R * .82 + tilt * .55, 1.05 - x * .72)), v = reflect(vec3(0., 0., -1.), n); float fr = .035 + .965 * pow(1. - clamp(n.z, 0., 1.), 4.); c += glass * room(v) * (.10 + fr * .85) * vec3(1., .985, .95); c += glass * bev * (.22 * pow(max(0., dot(dir, normalize(vec2(.6, .8)))), 3.) + .10 * pow(max(0., -dot(dir, normalize(vec2(.6, .8)))), 5.));
      }
      float sh = iris(d, r, R); if (sh > 0.) { float a = atan(d.y, d.x) + shutter * 1.1, s = 6.28318 / 7., blade = floor(a / s), m = mod(a, s); vec3 leaf = vec3(.085, .088, .10) * (1. + .45 * sin(blade * 2.1 + 1.)) + .09 * smoothstep(s * .06, 0., m) + .03 * sin(r * .9) * smoothstep(.0, .4, m); c = mix(c, leaf, sh); }
      if (spark.w > 0.) { float g = length(p - spark.xy) / max(spark.z, .5); c += mix(vec3(.80, .90, 1.), vec3(.80, .95, .32), dot4.w) * spark.w * (1.5 * smoothstep(1.08, .82, g) + .62 * exp(-max(g - .8, 0.) * .62)); } // the light from the key, on its way to the end of the page
      c = mix(c, vec3(.80, .95, .32) * (1.08 - .22 * x * x), dot4.w); // the last glass fills with it and becomes the full stop
    } else c = vec3(0.);
    if (r > R - aa) {
      vec3 q = sheet(p); if (dot4.w > 0.) q += vec3(.42, .56, .10) * dot4.w * exp(-(r - R) / max(R, 8.) * 1.7) * night;
      if (glass > .01) { // Shadow of a ring with glass in it: dark where the metal is, thinner inside, and a bright curve where the light is gathered.
        vec2 sd = d - vec2(.5, .92) * R * (.10 + lift * .16); float sl = length(sd) / R, soft = .10 + lift * .16; float sha = smoothstep(1.06 + soft, 1.06 - soft * .5, sl) * .44; float ca = exp(-pow((sl - .80) / .10, 2.)) * smoothstep(.2, 1., dot(normalize(sd), normalize(vec2(.5, .92)))); sha *= 1. - .5 * ca * (1. - lift * .5); float contact = smoothstep(R * (1. + rimK) + R * .07, R * (1. + rimK), r) * .30 * (1. - lift * .7); q *= mix(vec3(1.), vec3(.40, .39, .46), clamp(sha + contact, 0., .75) * glass); q += ca * .035 * glass * (1. - lift * .6); }
      if (grip > .01) { // The handle: a brass ferrule and a turned black grip. It draws back as the glass becomes a doorway.
        float an = .735 - tilt.x * .10 + swing; vec2 ax = vec2(cos(an), sin(an)), pe = vec2(-ax.y, ax.x); float s0 = R * (1. + rimK) - rim * .3, len = R * 1.16 * grip, al = dot(d, ax) - s0, ac = dot(d, pe), t = clamp(al / len, 0., 1.);
        vec2 so = d - vec2(.5, .92) * R * (.07 + lift * .14); float sa = dot(so, ax) - s0, sd = length(vec2(sa - clamp(sa, 0., len), dot(so, pe))) - R * .085; q *= mix(vec3(1.), vec3(.42, .41, .48), .62 * smoothstep(R * .09, -R * .05, sd) * glass);
        float hw = R * (t < .22 ? .058 + .012 * smoothstep(.17, .19, t) : .066 + .034 * smoothstep(.22, .62, t) - .014 * smoothstep(.72, 1., t)), over = max(0., al - (len - hw)), body = max(length(vec2(over, ac)) - hw, -al), on = smoothstep(aa, -aa, body) * glass;
        if (on > 0.) { float y = clamp(ac / hw, -1., 1.); vec3 n = normalize(vec3(pe * y + ax * over / hw * .8, sqrt(max(.02, 1. - y * y)))), v = reflect(vec3(0., 0., -1.), n); float brass = step(t, .20), ringed = smoothstep(.006, .002, abs(t - .20)) + smoothstep(.005, .002, abs(t - .155)) + smoothstep(.006, .002, abs(t - .90)); float l = .10 + .62 * pow(max(0., dot(n, normalize(vec3(-.55, -.72, .55)))), 3.) + .9 * room(v); vec3 m = mix(vec3(.105, .108, .125), vec3(.86, .62, .30), brass) * (l * 1.5 + .08); m += (1. - brass) * pow(max(0., dot(n, normalize(vec3(-.35, -.55, .8)))), 40.) * .42; m *= 1. - .6 * clamp(ringed, 0., 1.); q = mix(q, oetf(m), on); }
      }
      float e = clamp((r - R) / rim, 0., 1.), ang = atan(d.y, d.x), ringA = smoothstep(-aa, aa, r - R) * (1. - smoothstep(-aa, aa, r - R - rim));
      if (ringA > 0.) {
        // Profile: an inner lip of brass, a groove, and a knurled band of black metal you could turn.
        float lip = smoothstep(.30, .26, e), groove = smoothstep(.05, .0, abs(e - .34)), slope = lip > .5 ? cos(e / .30 * 3.1416) : cos((e - .36) / .64 * 3.1416) * .85; vec3 n = normalize(vec3(dir * -slope, .75)); vec3 v = reflect(vec3(0., 0., -1.), n);
        float teeth = 6.28318 / (R / max(1., rim) * 11.), kn = (1. - lip) * smoothstep(.40, .5, e) * smoothstep(1., .9, e) * (1. - .75 * smoothstep(260., 620., R)), k = sin((ang + dial) / teeth * 6.28318); v = normalize(v + vec3(dir.yx * vec2(-1., 1.) * k * .55 * kn, 0.));
        float l = .16 + .55 * pow(max(0., dot(v.xy, normalize(vec2(-.6, -.8)))), 2.) + 1.1 * room(v) + .16 * max(0., dot(v.xy, vec2(.6, .8))); vec3 metal = mix(vec3(.17, .175, .20), vec3(.86, .62, .30), lip) * (l * 1.35 + .10); metal += (1. - lip) * room(v) * .35; metal *= 1. - .75 * groove; metal *= 1. - .35 * kn * (.5 - .5 * k);
        // Three index marks on the band; the lit one is the setting in use.
        for (int i = 0; i < 3; i++) { float a = -1.5708 + (float(i) - 1.) * .30, da = abs(atan(sin(ang - a), cos(ang - a))) * R; float on = i == mode ? 1. : 0.; metal = mix(metal, mix(vec3(.45, .45, .46), vec3(1., .96, .86), on), (1. - smoothstep(rim * .09, rim * .09 + 1.2, da)) * smoothstep(.46, .52, e) * smoothstep(.94, .88, e) * glass); }
        // A narrow light runs along the engraving.
        if (glint.y > .001) { float g = ang - glint.x; g = atan(sin(g), cos(g)); metal += glint.y * glass * (exp(-pow(g / .055, 2.)) * 2.6 + exp(-pow(g / .26, 2.)) * .35) * vec3(1., .95, .84) * (.45 + lip + .5 * k * kn) * (1. - .6 * groove); }
        q = mix(q, oetf(metal), ringA);
      }
      for (int i = 2; i >= 0; i--) if (hoopB[i].y > .001) q = hoop(q, p, hoopA[i], hoopB[i], i);
      c = mix(c, q, smoothstep(-aa, aa, r - R));
    }
  }
  // The first second: brass where the line of ink has been, and nothing but paper in the ring until the glass finds its focus.
  if (open.y < 1. && R > 1.) { float w = mod(0.735 - atan(d.y, d.x), 6.28318), seen = smoothstep(open.x * 6.6, open.x * 6.6 - .32, w), in_ = smoothstep(0., .42, open.y); c = mix(sheet(p), c, r < R ? in_ : max(seen, step(1., open.x))); }
  o = vec4(c + (hash(p * dpr) - .5) / 255., 1.);
}`,tn),rn=1,an=1,on=1,sn=[4,4],cn=[],ln=(e,t)=>{ce.material=e,r.setRenderTarget(t),r.render(le,u)},un=(...e)=>{for(let t of cn)if(t.on)for(let n of t.meshes)n.visible=!n.userData.off&&e.includes(n.userData.kind),n.visible&&(n.userData.up=!0)},dn=new er,fn=0,pn=``,mn=(e,t,n,r)=>{l.copy(i,!1);let a=l.projectionMatrix.elements,o=rn/(n-e),s=an/(r-t),c=(e+n)/rn-1,u=1-(t+r)/an;for(let e=0;e<4;e++){let t=a[e*4+3];a[e*4]=(a[e*4]-c*t)*o,a[e*4+1]=(a[e*4+1]-u*t)*s}l.projectionMatrixInverse.copy(l.projectionMatrix).invert()},hn=0;return{renderer:r,camera:i,u:tn,key:x,shared:_,pulses:m,worlds:cn,stats:{calls:0,triangles:0},pen:k.value,pen2:A.value,setWords:function(e){st=new rc(e.canvas),st.flipY=!1,st.generateMipmaps=!0,st.minFilter=hc,st.anisotropy=4,ot=e.boxes.map(e=>{let t=new us(ce.geometry,new lf({vertexShader:`uniform vec4 rect, uv4; uniform vec2 size; varying vec2 vT, vQ; void main() { vQ = vec2(uv.x, 1. - uv.y); vT = uv4.xy + vQ * uv4.zw; vec2 p = (rect.xy + vQ * rect.zw) / size; gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); }`,fragmentShader:`uniform sampler2D map; uniform float show, blue, front; varying vec2 vT, vQ; void main() { float a = texture2D(map, vT).r * show; gl_FragColor = vec4(a * front, a * (1. - blue), a * blue, 0.); }`,...he,uniforms:{map:{value:st},uv4:{value:new de(e.u0,e.v0,e.u1-e.u0,e.v1-e.v0)},rect:{value:new de(0,0,1,1)},size:{value:new P(rn,an)},show:{value:0},blue:{value:0},front:{value:0}}}));return t.userData.box=e,t.frustumCulled=!1,t.visible=!1,at.add(t),t})},get words(){return ot},scene:f,floor:w,mats:v,aoOn:ut.aoOn,KEY:nb,tints:g,tile:t.name===`light`?[768,402]:[1024,536],get size(){return[rn,an,on]},stand(e,t,n,r,i){T.value.set(e,t,n,r),E.value=i},add(e){return e.build(v),e.meshes.forEach(e=>f.add(e)),cn.push(e),e},warm(e){let t=e.meshes.find(e=>!e.userData.up);if(!t)return!1;t.userData.up=!0;let n=new us(t.geometry,N),a=R.viewport.clone();return n.frustumCulled=!1,n.matrixAutoUpdate=!1,dn.add(n),R.viewport.set(0,0,1,1),r.setRenderTarget(R),r.render(dn,i),dn.remove(n),R.viewport.copy(a),r.setRenderTarget(null),!0},release(e){let t=0;for(let n of e.meshes)n.userData.up&&(n.geometry.dispose(),n.userData.up=!1,t++);return t},async picture(e){try{let t=new ue(await createImageBitmap(await(await fetch(e)).blob()));t.flipY=!1,t.colorSpace=p,t.generateMipmaps=!0,t.minFilter=hc,t.magFilter=mc,t.anisotropy=4,t.needsUpdate=!0,r.initTexture(t),_.turnPic.value=t,_.turnOn.value=1}catch{}},patch(e,t,n,i){r.copyTextureToTexture(e,t,null,new P(n,i))},hurry:!1,fine:1,asIs:!1,resize(e,n,i,a=null){rn=e,an=n,on=i;let o=a?.[0]??Math.max(2,Math.round(e*i)),s=a?.[1]??Math.max(2,Math.round(n*i)),c=Math.min(t.superInk,4096/Math.max(o,s));r.setSize(o,s,!1),R.setSize(Math.round(o*c),Math.round(s*c)),ne.setSize(o,s),z.setSize(o,s),sn=[o,s],B===z&&ae.setSize(o,s);let l=Math.ceil(o/2),u=Math.ceil(s/2);ie.setSize(l,u),oe.forEach((e,t)=>e.setSize(Math.max(2,o>>t+1),Math.max(2,s>>t+1))),se.forEach((e,t)=>e.setSize(Math.max(2,o>>t+1),Math.max(2,s>>t+1))),me.uniforms.px.value.set(1/o,1/s),me.uniforms.line.value=Math.max(1,i)*(e<700?.85:1),tn.size.value.set(e,n),tn.dpr.value=i,nt.uniforms.size.value.set(e,n),ot.forEach(t=>t.material.uniforms.size.value.set(e,n)),this.superInk=c,_t.setSize(o,s),en.uniforms.size.value.set(e,n),ln(en,_t)},upload(){p3.texture.needsUpdate=!0},light(e,t,n,r){x.target.position.set(e,t,n),x.position.set(e+nb.x*16,t+nb.y*16,n+nb.z*16);let i=x.shadow.camera;i.right!==r&&(i.left=i.bottom=-r,i.right=i.top=r,i.updateProjectionMatrix(),x.shadow.normalBias=.0036*r)},guides(e){let t=0;for(let[n,r,i,a]of e)t>=40||a<=0||(_e.set([...n,i],t*4),et.set([...r,a],t*4),t++);tt.instanceCount=t,tt.attributes.a.needsUpdate=tt.attributes.b.needsUpdate=!0},drawInk(e=!1,t=!1,n=null){if(e){r.setClearColor(0,0),e===`plain`&&tt.instanceCount&&(D.value=1,r.setRenderTarget(R),r.clear()),r.setRenderTarget(ne),r.clear(),r.render(at,u),e===`plain`&&tt.instanceCount&&r.render(it,i);return}O.value=i.userData.distance;let a=t?Math.min(1,1/this.superInk)*this.fine:1;D.value=a,me.uniforms.taps.value=t?2:4,j.value=4.4*Math.max(1,on)*this.superInk*a,R.viewport.set(0,0,Math.round(R.width*a),Math.round(R.height*a)),M.uShadow.value=x.shadow.map?.depthTexture??null,M.uShadowOn.value=+!!M.uShadow.value,un(`solid`),w.visible=!1,f.overrideMaterial=N,r.setRenderTarget(R),r.setClearColor(0,0),r.clear(),t&&n&&n.r>40&&n.glass>.01&&(pt.at.value.set(n.x/rn*2-1,1-n.y/an*2,n.r*.96/rn*2,n.r*.96/an*2),r.render(mt,u)),ee.visible&&r.render(F,i),r.render(f,i),f.overrideMaterial=null,w.visible=!0,un(`solid`,`glass`,`flow`),ln(me,ne),r.render(at,u),tt.instanceCount&&r.render(it,i)},drawDesk(e,t){(H.width!==sn[0]||H.height!==sn[1])&&H.setSize(...sn),e=Math.max(0,Math.min(rn-8,Math.floor(e)));let n=rn-e,i=Math.min(on*this.fine,H.width/n,H.height/an),a=Math.floor(n*i),o=Math.floor(an*i);if(mn(e,0,rn,an),r.shadowMap.needsUpdate=!t||!(hn++%3),pn=``,H.viewport.set(0,0,a,o),H.scissor.set(0,0,a,o),H.scissorTest=!0,r.setRenderTarget(H),r.setClearColor(0,0),r.clear(),t&&t.r>40){let i=(t.x-e)/n*2-1;pt.at.value.set(i,1-t.y/an*2,t.r*.96/n*2,t.r*.96/an*2),r.render(mt,u)}un(`solid`,`glass`),w.visible=!0,w.material.opacity=.34;let s=E.value;E.value*=.62;let c=H.width,d=H.height;H.width=a,H.height=o,r.render(f,l),H.width=c,H.height=d,w.material.opacity=.62,E.value=s,tn.day.value=H.texture,tn.deskAt.value.set(e,0,n,an),tn.deskScale.value.set(a/c,o/d)},drawLive(e,n,i,{focus:a,aoR:o=.35,glow:s=0,mag:c=1,shade:u=1,shadows:d=!0}){let p=_.mode.value,m=t.ao>0||p===1;V=m?B:z,m&&B!==z&&B.width!==sn[0]&&(B.setSize(...sn),ae.setSize(...sn)),m&&(ct.tDepth.value=V.depthTexture,ut.tLive.value=V.texture);let h=Math.max(0,Math.floor(e-i-4)),g=Math.max(0,Math.floor(n-i-4)),v=Math.min(rn,Math.ceil(e+i+4)),y=Math.min(an,Math.ceil(n+i+4)),b=v-h,S=y-g;if(i<=0||b<2||S<2)return tn.region.value.set(0,0,1,1),!1;let C=Math.min(on*c*this.fine,V.width/b,V.height/S),T=Math.floor(b*C),E=Math.floor(S*C);mn(h,g,v,y),O.value=a;let D=`${x.target.position.x},${x.target.position.y},${x.shadow.camera.right}`;r.shadowMap.needsUpdate=d&&(D!==pn||!this.asIs&&(t.name===`high`||!(fn++&(this.hurry?3:1)))),pn=D,V.viewport.set(0,0,T,E),V.scissor.set(0,0,T,E),V.scissorTest=!0,r.setRenderTarget(V),r.setClearColor(0,0),r.clear(),un(...p===1?[`solid`]:_.glow.value>.01?[`solid`,`glass`,`flow`]:[`solid`,`glass`]),w.visible=tn.flood.value<.001&&tn.night.value<.5&&p!==1;{let e=V.width,t=V.height;V.width=T,V.height=E,r.render(f,l),V.width=e,V.height=t}w.visible=!0;let k=ct.scale.value.set(T/V.width,E/V.height);ct.iP.value.copy(l.projectionMatrixInverse);let A=t.ao>0&&ut.aoOn.value>.5&&p!==1&&u>.04,j=(e,t)=>(e.viewport.set(0,0,Math.min(e.width,Math.max(1,Math.ceil(e.width*k.x-.001))),Math.min(e.height,Math.max(1,Math.ceil(e.height*k.y-.001)))),e);if(A&&(lt.uniforms.radius.value=o,lt.uniforms.reach.value=Math.min(.22,o*l.projectionMatrix.elements[0]/a*.5),lt.uniforms.res.value.set(T/2,E/2),ln(lt,j(ie))),m){let e=ut.aoOn.value;ut.aoOn.value=A?u:0,ut.px.value.set(1/T,1/E),ut.apx.value.set(1/ie.width,1/ie.height),ut.xr.value=p===1?Math.max(1,on):0,ln(dt,j(ae)),ut.aoOn.value=e}let M=m?ae:V;if(tn.live.value=M.texture,tn.raw.value=ft.uniforms.raw.value=+!m,tn.glow.value=s,s>.01){let e=M;oe.forEach((t,n)=>{n&&(ft.uniforms.raw.value=0),ft.uniforms.t.value=e.texture,ft.uniforms.px.value.set(1/e.width,1/e.height),ft.uniforms.cut.value=n?0:1.35,ln(ft,j(t)),e=t});for(let e=2;e>=0;e--){let t=e===2?oe[3]:se[e+1];U.uniforms.t.value=t.texture,U.uniforms.base.value=oe[e].texture,U.uniforms.px.value.set(1/t.width,1/t.height),ln(U,j(se[e]))}}return tn.region.value.set(h,g,b,S),tn.liveScale.value.set(T/V.width,E/V.height),!0},drawSheet(){ln(nn,null)},async compile(e=!0){let n=e=>{let t=new er;return t.add(new us(cn[0].meshes[0].geometry,e)),t},a=e=>{let t=new er;return t.add(new us(ce.geometry,e)),t},o=[],s=(e,t,n,i)=>{r.setRenderTarget(e),o.push(r.compileAsync(t,n,i))};e?(s(V,f,i),s(R,n(N),i,f),s(R,F,i),s(ne,a(me),u),ot.length&&s(ne,at,u),s(ne,it,i),t.ao&&(s(ie,a(lt),u),s(ae,a(dt),u)),s(null,a(nn),u),s(oe[0],a(ft),u),s(se[0],a(U),u)):(s(R,mt,u),t.ao||s(ae,a(dt),u)),r.setRenderTarget(null),await Promise.all(o)},async compileWords(){r.setRenderTarget(ne);let e=r.compileAsync(at,u);r.setRenderTarget(null),await e},dispose(){r.dispose()}}}(e,t,(e,t,n,r)=>_(`shader refused`,[e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r)].join(` | `).slice(0,1500))),y=v.add(gw()),b=v.compile(!0),x=function(){let e={},t=1,n=1,r={};return{resize(r,i,a=null){t=r,n=i;let o=fb(r,i),s=r/i,c=o?Math.max(1,.52/s):Math.max(1,1.36/s),l=(o?hb:mb).map(([e,t])=>[e,{...t,H:t.H*(e<.5||e>1.95?c:Z(1,c,.7))}]).concat(r8.map(e=>[e.s,o8(o&&e.up?e.up:e.pts,{...e.view,...o?e.tall:{}},function(e,t,n,r){let i=Math.max(16,Math.min(t,n)*.05),a=r.top??64;return e.area===`yard`?[i,a+6,t-i,n-(r.panels?.yard??n*.26)-i*.5]:r.cards?[i,a+8,t-i,n-Z(i,r.card+28,e.keep)]:[Z(i,r.column+Math.max(24,t*.022),e.keep),a+8,t-i,n-i]}(e,r,i,a??{cards:o,column:r*.3,card:i*.22}),r,i)])).sort((e,t)=>e[0]-t[0]);e=Object.fromEntries(e8.map(e=>[e,function(e,t){let n=e.length,r=e.map(e=>e[0]),i=e.map(e=>t8.has(t)?Math.log(e[1][t]):e[1][t]),a=[],o=[];for(let e=0;e<n-1;e++)a.push((i[e+1]-i[e])/Math.max(1e-6,r[e+1]-r[e]));o[0]=0,o[n-1]=0;for(let e=1;e<n-1;e++)o[e]=a[e-1]*a[e]<=0?0:3*(r[e+1]-r[e-1])/((2*r[e+1]-r[e]-r[e-1])/a[e-1]+(r[e+1]+r[e]-2*r[e-1])/a[e]);return e=>{e=rb(e,r[0],r[n-1]);let a=0;for(;a<n-2&&r[a+1]<=e;)a++;let s=r[a+1]-r[a],c=(e-r[a])/s,l=c*c,u=l*c,d=(2*u-3*l+1)*i[a]+(u-2*l+c)*s*o[a]+(3*l-2*u)*i[a+1]+(u-l)*s*o[a+1];return t8.has(t)?Math.exp(d):d}}(l,e)]))},at(t,n=r){for(let r of e8)n[r]=e[r](t);return n},aim(e,r,i){let a=r.yaw+i.x,o=r.pitch+i.y,s=r.H/2/Math.tan(r.fov*Math.PI/360);return r.d=s,e.userData.distance=s,e.fov=r.fov,e.aspect=t/n,e.near=Math.max(.04,s-Math.max(14,r.H*2.2)),e.far=s+Math.max(18,r.H*3),e.position.set(r.x+Math.sin(a)*Math.cos(o)*s,r.y+Math.sin(o)*s,r.z+Math.cos(a)*Math.cos(o)*s),e.lookAt(r.x,r.y,r.z),e.updateProjectionMatrix(),e.projectionMatrix.elements[8]=-r.sx*2,e.projectionMatrix.elements[9]=r.sy*2,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),r}}}(),S=function(){let e=1,t=1,n=!1,r=-1e9,i=!0,a=null,o=!1,s=0,c=null,l={x:0,y:0,vx:0,vy:0,tx:0,ty:0,r:0,base:160,by:`self`,lift:0,held:!1};return{s:l,get touched(){return r>0},resize(n,r,a){let o=l.tx/e,s=l.ty/t;e=n,t=r,l.base=a?rb(Math.min(n*(n<350?.21:.24),r*.156),52,150):rb(Math.min(n*.128,r*.212),96,260),i?(l.x=l.tx=n*1.12,l.y=l.ty=-r*.12,l.r=l.base,i=!1):(l.tx=o*n,l.ty=s*r)},point(e,t,n,i){if(n===`mouse`&&!o){if(a??=[e,t],Math.hypot(e-a[0],t-a[1])<28)return;o=!0}l.tx=e,l.ty=t,l.by=n,r=i},nudge(n,i,a){l.tx=rb(l.tx+n,0,e),l.ty=rb(l.ty+i,0,t),l.by=`keys`,r=a},hold(e){l.held=e},grow(e){n=e},update(o,u,d,f=1,p=!1,m=!1){let h=u-r>(l.by===`mouse`?4200:9e3);s=p?0:Math.min(1,s+o/4),h&&!l.held&&d&&(l.tx=d.x*e+Math.sin(u*43e-5)*l.base*.1*s,l.ty=d.y*t+Math.cos(u*31e-5)*l.base*.06*s,l.by=`self`);let g=d&&m?[d.x*e,d.y*t]:null;if(g&&c&&l.by===`self`&&(l.x+=g[0]-c[0],l.y+=g[1]-c[1]),c=g,(p||i)&&d){i=!1,Object.assign(l,{x:l.tx,y:l.ty,vx:0,vy:0,lift:0,r:l.base*f}),a=null;return}let _=l.by===`self`,v=_?11:150,y=_?6.2:20,b=Math.max(1,Math.ceil(o/.008)),x=o/b;for(let e=0;e<b;e++)l.vx+=((l.tx-l.x)*v-l.vx*y)*x,l.vy+=((l.ty-l.y)*v-l.vy*y)*x,l.x+=l.vx*x,l.y+=l.vy*x;let S=Math.hypot(l.vx,l.vy)/Math.max(1,l.base)/9;l.lift+=(rb(S+(l.held?.5:0))-l.lift)*(1-Math.exp(-o*(S>l.lift?12:5))),l.r+=(l.base*(n?1.6:1)*f*(1+l.lift*.035)-l.r)*(1-Math.exp(-o*9))}}}(),C=eb(()=>{},t.from,t.low),w={W:1,H:1,dpr:1,S:0,page:null,px:-1,py:-1,inside:!1},T={x:0,y:0},E={},D=null,O=!0,k=!0,A=!1,j=0,M=!0,N=!1,F=null,ee=!1,te=!1,L=hw({R:v,opening:r,send:i,touch:()=>{k=!0},lens:S});v.setWords(u8(L.words,t.name===`light`?1536:2048)),g(`built`);let R={mode:2,want:2,shut:0,dial:1.2,pick:2,lit:!1,lamp:0,dusk:1},ne=e=>e>.62&&e<2.02,re=v.renderer.getContext(),z=[],B=0,V=7,H=0,ie=0,ae=0,oe=0,se=0,ce=r===`film`?function(){let e=0,t=1,n={on:!0,hurry(){t=8},end(){n.on=!1},step(r,i){return e=i??e+r*t,i===void 0&&e>=1.95&&n.end(),(e=>({solid:rb(Q(e,[.04,.4])),hover:.46*Math.sin(Math.PI*$(Q(e,[.12,.84]))),rise:t=>({y:lb((e-ub[t])/1.08),h:.018+.982*$(Q(e,[ub[t]+.01,ub[t]+.46]))}),swing:1-lb((e-.7)/.98),lift:1-$(Q(e,[.94,1.4])),bead:Q(e,[.9,1.32]),trace:1-$(Q(e,[.62,1.2])),focus:$(Q(e,[1.24,1.56])),amber:$(Q(e,[1.28,1.42]))*(1+1.5*(1-$(Q(e,[1.42,1.9])))),cyan:$(Q(e,[1.5,1.74])),wake:$(Q(e,[1.36,1.8]))}))(e)}};return n}():null,le={solid:1,rise:null,hover:0,swing:0,lift:0,focus:1,amber:1,cyan:1,wake:1,bead:-1},fe=!1,me=n||r===`film`||r===`still`?9:0,he=0,_e=0,et=new I,tt=(e,t,n)=>(et.set(e,t,n).project(v.camera),[(et.x*.5+.5)*w.W,(.5-et.y*.5)*w.H,et.z]),nt=(e,t)=>(et.set(e/w.W*2-1,1-t/w.H*2,.5).unproject(v.camera).sub(v.camera.position).normalize(),{o:v.camera.position,d:et.clone()}),rt=0;function it(){O=!1,k=!0,v.resize(w.W,w.H,rt=Math.min(w.dpr,t.dpr),rt===w.dpr?w.px2:null),x.resize(w.W,w.H,w.page),S.resize(w.W,w.H,fb(w.W,w.H))}function at(e,t,n,r,i,a=0,o=1){let s=v.words[e];s.visible=i>.002,s.visible&&(s.material.uniforms.rect.value.set(...d8(s.userData.box,t,n,r,o)),s.material.uniforms.show.value=i,s.material.uniforms.blue.value=a)}let ot=0,st=!1,ct=!1,lt=!1,ut=0,dt=0,ft=new Float32Array(p3.data.length+160),U=()=>{ot&&(clearTimeout(ot),ot=0,st=!0,f&&(d=requestAnimationFrame(mt)))},pt=e=>{cancelAnimationFrame(d),H=0,st=!1,ot=setTimeout(()=>{ot=0,f&&(d=requestAnimationFrame(mt))},Math.max(1,e))};function mt(e){d=requestAnimationFrame(mt),dt&&=(ut+=Math.max(0,e-ut-dt-16),0);let t=e-ut;for(H&&(V+=(Math.min(40,t-H)-V)*.05),H=t;z.length&&re.getSyncParameter(z[0].sync,re.SYNC_STATUS)===re.SIGNALED;){let e=z.shift();re.deleteSync(e.sync),oe+=(t-e.at-oe)*.1}if(z.length>=2&&B<12){B++,se++;return}B=0;let n=t-ie>700&&w.S===D&&me>=9&&N&&!O&&!k;if(n&&j){let e=j+(e=>L.loading?33:lt?125:ct?83:e-ie<5e3?33:e-ie<2e4?50:66)(t)-t;if(e>5)return pt(e-5)}let a=st,o=j&&!st?t-j:16.7,s=Math.min(o,n?140:50)/1e3;st=!1,j=t,O&&it(),t-ie<260&&!a&&C.sample(o,V),v.renderer.info.reset(),_e++;let c=D;D=D===null||ee?w.S:D+(w.S-D)*(1-Math.exp(-s*16)),Math.abs(w.S-D)<2e-5&&(D=w.S),Math.abs(w.S-D)>1.4&&(D=w.S);let u=D!==c;u&&(k=!0,ie=ae=t),ee=!1,F?.hold?(me=1e-4,k=!0):me<9&&((me+=s*(D>.02?1.6:.46))>1.12&&(me=9),k=!0);let f=x.at(D,E);L.steer(f,D,s,w),F?.shot&&Object.assign(f,F.shot),F?.zoom&&(f.H*=F.zoom);let p=L.inside(D),g=p&&w.px>=0?(w.px/w.W-.5)*-.1:0,_=p&&w.py>=0?(w.py/w.H-.5)*.05:0;T.x+=(g-T.x)*(1-Math.exp(-s*3)),T.y+=(_-T.y)*(1-Math.exp(-s*3)),p||(T.x*=.8,T.y*=.8,Math.abs(T.x)>1e-4?k=!0:T.x=T.y=0),x.aim(v.camera,f,T);let y=L.rest(D),b=y?tt(...y.p):null,M=me>.52||me===9;M&&S.update(s,t,b?{x:b[0]/w.W,y:b[1]/w.H+(y.low||0)}:null,y?.size??1,!!ce?.on||_e<6,D<1),ce?.on&&D>.5&&ce.end(),ce?.on&&N&&(D>.02||te)&&ce.hurry();let P=(ce?.on||F?.film!==void 0)&&ce?ce.step(N?Math.min(o,60)/1e3:0,F?.film):le;L.film=P===le?null:P,P===le&&fe&&(fe=!1,k=!0),v.u.open.value.set(1,P.focus),v.u.solid.value=P.solid,v.u.wake.value=P.wake,v.u.trace.value=P.trace??1,P!==le&&(ie=t);let I=L.glass(D,S.s,f,tt,w);if(P.swing){let e=P.swing*1.75,t=I.r*3.3,n=.735,r=I.x+Math.cos(n)*t,i=I.y+Math.sin(n)*t;I.x=r-Math.cos(n+e)*t,I.y=i-Math.sin(n+e)*t,I.r*=1+.12*P.lift}v.u.swing.value=P.swing*1.75,F?.lens&&Object.assign(I,F.lens),!M&&!F?.lens&&(I.r=0),(D>=.6||D>=.1&&R.pick===1)&&(R.pick=2),ne(D)||(R.lit=!1),R.want=R.pick,(te||I.r>Math.min(w.W,w.H)*.6)&&(R.mode=R.want,R.shut=0);{let e=+(R.mode===2),t=+!!R.lit;R.lamp=te||!ne(D)||Math.abs(t-R.lamp)<.004?t:R.lamp+(t-R.lamp)*(1-Math.exp(-s*6)),R.dusk=D<.1||D>=.6||te||Math.abs(e-R.dusk)<.004?e:R.dusk+(e-R.dusk)*(1-Math.exp(-s*6));let n=F?.dusk??Math.max(D<.6?R.dusk:0,(e=>$(Q(e,[.3,.6]))*(1-$(Q(e,[1.7,1.97]))))(D)*(1-R.lamp));n!==v.shared.night.value&&(k=!0),v.shared.night.value=n}(R.want!==R.mode||R.shut>0)&&(R.shut+=(R.want===R.mode?-1:1)*s/(D<.1?.2:.06),R.shut>=1&&(R.shut=1,R.mode=R.want),R.shut<0&&(R.shut=0),I.r<1&&(R.mode=R.want,R.shut=0)),R.dial+=(R.mode*.6-R.dial)*(1-Math.exp(-s*10));let ue=v.u;v.shared.mode.value=F?.mode??(D>=.6&&R.mode===2?0:R.mode),v.shared.glow.value=Z(L.glow(D),1,v.shared.night.value),ue.lens.value.set(I.x,I.y,I.r,I.glass),ue.mag.value=I.mag,I.still&&Object.assign(S.s,{x:I.x,y:I.y,tx:I.x,ty:I.y,vx:0,vy:0,lift:0,by:`self`}),ue.lift.value=Math.max(S.s.lift,P.lift),ue.dial.value=R.dial+(D<1?D*5.2:0),ue.shutter.value=$(rb(R.shut)),ue.tilt.value.set(rb((I.x/w.W-.5)*1.1+S.s.vx/3800,-1,1),rb((I.y/w.H-.5)*1.1+S.s.vy/3800,-1,1)),ue.rimK.value=I.rim??.078,ue.grip.value=I.grip??0;let de=I.r>0&&Math.hypot(Math.max(I.x,w.W-I.x),Math.max(I.y,w.H-I.y))<I.r*.985;v.shared.time.value=L.clock,v.pen.set(me>=9||r===`assembly`?9:(e=>1-(1-e)**3)(rb(me/1.12))*.92,9);let pe={S:D,dt:s,now:t,pen:me,cover:de,project:tt,ray:nt,q:w,lens:I,R:v,c:f,moving:u,still:t-ie>350,setWord:at,dbg:F};if(L.update(pe),L.changed&&=(k=!0,!1),v.fine=C.held||t-ae<120||ce?.on?C.scale:1,v.hurry=C.scale<1&&t-ae<120&&!F?.calm,D<.02&&me>=9&&N&&t-ie>450&&L.ready&&l<L.parts.length+2){let e=l++;e===1&&v.drawInk(!1,!0,{x:w.W*.5,y:w.H*.5,r:w.H*.3,glass:1});{v.hurry=e===1;let t=e>1?L.parts[e-2]:null,n=t?.visible;t&&(t.visible=!0),v.drawLive(w.W/2,w.H/2,w.W+w.H,{focus:6,blur:5,glow:.6}),t&&(t.visible=n)}k=!0}let ge=D<.7&&!de&&me>=9&&!ue.flood.value;if(ue.solid.value*=+ge,ge&&(P!==le&&!fe&&(fe=!0,L.film=db,L.pose(!1,pe),v.upload(),L.sheet({...pe,flat:!0}),L.shadowOnly(),v.drawInk(),L.film=P),k||P!==le)){let e=v.shared.night.value,t=v.shared.mode.value;v.shared.night.value=0,v.shared.mode.value=0,L.pose(!1,pe),v.upload(),v.drawDesk(L.left(tt),u&&I.glass>.01?I:null),v.shared.night.value=e,v.shared.mode.value=t}let rt=D>uS[1]+.006&&D<5.999;L.pose(!0,pe),v.upload();let ot=n&&function(e){let t=0,n=!0,r=e=>{Math.abs(e-ft[t])>15e-5&&(n=!1,ft[t]=e),t++},i=p3.data,a=p3.count*16,o=w.H*.5/Math.tan(v.camera.fov*Math.PI/360);for(let e=0;e<a;e+=16){let t=n;n=!0;for(let t=0;t<16;t++)r(i[e+t]);if(!n){let t=tt(i[e+12],i[e+13],i[e+14]),r=1.4*o/Math.max(.5,et.set(i[e+12],i[e+13],i[e+14]).distanceTo(v.camera.position));n=t[2]>1||t[0]<-r||t[0]>w.W+r||t[1]<-r||t[1]>w.H+r}n&&=t}t=p3.data.length;let s=v.u,[c,l]=L.lines(D);for(let e=c;e<l;e++)r(v.pulses[e].x),r(v.pulses[e].y);for(let e of v.shared.orb.value)r(e.x),r(e.y),r(e.z),r(e.w);for(let e of[s.spark.value,s.dot4.value])r(e.x),r(e.y),r(e.w);return r(s.glint.value.y&&s.glint.value.x),r(s.flood.value),r(s.night.value),r(s.dial.value),r(v.shared.night.value),r(s.grip.value),r(e.r),r(e.r>0?e.x/40:0),r(e.r>0?e.y/40:0),r(T.x),r(T.y),n}(I);if(lt=ot&&!L.flows(D),v.asIs=ot,!v.drawLive(I.all?w.W/2:I.x,I.all?w.H/2:I.y,rt?0:I.all?w.W+w.H:Math.max(0,I.r),{...L.optics(D,f,de),mag:I.mag,shadows:!ge})&&k&&!ge&&(L.shadowOnly(),v.u.region.value.set(0,0,1,1)),!u&&A&&(k=!0),k&&ge)P===le&&(L.sheet(pe),v.drawInk(`plain`)),k=!1;else if(k){let e=ue.flood.value>0;A=u&&me>=9,L.pose(!1,pe),v.upload(),L.sheet(pe),v.drawInk(de&&!e,A,D<6?{x:I.x,y:I.y,r:I.r,glass:I.glass}:null),k=!1,he++}v.drawSheet(),L.after(pe);{let e=re.fenceSync(re.SYNC_GPU_COMMANDS_COMPLETE,0);re.flush(),e&&z.push({sync:e,at:t})}te=!1,i({type:`frame`,S:D,x:I.x,y:I.y,r:I.r,cover:de,own:I.own,film:P===le?0:1,focus:P.focus,pen:me>=9,mode:R.mode,dusk:v.shared.night.value,hop:w.hop,tag:L.tag(D,tt),call:L.call(D,tt),bead:L.beadAt,side:L.side||0,twist:L.twist||0,t:L.clock}),!N&&_e>2&&(N=!0,i({type:`live`,ms:Math.round(performance.now()-m),marks:h}))}let ht=e=>{(e&&=!u)!==f&&(f=e,e?d=requestAnimationFrame(mt):(cancelAnimationFrame(d),clearTimeout(ot),ot=0,j&&(dt=j)),j=H=0)},W={handle(e){switch(e.type!==`stats`&&e.type!==`away`&&U(),e.type){case`away`:ct=e.on,e.on||U();break;case`size`:w.W=e.W,w.H=e.H,w.dpr=e.dpr,w.px2=e.device,O=!0;break;case`layout`:w.page=e,L.layout(e),x.resize(w.W,w.H,e),k=!0;break;case`scroll`:w.S=e.S,ie=j,e.jump&&(ee=te=!0,w.hop=e.hop,e.S>.5&&me<9&&(me=9));break;case`point`:if(w.px=e.x,w.py=e.y,D!==null&&iw(D)){L.point?.(e,W.env());break}ie=j,e.glass&&!ce?.on&&S.point(e.gx??e.x,e.gy??e.y,e.by,j||dt||performance.now()-ut),L.point?.(e,W.env());break;case`hurry`:ce?.hurry();break;case`nudge`:S.nudge(e.dx,e.dy,j);break;case`hold`:S.hold(e.on);break;case`grow`:S.grow(e.on);break;case`mode`:R.pick=e.mode,ie=j;break;case`lights`:R.lit=e.on,ie=j;break;case`visible`:M=e.on,ht(M);break;case`debug`:F={...F,...e.set},F.paper&&v.u.PAPER.value.setRGB(...F.paper),e.clear&&(F=null),e.scale&&(C.held=!0,C.set(e.scale)),e.pen!==void 0&&(me=e.pen),k=!0,L.debug?.(F);break;case`stats`:{let n=v.renderer.info;i({type:`stats`,id:e.id,tier:t.name,chip:t.chip,scale:C.scale,fine:v.fine,msaa:t.msaa,frame:C.last,gpu:oe,held:se,beat:V,calls:n.render.calls,triangles:n.render.triangles,inked:he,frames:_e,S:D,size:v.size,geometries:n.memory.geometries,textures:n.memory.textures,...L.stats?.()});break}case`tap`:L.command({...e,env:{ray:nt}});break;default:L.command(e),L.quiet.has(e.type)||(k=!0)}},env:()=>({q:w,S:D,lens:S.s,ray:nt,project:tt,now:j}),async start(){it(),L.first(),x.aim(v.camera,x.at(0,E),T),g(`posed`),await b,await v.compileWords(),y.visible=!1,y.meshes.forEach(e=>v.scene.remove(e)),v.worlds.splice(v.worlds.indexOf(y),1),g(`compiled`),u||(ht(M),await L.rest0,L.later(()=>v.compile(!1)))}};return W}let eT,tT=[];onmessage=async({data:e})=>{if(e.type!==`init`)eT?eT.handle(e):tT.push(e);else try{let t=await _w(e.canvas,e.opts,e=>postMessage(e));eT=t,tT.forEach(e=>t.handle(e)),tT=[],await t.start()}catch(e){postMessage({type:`fail`,why:String(e?.message??e),stack:e?.stack})}};