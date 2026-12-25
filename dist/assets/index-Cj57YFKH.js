(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function zv(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Hu={exports:{}},Tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function Gv(){if(jp)return Tt;jp=1;var a=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),M=Symbol.iterator;function x(F){return F===null||typeof F!="object"?null:(F=M&&F[M]||F["@@iterator"],typeof F=="function"?F:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,C={};function y(F,j,Ce){this.props=F,this.context=j,this.refs=C,this.updater=Ce||E}y.prototype.isReactComponent={},y.prototype.setState=function(F,j){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,j,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function S(){}S.prototype=y.prototype;function P(F,j,Ce){this.props=F,this.context=j,this.refs=C,this.updater=Ce||E}var k=P.prototype=new S;k.constructor=P,T(k,y.prototype),k.isPureReactComponent=!0;var D=Array.isArray,I=Object.prototype.hasOwnProperty,L={current:null},_={key:!0,ref:!0,__self:!0,__source:!0};function N(F,j,Ce){var ee,ge={},xe=null,Re=null;if(j!=null)for(ee in j.ref!==void 0&&(Re=j.ref),j.key!==void 0&&(xe=""+j.key),j)I.call(j,ee)&&!_.hasOwnProperty(ee)&&(ge[ee]=j[ee]);var ve=arguments.length-2;if(ve===1)ge.children=Ce;else if(1<ve){for(var Oe=Array(ve),gt=0;gt<ve;gt++)Oe[gt]=arguments[gt+2];ge.children=Oe}if(F&&F.defaultProps)for(ee in ve=F.defaultProps,ve)ge[ee]===void 0&&(ge[ee]=ve[ee]);return{$$typeof:a,type:F,key:xe,ref:Re,props:ge,_owner:L.current}}function G(F,j){return{$$typeof:a,type:F.type,key:j,ref:F.ref,props:F.props,_owner:F._owner}}function U(F){return typeof F=="object"&&F!==null&&F.$$typeof===a}function X(F){var j={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ce){return j[Ce]})}var Q=/\/+/g;function z(F,j){return typeof F=="object"&&F!==null&&F.key!=null?X(""+F.key):j.toString(36)}function ne(F,j,Ce,ee,ge){var xe=typeof F;(xe==="undefined"||xe==="boolean")&&(F=null);var Re=!1;if(F===null)Re=!0;else switch(xe){case"string":case"number":Re=!0;break;case"object":switch(F.$$typeof){case a:case e:Re=!0}}if(Re)return Re=F,ge=ge(Re),F=ee===""?"."+z(Re,0):ee,D(ge)?(Ce="",F!=null&&(Ce=F.replace(Q,"$&/")+"/"),ne(ge,j,Ce,"",function(gt){return gt})):ge!=null&&(U(ge)&&(ge=G(ge,Ce+(!ge.key||Re&&Re.key===ge.key?"":(""+ge.key).replace(Q,"$&/")+"/")+F)),j.push(ge)),1;if(Re=0,ee=ee===""?".":ee+":",D(F))for(var ve=0;ve<F.length;ve++){xe=F[ve];var Oe=ee+z(xe,ve);Re+=ne(xe,j,Ce,Oe,ge)}else if(Oe=x(F),typeof Oe=="function")for(F=Oe.call(F),ve=0;!(xe=F.next()).done;)xe=xe.value,Oe=ee+z(xe,ve++),Re+=ne(xe,j,Ce,Oe,ge);else if(xe==="object")throw j=String(F),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.");return Re}function ie(F,j,Ce){if(F==null)return F;var ee=[],ge=0;return ne(F,ee,"","",function(xe){return j.call(Ce,xe,ge++)}),ee}function de(F){if(F._status===-1){var j=F._result;j=j(),j.then(function(Ce){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ce)},function(Ce){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ce)}),F._status===-1&&(F._status=0,F._result=j)}if(F._status===1)return F._result.default;throw F._result}var K={current:null},H={transition:null},V={ReactCurrentDispatcher:K,ReactCurrentBatchConfig:H,ReactCurrentOwner:L};function q(){throw Error("act(...) is not supported in production builds of React.")}return Tt.Children={map:ie,forEach:function(F,j,Ce){ie(F,function(){j.apply(this,arguments)},Ce)},count:function(F){var j=0;return ie(F,function(){j++}),j},toArray:function(F){return ie(F,function(j){return j})||[]},only:function(F){if(!U(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},Tt.Component=y,Tt.Fragment=t,Tt.Profiler=o,Tt.PureComponent=P,Tt.StrictMode=r,Tt.Suspense=f,Tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=V,Tt.act=q,Tt.cloneElement=function(F,j,Ce){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ee=T({},F.props),ge=F.key,xe=F.ref,Re=F._owner;if(j!=null){if(j.ref!==void 0&&(xe=j.ref,Re=L.current),j.key!==void 0&&(ge=""+j.key),F.type&&F.type.defaultProps)var ve=F.type.defaultProps;for(Oe in j)I.call(j,Oe)&&!_.hasOwnProperty(Oe)&&(ee[Oe]=j[Oe]===void 0&&ve!==void 0?ve[Oe]:j[Oe])}var Oe=arguments.length-2;if(Oe===1)ee.children=Ce;else if(1<Oe){ve=Array(Oe);for(var gt=0;gt<Oe;gt++)ve[gt]=arguments[gt+2];ee.children=ve}return{$$typeof:a,type:F.type,key:ge,ref:xe,props:ee,_owner:Re}},Tt.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},Tt.createElement=N,Tt.createFactory=function(F){var j=N.bind(null,F);return j.type=F,j},Tt.createRef=function(){return{current:null}},Tt.forwardRef=function(F){return{$$typeof:p,render:F}},Tt.isValidElement=U,Tt.lazy=function(F){return{$$typeof:v,_payload:{_status:-1,_result:F},_init:de}},Tt.memo=function(F,j){return{$$typeof:g,type:F,compare:j===void 0?null:j}},Tt.startTransition=function(F){var j=H.transition;H.transition={};try{F()}finally{H.transition=j}},Tt.unstable_act=q,Tt.useCallback=function(F,j){return K.current.useCallback(F,j)},Tt.useContext=function(F){return K.current.useContext(F)},Tt.useDebugValue=function(){},Tt.useDeferredValue=function(F){return K.current.useDeferredValue(F)},Tt.useEffect=function(F,j){return K.current.useEffect(F,j)},Tt.useId=function(){return K.current.useId()},Tt.useImperativeHandle=function(F,j,Ce){return K.current.useImperativeHandle(F,j,Ce)},Tt.useInsertionEffect=function(F,j){return K.current.useInsertionEffect(F,j)},Tt.useLayoutEffect=function(F,j){return K.current.useLayoutEffect(F,j)},Tt.useMemo=function(F,j){return K.current.useMemo(F,j)},Tt.useReducer=function(F,j,Ce){return K.current.useReducer(F,j,Ce)},Tt.useRef=function(F){return K.current.useRef(F)},Tt.useState=function(F){return K.current.useState(F)},Tt.useSyncExternalStore=function(F,j,Ce){return K.current.useSyncExternalStore(F,j,Ce)},Tt.useTransition=function(){return K.current.useTransition()},Tt.version="18.3.1",Tt}var em;function cg(){return em||(em=1,Hu.exports=Gv()),Hu.exports}var Ge=cg();const h=zv(Ge);var xl={},Vu={exports:{}},Wn={},Wu={exports:{}},Xu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tm;function Hv(){return tm||(tm=1,(function(a){function e(H,V){var q=H.length;H.push(V);e:for(;0<q;){var F=q-1>>>1,j=H[F];if(0<o(j,V))H[F]=V,H[q]=j,q=F;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var V=H[0],q=H.pop();if(q!==V){H[0]=q;e:for(var F=0,j=H.length,Ce=j>>>1;F<Ce;){var ee=2*(F+1)-1,ge=H[ee],xe=ee+1,Re=H[xe];if(0>o(ge,q))xe<j&&0>o(Re,ge)?(H[F]=Re,H[xe]=q,F=xe):(H[F]=ge,H[ee]=q,F=ee);else if(xe<j&&0>o(Re,q))H[F]=Re,H[xe]=q,F=xe;else break e}}return V}function o(H,V){var q=H.sortIndex-V.sortIndex;return q!==0?q:H.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;a.unstable_now=function(){return l.now()}}else{var u=Date,p=u.now();a.unstable_now=function(){return u.now()-p}}var f=[],g=[],v=1,M=null,x=3,E=!1,T=!1,C=!1,y=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(H){for(var V=t(g);V!==null;){if(V.callback===null)r(g);else if(V.startTime<=H)r(g),V.sortIndex=V.expirationTime,e(f,V);else break;V=t(g)}}function D(H){if(C=!1,k(H),!T)if(t(f)!==null)T=!0,de(I);else{var V=t(g);V!==null&&K(D,V.startTime-H)}}function I(H,V){T=!1,C&&(C=!1,S(N),N=-1),E=!0;var q=x;try{for(k(V),M=t(f);M!==null&&(!(M.expirationTime>V)||H&&!X());){var F=M.callback;if(typeof F=="function"){M.callback=null,x=M.priorityLevel;var j=F(M.expirationTime<=V);V=a.unstable_now(),typeof j=="function"?M.callback=j:M===t(f)&&r(f),k(V)}else r(f);M=t(f)}if(M!==null)var Ce=!0;else{var ee=t(g);ee!==null&&K(D,ee.startTime-V),Ce=!1}return Ce}finally{M=null,x=q,E=!1}}var L=!1,_=null,N=-1,G=5,U=-1;function X(){return!(a.unstable_now()-U<G)}function Q(){if(_!==null){var H=a.unstable_now();U=H;var V=!0;try{V=_(!0,H)}finally{V?z():(L=!1,_=null)}}else L=!1}var z;if(typeof P=="function")z=function(){P(Q)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,ie=ne.port2;ne.port1.onmessage=Q,z=function(){ie.postMessage(null)}}else z=function(){y(Q,0)};function de(H){_=H,L||(L=!0,z())}function K(H,V){N=y(function(){H(a.unstable_now())},V)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(H){H.callback=null},a.unstable_continueExecution=function(){T||E||(T=!0,de(I))},a.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<H?Math.floor(1e3/H):5},a.unstable_getCurrentPriorityLevel=function(){return x},a.unstable_getFirstCallbackNode=function(){return t(f)},a.unstable_next=function(H){switch(x){case 1:case 2:case 3:var V=3;break;default:V=x}var q=x;x=V;try{return H()}finally{x=q}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(H,V){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var q=x;x=H;try{return V()}finally{x=q}},a.unstable_scheduleCallback=function(H,V,q){var F=a.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?F+q:F):q=F,H){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=q+j,H={id:v++,callback:V,priorityLevel:H,startTime:q,expirationTime:j,sortIndex:-1},q>F?(H.sortIndex=q,e(g,H),t(f)===null&&H===t(g)&&(C?(S(N),N=-1):C=!0,K(D,q-F))):(H.sortIndex=j,e(f,H),T||E||(T=!0,de(I))),H},a.unstable_shouldYield=X,a.unstable_wrapCallback=function(H){var V=x;return function(){var q=x;x=V;try{return H.apply(this,arguments)}finally{x=q}}}})(Xu)),Xu}var nm;function Vv(){return nm||(nm=1,Wu.exports=Hv()),Wu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function Wv(){if(im)return Wn;im=1;var a=cg(),e=Vv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,s=1;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var p=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},M={};function x(n){return f.call(M,n)?!0:f.call(v,n)?!1:g.test(n)?M[n]=!0:(v[n]=!0,!1)}function E(n,i,s,c){if(s!==null&&s.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:s!==null?!s.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T(n,i,s,c){if(i===null||typeof i>"u"||E(n,i,s,c))return!0;if(c)return!1;if(s!==null)switch(s.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function C(n,i,s,c,d,m,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=s,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=A}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new C(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new C(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new C(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new C(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new C(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new C(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new C(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new C(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new C(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,P);y[i]=new C(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,P);y[i]=new C(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,P);y[i]=new C(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new C(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new C(n,1,!1,n.toLowerCase(),null,!0,!0)});function k(n,i,s,c){var d=y.hasOwnProperty(i)?y[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,s,d,c)&&(s=null),c||d===null?x(i)&&(s===null?n.removeAttribute(i):n.setAttribute(i,""+s)):d.mustUseProperty?n[d.propertyName]=s===null?d.type===3?!1:"":s:(i=d.attributeName,c=d.attributeNamespace,s===null?n.removeAttribute(i):(d=d.type,s=d===3||d===4&&s===!0?"":""+s,c?n.setAttributeNS(c,i,s):n.setAttribute(i,s))))}var D=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,I=Symbol.for("react.element"),L=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),N=Symbol.for("react.strict_mode"),G=Symbol.for("react.profiler"),U=Symbol.for("react.provider"),X=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),K=Symbol.for("react.offscreen"),H=Symbol.iterator;function V(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var q=Object.assign,F;function j(n){if(F===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var Ce=!1;function ee(n,i){if(!n||Ce)return"";Ce=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ue){var c=ue}Reflect.construct(n,[],i)}else{try{i.call()}catch(ue){c=ue}n.call(i.prototype)}else{try{throw Error()}catch(ue){c=ue}n()}}catch(ue){if(ue&&c&&typeof ue.stack=="string"){for(var d=ue.stack.split(`
`),m=c.stack.split(`
`),A=d.length-1,O=m.length-1;1<=A&&0<=O&&d[A]!==m[O];)O--;for(;1<=A&&0<=O;A--,O--)if(d[A]!==m[O]){if(A!==1||O!==1)do if(A--,O--,0>O||d[A]!==m[O]){var Y=`
`+d[A].replace(" at new "," at ");return n.displayName&&Y.includes("<anonymous>")&&(Y=Y.replace("<anonymous>",n.displayName)),Y}while(1<=A&&0<=O);break}}}finally{Ce=!1,Error.prepareStackTrace=s}return(n=n?n.displayName||n.name:"")?j(n):""}function ge(n){switch(n.tag){case 5:return j(n.type);case 16:return j("Lazy");case 13:return j("Suspense");case 19:return j("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function xe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case _:return"Fragment";case L:return"Portal";case G:return"Profiler";case N:return"StrictMode";case z:return"Suspense";case ne:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case X:return(n.displayName||"Context")+".Consumer";case U:return(n._context.displayName||"Context")+".Provider";case Q:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ie:return i=n.displayName||null,i!==null?i:xe(n.type)||"Memo";case de:i=n._payload,n=n._init;try{return xe(n(i))}catch{}}return null}function Re(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(i);case 8:return i===N?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ve(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Oe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function gt(n){var i=Oe(n)?"checked":"value",s=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var d=s.get,m=s.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(A){c=""+A,m.call(this,A)}}),Object.defineProperty(n,i,{enumerable:s.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Ye(n){n._valueTracker||(n._valueTracker=gt(n))}function ct(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var s=i.getValue(),c="";return n&&(c=Oe(n)?n.checked?"true":"false":n.value),n=c,n!==s?(i.setValue(n),!0):!1}function Xe(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function rt(n,i){var s=i.checked;return q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??n._wrapperState.initialChecked})}function Ft(n,i){var s=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;s=ve(i.value!=null?i.value:s),n._wrapperState={initialChecked:c,initialValue:s,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Et(n,i){i=i.checked,i!=null&&k(n,"checked",i,!1)}function tn(n,i){Et(n,i);var s=ve(i.value),c=i.type;if(s!=null)c==="number"?(s===0&&n.value===""||n.value!=s)&&(n.value=""+s):n.value!==""+s&&(n.value=""+s);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?zt(n,i.type,s):i.hasOwnProperty("defaultValue")&&zt(n,i.type,ve(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function yt(n,i,s){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,s||i===n.value||(n.value=i),n.defaultValue=i}s=n.name,s!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,s!==""&&(n.name=s)}function zt(n,i,s){(i!=="number"||Xe(n.ownerDocument)!==n)&&(s==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+s&&(n.defaultValue=""+s))}var Mt=Array.isArray;function nn(n,i,s,c){if(n=n.options,i){i={};for(var d=0;d<s.length;d++)i["$"+s[d]]=!0;for(s=0;s<n.length;s++)d=i.hasOwnProperty("$"+n[s].value),n[s].selected!==d&&(n[s].selected=d),d&&c&&(n[s].defaultSelected=!0)}else{for(s=""+ve(s),i=null,d=0;d<n.length;d++){if(n[d].value===s){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function un(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Sn(n,i){var s=i.value;if(s==null){if(s=i.children,i=i.defaultValue,s!=null){if(i!=null)throw Error(t(92));if(Mt(s)){if(1<s.length)throw Error(t(93));s=s[0]}i=s}i==null&&(i=""),s=i}n._wrapperState={initialValue:ve(s)}}function Z(n,i){var s=ve(i.value),c=ve(i.defaultValue);s!=null&&(s=""+s,s!==n.value&&(n.value=s),i.defaultValue==null&&n.defaultValue!==s&&(n.defaultValue=s)),c!=null&&(n.defaultValue=""+c)}function rn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function wt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ut(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?wt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var we,qt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,s,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,s,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(we=we||document.createElement("div"),we.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=we.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function nt(n,i){if(i){var s=n.firstChild;if(s&&s===n.lastChild&&s.nodeType===3){s.nodeValue=i;return}}n.textContent=i}var te={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},b=["Webkit","ms","Moz","O"];Object.keys(te).forEach(function(n){b.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),te[i]=te[n]})});function w(n,i,s){return i==null||typeof i=="boolean"||i===""?"":s||typeof i!="number"||i===0||te.hasOwnProperty(n)&&te[n]?(""+i).trim():i+"px"}function $(n,i){n=n.style;for(var s in i)if(i.hasOwnProperty(s)){var c=s.indexOf("--")===0,d=w(s,i[s],c);s==="float"&&(s="cssFloat"),c?n.setProperty(s,d):n[s]=d}}var _e=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function he(n,i){if(i){if(_e[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ne(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Te=null;function pe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var me=null,Pe=null,He=null;function B(n){if(n=bs(n)){if(typeof me!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Io(i),me(n.stateNode,n.type,i))}}function fe(n){Pe?He?He.push(n):He=[n]:Pe=n}function Se(){if(Pe){var n=Pe,i=He;if(He=Pe=null,B(n),i)for(n=0;n<i.length;n++)B(i[n])}}function be(n,i){return n(i)}function Ue(){}var Fe=!1;function st(n,i,s){if(Fe)return n(i,s);Fe=!0;try{return be(n,i,s)}finally{Fe=!1,(Pe!==null||He!==null)&&(Ue(),Se())}}function ye(n,i){var s=n.stateNode;if(s===null)return null;var c=Io(s);if(c===null)return null;s=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(s&&typeof s!="function")throw Error(t(231,i,typeof s));return s}var ht=!1;if(p)try{var Ke={};Object.defineProperty(Ke,"passive",{get:function(){ht=!0}}),window.addEventListener("test",Ke,Ke),window.removeEventListener("test",Ke,Ke)}catch{ht=!1}function ke(n,i,s,c,d,m,A,O,Y){var ue=Array.prototype.slice.call(arguments,3);try{i.apply(s,ue)}catch(Me){this.onError(Me)}}var ft=!1,Vt=null,Rn=!1,ha=null,cs={onError:function(n){ft=!0,Vt=n}};function fc(n,i,s,c,d,m,A,O,Y){ft=!1,Vt=null,ke.apply(cs,arguments)}function mo(n,i,s,c,d,m,A,O,Y){if(fc.apply(this,arguments),ft){if(ft){var ue=Vt;ft=!1,Vt=null}else throw Error(t(198));Rn||(Rn=!0,ha=ue)}}function Ri(n){var i=n,s=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(s=i.return),n=i.return;while(n)}return i.tag===3?s:null}function Ci(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function pa(n){if(Ri(n)!==n)throw Error(t(188))}function go(n){var i=n.alternate;if(!i){if(i=Ri(n),i===null)throw Error(t(188));return i!==n?null:n}for(var s=n,c=i;;){var d=s.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){s=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===s)return pa(d),n;if(m===c)return pa(d),i;m=m.sibling}throw Error(t(188))}if(s.return!==c.return)s=d,c=m;else{for(var A=!1,O=d.child;O;){if(O===s){A=!0,s=d,c=m;break}if(O===c){A=!0,c=d,s=m;break}O=O.sibling}if(!A){for(O=m.child;O;){if(O===s){A=!0,s=m,c=d;break}if(O===c){A=!0,c=m,s=d;break}O=O.sibling}if(!A)throw Error(t(189))}}if(s.alternate!==c)throw Error(t(190))}if(s.tag!==3)throw Error(t(188));return s.stateNode.current===s?n:i}function us(n){return n=go(n),n!==null?Br(n):null}function Br(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Br(n);if(i!==null)return i;n=n.sibling}return null}var ds=e.unstable_scheduleCallback,fs=e.unstable_cancelCallback,zr=e.unstable_shouldYield,hc=e.unstable_requestPaint,Kt=e.unstable_now,vo=e.unstable_getCurrentPriorityLevel,hs=e.unstable_ImmediatePriority,_o=e.unstable_UserBlockingPriority,ma=e.unstable_NormalPriority,xo=e.unstable_LowPriority,R=e.unstable_IdlePriority,W=null,le=null;function ae(n){if(le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(W,n,void 0,(n.current.flags&128)===128)}catch{}}var re=Math.clz32?Math.clz32:Ie,De=Math.log,$e=Math.LN2;function Ie(n){return n>>>=0,n===0?32:31-(De(n)/$e|0)|0}var Be=64,it=4194304;function at(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function vt(n,i){var s=n.pendingLanes;if(s===0)return 0;var c=0,d=n.suspendedLanes,m=n.pingedLanes,A=s&268435455;if(A!==0){var O=A&~d;O!==0?c=at(O):(m&=A,m!==0&&(c=at(m)))}else A=s&~d,A!==0?c=at(A):m!==0&&(c=at(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=s&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)s=31-re(i),d=1<<s,c|=n[s],i&=~d;return c}function Je(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _t(n,i){for(var s=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var A=31-re(m),O=1<<A,Y=d[A];Y===-1?((O&s)===0||(O&c)!==0)&&(d[A]=Je(O,i)):Y<=i&&(n.expiredLanes|=O),m&=~O}}function Gt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ot(){var n=Be;return Be<<=1,(Be&4194240)===0&&(Be=64),n}function Lt(n){for(var i=[],s=0;31>s;s++)i.push(n);return i}function an(n,i,s){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-re(i),n[i]=s}function Ze(n,i){var s=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<s;){var d=31-re(s),m=1<<d;i[d]=0,c[d]=-1,n[d]=-1,s&=~m}}function pn(n,i){var s=n.entangledLanes|=i;for(n=n.entanglements;s;){var c=31-re(s),d=1<<c;d&i|n[c]&i&&(n[c]|=i),s&=~d}}var et=0;function bi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var mn,or,di,Ni,Rt,sn=!1,Cn=[],bt=null,Bt=null,gn=null,lr=new Map,ps=new Map,cr=[],l0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ff(n,i){switch(n){case"focusin":case"focusout":bt=null;break;case"dragenter":case"dragleave":Bt=null;break;case"mouseover":case"mouseout":gn=null;break;case"pointerover":case"pointerout":lr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ps.delete(i.pointerId)}}function ms(n,i,s,c,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:s,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=bs(i),i!==null&&or(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function c0(n,i,s,c,d){switch(i){case"focusin":return bt=ms(bt,n,i,s,c,d),!0;case"dragenter":return Bt=ms(Bt,n,i,s,c,d),!0;case"mouseover":return gn=ms(gn,n,i,s,c,d),!0;case"pointerover":var m=d.pointerId;return lr.set(m,ms(lr.get(m)||null,n,i,s,c,d)),!0;case"gotpointercapture":return m=d.pointerId,ps.set(m,ms(ps.get(m)||null,n,i,s,c,d)),!0}return!1}function Of(n){var i=Gr(n.target);if(i!==null){var s=Ri(i);if(s!==null){if(i=s.tag,i===13){if(i=Ci(s),i!==null){n.blockedOn=i,Rt(n.priority,function(){di(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){n.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}n.blockedOn=null}function yo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var s=mc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(s===null){s=n.nativeEvent;var c=new s.constructor(s.type,s);Te=c,s.target.dispatchEvent(c),Te=null}else return i=bs(s),i!==null&&or(i),n.blockedOn=s,!1;i.shift()}return!0}function kf(n,i,s){yo(n)&&s.delete(i)}function u0(){sn=!1,bt!==null&&yo(bt)&&(bt=null),Bt!==null&&yo(Bt)&&(Bt=null),gn!==null&&yo(gn)&&(gn=null),lr.forEach(kf),ps.forEach(kf)}function gs(n,i){n.blockedOn===i&&(n.blockedOn=null,sn||(sn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,u0)))}function vs(n){function i(d){return gs(d,n)}if(0<Cn.length){gs(Cn[0],n);for(var s=1;s<Cn.length;s++){var c=Cn[s];c.blockedOn===n&&(c.blockedOn=null)}}for(bt!==null&&gs(bt,n),Bt!==null&&gs(Bt,n),gn!==null&&gs(gn,n),lr.forEach(i),ps.forEach(i),s=0;s<cr.length;s++)c=cr[s],c.blockedOn===n&&(c.blockedOn=null);for(;0<cr.length&&(s=cr[0],s.blockedOn===null);)Of(s),s.blockedOn===null&&cr.shift()}var ga=D.ReactCurrentBatchConfig,So=!0;function d0(n,i,s,c){var d=et,m=ga.transition;ga.transition=null;try{et=1,pc(n,i,s,c)}finally{et=d,ga.transition=m}}function f0(n,i,s,c){var d=et,m=ga.transition;ga.transition=null;try{et=4,pc(n,i,s,c)}finally{et=d,ga.transition=m}}function pc(n,i,s,c){if(So){var d=mc(n,i,s,c);if(d===null)Lc(n,i,c,Eo,s),Ff(n,c);else if(c0(d,n,i,s,c))c.stopPropagation();else if(Ff(n,c),i&4&&-1<l0.indexOf(n)){for(;d!==null;){var m=bs(d);if(m!==null&&mn(m),m=mc(n,i,s,c),m===null&&Lc(n,i,c,Eo,s),m===d)break;d=m}d!==null&&c.stopPropagation()}else Lc(n,i,c,null,s)}}var Eo=null;function mc(n,i,s,c){if(Eo=null,n=pe(c),n=Gr(n),n!==null)if(i=Ri(n),i===null)n=null;else if(s=i.tag,s===13){if(n=Ci(i),n!==null)return n;n=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Eo=n,null}function Bf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(vo()){case hs:return 1;case _o:return 4;case ma:case xo:return 16;case R:return 536870912;default:return 16}default:return 16}}var ur=null,gc=null,Mo=null;function zf(){if(Mo)return Mo;var n,i=gc,s=i.length,c,d="value"in ur?ur.value:ur.textContent,m=d.length;for(n=0;n<s&&i[n]===d[n];n++);var A=s-n;for(c=1;c<=A&&i[s-c]===d[m-c];c++);return Mo=d.slice(n,1<c?1-c:void 0)}function wo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function To(){return!0}function Gf(){return!1}function qn(n){function i(s,c,d,m,A){this._reactName=s,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=A,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(s=n[O],this[O]=s?s(m):m[O]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?To:Gf,this.isPropagationStopped=Gf,this}return q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=To)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=To)},persist:function(){},isPersistent:To}),i}var va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vc=qn(va),_s=q({},va,{view:0,detail:0}),h0=qn(_s),_c,xc,xs,Ao=q({},_s,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==xs&&(xs&&n.type==="mousemove"?(_c=n.screenX-xs.screenX,xc=n.screenY-xs.screenY):xc=_c=0,xs=n),_c)},movementY:function(n){return"movementY"in n?n.movementY:xc}}),Hf=qn(Ao),p0=q({},Ao,{dataTransfer:0}),m0=qn(p0),g0=q({},_s,{relatedTarget:0}),yc=qn(g0),v0=q({},va,{animationName:0,elapsedTime:0,pseudoElement:0}),_0=qn(v0),x0=q({},va,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),y0=qn(x0),S0=q({},va,{data:0}),Vf=qn(S0),E0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},M0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},w0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function T0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=w0[n])?!!i[n]:!1}function Sc(){return T0}var A0=q({},_s,{key:function(n){if(n.key){var i=E0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=wo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?M0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sc,charCode:function(n){return n.type==="keypress"?wo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?wo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),R0=qn(A0),C0=q({},Ao,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wf=qn(C0),b0=q({},_s,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sc}),N0=qn(b0),P0=q({},va,{propertyName:0,elapsedTime:0,pseudoElement:0}),L0=qn(P0),D0=q({},Ao,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),I0=qn(D0),U0=[9,13,27,32],Ec=p&&"CompositionEvent"in window,ys=null;p&&"documentMode"in document&&(ys=document.documentMode);var F0=p&&"TextEvent"in window&&!ys,Xf=p&&(!Ec||ys&&8<ys&&11>=ys),Yf=" ",qf=!1;function Kf(n,i){switch(n){case"keyup":return U0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $f(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var _a=!1;function O0(n,i){switch(n){case"compositionend":return $f(i);case"keypress":return i.which!==32?null:(qf=!0,Yf);case"textInput":return n=i.data,n===Yf&&qf?null:n;default:return null}}function k0(n,i){if(_a)return n==="compositionend"||!Ec&&Kf(n,i)?(n=zf(),Mo=gc=ur=null,_a=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Xf&&i.locale!=="ko"?null:i.data;default:return null}}var B0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!B0[n.type]:i==="textarea"}function Qf(n,i,s,c){fe(c),i=Po(i,"onChange"),0<i.length&&(s=new vc("onChange","change",null,s,c),n.push({event:s,listeners:i}))}var Ss=null,Es=null;function z0(n){mh(n,0)}function Ro(n){var i=Ma(n);if(ct(i))return n}function G0(n,i){if(n==="change")return i}var Jf=!1;if(p){var Mc;if(p){var wc="oninput"in document;if(!wc){var jf=document.createElement("div");jf.setAttribute("oninput","return;"),wc=typeof jf.oninput=="function"}Mc=wc}else Mc=!1;Jf=Mc&&(!document.documentMode||9<document.documentMode)}function eh(){Ss&&(Ss.detachEvent("onpropertychange",th),Es=Ss=null)}function th(n){if(n.propertyName==="value"&&Ro(Es)){var i=[];Qf(i,Es,n,pe(n)),st(z0,i)}}function H0(n,i,s){n==="focusin"?(eh(),Ss=i,Es=s,Ss.attachEvent("onpropertychange",th)):n==="focusout"&&eh()}function V0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ro(Es)}function W0(n,i){if(n==="click")return Ro(i)}function X0(n,i){if(n==="input"||n==="change")return Ro(i)}function Y0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:Y0;function Ms(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var s=Object.keys(n),c=Object.keys(i);if(s.length!==c.length)return!1;for(c=0;c<s.length;c++){var d=s[c];if(!f.call(i,d)||!fi(n[d],i[d]))return!1}return!0}function nh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ih(n,i){var s=nh(n);n=0;for(var c;s;){if(s.nodeType===3){if(c=n+s.textContent.length,n<=i&&c>=i)return{node:s,offset:i-n};n=c}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=nh(s)}}function rh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?rh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function ah(){for(var n=window,i=Xe();i instanceof n.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)n=i.contentWindow;else break;i=Xe(n.document)}return i}function Tc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function q0(n){var i=ah(),s=n.focusedElem,c=n.selectionRange;if(i!==s&&s&&s.ownerDocument&&rh(s.ownerDocument.documentElement,s)){if(c!==null&&Tc(s)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in s)s.selectionStart=i,s.selectionEnd=Math.min(n,s.value.length);else if(n=(i=s.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=s.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!n.extend&&m>c&&(d=c,c=m,m=d),d=ih(s,m);var A=ih(s,c);d&&A&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=s;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<i.length;s++)n=i[s],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var K0=p&&"documentMode"in document&&11>=document.documentMode,xa=null,Ac=null,ws=null,Rc=!1;function sh(n,i,s){var c=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Rc||xa==null||xa!==Xe(c)||(c=xa,"selectionStart"in c&&Tc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ws&&Ms(ws,c)||(ws=c,c=Po(Ac,"onSelect"),0<c.length&&(i=new vc("onSelect","select",null,i,s),n.push({event:i,listeners:c}),i.target=xa)))}function Co(n,i){var s={};return s[n.toLowerCase()]=i.toLowerCase(),s["Webkit"+n]="webkit"+i,s["Moz"+n]="moz"+i,s}var ya={animationend:Co("Animation","AnimationEnd"),animationiteration:Co("Animation","AnimationIteration"),animationstart:Co("Animation","AnimationStart"),transitionend:Co("Transition","TransitionEnd")},Cc={},oh={};p&&(oh=document.createElement("div").style,"AnimationEvent"in window||(delete ya.animationend.animation,delete ya.animationiteration.animation,delete ya.animationstart.animation),"TransitionEvent"in window||delete ya.transitionend.transition);function bo(n){if(Cc[n])return Cc[n];if(!ya[n])return n;var i=ya[n],s;for(s in i)if(i.hasOwnProperty(s)&&s in oh)return Cc[n]=i[s];return n}var lh=bo("animationend"),ch=bo("animationiteration"),uh=bo("animationstart"),dh=bo("transitionend"),fh=new Map,hh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dr(n,i){fh.set(n,i),l(i,[n])}for(var bc=0;bc<hh.length;bc++){var Nc=hh[bc],$0=Nc.toLowerCase(),Z0=Nc[0].toUpperCase()+Nc.slice(1);dr($0,"on"+Z0)}dr(lh,"onAnimationEnd"),dr(ch,"onAnimationIteration"),dr(uh,"onAnimationStart"),dr("dblclick","onDoubleClick"),dr("focusin","onFocus"),dr("focusout","onBlur"),dr(dh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ts="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Q0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ts));function ph(n,i,s){var c=n.type||"unknown-event";n.currentTarget=s,mo(c,i,void 0,n),n.currentTarget=null}function mh(n,i){i=(i&4)!==0;for(var s=0;s<n.length;s++){var c=n[s],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var A=c.length-1;0<=A;A--){var O=c[A],Y=O.instance,ue=O.currentTarget;if(O=O.listener,Y!==m&&d.isPropagationStopped())break e;ph(d,O,ue),m=Y}else for(A=0;A<c.length;A++){if(O=c[A],Y=O.instance,ue=O.currentTarget,O=O.listener,Y!==m&&d.isPropagationStopped())break e;ph(d,O,ue),m=Y}}}if(Rn)throw n=ha,Rn=!1,ha=null,n}function Wt(n,i){var s=i[kc];s===void 0&&(s=i[kc]=new Set);var c=n+"__bubble";s.has(c)||(gh(i,n,2,!1),s.add(c))}function Pc(n,i,s){var c=0;i&&(c|=4),gh(s,n,c,i)}var No="_reactListening"+Math.random().toString(36).slice(2);function As(n){if(!n[No]){n[No]=!0,r.forEach(function(s){s!=="selectionchange"&&(Q0.has(s)||Pc(s,!1,n),Pc(s,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[No]||(i[No]=!0,Pc("selectionchange",!1,i))}}function gh(n,i,s,c){switch(Bf(i)){case 1:var d=d0;break;case 4:d=f0;break;default:d=pc}s=d.bind(null,i,s,n),d=void 0,!ht||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,s,{capture:!0,passive:d}):n.addEventListener(i,s,!0):d!==void 0?n.addEventListener(i,s,{passive:d}):n.addEventListener(i,s,!1)}function Lc(n,i,s,c,d){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var O=c.stateNode.containerInfo;if(O===d||O.nodeType===8&&O.parentNode===d)break;if(A===4)for(A=c.return;A!==null;){var Y=A.tag;if((Y===3||Y===4)&&(Y=A.stateNode.containerInfo,Y===d||Y.nodeType===8&&Y.parentNode===d))return;A=A.return}for(;O!==null;){if(A=Gr(O),A===null)return;if(Y=A.tag,Y===5||Y===6){c=m=A;continue e}O=O.parentNode}}c=c.return}st(function(){var ue=m,Me=pe(s),Ae=[];e:{var Ee=fh.get(n);if(Ee!==void 0){var Ve=vc,Qe=n;switch(n){case"keypress":if(wo(s)===0)break e;case"keydown":case"keyup":Ve=R0;break;case"focusin":Qe="focus",Ve=yc;break;case"focusout":Qe="blur",Ve=yc;break;case"beforeblur":case"afterblur":Ve=yc;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ve=Hf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ve=m0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ve=N0;break;case lh:case ch:case uh:Ve=_0;break;case dh:Ve=L0;break;case"scroll":Ve=h0;break;case"wheel":Ve=I0;break;case"copy":case"cut":case"paste":Ve=y0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ve=Wf}var je=(i&4)!==0,cn=!je&&n==="scroll",se=je?Ee!==null?Ee+"Capture":null:Ee;je=[];for(var J=ue,ce;J!==null;){ce=J;var Le=ce.stateNode;if(ce.tag===5&&Le!==null&&(ce=Le,se!==null&&(Le=ye(J,se),Le!=null&&je.push(Rs(J,Le,ce)))),cn)break;J=J.return}0<je.length&&(Ee=new Ve(Ee,Qe,null,s,Me),Ae.push({event:Ee,listeners:je}))}}if((i&7)===0){e:{if(Ee=n==="mouseover"||n==="pointerover",Ve=n==="mouseout"||n==="pointerout",Ee&&s!==Te&&(Qe=s.relatedTarget||s.fromElement)&&(Gr(Qe)||Qe[Vi]))break e;if((Ve||Ee)&&(Ee=Me.window===Me?Me:(Ee=Me.ownerDocument)?Ee.defaultView||Ee.parentWindow:window,Ve?(Qe=s.relatedTarget||s.toElement,Ve=ue,Qe=Qe?Gr(Qe):null,Qe!==null&&(cn=Ri(Qe),Qe!==cn||Qe.tag!==5&&Qe.tag!==6)&&(Qe=null)):(Ve=null,Qe=ue),Ve!==Qe)){if(je=Hf,Le="onMouseLeave",se="onMouseEnter",J="mouse",(n==="pointerout"||n==="pointerover")&&(je=Wf,Le="onPointerLeave",se="onPointerEnter",J="pointer"),cn=Ve==null?Ee:Ma(Ve),ce=Qe==null?Ee:Ma(Qe),Ee=new je(Le,J+"leave",Ve,s,Me),Ee.target=cn,Ee.relatedTarget=ce,Le=null,Gr(Me)===ue&&(je=new je(se,J+"enter",Qe,s,Me),je.target=ce,je.relatedTarget=cn,Le=je),cn=Le,Ve&&Qe)t:{for(je=Ve,se=Qe,J=0,ce=je;ce;ce=Sa(ce))J++;for(ce=0,Le=se;Le;Le=Sa(Le))ce++;for(;0<J-ce;)je=Sa(je),J--;for(;0<ce-J;)se=Sa(se),ce--;for(;J--;){if(je===se||se!==null&&je===se.alternate)break t;je=Sa(je),se=Sa(se)}je=null}else je=null;Ve!==null&&vh(Ae,Ee,Ve,je,!1),Qe!==null&&cn!==null&&vh(Ae,cn,Qe,je,!0)}}e:{if(Ee=ue?Ma(ue):window,Ve=Ee.nodeName&&Ee.nodeName.toLowerCase(),Ve==="select"||Ve==="input"&&Ee.type==="file")var tt=G0;else if(Zf(Ee))if(Jf)tt=X0;else{tt=V0;var ot=H0}else(Ve=Ee.nodeName)&&Ve.toLowerCase()==="input"&&(Ee.type==="checkbox"||Ee.type==="radio")&&(tt=W0);if(tt&&(tt=tt(n,ue))){Qf(Ae,tt,s,Me);break e}ot&&ot(n,Ee,ue),n==="focusout"&&(ot=Ee._wrapperState)&&ot.controlled&&Ee.type==="number"&&zt(Ee,"number",Ee.value)}switch(ot=ue?Ma(ue):window,n){case"focusin":(Zf(ot)||ot.contentEditable==="true")&&(xa=ot,Ac=ue,ws=null);break;case"focusout":ws=Ac=xa=null;break;case"mousedown":Rc=!0;break;case"contextmenu":case"mouseup":case"dragend":Rc=!1,sh(Ae,s,Me);break;case"selectionchange":if(K0)break;case"keydown":case"keyup":sh(Ae,s,Me)}var lt;if(Ec)e:{switch(n){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else _a?Kf(n,s)&&(ut="onCompositionEnd"):n==="keydown"&&s.keyCode===229&&(ut="onCompositionStart");ut&&(Xf&&s.locale!=="ko"&&(_a||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&_a&&(lt=zf()):(ur=Me,gc="value"in ur?ur.value:ur.textContent,_a=!0)),ot=Po(ue,ut),0<ot.length&&(ut=new Vf(ut,n,null,s,Me),Ae.push({event:ut,listeners:ot}),lt?ut.data=lt:(lt=$f(s),lt!==null&&(ut.data=lt)))),(lt=F0?O0(n,s):k0(n,s))&&(ue=Po(ue,"onBeforeInput"),0<ue.length&&(Me=new Vf("onBeforeInput","beforeinput",null,s,Me),Ae.push({event:Me,listeners:ue}),Me.data=lt))}mh(Ae,i)})}function Rs(n,i,s){return{instance:n,listener:i,currentTarget:s}}function Po(n,i){for(var s=i+"Capture",c=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=ye(n,s),m!=null&&c.unshift(Rs(n,m,d)),m=ye(n,i),m!=null&&c.push(Rs(n,m,d))),n=n.return}return c}function Sa(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function vh(n,i,s,c,d){for(var m=i._reactName,A=[];s!==null&&s!==c;){var O=s,Y=O.alternate,ue=O.stateNode;if(Y!==null&&Y===c)break;O.tag===5&&ue!==null&&(O=ue,d?(Y=ye(s,m),Y!=null&&A.unshift(Rs(s,Y,O))):d||(Y=ye(s,m),Y!=null&&A.push(Rs(s,Y,O)))),s=s.return}A.length!==0&&n.push({event:i,listeners:A})}var J0=/\r\n?/g,j0=/\u0000|\uFFFD/g;function _h(n){return(typeof n=="string"?n:""+n).replace(J0,`
`).replace(j0,"")}function Lo(n,i,s){if(i=_h(i),_h(n)!==i&&s)throw Error(t(425))}function Do(){}var Dc=null,Ic=null;function Uc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Fc=typeof setTimeout=="function"?setTimeout:void 0,ev=typeof clearTimeout=="function"?clearTimeout:void 0,xh=typeof Promise=="function"?Promise:void 0,tv=typeof queueMicrotask=="function"?queueMicrotask:typeof xh<"u"?function(n){return xh.resolve(null).then(n).catch(nv)}:Fc;function nv(n){setTimeout(function(){throw n})}function Oc(n,i){var s=i,c=0;do{var d=s.nextSibling;if(n.removeChild(s),d&&d.nodeType===8)if(s=d.data,s==="/$"){if(c===0){n.removeChild(d),vs(i);return}c--}else s!=="$"&&s!=="$?"&&s!=="$!"||c++;s=d}while(s);vs(i)}function fr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function yh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var s=n.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return n;i--}else s==="/$"&&i++}n=n.previousSibling}return null}var Ea=Math.random().toString(36).slice(2),Pi="__reactFiber$"+Ea,Cs="__reactProps$"+Ea,Vi="__reactContainer$"+Ea,kc="__reactEvents$"+Ea,iv="__reactListeners$"+Ea,rv="__reactHandles$"+Ea;function Gr(n){var i=n[Pi];if(i)return i;for(var s=n.parentNode;s;){if(i=s[Vi]||s[Pi]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(n=yh(n);n!==null;){if(s=n[Pi])return s;n=yh(n)}return i}n=s,s=n.parentNode}return null}function bs(n){return n=n[Pi]||n[Vi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ma(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Io(n){return n[Cs]||null}var Bc=[],wa=-1;function hr(n){return{current:n}}function Xt(n){0>wa||(n.current=Bc[wa],Bc[wa]=null,wa--)}function Ht(n,i){wa++,Bc[wa]=n.current,n.current=i}var pr={},bn=hr(pr),Bn=hr(!1),Hr=pr;function Ta(n,i){var s=n.type.contextTypes;if(!s)return pr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in s)d[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function zn(n){return n=n.childContextTypes,n!=null}function Uo(){Xt(Bn),Xt(bn)}function Sh(n,i,s){if(bn.current!==pr)throw Error(t(168));Ht(bn,i),Ht(Bn,s)}function Eh(n,i,s){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return s;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,Re(n)||"Unknown",d));return q({},s,c)}function Fo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||pr,Hr=bn.current,Ht(bn,n),Ht(Bn,Bn.current),!0}function Mh(n,i,s){var c=n.stateNode;if(!c)throw Error(t(169));s?(n=Eh(n,i,Hr),c.__reactInternalMemoizedMergedChildContext=n,Xt(Bn),Xt(bn),Ht(bn,n)):Xt(Bn),Ht(Bn,s)}var Wi=null,Oo=!1,zc=!1;function wh(n){Wi===null?Wi=[n]:Wi.push(n)}function av(n){Oo=!0,wh(n)}function mr(){if(!zc&&Wi!==null){zc=!0;var n=0,i=et;try{var s=Wi;for(et=1;n<s.length;n++){var c=s[n];do c=c(!0);while(c!==null)}Wi=null,Oo=!1}catch(d){throw Wi!==null&&(Wi=Wi.slice(n+1)),ds(hs,mr),d}finally{et=i,zc=!1}}return null}var Aa=[],Ra=0,ko=null,Bo=0,ii=[],ri=0,Vr=null,Xi=1,Yi="";function Wr(n,i){Aa[Ra++]=Bo,Aa[Ra++]=ko,ko=n,Bo=i}function Th(n,i,s){ii[ri++]=Xi,ii[ri++]=Yi,ii[ri++]=Vr,Vr=n;var c=Xi;n=Yi;var d=32-re(c)-1;c&=~(1<<d),s+=1;var m=32-re(i)+d;if(30<m){var A=d-d%5;m=(c&(1<<A)-1).toString(32),c>>=A,d-=A,Xi=1<<32-re(i)+d|s<<d|c,Yi=m+n}else Xi=1<<m|s<<d|c,Yi=n}function Gc(n){n.return!==null&&(Wr(n,1),Th(n,1,0))}function Hc(n){for(;n===ko;)ko=Aa[--Ra],Aa[Ra]=null,Bo=Aa[--Ra],Aa[Ra]=null;for(;n===Vr;)Vr=ii[--ri],ii[ri]=null,Yi=ii[--ri],ii[ri]=null,Xi=ii[--ri],ii[ri]=null}var Kn=null,$n=null,$t=!1,hi=null;function Ah(n,i){var s=li(5,null,null,0);s.elementType="DELETED",s.stateNode=i,s.return=n,i=n.deletions,i===null?(n.deletions=[s],n.flags|=16):i.push(s)}function Rh(n,i){switch(n.tag){case 5:var s=n.type;return i=i.nodeType!==1||s.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Kn=n,$n=fr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Kn=n,$n=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(s=Vr!==null?{id:Xi,overflow:Yi}:null,n.memoizedState={dehydrated:i,treeContext:s,retryLane:1073741824},s=li(18,null,null,0),s.stateNode=i,s.return=n,n.child=s,Kn=n,$n=null,!0):!1;default:return!1}}function Vc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Wc(n){if($t){var i=$n;if(i){var s=i;if(!Rh(n,i)){if(Vc(n))throw Error(t(418));i=fr(s.nextSibling);var c=Kn;i&&Rh(n,i)?Ah(c,s):(n.flags=n.flags&-4097|2,$t=!1,Kn=n)}}else{if(Vc(n))throw Error(t(418));n.flags=n.flags&-4097|2,$t=!1,Kn=n}}}function Ch(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Kn=n}function zo(n){if(n!==Kn)return!1;if(!$t)return Ch(n),$t=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Uc(n.type,n.memoizedProps)),i&&(i=$n)){if(Vc(n))throw bh(),Error(t(418));for(;i;)Ah(n,i),i=fr(i.nextSibling)}if(Ch(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var s=n.data;if(s==="/$"){if(i===0){$n=fr(n.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++}n=n.nextSibling}$n=null}}else $n=Kn?fr(n.stateNode.nextSibling):null;return!0}function bh(){for(var n=$n;n;)n=fr(n.nextSibling)}function Ca(){$n=Kn=null,$t=!1}function Xc(n){hi===null?hi=[n]:hi.push(n)}var sv=D.ReactCurrentBatchConfig;function Ns(n,i,s){if(n=s.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(t(309));var c=s.stateNode}if(!c)throw Error(t(147,n));var d=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(A){var O=d.refs;A===null?delete O[m]:O[m]=A},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!s._owner)throw Error(t(290,n))}return n}function Go(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Nh(n){var i=n._init;return i(n._payload)}function Ph(n){function i(se,J){if(n){var ce=se.deletions;ce===null?(se.deletions=[J],se.flags|=16):ce.push(J)}}function s(se,J){if(!n)return null;for(;J!==null;)i(se,J),J=J.sibling;return null}function c(se,J){for(se=new Map;J!==null;)J.key!==null?se.set(J.key,J):se.set(J.index,J),J=J.sibling;return se}function d(se,J){return se=Mr(se,J),se.index=0,se.sibling=null,se}function m(se,J,ce){return se.index=ce,n?(ce=se.alternate,ce!==null?(ce=ce.index,ce<J?(se.flags|=2,J):ce):(se.flags|=2,J)):(se.flags|=1048576,J)}function A(se){return n&&se.alternate===null&&(se.flags|=2),se}function O(se,J,ce,Le){return J===null||J.tag!==6?(J=Fu(ce,se.mode,Le),J.return=se,J):(J=d(J,ce),J.return=se,J)}function Y(se,J,ce,Le){var tt=ce.type;return tt===_?Me(se,J,ce.props.children,Le,ce.key):J!==null&&(J.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===de&&Nh(tt)===J.type)?(Le=d(J,ce.props),Le.ref=Ns(se,J,ce),Le.return=se,Le):(Le=dl(ce.type,ce.key,ce.props,null,se.mode,Le),Le.ref=Ns(se,J,ce),Le.return=se,Le)}function ue(se,J,ce,Le){return J===null||J.tag!==4||J.stateNode.containerInfo!==ce.containerInfo||J.stateNode.implementation!==ce.implementation?(J=Ou(ce,se.mode,Le),J.return=se,J):(J=d(J,ce.children||[]),J.return=se,J)}function Me(se,J,ce,Le,tt){return J===null||J.tag!==7?(J=Jr(ce,se.mode,Le,tt),J.return=se,J):(J=d(J,ce),J.return=se,J)}function Ae(se,J,ce){if(typeof J=="string"&&J!==""||typeof J=="number")return J=Fu(""+J,se.mode,ce),J.return=se,J;if(typeof J=="object"&&J!==null){switch(J.$$typeof){case I:return ce=dl(J.type,J.key,J.props,null,se.mode,ce),ce.ref=Ns(se,null,J),ce.return=se,ce;case L:return J=Ou(J,se.mode,ce),J.return=se,J;case de:var Le=J._init;return Ae(se,Le(J._payload),ce)}if(Mt(J)||V(J))return J=Jr(J,se.mode,ce,null),J.return=se,J;Go(se,J)}return null}function Ee(se,J,ce,Le){var tt=J!==null?J.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number")return tt!==null?null:O(se,J,""+ce,Le);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case I:return ce.key===tt?Y(se,J,ce,Le):null;case L:return ce.key===tt?ue(se,J,ce,Le):null;case de:return tt=ce._init,Ee(se,J,tt(ce._payload),Le)}if(Mt(ce)||V(ce))return tt!==null?null:Me(se,J,ce,Le,null);Go(se,ce)}return null}function Ve(se,J,ce,Le,tt){if(typeof Le=="string"&&Le!==""||typeof Le=="number")return se=se.get(ce)||null,O(J,se,""+Le,tt);if(typeof Le=="object"&&Le!==null){switch(Le.$$typeof){case I:return se=se.get(Le.key===null?ce:Le.key)||null,Y(J,se,Le,tt);case L:return se=se.get(Le.key===null?ce:Le.key)||null,ue(J,se,Le,tt);case de:var ot=Le._init;return Ve(se,J,ce,ot(Le._payload),tt)}if(Mt(Le)||V(Le))return se=se.get(ce)||null,Me(J,se,Le,tt,null);Go(J,Le)}return null}function Qe(se,J,ce,Le){for(var tt=null,ot=null,lt=J,ut=J=0,wn=null;lt!==null&&ut<ce.length;ut++){lt.index>ut?(wn=lt,lt=null):wn=lt.sibling;var Pt=Ee(se,lt,ce[ut],Le);if(Pt===null){lt===null&&(lt=wn);break}n&&lt&&Pt.alternate===null&&i(se,lt),J=m(Pt,J,ut),ot===null?tt=Pt:ot.sibling=Pt,ot=Pt,lt=wn}if(ut===ce.length)return s(se,lt),$t&&Wr(se,ut),tt;if(lt===null){for(;ut<ce.length;ut++)lt=Ae(se,ce[ut],Le),lt!==null&&(J=m(lt,J,ut),ot===null?tt=lt:ot.sibling=lt,ot=lt);return $t&&Wr(se,ut),tt}for(lt=c(se,lt);ut<ce.length;ut++)wn=Ve(lt,se,ut,ce[ut],Le),wn!==null&&(n&&wn.alternate!==null&&lt.delete(wn.key===null?ut:wn.key),J=m(wn,J,ut),ot===null?tt=wn:ot.sibling=wn,ot=wn);return n&&lt.forEach(function(wr){return i(se,wr)}),$t&&Wr(se,ut),tt}function je(se,J,ce,Le){var tt=V(ce);if(typeof tt!="function")throw Error(t(150));if(ce=tt.call(ce),ce==null)throw Error(t(151));for(var ot=tt=null,lt=J,ut=J=0,wn=null,Pt=ce.next();lt!==null&&!Pt.done;ut++,Pt=ce.next()){lt.index>ut?(wn=lt,lt=null):wn=lt.sibling;var wr=Ee(se,lt,Pt.value,Le);if(wr===null){lt===null&&(lt=wn);break}n&&lt&&wr.alternate===null&&i(se,lt),J=m(wr,J,ut),ot===null?tt=wr:ot.sibling=wr,ot=wr,lt=wn}if(Pt.done)return s(se,lt),$t&&Wr(se,ut),tt;if(lt===null){for(;!Pt.done;ut++,Pt=ce.next())Pt=Ae(se,Pt.value,Le),Pt!==null&&(J=m(Pt,J,ut),ot===null?tt=Pt:ot.sibling=Pt,ot=Pt);return $t&&Wr(se,ut),tt}for(lt=c(se,lt);!Pt.done;ut++,Pt=ce.next())Pt=Ve(lt,se,ut,Pt.value,Le),Pt!==null&&(n&&Pt.alternate!==null&&lt.delete(Pt.key===null?ut:Pt.key),J=m(Pt,J,ut),ot===null?tt=Pt:ot.sibling=Pt,ot=Pt);return n&&lt.forEach(function(Bv){return i(se,Bv)}),$t&&Wr(se,ut),tt}function cn(se,J,ce,Le){if(typeof ce=="object"&&ce!==null&&ce.type===_&&ce.key===null&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case I:e:{for(var tt=ce.key,ot=J;ot!==null;){if(ot.key===tt){if(tt=ce.type,tt===_){if(ot.tag===7){s(se,ot.sibling),J=d(ot,ce.props.children),J.return=se,se=J;break e}}else if(ot.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===de&&Nh(tt)===ot.type){s(se,ot.sibling),J=d(ot,ce.props),J.ref=Ns(se,ot,ce),J.return=se,se=J;break e}s(se,ot);break}else i(se,ot);ot=ot.sibling}ce.type===_?(J=Jr(ce.props.children,se.mode,Le,ce.key),J.return=se,se=J):(Le=dl(ce.type,ce.key,ce.props,null,se.mode,Le),Le.ref=Ns(se,J,ce),Le.return=se,se=Le)}return A(se);case L:e:{for(ot=ce.key;J!==null;){if(J.key===ot)if(J.tag===4&&J.stateNode.containerInfo===ce.containerInfo&&J.stateNode.implementation===ce.implementation){s(se,J.sibling),J=d(J,ce.children||[]),J.return=se,se=J;break e}else{s(se,J);break}else i(se,J);J=J.sibling}J=Ou(ce,se.mode,Le),J.return=se,se=J}return A(se);case de:return ot=ce._init,cn(se,J,ot(ce._payload),Le)}if(Mt(ce))return Qe(se,J,ce,Le);if(V(ce))return je(se,J,ce,Le);Go(se,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"?(ce=""+ce,J!==null&&J.tag===6?(s(se,J.sibling),J=d(J,ce),J.return=se,se=J):(s(se,J),J=Fu(ce,se.mode,Le),J.return=se,se=J),A(se)):s(se,J)}return cn}var ba=Ph(!0),Lh=Ph(!1),Ho=hr(null),Vo=null,Na=null,Yc=null;function qc(){Yc=Na=Vo=null}function Kc(n){var i=Ho.current;Xt(Ho),n._currentValue=i}function $c(n,i,s){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===s)break;n=n.return}}function Pa(n,i){Vo=n,Yc=Na=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Gn=!0),n.firstContext=null)}function ai(n){var i=n._currentValue;if(Yc!==n)if(n={context:n,memoizedValue:i,next:null},Na===null){if(Vo===null)throw Error(t(308));Na=n,Vo.dependencies={lanes:0,firstContext:n}}else Na=Na.next=n;return i}var Xr=null;function Zc(n){Xr===null?Xr=[n]:Xr.push(n)}function Dh(n,i,s,c){var d=i.interleaved;return d===null?(s.next=s,Zc(i)):(s.next=d.next,d.next=s),i.interleaved=s,qi(n,c)}function qi(n,i){n.lanes|=i;var s=n.alternate;for(s!==null&&(s.lanes|=i),s=n,n=n.return;n!==null;)n.childLanes|=i,s=n.alternate,s!==null&&(s.childLanes|=i),s=n,n=n.return;return s.tag===3?s.stateNode:null}var gr=!1;function Qc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ih(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ki(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function vr(n,i,s){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Nt&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,qi(n,s)}return d=c.interleaved,d===null?(i.next=i,Zc(c)):(i.next=d.next,d.next=i),c.interleaved=i,qi(n,s)}function Wo(n,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,s|=c,i.lanes=s,pn(n,s)}}function Uh(n,i){var s=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,s===c)){var d=null,m=null;if(s=s.firstBaseUpdate,s!==null){do{var A={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};m===null?d=m=A:m=m.next=A,s=s.next}while(s!==null);m===null?d=m=i:m=m.next=i}else d=m=i;s={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=s;return}n=s.lastBaseUpdate,n===null?s.firstBaseUpdate=i:n.next=i,s.lastBaseUpdate=i}function Xo(n,i,s,c){var d=n.updateQueue;gr=!1;var m=d.firstBaseUpdate,A=d.lastBaseUpdate,O=d.shared.pending;if(O!==null){d.shared.pending=null;var Y=O,ue=Y.next;Y.next=null,A===null?m=ue:A.next=ue,A=Y;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,O=Me.lastBaseUpdate,O!==A&&(O===null?Me.firstBaseUpdate=ue:O.next=ue,Me.lastBaseUpdate=Y))}if(m!==null){var Ae=d.baseState;A=0,Me=ue=Y=null,O=m;do{var Ee=O.lane,Ve=O.eventTime;if((c&Ee)===Ee){Me!==null&&(Me=Me.next={eventTime:Ve,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var Qe=n,je=O;switch(Ee=i,Ve=s,je.tag){case 1:if(Qe=je.payload,typeof Qe=="function"){Ae=Qe.call(Ve,Ae,Ee);break e}Ae=Qe;break e;case 3:Qe.flags=Qe.flags&-65537|128;case 0:if(Qe=je.payload,Ee=typeof Qe=="function"?Qe.call(Ve,Ae,Ee):Qe,Ee==null)break e;Ae=q({},Ae,Ee);break e;case 2:gr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,Ee=d.effects,Ee===null?d.effects=[O]:Ee.push(O))}else Ve={eventTime:Ve,lane:Ee,tag:O.tag,payload:O.payload,callback:O.callback,next:null},Me===null?(ue=Me=Ve,Y=Ae):Me=Me.next=Ve,A|=Ee;if(O=O.next,O===null){if(O=d.shared.pending,O===null)break;Ee=O,O=Ee.next,Ee.next=null,d.lastBaseUpdate=Ee,d.shared.pending=null}}while(!0);if(Me===null&&(Y=Ae),d.baseState=Y,d.firstBaseUpdate=ue,d.lastBaseUpdate=Me,i=d.shared.interleaved,i!==null){d=i;do A|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);Kr|=A,n.lanes=A,n.memoizedState=Ae}}function Fh(n,i,s){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=s,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Ps={},Li=hr(Ps),Ls=hr(Ps),Ds=hr(Ps);function Yr(n){if(n===Ps)throw Error(t(174));return n}function Jc(n,i){switch(Ht(Ds,i),Ht(Ls,n),Ht(Li,Ps),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ut(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ut(i,n)}Xt(Li),Ht(Li,i)}function La(){Xt(Li),Xt(Ls),Xt(Ds)}function Oh(n){Yr(Ds.current);var i=Yr(Li.current),s=Ut(i,n.type);i!==s&&(Ht(Ls,n),Ht(Li,s))}function jc(n){Ls.current===n&&(Xt(Li),Xt(Ls))}var Jt=hr(0);function Yo(n){for(var i=n;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var eu=[];function tu(){for(var n=0;n<eu.length;n++)eu[n]._workInProgressVersionPrimary=null;eu.length=0}var qo=D.ReactCurrentDispatcher,nu=D.ReactCurrentBatchConfig,qr=0,jt=null,vn=null,En=null,Ko=!1,Is=!1,Us=0,ov=0;function Nn(){throw Error(t(321))}function iu(n,i){if(i===null)return!1;for(var s=0;s<i.length&&s<n.length;s++)if(!fi(n[s],i[s]))return!1;return!0}function ru(n,i,s,c,d,m){if(qr=m,jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,qo.current=n===null||n.memoizedState===null?dv:fv,n=s(c,d),Is){m=0;do{if(Is=!1,Us=0,25<=m)throw Error(t(301));m+=1,En=vn=null,i.updateQueue=null,qo.current=hv,n=s(c,d)}while(Is)}if(qo.current=Qo,i=vn!==null&&vn.next!==null,qr=0,En=vn=jt=null,Ko=!1,i)throw Error(t(300));return n}function au(){var n=Us!==0;return Us=0,n}function Di(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?jt.memoizedState=En=n:En=En.next=n,En}function si(){if(vn===null){var n=jt.alternate;n=n!==null?n.memoizedState:null}else n=vn.next;var i=En===null?jt.memoizedState:En.next;if(i!==null)En=i,vn=n;else{if(n===null)throw Error(t(310));vn=n,n={memoizedState:vn.memoizedState,baseState:vn.baseState,baseQueue:vn.baseQueue,queue:vn.queue,next:null},En===null?jt.memoizedState=En=n:En=En.next=n}return En}function Fs(n,i){return typeof i=="function"?i(n):i}function su(n){var i=si(),s=i.queue;if(s===null)throw Error(t(311));s.lastRenderedReducer=n;var c=vn,d=c.baseQueue,m=s.pending;if(m!==null){if(d!==null){var A=d.next;d.next=m.next,m.next=A}c.baseQueue=d=m,s.pending=null}if(d!==null){m=d.next,c=c.baseState;var O=A=null,Y=null,ue=m;do{var Me=ue.lane;if((qr&Me)===Me)Y!==null&&(Y=Y.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),c=ue.hasEagerState?ue.eagerState:n(c,ue.action);else{var Ae={lane:Me,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};Y===null?(O=Y=Ae,A=c):Y=Y.next=Ae,jt.lanes|=Me,Kr|=Me}ue=ue.next}while(ue!==null&&ue!==m);Y===null?A=c:Y.next=O,fi(c,i.memoizedState)||(Gn=!0),i.memoizedState=c,i.baseState=A,i.baseQueue=Y,s.lastRenderedState=c}if(n=s.interleaved,n!==null){d=n;do m=d.lane,jt.lanes|=m,Kr|=m,d=d.next;while(d!==n)}else d===null&&(s.lanes=0);return[i.memoizedState,s.dispatch]}function ou(n){var i=si(),s=i.queue;if(s===null)throw Error(t(311));s.lastRenderedReducer=n;var c=s.dispatch,d=s.pending,m=i.memoizedState;if(d!==null){s.pending=null;var A=d=d.next;do m=n(m,A.action),A=A.next;while(A!==d);fi(m,i.memoizedState)||(Gn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),s.lastRenderedState=m}return[m,c]}function kh(){}function Bh(n,i){var s=jt,c=si(),d=i(),m=!fi(c.memoizedState,d);if(m&&(c.memoizedState=d,Gn=!0),c=c.queue,lu(Hh.bind(null,s,c,n),[n]),c.getSnapshot!==i||m||En!==null&&En.memoizedState.tag&1){if(s.flags|=2048,Os(9,Gh.bind(null,s,c,d,i),void 0,null),Mn===null)throw Error(t(349));(qr&30)!==0||zh(s,i,d)}return d}function zh(n,i,s){n.flags|=16384,n={getSnapshot:i,value:s},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.stores=[n]):(s=i.stores,s===null?i.stores=[n]:s.push(n))}function Gh(n,i,s,c){i.value=s,i.getSnapshot=c,Vh(i)&&Wh(n)}function Hh(n,i,s){return s(function(){Vh(i)&&Wh(n)})}function Vh(n){var i=n.getSnapshot;n=n.value;try{var s=i();return!fi(n,s)}catch{return!0}}function Wh(n){var i=qi(n,1);i!==null&&vi(i,n,1,-1)}function Xh(n){var i=Di();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:n},i.queue=n,n=n.dispatch=uv.bind(null,jt,n),[i.memoizedState,n]}function Os(n,i,s,c){return n={tag:n,create:i,destroy:s,deps:c,next:null},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.lastEffect=n.next=n):(s=i.lastEffect,s===null?i.lastEffect=n.next=n:(c=s.next,s.next=n,n.next=c,i.lastEffect=n)),n}function Yh(){return si().memoizedState}function $o(n,i,s,c){var d=Di();jt.flags|=n,d.memoizedState=Os(1|i,s,void 0,c===void 0?null:c)}function Zo(n,i,s,c){var d=si();c=c===void 0?null:c;var m=void 0;if(vn!==null){var A=vn.memoizedState;if(m=A.destroy,c!==null&&iu(c,A.deps)){d.memoizedState=Os(i,s,m,c);return}}jt.flags|=n,d.memoizedState=Os(1|i,s,m,c)}function qh(n,i){return $o(8390656,8,n,i)}function lu(n,i){return Zo(2048,8,n,i)}function Kh(n,i){return Zo(4,2,n,i)}function $h(n,i){return Zo(4,4,n,i)}function Zh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Qh(n,i,s){return s=s!=null?s.concat([n]):null,Zo(4,4,Zh.bind(null,i,n),s)}function cu(){}function Jh(n,i){var s=si();i=i===void 0?null:i;var c=s.memoizedState;return c!==null&&i!==null&&iu(i,c[1])?c[0]:(s.memoizedState=[n,i],n)}function jh(n,i){var s=si();i=i===void 0?null:i;var c=s.memoizedState;return c!==null&&i!==null&&iu(i,c[1])?c[0]:(n=n(),s.memoizedState=[n,i],n)}function ep(n,i,s){return(qr&21)===0?(n.baseState&&(n.baseState=!1,Gn=!0),n.memoizedState=s):(fi(s,i)||(s=Ot(),jt.lanes|=s,Kr|=s,n.baseState=!0),i)}function lv(n,i){var s=et;et=s!==0&&4>s?s:4,n(!0);var c=nu.transition;nu.transition={};try{n(!1),i()}finally{et=s,nu.transition=c}}function tp(){return si().memoizedState}function cv(n,i,s){var c=Sr(n);if(s={lane:c,action:s,hasEagerState:!1,eagerState:null,next:null},np(n))ip(i,s);else if(s=Dh(n,i,s,c),s!==null){var d=On();vi(s,n,c,d),rp(s,i,c)}}function uv(n,i,s){var c=Sr(n),d={lane:c,action:s,hasEagerState:!1,eagerState:null,next:null};if(np(n))ip(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var A=i.lastRenderedState,O=m(A,s);if(d.hasEagerState=!0,d.eagerState=O,fi(O,A)){var Y=i.interleaved;Y===null?(d.next=d,Zc(i)):(d.next=Y.next,Y.next=d),i.interleaved=d;return}}catch{}finally{}s=Dh(n,i,d,c),s!==null&&(d=On(),vi(s,n,c,d),rp(s,i,c))}}function np(n){var i=n.alternate;return n===jt||i!==null&&i===jt}function ip(n,i){Is=Ko=!0;var s=n.pending;s===null?i.next=i:(i.next=s.next,s.next=i),n.pending=i}function rp(n,i,s){if((s&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,s|=c,i.lanes=s,pn(n,s)}}var Qo={readContext:ai,useCallback:Nn,useContext:Nn,useEffect:Nn,useImperativeHandle:Nn,useInsertionEffect:Nn,useLayoutEffect:Nn,useMemo:Nn,useReducer:Nn,useRef:Nn,useState:Nn,useDebugValue:Nn,useDeferredValue:Nn,useTransition:Nn,useMutableSource:Nn,useSyncExternalStore:Nn,useId:Nn,unstable_isNewReconciler:!1},dv={readContext:ai,useCallback:function(n,i){return Di().memoizedState=[n,i===void 0?null:i],n},useContext:ai,useEffect:qh,useImperativeHandle:function(n,i,s){return s=s!=null?s.concat([n]):null,$o(4194308,4,Zh.bind(null,i,n),s)},useLayoutEffect:function(n,i){return $o(4194308,4,n,i)},useInsertionEffect:function(n,i){return $o(4,2,n,i)},useMemo:function(n,i){var s=Di();return i=i===void 0?null:i,n=n(),s.memoizedState=[n,i],n},useReducer:function(n,i,s){var c=Di();return i=s!==void 0?s(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=cv.bind(null,jt,n),[c.memoizedState,n]},useRef:function(n){var i=Di();return n={current:n},i.memoizedState=n},useState:Xh,useDebugValue:cu,useDeferredValue:function(n){return Di().memoizedState=n},useTransition:function(){var n=Xh(!1),i=n[0];return n=lv.bind(null,n[1]),Di().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,s){var c=jt,d=Di();if($t){if(s===void 0)throw Error(t(407));s=s()}else{if(s=i(),Mn===null)throw Error(t(349));(qr&30)!==0||zh(c,i,s)}d.memoizedState=s;var m={value:s,getSnapshot:i};return d.queue=m,qh(Hh.bind(null,c,m,n),[n]),c.flags|=2048,Os(9,Gh.bind(null,c,m,s,i),void 0,null),s},useId:function(){var n=Di(),i=Mn.identifierPrefix;if($t){var s=Yi,c=Xi;s=(c&~(1<<32-re(c)-1)).toString(32)+s,i=":"+i+"R"+s,s=Us++,0<s&&(i+="H"+s.toString(32)),i+=":"}else s=ov++,i=":"+i+"r"+s.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},fv={readContext:ai,useCallback:Jh,useContext:ai,useEffect:lu,useImperativeHandle:Qh,useInsertionEffect:Kh,useLayoutEffect:$h,useMemo:jh,useReducer:su,useRef:Yh,useState:function(){return su(Fs)},useDebugValue:cu,useDeferredValue:function(n){var i=si();return ep(i,vn.memoizedState,n)},useTransition:function(){var n=su(Fs)[0],i=si().memoizedState;return[n,i]},useMutableSource:kh,useSyncExternalStore:Bh,useId:tp,unstable_isNewReconciler:!1},hv={readContext:ai,useCallback:Jh,useContext:ai,useEffect:lu,useImperativeHandle:Qh,useInsertionEffect:Kh,useLayoutEffect:$h,useMemo:jh,useReducer:ou,useRef:Yh,useState:function(){return ou(Fs)},useDebugValue:cu,useDeferredValue:function(n){var i=si();return vn===null?i.memoizedState=n:ep(i,vn.memoizedState,n)},useTransition:function(){var n=ou(Fs)[0],i=si().memoizedState;return[n,i]},useMutableSource:kh,useSyncExternalStore:Bh,useId:tp,unstable_isNewReconciler:!1};function pi(n,i){if(n&&n.defaultProps){i=q({},i),n=n.defaultProps;for(var s in n)i[s]===void 0&&(i[s]=n[s]);return i}return i}function uu(n,i,s,c){i=n.memoizedState,s=s(c,i),s=s==null?i:q({},i,s),n.memoizedState=s,n.lanes===0&&(n.updateQueue.baseState=s)}var Jo={isMounted:function(n){return(n=n._reactInternals)?Ri(n)===n:!1},enqueueSetState:function(n,i,s){n=n._reactInternals;var c=On(),d=Sr(n),m=Ki(c,d);m.payload=i,s!=null&&(m.callback=s),i=vr(n,m,d),i!==null&&(vi(i,n,d,c),Wo(i,n,d))},enqueueReplaceState:function(n,i,s){n=n._reactInternals;var c=On(),d=Sr(n),m=Ki(c,d);m.tag=1,m.payload=i,s!=null&&(m.callback=s),i=vr(n,m,d),i!==null&&(vi(i,n,d,c),Wo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var s=On(),c=Sr(n),d=Ki(s,c);d.tag=2,i!=null&&(d.callback=i),i=vr(n,d,c),i!==null&&(vi(i,n,c,s),Wo(i,n,c))}};function ap(n,i,s,c,d,m,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,A):i.prototype&&i.prototype.isPureReactComponent?!Ms(s,c)||!Ms(d,m):!0}function sp(n,i,s){var c=!1,d=pr,m=i.contextType;return typeof m=="object"&&m!==null?m=ai(m):(d=zn(i)?Hr:bn.current,c=i.contextTypes,m=(c=c!=null)?Ta(n,d):pr),i=new i(s,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Jo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function op(n,i,s,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,c),i.state!==n&&Jo.enqueueReplaceState(i,i.state,null)}function du(n,i,s,c){var d=n.stateNode;d.props=s,d.state=n.memoizedState,d.refs={},Qc(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=ai(m):(m=zn(i)?Hr:bn.current,d.context=Ta(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(uu(n,i,m,s),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Jo.enqueueReplaceState(d,d.state,null),Xo(n,s,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Da(n,i){try{var s="",c=i;do s+=ge(c),c=c.return;while(c);var d=s}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function fu(n,i,s){return{value:n,source:null,stack:s??null,digest:i??null}}function hu(n,i){try{console.error(i.value)}catch(s){setTimeout(function(){throw s})}}var pv=typeof WeakMap=="function"?WeakMap:Map;function lp(n,i,s){s=Ki(-1,s),s.tag=3,s.payload={element:null};var c=i.value;return s.callback=function(){al||(al=!0,Cu=c),hu(n,i)},s}function cp(n,i,s){s=Ki(-1,s),s.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;s.payload=function(){return c(d)},s.callback=function(){hu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(s.callback=function(){hu(n,i),typeof c!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),s}function up(n,i,s){var c=n.pingCache;if(c===null){c=n.pingCache=new pv;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(s)||(d.add(s),n=Cv.bind(null,n,i,s),i.then(n,n))}function dp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function fp(n,i,s,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(i=Ki(-1,1),i.tag=2,vr(s,i,1))),s.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var mv=D.ReactCurrentOwner,Gn=!1;function Fn(n,i,s,c){i.child=n===null?Lh(i,null,s,c):ba(i,n.child,s,c)}function hp(n,i,s,c,d){s=s.render;var m=i.ref;return Pa(i,d),c=ru(n,i,s,c,m,d),s=au(),n!==null&&!Gn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,$i(n,i,d)):($t&&s&&Gc(i),i.flags|=1,Fn(n,i,c,d),i.child)}function pp(n,i,s,c,d){if(n===null){var m=s.type;return typeof m=="function"&&!Uu(m)&&m.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(i.tag=15,i.type=m,mp(n,i,m,c,d)):(n=dl(s.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var A=m.memoizedProps;if(s=s.compare,s=s!==null?s:Ms,s(A,c)&&n.ref===i.ref)return $i(n,i,d)}return i.flags|=1,n=Mr(m,c),n.ref=i.ref,n.return=i,i.child=n}function mp(n,i,s,c,d){if(n!==null){var m=n.memoizedProps;if(Ms(m,c)&&n.ref===i.ref)if(Gn=!1,i.pendingProps=c=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Gn=!0);else return i.lanes=n.lanes,$i(n,i,d)}return pu(n,i,s,c,d)}function gp(n,i,s){var c=i.pendingProps,d=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(Ua,Zn),Zn|=s;else{if((s&1073741824)===0)return n=m!==null?m.baseLanes|s:s,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ht(Ua,Zn),Zn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:s,Ht(Ua,Zn),Zn|=c}else m!==null?(c=m.baseLanes|s,i.memoizedState=null):c=s,Ht(Ua,Zn),Zn|=c;return Fn(n,i,d,s),i.child}function vp(n,i){var s=i.ref;(n===null&&s!==null||n!==null&&n.ref!==s)&&(i.flags|=512,i.flags|=2097152)}function pu(n,i,s,c,d){var m=zn(s)?Hr:bn.current;return m=Ta(i,m),Pa(i,d),s=ru(n,i,s,c,m,d),c=au(),n!==null&&!Gn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,$i(n,i,d)):($t&&c&&Gc(i),i.flags|=1,Fn(n,i,s,d),i.child)}function _p(n,i,s,c,d){if(zn(s)){var m=!0;Fo(i)}else m=!1;if(Pa(i,d),i.stateNode===null)el(n,i),sp(i,s,c),du(i,s,c,d),c=!0;else if(n===null){var A=i.stateNode,O=i.memoizedProps;A.props=O;var Y=A.context,ue=s.contextType;typeof ue=="object"&&ue!==null?ue=ai(ue):(ue=zn(s)?Hr:bn.current,ue=Ta(i,ue));var Me=s.getDerivedStateFromProps,Ae=typeof Me=="function"||typeof A.getSnapshotBeforeUpdate=="function";Ae||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(O!==c||Y!==ue)&&op(i,A,c,ue),gr=!1;var Ee=i.memoizedState;A.state=Ee,Xo(i,c,A,d),Y=i.memoizedState,O!==c||Ee!==Y||Bn.current||gr?(typeof Me=="function"&&(uu(i,s,Me,c),Y=i.memoizedState),(O=gr||ap(i,s,O,c,Ee,Y,ue))?(Ae||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=Y),A.props=c,A.state=Y,A.context=ue,c=O):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{A=i.stateNode,Ih(n,i),O=i.memoizedProps,ue=i.type===i.elementType?O:pi(i.type,O),A.props=ue,Ae=i.pendingProps,Ee=A.context,Y=s.contextType,typeof Y=="object"&&Y!==null?Y=ai(Y):(Y=zn(s)?Hr:bn.current,Y=Ta(i,Y));var Ve=s.getDerivedStateFromProps;(Me=typeof Ve=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(O!==Ae||Ee!==Y)&&op(i,A,c,Y),gr=!1,Ee=i.memoizedState,A.state=Ee,Xo(i,c,A,d);var Qe=i.memoizedState;O!==Ae||Ee!==Qe||Bn.current||gr?(typeof Ve=="function"&&(uu(i,s,Ve,c),Qe=i.memoizedState),(ue=gr||ap(i,s,ue,c,Ee,Qe,Y)||!1)?(Me||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,Qe,Y),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,Qe,Y)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||O===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Qe),A.props=c,A.state=Qe,A.context=Y,c=ue):(typeof A.componentDidUpdate!="function"||O===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=1024),c=!1)}return mu(n,i,s,c,m,d)}function mu(n,i,s,c,d,m){vp(n,i);var A=(i.flags&128)!==0;if(!c&&!A)return d&&Mh(i,s,!1),$i(n,i,m);c=i.stateNode,mv.current=i;var O=A&&typeof s.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&A?(i.child=ba(i,n.child,null,m),i.child=ba(i,null,O,m)):Fn(n,i,O,m),i.memoizedState=c.state,d&&Mh(i,s,!0),i.child}function xp(n){var i=n.stateNode;i.pendingContext?Sh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Sh(n,i.context,!1),Jc(n,i.containerInfo)}function yp(n,i,s,c,d){return Ca(),Xc(d),i.flags|=256,Fn(n,i,s,c),i.child}var gu={dehydrated:null,treeContext:null,retryLane:0};function vu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Sp(n,i,s){var c=i.pendingProps,d=Jt.current,m=!1,A=(i.flags&128)!==0,O;if((O=A)||(O=n!==null&&n.memoizedState===null?!1:(d&2)!==0),O?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ht(Jt,d&1),n===null)return Wc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=c.children,n=c.fallback,m?(c=i.mode,m=i.child,A={mode:"hidden",children:A},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=A):m=fl(A,c,0,null),n=Jr(n,c,s,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=vu(s),i.memoizedState=gu,n):_u(i,A));if(d=n.memoizedState,d!==null&&(O=d.dehydrated,O!==null))return gv(n,i,A,c,O,d,s);if(m){m=c.fallback,A=i.mode,d=n.child,O=d.sibling;var Y={mode:"hidden",children:c.children};return(A&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=Y,i.deletions=null):(c=Mr(d,Y),c.subtreeFlags=d.subtreeFlags&14680064),O!==null?m=Mr(O,m):(m=Jr(m,A,s,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,A=n.child.memoizedState,A=A===null?vu(s):{baseLanes:A.baseLanes|s,cachePool:null,transitions:A.transitions},m.memoizedState=A,m.childLanes=n.childLanes&~s,i.memoizedState=gu,c}return m=n.child,n=m.sibling,c=Mr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=s),c.return=i,c.sibling=null,n!==null&&(s=i.deletions,s===null?(i.deletions=[n],i.flags|=16):s.push(n)),i.child=c,i.memoizedState=null,c}function _u(n,i){return i=fl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function jo(n,i,s,c){return c!==null&&Xc(c),ba(i,n.child,null,s),n=_u(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function gv(n,i,s,c,d,m,A){if(s)return i.flags&256?(i.flags&=-257,c=fu(Error(t(422))),jo(n,i,A,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=fl({mode:"visible",children:c.children},d,0,null),m=Jr(m,d,A,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&ba(i,n.child,null,A),i.child.memoizedState=vu(A),i.memoizedState=gu,m);if((i.mode&1)===0)return jo(n,i,A,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var O=c.dgst;return c=O,m=Error(t(419)),c=fu(m,c,void 0),jo(n,i,A,c)}if(O=(A&n.childLanes)!==0,Gn||O){if(c=Mn,c!==null){switch(A&-A){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|A))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,qi(n,d),vi(c,n,d,-1))}return Iu(),c=fu(Error(t(421))),jo(n,i,A,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=bv.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,$n=fr(d.nextSibling),Kn=i,$t=!0,hi=null,n!==null&&(ii[ri++]=Xi,ii[ri++]=Yi,ii[ri++]=Vr,Xi=n.id,Yi=n.overflow,Vr=i),i=_u(i,c.children),i.flags|=4096,i)}function Ep(n,i,s){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),$c(n.return,i,s)}function xu(n,i,s,c,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:s,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=s,m.tailMode=d)}function Mp(n,i,s){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(Fn(n,i,c.children,s),c=Jt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ep(n,s,i);else if(n.tag===19)Ep(n,s,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ht(Jt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(s=i.child,d=null;s!==null;)n=s.alternate,n!==null&&Yo(n)===null&&(d=s),s=s.sibling;s=d,s===null?(d=i.child,i.child=null):(d=s.sibling,s.sibling=null),xu(i,!1,d,s,m);break;case"backwards":for(s=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Yo(n)===null){i.child=d;break}n=d.sibling,d.sibling=s,s=d,d=n}xu(i,!0,s,null,m);break;case"together":xu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function el(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function $i(n,i,s){if(n!==null&&(i.dependencies=n.dependencies),Kr|=i.lanes,(s&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,s=Mr(n,n.pendingProps),i.child=s,s.return=i;n.sibling!==null;)n=n.sibling,s=s.sibling=Mr(n,n.pendingProps),s.return=i;s.sibling=null}return i.child}function vv(n,i,s){switch(i.tag){case 3:xp(i),Ca();break;case 5:Oh(i);break;case 1:zn(i.type)&&Fo(i);break;case 4:Jc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Ht(Ho,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ht(Jt,Jt.current&1),i.flags|=128,null):(s&i.child.childLanes)!==0?Sp(n,i,s):(Ht(Jt,Jt.current&1),n=$i(n,i,s),n!==null?n.sibling:null);Ht(Jt,Jt.current&1);break;case 19:if(c=(s&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Mp(n,i,s);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ht(Jt,Jt.current),c)break;return null;case 22:case 23:return i.lanes=0,gp(n,i,s)}return $i(n,i,s)}var wp,yu,Tp,Ap;wp=function(n,i){for(var s=i.child;s!==null;){if(s.tag===5||s.tag===6)n.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},yu=function(){},Tp=function(n,i,s,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,Yr(Li.current);var m=null;switch(s){case"input":d=rt(n,d),c=rt(n,c),m=[];break;case"select":d=q({},d,{value:void 0}),c=q({},c,{value:void 0}),m=[];break;case"textarea":d=un(n,d),c=un(n,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Do)}he(s,c);var A;s=null;for(ue in d)if(!c.hasOwnProperty(ue)&&d.hasOwnProperty(ue)&&d[ue]!=null)if(ue==="style"){var O=d[ue];for(A in O)O.hasOwnProperty(A)&&(s||(s={}),s[A]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(o.hasOwnProperty(ue)?m||(m=[]):(m=m||[]).push(ue,null));for(ue in c){var Y=c[ue];if(O=d!=null?d[ue]:void 0,c.hasOwnProperty(ue)&&Y!==O&&(Y!=null||O!=null))if(ue==="style")if(O){for(A in O)!O.hasOwnProperty(A)||Y&&Y.hasOwnProperty(A)||(s||(s={}),s[A]="");for(A in Y)Y.hasOwnProperty(A)&&O[A]!==Y[A]&&(s||(s={}),s[A]=Y[A])}else s||(m||(m=[]),m.push(ue,s)),s=Y;else ue==="dangerouslySetInnerHTML"?(Y=Y?Y.__html:void 0,O=O?O.__html:void 0,Y!=null&&O!==Y&&(m=m||[]).push(ue,Y)):ue==="children"?typeof Y!="string"&&typeof Y!="number"||(m=m||[]).push(ue,""+Y):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(o.hasOwnProperty(ue)?(Y!=null&&ue==="onScroll"&&Wt("scroll",n),m||O===Y||(m=[])):(m=m||[]).push(ue,Y))}s&&(m=m||[]).push("style",s);var ue=m;(i.updateQueue=ue)&&(i.flags|=4)}},Ap=function(n,i,s,c){s!==c&&(i.flags|=4)};function ks(n,i){if(!$t)switch(n.tailMode){case"hidden":i=n.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?n.tail=null:s.sibling=null;break;case"collapsed":s=n.tail;for(var c=null;s!==null;)s.alternate!==null&&(c=s),s=s.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Pn(n){var i=n.alternate!==null&&n.alternate.child===n.child,s=0,c=0;if(i)for(var d=n.child;d!==null;)s|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)s|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=s,i}function _v(n,i,s){var c=i.pendingProps;switch(Hc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pn(i),null;case 1:return zn(i.type)&&Uo(),Pn(i),null;case 3:return c=i.stateNode,La(),Xt(Bn),Xt(bn),tu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(zo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,hi!==null&&(Pu(hi),hi=null))),yu(n,i),Pn(i),null;case 5:jc(i);var d=Yr(Ds.current);if(s=i.type,n!==null&&i.stateNode!=null)Tp(n,i,s,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Pn(i),null}if(n=Yr(Li.current),zo(i)){c=i.stateNode,s=i.type;var m=i.memoizedProps;switch(c[Pi]=i,c[Cs]=m,n=(i.mode&1)!==0,s){case"dialog":Wt("cancel",c),Wt("close",c);break;case"iframe":case"object":case"embed":Wt("load",c);break;case"video":case"audio":for(d=0;d<Ts.length;d++)Wt(Ts[d],c);break;case"source":Wt("error",c);break;case"img":case"image":case"link":Wt("error",c),Wt("load",c);break;case"details":Wt("toggle",c);break;case"input":Ft(c,m),Wt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Wt("invalid",c);break;case"textarea":Sn(c,m),Wt("invalid",c)}he(s,m),d=null;for(var A in m)if(m.hasOwnProperty(A)){var O=m[A];A==="children"?typeof O=="string"?c.textContent!==O&&(m.suppressHydrationWarning!==!0&&Lo(c.textContent,O,n),d=["children",O]):typeof O=="number"&&c.textContent!==""+O&&(m.suppressHydrationWarning!==!0&&Lo(c.textContent,O,n),d=["children",""+O]):o.hasOwnProperty(A)&&O!=null&&A==="onScroll"&&Wt("scroll",c)}switch(s){case"input":Ye(c),yt(c,m,!0);break;case"textarea":Ye(c),rn(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=Do)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{A=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=wt(s)),n==="http://www.w3.org/1999/xhtml"?s==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=A.createElement(s,{is:c.is}):(n=A.createElement(s),s==="select"&&(A=n,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):n=A.createElementNS(n,s),n[Pi]=i,n[Cs]=c,wp(n,i,!1,!1),i.stateNode=n;e:{switch(A=Ne(s,c),s){case"dialog":Wt("cancel",n),Wt("close",n),d=c;break;case"iframe":case"object":case"embed":Wt("load",n),d=c;break;case"video":case"audio":for(d=0;d<Ts.length;d++)Wt(Ts[d],n);d=c;break;case"source":Wt("error",n),d=c;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),d=c;break;case"details":Wt("toggle",n),d=c;break;case"input":Ft(n,c),d=rt(n,c),Wt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=q({},c,{value:void 0}),Wt("invalid",n);break;case"textarea":Sn(n,c),d=un(n,c),Wt("invalid",n);break;default:d=c}he(s,d),O=d;for(m in O)if(O.hasOwnProperty(m)){var Y=O[m];m==="style"?$(n,Y):m==="dangerouslySetInnerHTML"?(Y=Y?Y.__html:void 0,Y!=null&&qt(n,Y)):m==="children"?typeof Y=="string"?(s!=="textarea"||Y!=="")&&nt(n,Y):typeof Y=="number"&&nt(n,""+Y):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?Y!=null&&m==="onScroll"&&Wt("scroll",n):Y!=null&&k(n,m,Y,A))}switch(s){case"input":Ye(n),yt(n,c,!1);break;case"textarea":Ye(n),rn(n);break;case"option":c.value!=null&&n.setAttribute("value",""+ve(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?nn(n,!!c.multiple,m,!1):c.defaultValue!=null&&nn(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Do)}switch(s){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Pn(i),null;case 6:if(n&&i.stateNode!=null)Ap(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(s=Yr(Ds.current),Yr(Li.current),zo(i)){if(c=i.stateNode,s=i.memoizedProps,c[Pi]=i,(m=c.nodeValue!==s)&&(n=Kn,n!==null))switch(n.tag){case 3:Lo(c.nodeValue,s,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Lo(c.nodeValue,s,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(s.nodeType===9?s:s.ownerDocument).createTextNode(c),c[Pi]=i,i.stateNode=c}return Pn(i),null;case 13:if(Xt(Jt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if($t&&$n!==null&&(i.mode&1)!==0&&(i.flags&128)===0)bh(),Ca(),i.flags|=98560,m=!1;else if(m=zo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Pi]=i}else Ca(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Pn(i),m=!1}else hi!==null&&(Pu(hi),hi=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=s,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Jt.current&1)!==0?_n===0&&(_n=3):Iu())),i.updateQueue!==null&&(i.flags|=4),Pn(i),null);case 4:return La(),yu(n,i),n===null&&As(i.stateNode.containerInfo),Pn(i),null;case 10:return Kc(i.type._context),Pn(i),null;case 17:return zn(i.type)&&Uo(),Pn(i),null;case 19:if(Xt(Jt),m=i.memoizedState,m===null)return Pn(i),null;if(c=(i.flags&128)!==0,A=m.rendering,A===null)if(c)ks(m,!1);else{if(_n!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=Yo(n),A!==null){for(i.flags|=128,ks(m,!1),c=A.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=s,s=i.child;s!==null;)m=s,n=c,m.flags&=14680066,A=m.alternate,A===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=A.childLanes,m.lanes=A.lanes,m.child=A.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=A.memoizedProps,m.memoizedState=A.memoizedState,m.updateQueue=A.updateQueue,m.type=A.type,n=A.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),s=s.sibling;return Ht(Jt,Jt.current&1|2),i.child}n=n.sibling}m.tail!==null&&Kt()>Fa&&(i.flags|=128,c=!0,ks(m,!1),i.lanes=4194304)}else{if(!c)if(n=Yo(A),n!==null){if(i.flags|=128,c=!0,s=n.updateQueue,s!==null&&(i.updateQueue=s,i.flags|=4),ks(m,!0),m.tail===null&&m.tailMode==="hidden"&&!A.alternate&&!$t)return Pn(i),null}else 2*Kt()-m.renderingStartTime>Fa&&s!==1073741824&&(i.flags|=128,c=!0,ks(m,!1),i.lanes=4194304);m.isBackwards?(A.sibling=i.child,i.child=A):(s=m.last,s!==null?s.sibling=A:i.child=A,m.last=A)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Kt(),i.sibling=null,s=Jt.current,Ht(Jt,c?s&1|2:s&1),i):(Pn(i),null);case 22:case 23:return Du(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Zn&1073741824)!==0&&(Pn(i),i.subtreeFlags&6&&(i.flags|=8192)):Pn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function xv(n,i){switch(Hc(i),i.tag){case 1:return zn(i.type)&&Uo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return La(),Xt(Bn),Xt(bn),tu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return jc(i),null;case 13:if(Xt(Jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ca()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Xt(Jt),null;case 4:return La(),null;case 10:return Kc(i.type._context),null;case 22:case 23:return Du(),null;case 24:return null;default:return null}}var tl=!1,Ln=!1,yv=typeof WeakSet=="function"?WeakSet:Set,qe=null;function Ia(n,i){var s=n.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(c){on(n,i,c)}else s.current=null}function Su(n,i,s){try{s()}catch(c){on(n,i,c)}}var Rp=!1;function Sv(n,i){if(Dc=So,n=ah(),Tc(n)){if("selectionStart"in n)var s={start:n.selectionStart,end:n.selectionEnd};else e:{s=(s=n.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break e}var A=0,O=-1,Y=-1,ue=0,Me=0,Ae=n,Ee=null;t:for(;;){for(var Ve;Ae!==s||d!==0&&Ae.nodeType!==3||(O=A+d),Ae!==m||c!==0&&Ae.nodeType!==3||(Y=A+c),Ae.nodeType===3&&(A+=Ae.nodeValue.length),(Ve=Ae.firstChild)!==null;)Ee=Ae,Ae=Ve;for(;;){if(Ae===n)break t;if(Ee===s&&++ue===d&&(O=A),Ee===m&&++Me===c&&(Y=A),(Ve=Ae.nextSibling)!==null)break;Ae=Ee,Ee=Ae.parentNode}Ae=Ve}s=O===-1||Y===-1?null:{start:O,end:Y}}else s=null}s=s||{start:0,end:0}}else s=null;for(Ic={focusedElem:n,selectionRange:s},So=!1,qe=i;qe!==null;)if(i=qe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,qe=n;else for(;qe!==null;){i=qe;try{var Qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Qe!==null){var je=Qe.memoizedProps,cn=Qe.memoizedState,se=i.stateNode,J=se.getSnapshotBeforeUpdate(i.elementType===i.type?je:pi(i.type,je),cn);se.__reactInternalSnapshotBeforeUpdate=J}break;case 3:var ce=i.stateNode.containerInfo;ce.nodeType===1?ce.textContent="":ce.nodeType===9&&ce.documentElement&&ce.removeChild(ce.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Le){on(i,i.return,Le)}if(n=i.sibling,n!==null){n.return=i.return,qe=n;break}qe=i.return}return Qe=Rp,Rp=!1,Qe}function Bs(n,i,s){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&Su(i,s,m)}d=d.next}while(d!==c)}}function nl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&n)===n){var c=s.create;s.destroy=c()}s=s.next}while(s!==i)}}function Eu(n){var i=n.ref;if(i!==null){var s=n.stateNode;switch(n.tag){case 5:n=s;break;default:n=s}typeof i=="function"?i(n):i.current=n}}function Cp(n){var i=n.alternate;i!==null&&(n.alternate=null,Cp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Pi],delete i[Cs],delete i[kc],delete i[iv],delete i[rv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function bp(n){return n.tag===5||n.tag===3||n.tag===4}function Np(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||bp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Mu(n,i,s){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?s.nodeType===8?s.parentNode.insertBefore(n,i):s.insertBefore(n,i):(s.nodeType===8?(i=s.parentNode,i.insertBefore(n,s)):(i=s,i.appendChild(n)),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=Do));else if(c!==4&&(n=n.child,n!==null))for(Mu(n,i,s),n=n.sibling;n!==null;)Mu(n,i,s),n=n.sibling}function wu(n,i,s){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?s.insertBefore(n,i):s.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(wu(n,i,s),n=n.sibling;n!==null;)wu(n,i,s),n=n.sibling}var Tn=null,mi=!1;function _r(n,i,s){for(s=s.child;s!==null;)Pp(n,i,s),s=s.sibling}function Pp(n,i,s){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(W,s)}catch{}switch(s.tag){case 5:Ln||Ia(s,i);case 6:var c=Tn,d=mi;Tn=null,_r(n,i,s),Tn=c,mi=d,Tn!==null&&(mi?(n=Tn,s=s.stateNode,n.nodeType===8?n.parentNode.removeChild(s):n.removeChild(s)):Tn.removeChild(s.stateNode));break;case 18:Tn!==null&&(mi?(n=Tn,s=s.stateNode,n.nodeType===8?Oc(n.parentNode,s):n.nodeType===1&&Oc(n,s),vs(n)):Oc(Tn,s.stateNode));break;case 4:c=Tn,d=mi,Tn=s.stateNode.containerInfo,mi=!0,_r(n,i,s),Tn=c,mi=d;break;case 0:case 11:case 14:case 15:if(!Ln&&(c=s.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,A=m.destroy;m=m.tag,A!==void 0&&((m&2)!==0||(m&4)!==0)&&Su(s,i,A),d=d.next}while(d!==c)}_r(n,i,s);break;case 1:if(!Ln&&(Ia(s,i),c=s.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=s.memoizedProps,c.state=s.memoizedState,c.componentWillUnmount()}catch(O){on(s,i,O)}_r(n,i,s);break;case 21:_r(n,i,s);break;case 22:s.mode&1?(Ln=(c=Ln)||s.memoizedState!==null,_r(n,i,s),Ln=c):_r(n,i,s);break;default:_r(n,i,s)}}function Lp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var s=n.stateNode;s===null&&(s=n.stateNode=new yv),i.forEach(function(c){var d=Nv.bind(null,n,c);s.has(c)||(s.add(c),c.then(d,d))})}}function gi(n,i){var s=i.deletions;if(s!==null)for(var c=0;c<s.length;c++){var d=s[c];try{var m=n,A=i,O=A;e:for(;O!==null;){switch(O.tag){case 5:Tn=O.stateNode,mi=!1;break e;case 3:Tn=O.stateNode.containerInfo,mi=!0;break e;case 4:Tn=O.stateNode.containerInfo,mi=!0;break e}O=O.return}if(Tn===null)throw Error(t(160));Pp(m,A,d),Tn=null,mi=!1;var Y=d.alternate;Y!==null&&(Y.return=null),d.return=null}catch(ue){on(d,i,ue)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Dp(i,n),i=i.sibling}function Dp(n,i){var s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(i,n),Ii(n),c&4){try{Bs(3,n,n.return),nl(3,n)}catch(je){on(n,n.return,je)}try{Bs(5,n,n.return)}catch(je){on(n,n.return,je)}}break;case 1:gi(i,n),Ii(n),c&512&&s!==null&&Ia(s,s.return);break;case 5:if(gi(i,n),Ii(n),c&512&&s!==null&&Ia(s,s.return),n.flags&32){var d=n.stateNode;try{nt(d,"")}catch(je){on(n,n.return,je)}}if(c&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,A=s!==null?s.memoizedProps:m,O=n.type,Y=n.updateQueue;if(n.updateQueue=null,Y!==null)try{O==="input"&&m.type==="radio"&&m.name!=null&&Et(d,m),Ne(O,A);var ue=Ne(O,m);for(A=0;A<Y.length;A+=2){var Me=Y[A],Ae=Y[A+1];Me==="style"?$(d,Ae):Me==="dangerouslySetInnerHTML"?qt(d,Ae):Me==="children"?nt(d,Ae):k(d,Me,Ae,ue)}switch(O){case"input":tn(d,m);break;case"textarea":Z(d,m);break;case"select":var Ee=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var Ve=m.value;Ve!=null?nn(d,!!m.multiple,Ve,!1):Ee!==!!m.multiple&&(m.defaultValue!=null?nn(d,!!m.multiple,m.defaultValue,!0):nn(d,!!m.multiple,m.multiple?[]:"",!1))}d[Cs]=m}catch(je){on(n,n.return,je)}}break;case 6:if(gi(i,n),Ii(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch(je){on(n,n.return,je)}}break;case 3:if(gi(i,n),Ii(n),c&4&&s!==null&&s.memoizedState.isDehydrated)try{vs(i.containerInfo)}catch(je){on(n,n.return,je)}break;case 4:gi(i,n),Ii(n);break;case 13:gi(i,n),Ii(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Ru=Kt())),c&4&&Lp(n);break;case 22:if(Me=s!==null&&s.memoizedState!==null,n.mode&1?(Ln=(ue=Ln)||Me,gi(i,n),Ln=ue):gi(i,n),Ii(n),c&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!Me&&(n.mode&1)!==0)for(qe=n,Me=n.child;Me!==null;){for(Ae=qe=Me;qe!==null;){switch(Ee=qe,Ve=Ee.child,Ee.tag){case 0:case 11:case 14:case 15:Bs(4,Ee,Ee.return);break;case 1:Ia(Ee,Ee.return);var Qe=Ee.stateNode;if(typeof Qe.componentWillUnmount=="function"){c=Ee,s=Ee.return;try{i=c,Qe.props=i.memoizedProps,Qe.state=i.memoizedState,Qe.componentWillUnmount()}catch(je){on(c,s,je)}}break;case 5:Ia(Ee,Ee.return);break;case 22:if(Ee.memoizedState!==null){Fp(Ae);continue}}Ve!==null?(Ve.return=Ee,qe=Ve):Fp(Ae)}Me=Me.sibling}e:for(Me=null,Ae=n;;){if(Ae.tag===5){if(Me===null){Me=Ae;try{d=Ae.stateNode,ue?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(O=Ae.stateNode,Y=Ae.memoizedProps.style,A=Y!=null&&Y.hasOwnProperty("display")?Y.display:null,O.style.display=w("display",A))}catch(je){on(n,n.return,je)}}}else if(Ae.tag===6){if(Me===null)try{Ae.stateNode.nodeValue=ue?"":Ae.memoizedProps}catch(je){on(n,n.return,je)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;Me===Ae&&(Me=null),Ae=Ae.return}Me===Ae&&(Me=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:gi(i,n),Ii(n),c&4&&Lp(n);break;case 21:break;default:gi(i,n),Ii(n)}}function Ii(n){var i=n.flags;if(i&2){try{e:{for(var s=n.return;s!==null;){if(bp(s)){var c=s;break e}s=s.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(nt(d,""),c.flags&=-33);var m=Np(n);wu(n,m,d);break;case 3:case 4:var A=c.stateNode.containerInfo,O=Np(n);Mu(n,O,A);break;default:throw Error(t(161))}}catch(Y){on(n,n.return,Y)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Ev(n,i,s){qe=n,Ip(n)}function Ip(n,i,s){for(var c=(n.mode&1)!==0;qe!==null;){var d=qe,m=d.child;if(d.tag===22&&c){var A=d.memoizedState!==null||tl;if(!A){var O=d.alternate,Y=O!==null&&O.memoizedState!==null||Ln;O=tl;var ue=Ln;if(tl=A,(Ln=Y)&&!ue)for(qe=d;qe!==null;)A=qe,Y=A.child,A.tag===22&&A.memoizedState!==null?Op(d):Y!==null?(Y.return=A,qe=Y):Op(d);for(;m!==null;)qe=m,Ip(m),m=m.sibling;qe=d,tl=O,Ln=ue}Up(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,qe=m):Up(n)}}function Up(n){for(;qe!==null;){var i=qe;if((i.flags&8772)!==0){var s=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Ln||nl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Ln)if(s===null)c.componentDidMount();else{var d=i.elementType===i.type?s.memoizedProps:pi(i.type,s.memoizedProps);c.componentDidUpdate(d,s.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Fh(i,m,c);break;case 3:var A=i.updateQueue;if(A!==null){if(s=null,i.child!==null)switch(i.child.tag){case 5:s=i.child.stateNode;break;case 1:s=i.child.stateNode}Fh(i,A,s)}break;case 5:var O=i.stateNode;if(s===null&&i.flags&4){s=O;var Y=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":Y.autoFocus&&s.focus();break;case"img":Y.src&&(s.src=Y.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ue=i.alternate;if(ue!==null){var Me=ue.memoizedState;if(Me!==null){var Ae=Me.dehydrated;Ae!==null&&vs(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Ln||i.flags&512&&Eu(i)}catch(Ee){on(i,i.return,Ee)}}if(i===n){qe=null;break}if(s=i.sibling,s!==null){s.return=i.return,qe=s;break}qe=i.return}}function Fp(n){for(;qe!==null;){var i=qe;if(i===n){qe=null;break}var s=i.sibling;if(s!==null){s.return=i.return,qe=s;break}qe=i.return}}function Op(n){for(;qe!==null;){var i=qe;try{switch(i.tag){case 0:case 11:case 15:var s=i.return;try{nl(4,i)}catch(Y){on(i,s,Y)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(Y){on(i,d,Y)}}var m=i.return;try{Eu(i)}catch(Y){on(i,m,Y)}break;case 5:var A=i.return;try{Eu(i)}catch(Y){on(i,A,Y)}}}catch(Y){on(i,i.return,Y)}if(i===n){qe=null;break}var O=i.sibling;if(O!==null){O.return=i.return,qe=O;break}qe=i.return}}var Mv=Math.ceil,il=D.ReactCurrentDispatcher,Tu=D.ReactCurrentOwner,oi=D.ReactCurrentBatchConfig,Nt=0,Mn=null,dn=null,An=0,Zn=0,Ua=hr(0),_n=0,zs=null,Kr=0,rl=0,Au=0,Gs=null,Hn=null,Ru=0,Fa=1/0,Zi=null,al=!1,Cu=null,xr=null,sl=!1,yr=null,ol=0,Hs=0,bu=null,ll=-1,cl=0;function On(){return(Nt&6)!==0?Kt():ll!==-1?ll:ll=Kt()}function Sr(n){return(n.mode&1)===0?1:(Nt&2)!==0&&An!==0?An&-An:sv.transition!==null?(cl===0&&(cl=Ot()),cl):(n=et,n!==0||(n=window.event,n=n===void 0?16:Bf(n.type)),n)}function vi(n,i,s,c){if(50<Hs)throw Hs=0,bu=null,Error(t(185));an(n,s,c),((Nt&2)===0||n!==Mn)&&(n===Mn&&((Nt&2)===0&&(rl|=s),_n===4&&Er(n,An)),Vn(n,c),s===1&&Nt===0&&(i.mode&1)===0&&(Fa=Kt()+500,Oo&&mr()))}function Vn(n,i){var s=n.callbackNode;_t(n,i);var c=vt(n,n===Mn?An:0);if(c===0)s!==null&&fs(s),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(s!=null&&fs(s),i===1)n.tag===0?av(Bp.bind(null,n)):wh(Bp.bind(null,n)),tv(function(){(Nt&6)===0&&mr()}),s=null;else{switch(bi(c)){case 1:s=hs;break;case 4:s=_o;break;case 16:s=ma;break;case 536870912:s=R;break;default:s=ma}s=qp(s,kp.bind(null,n))}n.callbackPriority=i,n.callbackNode=s}}function kp(n,i){if(ll=-1,cl=0,(Nt&6)!==0)throw Error(t(327));var s=n.callbackNode;if(Oa()&&n.callbackNode!==s)return null;var c=vt(n,n===Mn?An:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=ul(n,c);else{i=c;var d=Nt;Nt|=2;var m=Gp();(Mn!==n||An!==i)&&(Zi=null,Fa=Kt()+500,Zr(n,i));do try{Av();break}catch(O){zp(n,O)}while(!0);qc(),il.current=m,Nt=d,dn!==null?i=0:(Mn=null,An=0,i=_n)}if(i!==0){if(i===2&&(d=Gt(n),d!==0&&(c=d,i=Nu(n,d))),i===1)throw s=zs,Zr(n,0),Er(n,c),Vn(n,Kt()),s;if(i===6)Er(n,c);else{if(d=n.current.alternate,(c&30)===0&&!wv(d)&&(i=ul(n,c),i===2&&(m=Gt(n),m!==0&&(c=m,i=Nu(n,m))),i===1))throw s=zs,Zr(n,0),Er(n,c),Vn(n,Kt()),s;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Qr(n,Hn,Zi);break;case 3:if(Er(n,c),(c&130023424)===c&&(i=Ru+500-Kt(),10<i)){if(vt(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){On(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Fc(Qr.bind(null,n,Hn,Zi),i);break}Qr(n,Hn,Zi);break;case 4:if(Er(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var A=31-re(c);m=1<<A,A=i[A],A>d&&(d=A),c&=~m}if(c=d,c=Kt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Mv(c/1960))-c,10<c){n.timeoutHandle=Fc(Qr.bind(null,n,Hn,Zi),c);break}Qr(n,Hn,Zi);break;case 5:Qr(n,Hn,Zi);break;default:throw Error(t(329))}}}return Vn(n,Kt()),n.callbackNode===s?kp.bind(null,n):null}function Nu(n,i){var s=Gs;return n.current.memoizedState.isDehydrated&&(Zr(n,i).flags|=256),n=ul(n,i),n!==2&&(i=Hn,Hn=s,i!==null&&Pu(i)),n}function Pu(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function wv(n){for(var i=n;;){if(i.flags&16384){var s=i.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var c=0;c<s.length;c++){var d=s[c],m=d.getSnapshot;d=d.value;try{if(!fi(m(),d))return!1}catch{return!1}}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Er(n,i){for(i&=~Au,i&=~rl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var s=31-re(i),c=1<<s;n[s]=-1,i&=~c}}function Bp(n){if((Nt&6)!==0)throw Error(t(327));Oa();var i=vt(n,0);if((i&1)===0)return Vn(n,Kt()),null;var s=ul(n,i);if(n.tag!==0&&s===2){var c=Gt(n);c!==0&&(i=c,s=Nu(n,c))}if(s===1)throw s=zs,Zr(n,0),Er(n,i),Vn(n,Kt()),s;if(s===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Qr(n,Hn,Zi),Vn(n,Kt()),null}function Lu(n,i){var s=Nt;Nt|=1;try{return n(i)}finally{Nt=s,Nt===0&&(Fa=Kt()+500,Oo&&mr())}}function $r(n){yr!==null&&yr.tag===0&&(Nt&6)===0&&Oa();var i=Nt;Nt|=1;var s=oi.transition,c=et;try{if(oi.transition=null,et=1,n)return n()}finally{et=c,oi.transition=s,Nt=i,(Nt&6)===0&&mr()}}function Du(){Zn=Ua.current,Xt(Ua)}function Zr(n,i){n.finishedWork=null,n.finishedLanes=0;var s=n.timeoutHandle;if(s!==-1&&(n.timeoutHandle=-1,ev(s)),dn!==null)for(s=dn.return;s!==null;){var c=s;switch(Hc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Uo();break;case 3:La(),Xt(Bn),Xt(bn),tu();break;case 5:jc(c);break;case 4:La();break;case 13:Xt(Jt);break;case 19:Xt(Jt);break;case 10:Kc(c.type._context);break;case 22:case 23:Du()}s=s.return}if(Mn=n,dn=n=Mr(n.current,null),An=Zn=i,_n=0,zs=null,Au=rl=Kr=0,Hn=Gs=null,Xr!==null){for(i=0;i<Xr.length;i++)if(s=Xr[i],c=s.interleaved,c!==null){s.interleaved=null;var d=c.next,m=s.pending;if(m!==null){var A=m.next;m.next=d,c.next=A}s.pending=c}Xr=null}return n}function zp(n,i){do{var s=dn;try{if(qc(),qo.current=Qo,Ko){for(var c=jt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Ko=!1}if(qr=0,En=vn=jt=null,Is=!1,Us=0,Tu.current=null,s===null||s.return===null){_n=1,zs=i,dn=null;break}e:{var m=n,A=s.return,O=s,Y=i;if(i=An,O.flags|=32768,Y!==null&&typeof Y=="object"&&typeof Y.then=="function"){var ue=Y,Me=O,Ae=Me.tag;if((Me.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var Ee=Me.alternate;Ee?(Me.updateQueue=Ee.updateQueue,Me.memoizedState=Ee.memoizedState,Me.lanes=Ee.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var Ve=dp(A);if(Ve!==null){Ve.flags&=-257,fp(Ve,A,O,m,i),Ve.mode&1&&up(m,ue,i),i=Ve,Y=ue;var Qe=i.updateQueue;if(Qe===null){var je=new Set;je.add(Y),i.updateQueue=je}else Qe.add(Y);break e}else{if((i&1)===0){up(m,ue,i),Iu();break e}Y=Error(t(426))}}else if($t&&O.mode&1){var cn=dp(A);if(cn!==null){(cn.flags&65536)===0&&(cn.flags|=256),fp(cn,A,O,m,i),Xc(Da(Y,O));break e}}m=Y=Da(Y,O),_n!==4&&(_n=2),Gs===null?Gs=[m]:Gs.push(m),m=A;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var se=lp(m,Y,i);Uh(m,se);break e;case 1:O=Y;var J=m.type,ce=m.stateNode;if((m.flags&128)===0&&(typeof J.getDerivedStateFromError=="function"||ce!==null&&typeof ce.componentDidCatch=="function"&&(xr===null||!xr.has(ce)))){m.flags|=65536,i&=-i,m.lanes|=i;var Le=cp(m,O,i);Uh(m,Le);break e}}m=m.return}while(m!==null)}Vp(s)}catch(tt){i=tt,dn===s&&s!==null&&(dn=s=s.return);continue}break}while(!0)}function Gp(){var n=il.current;return il.current=Qo,n===null?Qo:n}function Iu(){(_n===0||_n===3||_n===2)&&(_n=4),Mn===null||(Kr&268435455)===0&&(rl&268435455)===0||Er(Mn,An)}function ul(n,i){var s=Nt;Nt|=2;var c=Gp();(Mn!==n||An!==i)&&(Zi=null,Zr(n,i));do try{Tv();break}catch(d){zp(n,d)}while(!0);if(qc(),Nt=s,il.current=c,dn!==null)throw Error(t(261));return Mn=null,An=0,_n}function Tv(){for(;dn!==null;)Hp(dn)}function Av(){for(;dn!==null&&!zr();)Hp(dn)}function Hp(n){var i=Yp(n.alternate,n,Zn);n.memoizedProps=n.pendingProps,i===null?Vp(n):dn=i,Tu.current=null}function Vp(n){var i=n;do{var s=i.alternate;if(n=i.return,(i.flags&32768)===0){if(s=_v(s,i,Zn),s!==null){dn=s;return}}else{if(s=xv(s,i),s!==null){s.flags&=32767,dn=s;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{_n=6,dn=null;return}}if(i=i.sibling,i!==null){dn=i;return}dn=i=n}while(i!==null);_n===0&&(_n=5)}function Qr(n,i,s){var c=et,d=oi.transition;try{oi.transition=null,et=1,Rv(n,i,s,c)}finally{oi.transition=d,et=c}return null}function Rv(n,i,s,c){do Oa();while(yr!==null);if((Nt&6)!==0)throw Error(t(327));s=n.finishedWork;var d=n.finishedLanes;if(s===null)return null;if(n.finishedWork=null,n.finishedLanes=0,s===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=s.lanes|s.childLanes;if(Ze(n,m),n===Mn&&(dn=Mn=null,An=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||sl||(sl=!0,qp(ma,function(){return Oa(),null})),m=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||m){m=oi.transition,oi.transition=null;var A=et;et=1;var O=Nt;Nt|=4,Tu.current=null,Sv(n,s),Dp(s,n),q0(Ic),So=!!Dc,Ic=Dc=null,n.current=s,Ev(s),hc(),Nt=O,et=A,oi.transition=m}else n.current=s;if(sl&&(sl=!1,yr=n,ol=d),m=n.pendingLanes,m===0&&(xr=null),ae(s.stateNode),Vn(n,Kt()),i!==null)for(c=n.onRecoverableError,s=0;s<i.length;s++)d=i[s],c(d.value,{componentStack:d.stack,digest:d.digest});if(al)throw al=!1,n=Cu,Cu=null,n;return(ol&1)!==0&&n.tag!==0&&Oa(),m=n.pendingLanes,(m&1)!==0?n===bu?Hs++:(Hs=0,bu=n):Hs=0,mr(),null}function Oa(){if(yr!==null){var n=bi(ol),i=oi.transition,s=et;try{if(oi.transition=null,et=16>n?16:n,yr===null)var c=!1;else{if(n=yr,yr=null,ol=0,(Nt&6)!==0)throw Error(t(331));var d=Nt;for(Nt|=4,qe=n.current;qe!==null;){var m=qe,A=m.child;if((qe.flags&16)!==0){var O=m.deletions;if(O!==null){for(var Y=0;Y<O.length;Y++){var ue=O[Y];for(qe=ue;qe!==null;){var Me=qe;switch(Me.tag){case 0:case 11:case 15:Bs(8,Me,m)}var Ae=Me.child;if(Ae!==null)Ae.return=Me,qe=Ae;else for(;qe!==null;){Me=qe;var Ee=Me.sibling,Ve=Me.return;if(Cp(Me),Me===ue){qe=null;break}if(Ee!==null){Ee.return=Ve,qe=Ee;break}qe=Ve}}}var Qe=m.alternate;if(Qe!==null){var je=Qe.child;if(je!==null){Qe.child=null;do{var cn=je.sibling;je.sibling=null,je=cn}while(je!==null)}}qe=m}}if((m.subtreeFlags&2064)!==0&&A!==null)A.return=m,qe=A;else e:for(;qe!==null;){if(m=qe,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Bs(9,m,m.return)}var se=m.sibling;if(se!==null){se.return=m.return,qe=se;break e}qe=m.return}}var J=n.current;for(qe=J;qe!==null;){A=qe;var ce=A.child;if((A.subtreeFlags&2064)!==0&&ce!==null)ce.return=A,qe=ce;else e:for(A=J;qe!==null;){if(O=qe,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:nl(9,O)}}catch(tt){on(O,O.return,tt)}if(O===A){qe=null;break e}var Le=O.sibling;if(Le!==null){Le.return=O.return,qe=Le;break e}qe=O.return}}if(Nt=d,mr(),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(W,n)}catch{}c=!0}return c}finally{et=s,oi.transition=i}}return!1}function Wp(n,i,s){i=Da(s,i),i=lp(n,i,1),n=vr(n,i,1),i=On(),n!==null&&(an(n,1,i),Vn(n,i))}function on(n,i,s){if(n.tag===3)Wp(n,n,s);else for(;i!==null;){if(i.tag===3){Wp(i,n,s);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(xr===null||!xr.has(c))){n=Da(s,n),n=cp(i,n,1),i=vr(i,n,1),n=On(),i!==null&&(an(i,1,n),Vn(i,n));break}}i=i.return}}function Cv(n,i,s){var c=n.pingCache;c!==null&&c.delete(i),i=On(),n.pingedLanes|=n.suspendedLanes&s,Mn===n&&(An&s)===s&&(_n===4||_n===3&&(An&130023424)===An&&500>Kt()-Ru?Zr(n,0):Au|=s),Vn(n,i)}function Xp(n,i){i===0&&((n.mode&1)===0?i=1:(i=it,it<<=1,(it&130023424)===0&&(it=4194304)));var s=On();n=qi(n,i),n!==null&&(an(n,i,s),Vn(n,s))}function bv(n){var i=n.memoizedState,s=0;i!==null&&(s=i.retryLane),Xp(n,s)}function Nv(n,i){var s=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(s=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Xp(n,s)}var Yp;Yp=function(n,i,s){if(n!==null)if(n.memoizedProps!==i.pendingProps||Bn.current)Gn=!0;else{if((n.lanes&s)===0&&(i.flags&128)===0)return Gn=!1,vv(n,i,s);Gn=(n.flags&131072)!==0}else Gn=!1,$t&&(i.flags&1048576)!==0&&Th(i,Bo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;el(n,i),n=i.pendingProps;var d=Ta(i,bn.current);Pa(i,s),d=ru(null,i,c,n,d,s);var m=au();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,zn(c)?(m=!0,Fo(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Qc(i),d.updater=Jo,i.stateNode=d,d._reactInternals=i,du(i,c,n,s),i=mu(null,i,c,!0,m,s)):(i.tag=0,$t&&m&&Gc(i),Fn(null,i,d,s),i=i.child),i;case 16:c=i.elementType;e:{switch(el(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=Lv(c),n=pi(c,n),d){case 0:i=pu(null,i,c,n,s);break e;case 1:i=_p(null,i,c,n,s);break e;case 11:i=hp(null,i,c,n,s);break e;case 14:i=pp(null,i,c,pi(c.type,n),s);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:pi(c,d),pu(n,i,c,d,s);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:pi(c,d),_p(n,i,c,d,s);case 3:e:{if(xp(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,Ih(n,i),Xo(i,c,null,s);var A=i.memoizedState;if(c=A.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=Da(Error(t(423)),i),i=yp(n,i,c,s,d);break e}else if(c!==d){d=Da(Error(t(424)),i),i=yp(n,i,c,s,d);break e}else for($n=fr(i.stateNode.containerInfo.firstChild),Kn=i,$t=!0,hi=null,s=Lh(i,null,c,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(Ca(),c===d){i=$i(n,i,s);break e}Fn(n,i,c,s)}i=i.child}return i;case 5:return Oh(i),n===null&&Wc(i),c=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,A=d.children,Uc(c,d)?A=null:m!==null&&Uc(c,m)&&(i.flags|=32),vp(n,i),Fn(n,i,A,s),i.child;case 6:return n===null&&Wc(i),null;case 13:return Sp(n,i,s);case 4:return Jc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ba(i,null,c,s):Fn(n,i,c,s),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:pi(c,d),hp(n,i,c,d,s);case 7:return Fn(n,i,i.pendingProps,s),i.child;case 8:return Fn(n,i,i.pendingProps.children,s),i.child;case 12:return Fn(n,i,i.pendingProps.children,s),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,A=d.value,Ht(Ho,c._currentValue),c._currentValue=A,m!==null)if(fi(m.value,A)){if(m.children===d.children&&!Bn.current){i=$i(n,i,s);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var O=m.dependencies;if(O!==null){A=m.child;for(var Y=O.firstContext;Y!==null;){if(Y.context===c){if(m.tag===1){Y=Ki(-1,s&-s),Y.tag=2;var ue=m.updateQueue;if(ue!==null){ue=ue.shared;var Me=ue.pending;Me===null?Y.next=Y:(Y.next=Me.next,Me.next=Y),ue.pending=Y}}m.lanes|=s,Y=m.alternate,Y!==null&&(Y.lanes|=s),$c(m.return,s,i),O.lanes|=s;break}Y=Y.next}}else if(m.tag===10)A=m.type===i.type?null:m.child;else if(m.tag===18){if(A=m.return,A===null)throw Error(t(341));A.lanes|=s,O=A.alternate,O!==null&&(O.lanes|=s),$c(A,s,i),A=m.sibling}else A=m.child;if(A!==null)A.return=m;else for(A=m;A!==null;){if(A===i){A=null;break}if(m=A.sibling,m!==null){m.return=A.return,A=m;break}A=A.return}m=A}Fn(n,i,d.children,s),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,Pa(i,s),d=ai(d),c=c(d),i.flags|=1,Fn(n,i,c,s),i.child;case 14:return c=i.type,d=pi(c,i.pendingProps),d=pi(c.type,d),pp(n,i,c,d,s);case 15:return mp(n,i,i.type,i.pendingProps,s);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:pi(c,d),el(n,i),i.tag=1,zn(c)?(n=!0,Fo(i)):n=!1,Pa(i,s),sp(i,c,d),du(i,c,d,s),mu(null,i,c,!0,n,s);case 19:return Mp(n,i,s);case 22:return gp(n,i,s)}throw Error(t(156,i.tag))};function qp(n,i){return ds(n,i)}function Pv(n,i,s,c){this.tag=n,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(n,i,s,c){return new Pv(n,i,s,c)}function Uu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Lv(n){if(typeof n=="function")return Uu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Q)return 11;if(n===ie)return 14}return 2}function Mr(n,i){var s=n.alternate;return s===null?(s=li(n.tag,i,n.key,n.mode),s.elementType=n.elementType,s.type=n.type,s.stateNode=n.stateNode,s.alternate=n,n.alternate=s):(s.pendingProps=i,s.type=n.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=n.flags&14680064,s.childLanes=n.childLanes,s.lanes=n.lanes,s.child=n.child,s.memoizedProps=n.memoizedProps,s.memoizedState=n.memoizedState,s.updateQueue=n.updateQueue,i=n.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=n.sibling,s.index=n.index,s.ref=n.ref,s}function dl(n,i,s,c,d,m){var A=2;if(c=n,typeof n=="function")Uu(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case _:return Jr(s.children,d,m,i);case N:A=8,d|=8;break;case G:return n=li(12,s,i,d|2),n.elementType=G,n.lanes=m,n;case z:return n=li(13,s,i,d),n.elementType=z,n.lanes=m,n;case ne:return n=li(19,s,i,d),n.elementType=ne,n.lanes=m,n;case K:return fl(s,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case U:A=10;break e;case X:A=9;break e;case Q:A=11;break e;case ie:A=14;break e;case de:A=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=li(A,s,i,d),i.elementType=n,i.type=c,i.lanes=m,i}function Jr(n,i,s,c){return n=li(7,n,c,i),n.lanes=s,n}function fl(n,i,s,c){return n=li(22,n,c,i),n.elementType=K,n.lanes=s,n.stateNode={isHidden:!1},n}function Fu(n,i,s){return n=li(6,n,null,i),n.lanes=s,n}function Ou(n,i,s){return i=li(4,n.children!==null?n.children:[],n.key,i),i.lanes=s,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Dv(n,i,s,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Lt(0),this.expirationTimes=Lt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lt(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function ku(n,i,s,c,d,m,A,O,Y){return n=new Dv(n,i,s,O,Y),i===1?(i=1,m===!0&&(i|=8)):i=0,m=li(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qc(m),n}function Iv(n,i,s){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:c==null?null:""+c,children:n,containerInfo:i,implementation:s}}function Kp(n){if(!n)return pr;n=n._reactInternals;e:{if(Ri(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(zn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var s=n.type;if(zn(s))return Eh(n,s,i)}return i}function $p(n,i,s,c,d,m,A,O,Y){return n=ku(s,c,!0,n,d,m,A,O,Y),n.context=Kp(null),s=n.current,c=On(),d=Sr(s),m=Ki(c,d),m.callback=i??null,vr(s,m,d),n.current.lanes=d,an(n,d,c),Vn(n,c),n}function hl(n,i,s,c){var d=i.current,m=On(),A=Sr(d);return s=Kp(s),i.context===null?i.context=s:i.pendingContext=s,i=Ki(m,A),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=vr(d,i,A),n!==null&&(vi(n,d,A,m),Wo(n,d,A)),A}function pl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Zp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var s=n.retryLane;n.retryLane=s!==0&&s<i?s:i}}function Bu(n,i){Zp(n,i),(n=n.alternate)&&Zp(n,i)}function Uv(){return null}var Qp=typeof reportError=="function"?reportError:function(n){console.error(n)};function zu(n){this._internalRoot=n}ml.prototype.render=zu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));hl(n,i,null,null)},ml.prototype.unmount=zu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;$r(function(){hl(null,n,null,null)}),i[Vi]=null}};function ml(n){this._internalRoot=n}ml.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ni();n={blockedOn:null,target:n,priority:i};for(var s=0;s<cr.length&&i!==0&&i<cr[s].priority;s++);cr.splice(s,0,n),s===0&&Of(n)}};function Gu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Jp(){}function Fv(n,i,s,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var ue=pl(A);m.call(ue)}}var A=$p(i,c,n,0,null,!1,!1,"",Jp);return n._reactRootContainer=A,n[Vi]=A.current,As(n.nodeType===8?n.parentNode:n),$r(),A}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var O=c;c=function(){var ue=pl(Y);O.call(ue)}}var Y=ku(n,0,!1,null,null,!1,!1,"",Jp);return n._reactRootContainer=Y,n[Vi]=Y.current,As(n.nodeType===8?n.parentNode:n),$r(function(){hl(i,Y,s,c)}),Y}function vl(n,i,s,c,d){var m=s._reactRootContainer;if(m){var A=m;if(typeof d=="function"){var O=d;d=function(){var Y=pl(A);O.call(Y)}}hl(i,A,n,d)}else A=Fv(s,i,n,d,c);return pl(A)}mn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var s=at(i.pendingLanes);s!==0&&(pn(i,s|1),Vn(i,Kt()),(Nt&6)===0&&(Fa=Kt()+500,mr()))}break;case 13:$r(function(){var c=qi(n,1);if(c!==null){var d=On();vi(c,n,1,d)}}),Bu(n,1)}},or=function(n){if(n.tag===13){var i=qi(n,134217728);if(i!==null){var s=On();vi(i,n,134217728,s)}Bu(n,134217728)}},di=function(n){if(n.tag===13){var i=Sr(n),s=qi(n,i);if(s!==null){var c=On();vi(s,n,i,c)}Bu(n,i)}},Ni=function(){return et},Rt=function(n,i){var s=et;try{return et=n,i()}finally{et=s}},me=function(n,i,s){switch(i){case"input":if(tn(n,s),i=s.name,s.type==="radio"&&i!=null){for(s=n;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<s.length;i++){var c=s[i];if(c!==n&&c.form===n.form){var d=Io(c);if(!d)throw Error(t(90));ct(c),tn(c,d)}}}break;case"textarea":Z(n,s);break;case"select":i=s.value,i!=null&&nn(n,!!s.multiple,i,!1)}},be=Lu,Ue=$r;var Ov={usingClientEntryPoint:!1,Events:[bs,Ma,Io,fe,Se,Lu]},Vs={findFiberByHostInstance:Gr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},kv={bundleType:Vs.bundleType,version:Vs.version,rendererPackageName:Vs.rendererPackageName,rendererConfig:Vs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=us(n),n===null?null:n.stateNode},findFiberByHostInstance:Vs.findFiberByHostInstance||Uv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_l.isDisabled&&_l.supportsFiber)try{W=_l.inject(kv),le=_l}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ov,Wn.createPortal=function(n,i){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gu(i))throw Error(t(200));return Iv(n,i,null,s)},Wn.createRoot=function(n,i){if(!Gu(n))throw Error(t(299));var s=!1,c="",d=Qp;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=ku(n,1,!1,null,null,s,!1,c,d),n[Vi]=i.current,As(n.nodeType===8?n.parentNode:n),new zu(i)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=us(i),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return $r(n)},Wn.hydrate=function(n,i,s){if(!gl(i))throw Error(t(200));return vl(null,n,i,!0,s)},Wn.hydrateRoot=function(n,i,s){if(!Gu(n))throw Error(t(405));var c=s!=null&&s.hydratedSources||null,d=!1,m="",A=Qp;if(s!=null&&(s.unstable_strictMode===!0&&(d=!0),s.identifierPrefix!==void 0&&(m=s.identifierPrefix),s.onRecoverableError!==void 0&&(A=s.onRecoverableError)),i=$p(i,null,n,1,s??null,d,!1,m,A),n[Vi]=i.current,As(n),c)for(n=0;n<c.length;n++)s=c[n],d=s._getVersion,d=d(s._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[s,d]:i.mutableSourceEagerHydrationData.push(s,d);return new ml(i)},Wn.render=function(n,i,s){if(!gl(i))throw Error(t(200));return vl(null,n,i,!1,s)},Wn.unmountComponentAtNode=function(n){if(!gl(n))throw Error(t(40));return n._reactRootContainer?($r(function(){vl(null,null,n,!1,function(){n._reactRootContainer=null,n[Vi]=null})}),!0):!1},Wn.unstable_batchedUpdates=Lu,Wn.unstable_renderSubtreeIntoContainer=function(n,i,s,c){if(!gl(s))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return vl(n,i,s,!1,c)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var rm;function Xv(){if(rm)return Vu.exports;rm=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Vu.exports=Wv(),Vu.exports}var am;function Yv(){if(am)return xl;am=1;var a=Xv();return xl.createRoot=a.createRoot,xl.hydrateRoot=a.hydrateRoot,xl}var qv=Yv();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ug=(...a)=>a.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $v={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=Ge.forwardRef(({color:a="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...p},f)=>Ge.createElement("svg",{ref:f,...$v,width:e,height:e,stroke:a,strokeWidth:r?Number(t)*24/Number(e):t,className:ug("lucide",o),...p},[...u.map(([g,v])=>Ge.createElement(g,v)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=(a,e)=>{const t=Ge.forwardRef(({className:r,...o},l)=>Ge.createElement(Zv,{ref:l,iconNode:e,className:ug(`lucide-${Kv(a)}`,r),...o}));return t.displayName=`${a}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=Qt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oa=Qt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ei=Qt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=Qt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const js=Qt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xl=Qt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=Qt("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=Qt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ed=Qt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=Qt("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=Qt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=Qt("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t_=Qt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Md=Qt("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=Qt("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=Qt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=Qt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wd=Qt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=Qt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hf=Qt("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ec=Qt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=Qt("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=Qt("Truck",[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qa=Qt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Dt=[{id:1,name:"Dew Drop Cleanser",type:"GENTLE DAILY CLEANSER",category:"CLEANSER",price:24,size:"150 ml",tag:"BESTSELLER",color:"sage",rating:4.9,reviews:412,hero3dKey:"cleanser",isNew:!1,bestseller:!0,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",description:"A soft, cushiony botanical cleanse that lifts away the day without stripping your barrier. Crafted for slow mornings and unhurried evenings.",ingredients:["Colloidal oat extract","Organic aloe vera","Plant glycerin"],howToUse:"Massage 1–2 pumps onto damp skin in gentle circular motions for 45 seconds. Rinse with lukewarm water and pat dry."},{id:2,name:"Cloud Nine Moisturizer",type:"WEIGHTLESS DAILY HYDRATION",category:"HYDRATION",price:32,size:"50 ml",tag:"SKIN FAVORITE",color:"peach",rating:4.9,reviews:528,hero3dKey:"moisturizer",isNew:!1,bestseller:!0,image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",description:"A breathable whipped cream that melts in on contact and leaves a fresh, glass-skin bounce. Our signature sculptural ceramic jar.",ingredients:["Triple ceramides","Sugarcane squalane","Multi-weight hyaluronic acid"],howToUse:"Smooth a pearl-sized scoop over clean face and neck morning and night. Layer generously after serum."},{id:3,name:"Sunday Glow Serum",type:"BRIGHTENING FACE SERUM",category:"SERUM",price:38,size:"30 ml",tag:"NEW",color:"butter",rating:4.8,reviews:289,hero3dKey:"serum",isNew:!0,bestseller:!0,image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",description:"A silky golden elixir formulated to revive tired tone and boost daily luminosity. Layers effortlessly under moisturizer and SPF.",ingredients:["5% Niacinamide","Stabilized Vitamin C","Green tea polyphenols"],howToUse:"Press 3–4 luminous drops into slightly damp skin each morning before Cloud Nine Moisturizer."},{id:4,name:"Soft Focus SPF 50",type:"DAILY SUN PROTECTION",category:"SUN PROTECTION",price:29,size:"50 ml",tag:"DAILY ESSENTIAL",color:"lilac",rating:4.9,reviews:344,hero3dKey:null,isNew:!1,bestseller:!0,image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85",description:"Invisible, broad-spectrum mineral defense with a velvety soft-focus finish and zero white cast. The calmest final step every morning.",ingredients:["Non-nano zinc oxide","Vitamin E tocopherol","Soothing bisabolol"],howToUse:"Apply two full fingers' worth evenly across face and neck as the last step of your morning ritual."},{id:5,name:"Velvet Clay Detox Mask",type:"PURIFYING BOTANICAL MASK",category:"MASK",price:34,size:"75 ml",tag:"LIMITED BATCH",color:"rose",rating:4.8,reviews:196,hero3dKey:"mask",isNew:!0,bestseller:!1,image:"/products/clay-mask.jpg",description:"Whipped rose-kaolin and French clay that gently decongests pores while keeping skin soft, plush, and never chalky.",ingredients:["French rose kaolin clay","Hibiscus flower acid","Chamomile butter"],howToUse:"Smooth an even veil over clean, dry skin once or twice a week. Leave for 8–10 minutes and rinse with warm water."},{id:6,name:"Botanical Hydro Mist",type:"BALANCING ESSENCE TONER",category:"TONER",price:26,size:"100 ml",tag:"REFRESHING",color:"mint",rating:4.9,reviews:231,hero3dKey:null,isNew:!0,bestseller:!1,image:"/products/mist-toner.jpg",description:"An ultra-fine micro-mist packed with soothing botanical hydrosols to drench skin between steps or revive makeup midday.",ingredients:["Centella asiatica water","Cucumber hydrosol","Beta-glucan"],howToUse:"Hold 8 inches away and spritz generously after cleansing or anytime skin craves a calm burst of dew."},{id:7,name:"Silk Peptide Eye Cream",type:"FIRMING EYE TREATMENT",category:"EYE CARE",price:42,size:"15 ml",tag:"BESTSELLER",color:"butter",rating:4.9,reviews:178,hero3dKey:null,isNew:!1,bestseller:!0,image:"/products/eye-cream.jpg",description:"A cooling, pillow-soft ceramic jar of peptides and caffeine designed to brighten dark shadows and smooth delicate under-eye lines.",ingredients:["Bio-active tripeptides","Green coffee caffeine","Meadowfoam seed oil"],howToUse:"Use the included gold spatula to lift a tiny rice-grain amount and tap gently around the orbital bone."},{id:8,name:"Golden Hour Facial Oil",type:"OVERNIGHT REPAIR ELIXIR",category:"SERUM",price:46,size:"30 ml",tag:"LUXE EDIT",color:"apricot",rating:4.9,reviews:215,hero3dKey:"serum",isNew:!0,bestseller:!1,image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",description:"Cold-pressed rosehip, sea buckthorn, and golden jojoba seal in overnight moisture so you wake up glowing and rested.",ingredients:["Cold-pressed jojoba","Wild rosehip oil","Sea buckthorn omega-7"],howToUse:"Warm 2–3 drops between palms and press softly as the final step of your evening routine."},{id:9,name:"Honey Oat Lip Butter",type:"NOURISHING LIP BALM",category:"BODY & LIP",price:18,size:"12 ml",tag:"CULT FAVORITE",color:"peach",rating:4.8,reviews:367,hero3dKey:null,isNew:!1,bestseller:!0,image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",description:"A plush cushiony balm infused with vegan honey nectar and shea butter that leaves a subtle glassy sheen without stickiness.",ingredients:["Vegan honey nectar","Organic shea butter","Oat kernel oil"],howToUse:"Swipe freely throughout the day, or apply a thick blanket overnight as a restoring lip mask."},{id:10,name:"Matcha Enzyme Polish",type:"GENTLE POWDER EXFOLIANT",category:"MASK",price:36,size:"60 g",tag:"NEW",color:"sage",rating:4.8,reviews:142,hero3dKey:null,isNew:!0,bestseller:!1,image:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=85",description:"A water-activated ceremonial matcha and rice-enzyme micro-polish that sweeps away dullness without harsh scrubbing.",ingredients:["Ceremonial matcha","Finely milled rice powder","Papaya enzymes"],howToUse:"Blend half a teaspoon with warm water into a silky foam, massage lightly for 30 seconds, and rinse clean."},{id:11,name:"Barrier Milk Body Lotion",type:"SILKY ALL-OVER HYDRATION",category:"BODY & LIP",price:28,size:"250 ml",tag:"DAILY ESSENTIAL",color:"sand",rating:4.9,reviews:204,hero3dKey:null,isNew:!1,bestseller:!1,image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",description:"Fast-absorbing ceramide body milk wrapped in a whisper of bergamot and white cedar. Soft, supple skin from neck to toe.",ingredients:["Oat milk lipids","Panthenol (B5)","Shea esters"],howToUse:"Smooth generously onto freshly showered, slightly damp skin to lock in lasting comfort."},{id:12,name:"The Signature Ritual Set",type:"4-PIECE COMPLETE COLLECTION",category:"SETS",price:98,size:"4 Full Sizes",tag:"SAVE 20%",color:"lilac",rating:5,reviews:187,hero3dKey:"moisturizer",isNew:!1,bestseller:!0,image:"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",description:"Our complete Vikky's Factory everyday lineup — Cleanser, Glow Serum, Cloud Nine Moisturizer, and Soft Focus SPF 50 — boxed for gifting or self-care.",ingredients:["Full AM + PM Routine","Gift-ready keepsake box","Save $25 vs. individual"],howToUse:"Step 1: Cleanse with Dew Drop. Step 2: Brighten with Sunday Glow. Step 3: Seal with Cloud Nine. Step 4: Protect with Soft Focus SPF 50."}],s_=["ALL","CLEANSER","HYDRATION","SERUM","SUN PROTECTION","MASK","TONER","EYE CARE","BODY & LIP","SETS"],sm=[{id:"barrier-science",tag:"SKIN SCIENCE",readTime:"3 MIN READ",title:"Why your skin barrier loves a quieter routine",excerpt:"Stripping actives aren't the shortcut to glow. Here's how ceramides, oats, and patience rebuild lasting radiance.",image:"https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=85",relatedProductId:2,paragraphs:["Modern skincare loves dramatic promises, but your stratum corneum prefers calm consistency. When over-exfoliation or harsh foaming cleansers weaken your lipid barrier, moisture escapes and redness moves in.","At Vikky's Factory, we formulate every jar around skin-identical building blocks: triple ceramides, plant squalane, and colloidal oat extract that cushion your skin immediately rather than shocking it.","Try stripping your routine back to three thoughtful steps for fourteen days — a gentle pH-balanced cleanse, one targeted serum, and a rich-yet-breathable moisturizer. The quietest routines always glow the loudest."]},{id:"morning-layering",tag:"RITUAL GUIDE",readTime:"4 MIN READ",title:"The 90-second morning edit that actually works",excerpt:"From fine hydro-mist to zero-cast mineral SPF, layer lightweight textures in the right order every time.",image:"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85",relatedProductId:3,paragraphs:["The simplest rule for layering skincare: thinnest to richest. Start with damp skin after rinsing Dew Drop Cleanser so water-binding humectants can draw hydration deep.","Press three drops of Sunday Glow Serum directly into cheeks and forehead while the skin is still softly misted. Vitamin C and niacinamide brighten without any tacky residue.","Lock everything in with Cloud Nine Moisturizer, wait 30 seconds, and finish with two fingers of Soft Focus SPF 50. Ninety seconds flat, luminous all day."]},{id:"sunday-mask",tag:"SELF CARE",readTime:"2 MIN READ",title:"Resetting your week with rose kaolin clay",excerpt:"A detox mask shouldn't crack or feel tight. Meet the creamy mineral ritual made for slow Sunday evenings.",image:"https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1000&q=85",relatedProductId:5,paragraphs:["Traditional charcoal masks draw out far too much natural oil, leaving skin parched by morning. French rose kaolin works differently — it acts like a gentle magnet for city dust and excess sebum while respecting your lipid film.","We whip Velvet Clay Detox Mask with hibiscus flower acids and soothing chamomile butter so it stays velvety and plush even at the 10-minute mark.","Pair it with warm towels, a cup of herbal tea, and a spritz of Botanical Hydro Mist right after rinsing for baby-soft, balanced skin."]}],Yu={VIKKY10:.1,FACTORY15:.15};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mf="188",o_=0,om=1,l_=2,Yl=1,hg=2,$s=3,la=0,Yn=1,ei=2,Ja=0,eo=1,lm=2,cm=3,um=4,c_=5,Za=100,u_=101,d_=102,f_=103,h_=104,p_=200,m_=201,g_=202,v_=203,pg=204,mg=205,__=206,x_=207,y_=208,S_=209,E_=210,M_=211,w_=212,T_=213,A_=214,Td=0,Ad=1,Rd=2,so=3,Cd=4,bd=5,Nd=6,Pd=7,gg=0,R_=1,C_=2,rr=0,vg=1,_g=2,xg=3,gf=4,yg=5,Sg=6,Eg=7,Mg=300,Fr=301,ca=302,ql=303,Kl=304,tc=1e3,ir=1001,Ld=1002,ln=1003,qu=1004,dm=1005,Xn=1006,b_=1007,es=1008,ti=1009,wg=1010,Tg=1011,oo=1012,vf=1013,Gi=1014,wi=1015,Hi=1016,_f=1017,xf=1018,ts=1020,Ag=35902,Rg=35899,Cg=1021,bg=1022,Bi=1023,sr=1026,nr=1027,Ng=1028,yf=1029,ua=1030,Sf=1031,Ef=1033,$l=33776,Zl=33777,Ql=33778,Jl=33779,Dd=35840,Id=35841,Ud=35842,Fd=35843,Od=36196,kd=37492,Bd=37496,zd=37488,Gd=37489,nc=37490,Hd=37491,Vd=37808,Wd=37809,Xd=37810,Yd=37811,qd=37812,Kd=37813,$d=37814,Zd=37815,Qd=37816,Jd=37817,jd=37818,ef=37819,tf=37820,nf=37821,rf=36492,af=36494,sf=36495,of=36283,lf=36284,ic=36285,cf=36286,N_=3200,uf=0,P_=1,Lr="",jn="srgb",rc="srgb-linear",ac="linear",kt="srgb",Ku=7680,L_=519,D_=512,I_=513,U_=514,Pg=515,F_=516,O_=517,Lg=518,Dg=519,k_=35044,fm="300 es",Ti=2e3,lo=2001;function B_(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function sc(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function z_(){const a=sc("canvas");return a.style.display="block",a}const hm={};function pm(...a){const e="THREE."+a.shift();console.log(e,...a)}function Ig(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function dt(...a){a=Ig(a);const e="THREE."+a.shift();{const t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function It(...a){a=Ig(a);const e="THREE."+a.shift();{const t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function Ai(...a){const e=a.join(" ");e in hm||(hm[e]=!0,dt(...a))}function G_(a,e,t){return new Promise(function(r,o){function l(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:o();break;case a.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const H_={[Td]:Td,[Rd]:Nd,[Cd]:Cd,[so]:bd,[Ad]:Ad,[Nd]:Rd,[Pd]:Pd,[bd]:so};class fa{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mm=1234567;const to=Math.PI/180,co=180/Math.PI;function rs(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dn[a&255]+Dn[a>>8&255]+Dn[a>>16&255]+Dn[a>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]).toLowerCase()}function St(a,e,t){return Math.max(e,Math.min(t,a))}function Mf(a,e){return(a%e+e)%e}function V_(a,e,t,r,o){return r+(a-e)*(o-r)/(t-e)}function W_(a,e,t){return a!==e?(t-a)/(e-a):0}function no(a,e,t){return(1-t)*a+t*e}function X_(a,e,t,r){return no(a,e,1-Math.exp(-t*r))}function Y_(a,e=1){return e-Math.abs(Mf(a,e*2)-e)}function q_(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function K_(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function $_(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Z_(a,e){return a+Math.random()*(e-a)}function Q_(a){return a*(.5-Math.random())}function J_(a){a!==void 0&&(mm=a);let e=mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j_(a){return a*to}function ex(a){return a*co}function tx(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function nx(a){return Math.pow(2,Math.ceil(Math.log2(a)))}function oc(a){return Math.pow(2,Math.floor(Math.log2(a)))}function ix(a,e,t,r,o){const l=Math.cos,u=Math.sin,p=l(t/2),f=u(t/2),g=l((e+r)/2),v=u((e+r)/2),M=l((e-r)/2),x=u((e-r)/2),E=l((r-e)/2),T=u((r-e)/2);switch(o){case"XYX":a.set(p*v,f*M,f*x,p*g);break;case"YZY":a.set(f*x,p*v,f*M,p*g);break;case"ZXZ":a.set(f*M,f*x,p*v,p*g);break;case"XZX":a.set(p*v,f*T,f*E,p*g);break;case"YXY":a.set(f*E,p*v,f*T,p*g);break;case"ZYZ":a.set(f*T,f*E,p*v,p*g);break;default:dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function wf(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ug(a,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return a;const t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/t,-1)}function Fg(a,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return a;const t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*t)}const rx={DEG2RAD:to,RAD2DEG:co,generateUUID:rs,clamp:St,euclideanModulo:Mf,mapLinear:V_,inverseLerp:W_,lerp:no,damp:X_,pingpong:Y_,smoothstep:q_,smootherstep:K_,randInt:$_,randFloat:Z_,randFloatSpread:Q_,seededRandom:J_,degToRad:j_,radToDeg:ex,isPowerOfTwo:tx,ceilPowerOfTwo:nx,floorPowerOfTwo:oc,setQuaternionFromProperEuler:ix,normalize:Fg,denormalize:Ug},Lf=class Lf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(St(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lf.prototype.isVector2=!0;let We=Lf;class as{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,p){let f=r[o+0],g=r[o+1],v=r[o+2],M=r[o+3],x=l[u+0],E=l[u+1],T=l[u+2],C=l[u+3];if(M!==C||f!==x||g!==E||v!==T){let y=f*x+g*E+v*T+M*C;y<0&&(x=-x,E=-E,T=-T,C=-C,y=-y);let S=1-p;if(y<.9995){const P=Math.acos(y),k=Math.sin(P);S=Math.sin(S*P)/k,p=Math.sin(p*P)/k,f=f*S+x*p,g=g*S+E*p,v=v*S+T*p,M=M*S+C*p}else{f=f*S+x*p,g=g*S+E*p,v=v*S+T*p,M=M*S+C*p;const P=1/Math.sqrt(f*f+g*g+v*v+M*M);f*=P,g*=P,v*=P,M*=P}}e[t]=f,e[t+1]=g,e[t+2]=v,e[t+3]=M}static multiplyQuaternionsFlat(e,t,r,o,l,u){const p=r[o],f=r[o+1],g=r[o+2],v=r[o+3],M=l[u],x=l[u+1],E=l[u+2],T=l[u+3];return e[t]=p*T+v*M+f*E-g*x,e[t+1]=f*T+v*x+g*M-p*E,e[t+2]=g*T+v*E+p*x-f*M,e[t+3]=v*T-p*M-f*x-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,p=Math.cos,f=Math.sin,g=p(r/2),v=p(o/2),M=p(l/2),x=f(r/2),E=f(o/2),T=f(l/2);switch(u){case"XYZ":this._x=x*v*M+g*E*T,this._y=g*E*M-x*v*T,this._z=g*v*T+x*E*M,this._w=g*v*M-x*E*T;break;case"YXZ":this._x=x*v*M+g*E*T,this._y=g*E*M-x*v*T,this._z=g*v*T-x*E*M,this._w=g*v*M+x*E*T;break;case"ZXY":this._x=x*v*M-g*E*T,this._y=g*E*M+x*v*T,this._z=g*v*T+x*E*M,this._w=g*v*M-x*E*T;break;case"ZYX":this._x=x*v*M-g*E*T,this._y=g*E*M+x*v*T,this._z=g*v*T-x*E*M,this._w=g*v*M+x*E*T;break;case"YZX":this._x=x*v*M+g*E*T,this._y=g*E*M+x*v*T,this._z=g*v*T-x*E*M,this._w=g*v*M-x*E*T;break;case"XZY":this._x=x*v*M-g*E*T,this._y=g*E*M-x*v*T,this._z=g*v*T+x*E*M,this._w=g*v*M+x*E*T;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],p=t[5],f=t[9],g=t[2],v=t[6],M=t[10],x=r+p+M;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(v-f)*E,this._y=(l-g)*E,this._z=(u-o)*E}else if(r>p&&r>M){const E=2*Math.sqrt(1+r-p-M);this._w=(v-f)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(l+g)/E}else if(p>M){const E=2*Math.sqrt(1+p-r-M);this._w=(l-g)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(f+v)/E}else{const E=2*Math.sqrt(1+M-r-p);this._w=(u-o)/E,this._x=(l+g)/E,this._y=(f+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,p=t._x,f=t._y,g=t._z,v=t._w;return this._x=r*v+u*p+o*g-l*f,this._y=o*v+u*f+l*p-r*g,this._z=l*v+u*g+r*f-o*p,this._w=u*v-r*p-o*f-l*g,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,p=this.dot(e);p<0&&(r=-r,o=-o,l=-l,u=-u,p=-p);let f=1-t;if(p<.9995){const g=Math.acos(p),v=Math.sin(g);f=Math.sin(f*g)/v,t=Math.sin(t*g)/v,this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+u*t,this._onChangeCallback()}else this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Df=class Df{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,p=e.z,f=e.w,g=2*(u*o-p*r),v=2*(p*t-l*o),M=2*(l*r-u*t);return this.x=t+f*g+u*M-p*v,this.y=r+f*v+p*g-l*M,this.z=o+f*M+l*v-u*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,p=t.y,f=t.z;return this.x=o*f-l*p,this.y=l*u-r*f,this.z=r*p-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(St(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Df.prototype.isVector3=!0;let oe=Df;const $u=new oe,gm=new as,If=class If{constructor(e,t,r,o,l,u,p,f,g){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,p,f,g)}set(e,t,r,o,l,u,p,f,g){const v=this.elements;return v[0]=e,v[1]=o,v[2]=p,v[3]=t,v[4]=l,v[5]=f,v[6]=r,v[7]=u,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],p=r[3],f=r[6],g=r[1],v=r[4],M=r[7],x=r[2],E=r[5],T=r[8],C=o[0],y=o[3],S=o[6],P=o[1],k=o[4],D=o[7],I=o[2],L=o[5],_=o[8];return l[0]=u*C+p*P+f*I,l[3]=u*y+p*k+f*L,l[6]=u*S+p*D+f*_,l[1]=g*C+v*P+M*I,l[4]=g*y+v*k+M*L,l[7]=g*S+v*D+M*_,l[2]=x*C+E*P+T*I,l[5]=x*y+E*k+T*L,l[8]=x*S+E*D+T*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],p=e[5],f=e[6],g=e[7],v=e[8];return t*u*v-t*p*g-r*l*v+r*p*f+o*l*g-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],p=e[5],f=e[6],g=e[7],v=e[8],M=v*u-p*g,x=p*f-v*l,E=g*l-u*f,T=t*M+r*x+o*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=M*C,e[1]=(o*g-v*r)*C,e[2]=(p*r-o*u)*C,e[3]=x*C,e[4]=(v*t-o*f)*C,e[5]=(o*l-p*t)*C,e[6]=E*C,e[7]=(r*f-g*t)*C,e[8]=(u*t-r*l)*C,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,p){const f=Math.cos(l),g=Math.sin(l);return this.set(r*f,r*g,-r*(f*u+g*p)+u+e,-o*g,o*f,-o*(-g*u+f*p)+p+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zu.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zu.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};If.prototype.isMatrix3=!0;let mt=If;const Zu=new mt,vm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_m=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ax(){const a={enabled:!0,workingColorSpace:rc,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===kt&&(o.r=ar(o.r),o.g=ar(o.g),o.b=ar(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===kt&&(o.r=ja(o.r),o.g=ja(o.g),o.b=ja(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Lr?ac:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return a.define({[rc]:{primaries:e,whitePoint:r,transfer:ac,toXYZ:vm,fromXYZ:_m,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:r,transfer:kt,toXYZ:vm,fromXYZ:_m,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),a}const Ct=ax();function ar(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function ja(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let ka;class sx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ka===void 0&&(ka=sc("canvas")),ka.width=e.width,ka.height=e.height;const o=ka.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=ka}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ar(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ar(t[r]/255)*255):t[r]=ar(t[r]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ox=0;class Tf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,p=o.length;u<p;u++)o[u].isDataTexture?l.push(Qu(o[u].image)):l.push(Qu(o[u]))}else l=Qu(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Qu(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?sx.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}let lx=0;const Ju=new oe;class Un extends fa{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,r=ir,o=ir,l=Xn,u=es,p=Bi,f=ti,g=Un.DEFAULT_ANISOTROPY,v=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=rs(),this.name="",this.source=new Tf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=g,this.format=p,this.internalFormat=null,this.type=f,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ju).x}get height(){return this.source.getSize(Ju).y}get depth(){return this.source.getSize(Ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tc:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Ld:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tc:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Ld:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Mg;Un.DEFAULT_ANISOTROPY=1;const Uf=class Uf{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=St(e.w,-1,1);this.w=2*Math.acos(t);const r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,g=f[0],v=f[4],M=f[8],x=f[1],E=f[5],T=f[9],C=f[2],y=f[6],S=f[10];if(Math.abs(v-x)<.01&&Math.abs(M-C)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(M+C)<.1&&Math.abs(T+y)<.1&&Math.abs(g+E+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const k=(g+1)/2,D=(E+1)/2,I=(S+1)/2,L=(v+x)/4,_=(M+C)/4,N=(T+y)/4;return k>D&&k>I?k<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(k),o=L/r,l=_/r):D>I?D<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(D),r=L/o,l=N/o):I<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(I),r=_/l,o=N/l),this.set(r,o,l,t),this}let P=Math.sqrt((y-T)*(y-T)+(M-C)*(M-C)+(x-v)*(x-v));return Math.abs(P)<.001&&(P=1),this.x=(y-T)/P,this.y=(M-C)/P,this.z=(x-v)/P,this.w=Math.acos((g+E+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uf.prototype.isVector4=!0;let Yt=Uf;class cx extends fa{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Un({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++){const p=this.textures[l],f=p.images?p.images[0]:p.image;f.width=e,f.height=t,f.depth=r,p.isData3DTexture!==!0&&(p.isArrayTexture=f.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Tf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends cx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Og extends Un{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=ln,this.minFilter=ln,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ux extends Un{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=ln,this.minFilter=ln,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const cc=class cc{constructor(e,t,r,o,l,u,p,f,g,v,M,x,E,T,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,p,f,g,v,M,x,E,T,C,y)}set(e,t,r,o,l,u,p,f,g,v,M,x,E,T,C,y){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=l,S[5]=u,S[9]=p,S[13]=f,S[2]=g,S[6]=v,S[10]=M,S[14]=x,S[3]=E,S[7]=T,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ba.setFromMatrixColumn(e,0).length(),l=1/Ba.setFromMatrixColumn(e,1).length(),u=1/Ba.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),p=Math.sin(r),f=Math.cos(o),g=Math.sin(o),v=Math.cos(l),M=Math.sin(l);if(e.order==="XYZ"){const x=u*v,E=u*M,T=p*v,C=p*M;t[0]=f*v,t[4]=-f*M,t[8]=g,t[1]=E+T*g,t[5]=x-C*g,t[9]=-p*f,t[2]=C-x*g,t[6]=T+E*g,t[10]=u*f}else if(e.order==="YXZ"){const x=f*v,E=f*M,T=g*v,C=g*M;t[0]=x+C*p,t[4]=T*p-E,t[8]=u*g,t[1]=u*M,t[5]=u*v,t[9]=-p,t[2]=E*p-T,t[6]=C+x*p,t[10]=u*f}else if(e.order==="ZXY"){const x=f*v,E=f*M,T=g*v,C=g*M;t[0]=x-C*p,t[4]=-u*M,t[8]=T+E*p,t[1]=E+T*p,t[5]=u*v,t[9]=C-x*p,t[2]=-u*g,t[6]=p,t[10]=u*f}else if(e.order==="ZYX"){const x=u*v,E=u*M,T=p*v,C=p*M;t[0]=f*v,t[4]=T*g-E,t[8]=x*g+C,t[1]=f*M,t[5]=C*g+x,t[9]=E*g-T,t[2]=-g,t[6]=p*f,t[10]=u*f}else if(e.order==="YZX"){const x=u*f,E=u*g,T=p*f,C=p*g;t[0]=f*v,t[4]=C-x*M,t[8]=T*M+E,t[1]=M,t[5]=u*v,t[9]=-p*v,t[2]=-g*v,t[6]=E*M+T,t[10]=x-C*M}else if(e.order==="XZY"){const x=u*f,E=u*g,T=p*f,C=p*g;t[0]=f*v,t[4]=-M,t[8]=g*v,t[1]=x*M+C,t[5]=u*v,t[9]=E*M-T,t[2]=T*M-E,t[6]=p*v,t[10]=C*M+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dx,e,fx)}lookAt(e,t,r){const o=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Tr.crossVectors(r,Qn),Tr.lengthSq()===0&&(Math.abs(r.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Tr.crossVectors(r,Qn)),Tr.normalize(),yl.crossVectors(Qn,Tr),o[0]=Tr.x,o[4]=yl.x,o[8]=Qn.x,o[1]=Tr.y,o[5]=yl.y,o[9]=Qn.y,o[2]=Tr.z,o[6]=yl.z,o[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],p=r[4],f=r[8],g=r[12],v=r[1],M=r[5],x=r[9],E=r[13],T=r[2],C=r[6],y=r[10],S=r[14],P=r[3],k=r[7],D=r[11],I=r[15],L=o[0],_=o[4],N=o[8],G=o[12],U=o[1],X=o[5],Q=o[9],z=o[13],ne=o[2],ie=o[6],de=o[10],K=o[14],H=o[3],V=o[7],q=o[11],F=o[15];return l[0]=u*L+p*U+f*ne+g*H,l[4]=u*_+p*X+f*ie+g*V,l[8]=u*N+p*Q+f*de+g*q,l[12]=u*G+p*z+f*K+g*F,l[1]=v*L+M*U+x*ne+E*H,l[5]=v*_+M*X+x*ie+E*V,l[9]=v*N+M*Q+x*de+E*q,l[13]=v*G+M*z+x*K+E*F,l[2]=T*L+C*U+y*ne+S*H,l[6]=T*_+C*X+y*ie+S*V,l[10]=T*N+C*Q+y*de+S*q,l[14]=T*G+C*z+y*K+S*F,l[3]=P*L+k*U+D*ne+I*H,l[7]=P*_+k*X+D*ie+I*V,l[11]=P*N+k*Q+D*de+I*q,l[15]=P*G+k*z+D*K+I*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],p=e[5],f=e[9],g=e[13],v=e[2],M=e[6],x=e[10],E=e[14],T=e[3],C=e[7],y=e[11],S=e[15],P=f*E-g*x,k=p*E-g*M,D=p*x-f*M,I=u*E-g*v,L=u*x-f*v,_=u*M-p*v;return t*(C*P-y*k+S*D)-r*(T*P-y*I+S*L)+o*(T*k-C*I+S*_)-l*(T*D-C*L+y*_)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],p=e[9],f=e[2],g=e[6],v=e[10];return t*(u*v-p*g)-r*(l*v-p*f)+o*(l*g-u*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],p=e[5],f=e[6],g=e[7],v=e[8],M=e[9],x=e[10],E=e[11],T=e[12],C=e[13],y=e[14],S=e[15],P=t*p-r*u,k=t*f-o*u,D=t*g-l*u,I=r*f-o*p,L=r*g-l*p,_=o*g-l*f,N=v*C-M*T,G=v*y-x*T,U=v*S-E*T,X=M*y-x*C,Q=M*S-E*C,z=x*S-E*y,ne=P*z-k*Q+D*X+I*U-L*G+_*N;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ie=1/ne;return e[0]=(p*z-f*Q+g*X)*ie,e[1]=(o*Q-r*z-l*X)*ie,e[2]=(C*_-y*L+S*I)*ie,e[3]=(x*L-M*_-E*I)*ie,e[4]=(f*U-u*z-g*G)*ie,e[5]=(t*z-o*U+l*G)*ie,e[6]=(y*D-T*_-S*k)*ie,e[7]=(v*_-x*D+E*k)*ie,e[8]=(u*Q-p*U+g*N)*ie,e[9]=(r*U-t*Q-l*N)*ie,e[10]=(T*L-C*D+S*P)*ie,e[11]=(M*D-v*L-E*P)*ie,e[12]=(p*G-u*X-f*N)*ie,e[13]=(t*X-r*G+o*N)*ie,e[14]=(C*k-T*I-y*P)*ie,e[15]=(v*I-M*k+x*P)*ie,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,p=e.y,f=e.z,g=l*u,v=l*p;return this.set(g*u+r,g*p-o*f,g*f+o*p,0,g*p+o*f,v*p+r,v*f-o*u,0,g*f-o*p,v*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,p=t._z,f=t._w,g=l+l,v=u+u,M=p+p,x=l*g,E=l*v,T=l*M,C=u*v,y=u*M,S=p*M,P=f*g,k=f*v,D=f*M,I=r.x,L=r.y,_=r.z;return o[0]=(1-(C+S))*I,o[1]=(E+D)*I,o[2]=(T-k)*I,o[3]=0,o[4]=(E-D)*L,o[5]=(1-(x+S))*L,o[6]=(y+P)*L,o[7]=0,o[8]=(T+k)*_,o[9]=(y-P)*_,o[10]=(1-(x+C))*_,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=Ba.set(o[0],o[1],o[2]).length();const p=Ba.set(o[4],o[5],o[6]).length(),f=Ba.set(o[8],o[9],o[10]).length();l<0&&(u=-u),_i.copy(this);const g=1/u,v=1/p,M=1/f;return _i.elements[0]*=g,_i.elements[1]*=g,_i.elements[2]*=g,_i.elements[4]*=v,_i.elements[5]*=v,_i.elements[6]*=v,_i.elements[8]*=M,_i.elements[9]*=M,_i.elements[10]*=M,t.setFromRotationMatrix(_i),r.x=u,r.y=p,r.z=f,this}makePerspective(e,t,r,o,l,u,p=Ti,f=!1){const g=this.elements,v=2*l/(t-e),M=2*l/(r-o),x=(t+e)/(t-e),E=(r+o)/(r-o);let T,C;if(f)T=l/(u-l),C=u*l/(u-l);else if(p===Ti)T=-(u+l)/(u-l),C=-2*u*l/(u-l);else if(p===lo)T=-u/(u-l),C=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return g[0]=v,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=M,g[9]=E,g[13]=0,g[2]=0,g[6]=0,g[10]=T,g[14]=C,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(e,t,r,o,l,u,p=Ti,f=!1){const g=this.elements,v=2/(t-e),M=2/(r-o),x=-(t+e)/(t-e),E=-(r+o)/(r-o);let T,C;if(f)T=1/(u-l),C=u/(u-l);else if(p===Ti)T=-2/(u-l),C=-(u+l)/(u-l);else if(p===lo)T=-1/(u-l),C=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return g[0]=v,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=M,g[9]=0,g[13]=E,g[2]=0,g[6]=0,g[10]=T,g[14]=C,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};cc.prototype.isMatrix4=!0;let en=cc;const Ba=new oe,_i=new en,dx=new oe(0,0,0),fx=new oe(1,1,1),Tr=new oe,yl=new oe,Qn=new oe,xm=new en,ym=new as;class Or{constructor(e=0,t=0,r=0,o=Or.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],p=o[8],f=o[1],g=o[5],v=o[9],M=o[2],x=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(St(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-St(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(p,E),this._z=Math.atan2(f,g)):(this._y=Math.atan2(-M,l),this._z=0);break;case"ZXY":this._x=Math.asin(St(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-M,E),this._z=Math.atan2(-u,g)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-St(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,g));break;case"YZX":this._z=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-M,l)):(this._x=0,this._y=Math.atan2(p,E));break;case"XZY":this._z=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(p,l)):(this._x=Math.atan2(-v,E),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ym.setFromEuler(this),this.setFromQuaternion(ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Or.DEFAULT_ORDER="XYZ";class kg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hx=0;const Sm=new oe,za=new as,Qi=new en,Sl=new oe,Ws=new oe,px=new oe,mx=new as,Em=new oe(1,0,0),Mm=new oe(0,1,0),wm=new oe(0,0,1),Tm={type:"added"},gx={type:"removed"},Ga={type:"childadded",child:null},ju={type:"childremoved",child:null};let ed=!0,td=!0;class ni extends fa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ni.DEFAULT_UP.clone();const e=new oe,t=new Or,r=new as,o=new oe(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new en},normalMatrix:{value:new mt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=ed,this.matrixWorldAutoUpdate=td,this.matrixWorldNeedsUpdate=!1,this.layers=new kg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return za.setFromAxisAngle(e,t),this.quaternion.multiply(za),this}rotateOnWorldAxis(e,t){return za.setFromAxisAngle(e,t),this.quaternion.premultiply(za),this}rotateX(e){return this.rotateOnAxis(Em,e)}rotateY(e){return this.rotateOnAxis(Mm,e)}rotateZ(e){return this.rotateOnAxis(wm,e)}translateOnAxis(e,t){return Sm.copy(e).applyQuaternion(this.quaternion),this.position.add(Sm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Em,e)}translateY(e){return this.translateOnAxis(Mm,e)}translateZ(e){return this.translateOnAxis(wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Sl.copy(e):Sl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ws,Sl,this.up):Qi.lookAt(Sl,Ws,this.up),this.quaternion.setFromRotationMatrix(Qi),o&&(Qi.extractRotation(o.matrixWorld),za.setFromRotationMatrix(Qi),this.quaternion.premultiply(za.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tm),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gx),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tm),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,px),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,mx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,p=l.length;u<p;u++)l[u].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(p=>({...p})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(p,f){return p[f.uuid]===void 0&&(p[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const f=p.shapes;if(Array.isArray(f))for(let g=0,v=f.length;g<v;g++){const M=f[g];l(e.shapes,M)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let f=0,g=this.material.length;f<g;f++)p.push(l(e.materials,this.material[f]));o.material=p}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let p=0;p<this.children.length;p++)o.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let p=0;p<this.animations.length;p++){const f=this.animations[p];o.animations.push(l(e.animations,f))}}if(t){const p=u(e.geometries),f=u(e.materials),g=u(e.textures),v=u(e.images),M=u(e.shapes),x=u(e.skeletons),E=u(e.animations),T=u(e.nodes);p.length>0&&(r.geometries=p),f.length>0&&(r.materials=f),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),M.length>0&&(r.shapes=M),x.length>0&&(r.skeletons=x),E.length>0&&(r.animations=E),T.length>0&&(r.nodes=T)}return r.object=o,r;function u(p){const f=[];for(const g in p){const v=p[g];delete v.metadata,f.push(v)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),td=e}}ni.DEFAULT_UP=new oe(0,1,0);class Ir extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vx={type:"move"};class nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const p=this._targetRay,f=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(g&&e.hand){u=!0;for(const C of e.hand.values()){const y=t.getJointPose(C,r),S=this._getHandJoint(g,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=g.joints["index-finger-tip"],M=g.joints["thumb-tip"],x=v.position.distanceTo(M.position),E=.02,T=.005;g.inputState.pinching&&x>E+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=E-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(p.matrix.fromArray(o.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,o.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(o.linearVelocity)):p.hasLinearVelocity=!1,o.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(o.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(vx)))}return p!==null&&(p.visible=o!==null),f!==null&&(f.visible=l!==null),g!==null&&(g.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Ir;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function id(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class At{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Ct.workingColorSpace){if(e=Mf(e,1),t=St(t,0,1),r=St(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=id(u,l,e+1/3),this.g=id(u,l,e),this.b=id(u,l,e-1/3)}return Ct.colorSpaceToWorking(this,o),this}setStyle(e,t=jn){function r(l){l!==void 0&&parseFloat(l)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],p=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){const r=Bg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=ja(e.r),this.g=ja(e.g),this.b=ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return Ct.workingToColorSpace(In.copy(this),e),Math.round(St(In.r*255,0,255))*65536+Math.round(St(In.g*255,0,255))*256+Math.round(St(In.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(In.copy(this),t);const r=In.r,o=In.g,l=In.b,u=Math.max(r,o,l),p=Math.min(r,o,l);let f,g;const v=(p+u)/2;if(p===u)f=0,g=0;else{const M=u-p;switch(g=v<=.5?M/(u+p):M/(2-u-p),u){case r:f=(o-l)/M+(o<l?6:0);break;case o:f=(l-r)/M+2;break;case l:f=(r-o)/M+4;break}f/=6}return e.h=f,e.s=g,e.l=v,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=jn){Ct.workingToColorSpace(In.copy(this),e);const t=In.r,r=In.g,o=In.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(jr),xi.s===0&&(xi.h=jr.h),jr.s===0&&(jr.h=xi.h);const r=no(xi.h,jr.h,t),o=no(xi.s,jr.s,t),l=no(xi.l,jr.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new At;At.NAMES=Bg;class zg extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Or,this.environmentIntensity=1,this.environmentRotation=new Or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yi=new oe,Ji=new oe,rd=new oe,ji=new oe,Ha=new oe,Va=new oe,Am=new oe,ad=new oe,sd=new oe,od=new oe,ld=new Yt,cd=new Yt,ud=new Yt;class Dr{constructor(e=new oe,t=new oe,r=new oe){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),yi.subVectors(e,t),o.cross(yi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){yi.subVectors(o,t),Ji.subVectors(r,t),rd.subVectors(e,t);const u=yi.dot(yi),p=yi.dot(Ji),f=yi.dot(rd),g=Ji.dot(Ji),v=Ji.dot(rd),M=u*g-p*p;if(M===0)return l.set(0,0,0),null;const x=1/M,E=(g*f-p*v)*x,T=(u*v-p*f)*x;return l.set(1-E-T,T,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,r,o,l,u,p,f){return this.getBarycoord(e,t,r,o,ji)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,ji.x),f.addScaledVector(u,ji.y),f.addScaledVector(p,ji.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,r),ud.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(ld,l.x),u.addScaledVector(cd,l.y),u.addScaledVector(ud,l.z),u}static isFrontFacing(e,t,r,o){return yi.subVectors(r,t),Ji.subVectors(e,t),yi.cross(Ji).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),yi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Dr.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Dr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,p;Ha.subVectors(o,r),Va.subVectors(l,r),ad.subVectors(e,r);const f=Ha.dot(ad),g=Va.dot(ad);if(f<=0&&g<=0)return t.copy(r);sd.subVectors(e,o);const v=Ha.dot(sd),M=Va.dot(sd);if(v>=0&&M<=v)return t.copy(o);const x=f*M-v*g;if(x<=0&&f>=0&&v<=0&&f-v>0)return u=f/(f-v),t.copy(r).addScaledVector(Ha,u);od.subVectors(e,l);const E=Ha.dot(od),T=Va.dot(od);if(T>=0&&E<=T)return t.copy(l);const C=E*g-f*T;if(C<=0&&g>=0&&T<=0)return p=g/(g-T),t.copy(r).addScaledVector(Va,p);const y=v*T-E*M;if(y<=0&&M-v>=0&&E-T>=0)return Am.subVectors(l,o),p=(M-v)/(M-v+(E-T)),t.copy(o).addScaledVector(Am,p);const S=1/(y+C+x);return u=C*S,p=x*S,t.copy(r).addScaledVector(Ha,u).addScaledVector(Va,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ho{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,p=l.count;u<p;u++)e.isMesh===!0?e.getVertexPosition(u,Si):Si.fromBufferAttribute(l,u),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),El.copy(r.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xs),Ml.subVectors(this.max,Xs),Wa.subVectors(e.a,Xs),Xa.subVectors(e.b,Xs),Ya.subVectors(e.c,Xs),!dd(_x,Wa,Xa,Ya,Ml)))return!1;Ar.subVectors(Xa,Wa),Rr.subVectors(Ya,Xa),ea.subVectors(Wa,Ya);let t=[0,-Ar.z,Ar.y,0,-Rr.z,Rr.y,0,-ea.z,ea.y,Ar.z,0,-Ar.x,Rr.z,0,-Rr.x,ea.z,0,-ea.x,-Ar.y,Ar.x,0,-Rr.y,Rr.x,0,-ea.y,ea.x,0];return dd(t,Wa,Xa,Ya,Ml)?(wl.crossVectors(Ar,Rr),t=[wl.x,wl.y,wl.z],dd(t,Wa,Xa,Ya,Ml)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Si=new oe,El=new ho,Wa=new oe,Xa=new oe,Ya=new oe,Ar=new oe,Rr=new oe,ea=new oe,Xs=new oe,Ml=new oe,wl=new oe,ta=new oe,_x=[1,0,0,0,1,0,0,0,1];function dd(a,e,t,r,o){for(let l=0,u=a.length-3;l<=u;l+=3){ta.fromArray(a,l);const p=o.x*Math.abs(ta.x)+o.y*Math.abs(ta.y)+o.z*Math.abs(ta.z),f=e.dot(ta),g=t.dot(ta),v=r.dot(ta);if(Math.max(-Math.max(f,g,v),Math.min(f,g,v))>p)return!1}return!0}const fn=new oe,Tl=new We;let xx=0;class sa extends fa{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=k_,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ug(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fg(e,this.array)}}class Gg extends sa{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Hg extends sa{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Zt extends sa{constructor(e,t,r){super(new Float32Array(e),t,r)}}const yx=new ho,Ys=new oe,fd=new oe;class Af{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):yx.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);const t=Ys.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ys,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(fd)),this.expandByPoint(Ys.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sx=0;const ci=new en,hd=new ni,qa=new oe,Jn=new ho,qs=new ho,Ui=new oe,Al=new oe,Rl=new oe;class ui extends fa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B_(e)?Hg:Gg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new mt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,r){return ci.makeTranslation(e,t,r),this.applyMatrix4(ci),this}scale(e,t,r){return ci.makeScale(e,t,r),this.applyMatrix4(ci),this}lookAt(e){return hd.lookAt(e),hd.updateMatrix(),this.applyMatrix4(hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qa).negate(),this.translate(qa.x,qa.y,qa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Zt(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Jn.setFromBufferAttribute(l),this.morphTargetsRelative?(Al.addVectors(this.boundingBox.min,Jn.min),Rl.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Al),this.boundingBox.expandByPoint(Rl)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Af);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const r=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const p=t[l];qs.setFromBufferAttribute(p),this.morphTargetsRelative?(Al.addVectors(Jn.min,qs.min),Rl.addVectors(Jn.max,qs.max),Jn.expandByPoint(Al),Jn.expandByPoint(Rl)):(Jn.expandByPoint(qs.min),Jn.expandByPoint(qs.max))}Jn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)Ui.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Ui));if(t)for(let l=0,u=t.length;l<u;l++){const p=t[l],f=this.morphTargetsRelative;for(let g=0,v=p.count;g<v;g++)Ui.fromBufferAttribute(p,g),f&&(qa.fromBufferAttribute(e,g),Ui.add(qa)),o=Math.max(o,r.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new sa(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const p=[],f=[],g=new Uint8Array(r.count);for(let G=0;G<r.count;G++)p[G]=new oe,f[G]=new oe;const v=new oe,M=new oe,x=new oe,E=new We,T=new We,C=new We,y=new oe,S=new oe;function P(G,U,X){g[G]=g[U]=g[X]=1,v.fromBufferAttribute(r,G),M.fromBufferAttribute(r,U),x.fromBufferAttribute(r,X),E.fromBufferAttribute(l,G),T.fromBufferAttribute(l,U),C.fromBufferAttribute(l,X),M.sub(v),x.sub(v),T.sub(E),C.sub(E);const Q=1/(T.x*C.y-C.x*T.y);isFinite(Q)&&(y.copy(M).multiplyScalar(C.y).addScaledVector(x,-T.y).multiplyScalar(Q),S.copy(x).multiplyScalar(T.x).addScaledVector(M,-C.x).multiplyScalar(Q),p[G].add(y),p[U].add(y),p[X].add(y),f[G].add(S),f[U].add(S),f[X].add(S))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let G=0,U=k.length;G<U;++G){const X=k[G],Q=X.start,z=X.count;for(let ne=Q,ie=Math.min(e.count,Q+z);ne<ie;ne+=3)P(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const D=new oe,I=new oe,L=new oe,_=new oe;function N(G){L.fromBufferAttribute(o,G),_.copy(L);const U=p[G];D.copy(U),D.sub(L.multiplyScalar(L.dot(U))).normalize(),D.lengthSq()===0&&(Math.abs(_.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(_,D).normalize()),I.crossVectors(_,U);const Q=I.dot(f[G])<0?-1:1;u.setXYZW(G,D.x,D.y,D.z,Q)}for(let G=0,U=r.count;G<U;++G)g[G]&&N(G);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new sa(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,E=r.count;x<E;x++)r.setXYZ(x,0,0,0);const o=new oe,l=new oe,u=new oe,p=new oe,f=new oe,g=new oe,v=new oe,M=new oe;if(e)for(let x=0,E=e.count;x<E;x+=3){const T=e.getX(x+0),C=e.getX(x+1),y=e.getX(x+2);o.fromBufferAttribute(t,T),l.fromBufferAttribute(t,C),u.fromBufferAttribute(t,y),v.subVectors(u,l),M.subVectors(o,l),v.cross(M),p.fromBufferAttribute(r,T),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,y),p.add(v),f.add(v),g.add(v),r.setXYZ(T,p.x,p.y,p.z),r.setXYZ(C,f.x,f.y,f.z),r.setXYZ(y,g.x,g.y,g.z)}else for(let x=0,E=t.count;x<E;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),v.subVectors(u,l),M.subVectors(o,l),v.cross(M),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(p,f){const g=p.array,v=p.itemSize,M=p.normalized,x=new g.constructor(f.length*v);let E=0,T=0;for(let C=0,y=f.length;C<y;C++){p.isInterleavedBufferAttribute?E=f[C]*p.data.stride+p.offset:E=f[C]*v;for(let S=0;S<v;S++)x[T++]=g[E++]}return new sa(x,v,M)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ui,r=this.index.array,o=this.attributes;for(const p in o){const f=o[p],g=e(f,r);t.setAttribute(p,g)}const l=this.morphAttributes;for(const p in l){const f=[],g=l[p];for(let v=0,M=g.length;v<M;v++){const x=g[v],E=e(x,r);f.push(E)}t.morphAttributes[p]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let p=0,f=u.length;p<f;p++){const g=u[p];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const g in f)f[g]!==void 0&&(e[g]=f[g]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const g=r[f];e.data.attributes[f]=g.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const g=this.morphAttributes[f],v=[];for(let M=0,x=g.length;M<x;M++){const E=g[M];v.push(E.toJSON(e.data))}v.length>0&&(o[f]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const g in o){const v=o[g];this.setAttribute(g,v.clone(t))}const l=e.morphAttributes;for(const g in l){const v=[],M=l[g];for(let x=0,E=M.length;x<E;x++)v.push(M[x].clone(t));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let g=0,v=u.length;g<v;g++){const M=u[g];this.addGroup(M.start,M.count,M.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pd=new oe,Ex=new oe,Mx=new mt;class Nr{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=pd.subVectors(r,t).cross(Ex.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(pd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Mx.getNormalMatrix(e),o=this.coplanarPoint(pd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wx=0;class po extends fa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=eo,this.side=la,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pg,this.blendDst=mg,this.blendEquation=Za,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ku,this.stencilZFail=Ku,this.stencilZPass=Ku,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const p in l){const f=l[p];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new At().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Nr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new We().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const tr=new oe,md=new oe,Cl=new oe,bl=new oe;class Tx{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){md.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(md);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Cl),p=bl.dot(this.direction),f=-bl.dot(Cl),g=bl.lengthSq(),v=Math.abs(1-u*u);let M,x,E,T;if(v>0)if(M=u*f-p,x=u*p-f,T=l*v,M>=0)if(x>=-T)if(x<=T){const C=1/v;M*=C,x*=C,E=M*(M+u*x+2*p)+x*(u*M+x+2*f)+g}else x=l,M=Math.max(0,-(u*x+p)),E=-M*M+x*(x+2*f)+g;else x=-l,M=Math.max(0,-(u*x+p)),E=-M*M+x*(x+2*f)+g;else x<=-T?(M=Math.max(0,-(-u*l+p)),x=M>0?-l:Math.min(Math.max(-l,-f),l),E=-M*M+x*(x+2*f)+g):x<=T?(M=0,x=Math.min(Math.max(-l,-f),l),E=x*(x+2*f)+g):(M=Math.max(0,-(u*l+p)),x=M>0?l:Math.min(Math.max(-l,-f),l),E=-M*M+x*(x+2*f)+g);else x=u>0?-l:l,M=Math.max(0,-(u*x+p)),E=-M*M+x*(x+2*f)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,M),o&&o.copy(md).addScaledVector(Cl,x),E}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const r=tr.dot(this.direction),o=tr.dot(tr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),p=r-u,f=r+u;return f<0?null:p<0?this.at(f,t):this.at(p,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,p,f;const g=1/this.direction.x,v=1/this.direction.y,M=1/this.direction.z,x=this.origin;return g>=0?(r=(e.min.x-x.x)*g,o=(e.max.x-x.x)*g):(r=(e.max.x-x.x)*g,o=(e.min.x-x.x)*g),v>=0?(l=(e.min.y-x.y)*v,u=(e.max.y-x.y)*v):(l=(e.max.y-x.y)*v,u=(e.min.y-x.y)*v),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),M>=0?(p=(e.min.z-x.z)*M,f=(e.max.z-x.z)*M):(p=(e.max.z-x.z)*M,f=(e.min.z-x.z)*M),r>f||p>o)||((p>r||r!==r)&&(r=p),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,p=this.direction,f=p.x,g=p.y,v=p.z,M=e.x-u.x,x=e.y-u.y,E=e.z-u.z,T=t.x-u.x,C=t.y-u.y,y=t.z-u.z,S=r.x-u.x,P=r.y-u.y,k=r.z-u.z,D=Math.abs(f),I=Math.abs(g),L=Math.abs(v);let _,N,G,U,X,Q,z,ne,ie,de,K,H;if(D>=I&&D>=L?(G=f,Q=M,ie=T,H=S,f>=0?(_=g,N=v,U=x,X=E,z=C,ne=y,de=P,K=k):(_=v,N=g,U=E,X=x,z=y,ne=C,de=k,K=P)):I>=L?(G=g,Q=x,ie=C,H=P,g>=0?(_=v,N=f,U=E,X=M,z=y,ne=T,de=k,K=S):(_=f,N=v,U=M,X=E,z=T,ne=y,de=S,K=k)):(G=v,Q=E,ie=y,H=k,v>=0?(_=f,N=g,U=M,X=x,z=T,ne=C,de=S,K=P):(_=g,N=f,U=x,X=M,z=C,ne=T,de=P,K=S)),G===0)return null;const V=_/G,q=N/G,F=1/G,j=U-V*Q,Ce=X-q*Q,ee=z-V*ie,ge=ne-q*ie,xe=de-V*H,Re=K-q*H,ve=xe*ge-Re*ee,Oe=j*Re-Ce*xe,gt=ee*Ce-ge*j;if(o){if(ve<0||Oe<0||gt<0)return null}else if((ve<0||Oe<0||gt<0)&&(ve>0||Oe>0||gt>0))return null;const Ye=ve+Oe+gt;if(Ye===0)return null;const ct=F*(ve*Q+Oe*ie+gt*H);return(Ye>0?ct<0:ct>0)?null:this.at(ct/Ye,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zs extends po{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Or,this.combine=gg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rm=new en,na=new Tx,Nl=new Af,Cm=new oe,Pl=new oe,Ll=new oe,Dl=new oe,bm=new oe,Nm=new oe,Pm=new oe,Il=new We,Ul=new We,Fl=new We,gd=new Yt,Ol=new Yt,Lm=new oe,kl=new oe;class pt extends ni{constructor(e=new ui,t=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const p=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){const o=this.geometry,l=o.attributes[e],u=o.morphAttributes[e],p=o.morphTargetsRelative;r.fromBufferAttribute(l,t);const f=this.morphTargetInfluences;if(u&&f){Ol.setScalar(0);for(let g=0,v=u.length;g<v;g++){const M=f[g];M!==0&&(gd.fromBufferAttribute(u[g],t),p?Ol.addScaledVector(gd,M):Ol.addScaledVector(gd.sub(r),M))}r.add(Ol)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Nl.copy(r.boundingSphere),Nl.applyMatrix4(l),na.copy(e.ray).recast(e.near),!(Nl.containsPoint(na.origin)===!1&&(na.intersectSphere(Nl,Cm)===null||na.origin.distanceToSquared(Cm)>(e.far-e.near)**2))&&(Rm.copy(l).invert(),na.copy(e.ray).applyMatrix4(Rm),!(r.boundingBox!==null&&na.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,na)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,p=l.index,f=l.attributes.position,g=l.attributes.uv,v=l.attributes.uv1,M=l.attributes.normal,x=l.groups,E=l.drawRange;if(p!==null)if(Array.isArray(u))for(let T=0,C=x.length;T<C;T++){const y=x[T],S=u[y.materialIndex],P=Math.max(y.start,E.start),k=Math.min(p.count,Math.min(y.start+y.count,E.start+E.count));for(let D=P,I=k;D<I;D+=3){const L=p.getX(D),_=p.getX(D+1),N=p.getX(D+2);o=Bl(this,S,e,r,g,v,M,L,_,N),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const T=Math.max(0,E.start),C=Math.min(p.count,E.start+E.count);for(let y=T,S=C;y<S;y+=3){const P=p.getX(y),k=p.getX(y+1),D=p.getX(y+2);o=Bl(this,u,e,r,g,v,M,P,k,D),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let T=0,C=x.length;T<C;T++){const y=x[T],S=u[y.materialIndex],P=Math.max(y.start,E.start),k=Math.min(f.count,Math.min(y.start+y.count,E.start+E.count));for(let D=P,I=k;D<I;D+=3){const L=D,_=D+1,N=D+2;o=Bl(this,S,e,r,g,v,M,L,_,N),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const T=Math.max(0,E.start),C=Math.min(f.count,E.start+E.count);for(let y=T,S=C;y<S;y+=3){const P=y,k=y+1,D=y+2;o=Bl(this,u,e,r,g,v,M,P,k,D),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function Ax(a,e,t,r,o,l,u,p){let f;if(e.side===Yn?f=r.intersectTriangle(u,l,o,!0,p):f=r.intersectTriangle(o,l,u,e.side===la,p),f===null)return null;kl.copy(p),kl.applyMatrix4(a.matrixWorld);const g=t.ray.origin.distanceTo(kl);return g<t.near||g>t.far?null:{distance:g,point:kl.clone(),object:a}}function Bl(a,e,t,r,o,l,u,p,f,g){a.getVertexAttribute("position",p,Pl),a.getVertexAttribute("position",f,Ll),a.getVertexAttribute("position",g,Dl);const v=Ax(a,e,t,r,Pl,Ll,Dl,Lm);if(v){const M=new oe;Dr.getBarycoord(Lm,Pl,Ll,Dl,M),o&&(a.getVertexAttribute("uv",p,Il),a.getVertexAttribute("uv",f,Ul),a.getVertexAttribute("uv",g,Fl),v.uv=new We().addScaledVector(Il,M.x).addScaledVector(Ul,M.y).addScaledVector(Fl,M.z)),l&&(a.getVertexAttribute("uv1",p,Il),a.getVertexAttribute("uv1",f,Ul),a.getVertexAttribute("uv1",g,Fl),v.uv1=new We().addScaledVector(Il,M.x).addScaledVector(Ul,M.y).addScaledVector(Fl,M.z)),u&&(a.getVertexAttribute("normal",p,bm),a.getVertexAttribute("normal",f,Nm),a.getVertexAttribute("normal",g,Pm),v.normal=new oe().addScaledVector(bm,M.x).addScaledVector(Nm,M.y).addScaledVector(Pm,M.z),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:p,b:f,c:g,normal:new oe,materialIndex:0};Dr.getNormal(Pl,Ll,Dl,x.normal),v.face=x,v.barycoord=M}return v}class Rx extends Un{constructor(e=null,t=1,r=1,o,l,u,p,f,g=ln,v=ln,M,x){super(null,u,p,f,g,v,o,l,M,x),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ia=new Af,Cx=new We(.5,.5),zl=new oe;class uo{constructor(e=new Nr,t=new Nr,r=new Nr,o=new Nr,l=new Nr,u=new Nr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const p=this.planes;return p[0].copy(e),p[1].copy(t),p[2].copy(r),p[3].copy(o),p[4].copy(l),p[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ti,r=!1){const o=this.planes,l=e.elements,u=l[0],p=l[1],f=l[2],g=l[3],v=l[4],M=l[5],x=l[6],E=l[7],T=l[8],C=l[9],y=l[10],S=l[11],P=l[12],k=l[13],D=l[14],I=l[15];if(o[0].setComponents(g-u,E-v,S-T,I-P).normalize(),o[1].setComponents(g+u,E+v,S+T,I+P).normalize(),o[2].setComponents(g+p,E+M,S+C,I+k).normalize(),o[3].setComponents(g-p,E-M,S-C,I-k).normalize(),r)o[4].setComponents(f,x,y,D).normalize(),o[5].setComponents(g-f,E-x,S-y,I-D).normalize();else if(o[4].setComponents(g-f,E-x,S-y,I-D).normalize(),t===Ti)o[5].setComponents(g+f,E+x,S+y,I+D).normalize();else if(t===lo)o[5].setComponents(f,x,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ia.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ia.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ia)}intersectsSprite(e){ia.center.set(0,0,0);const t=Cx.distanceTo(e.center);return ia.radius=.7071067811865476+t,ia.applyMatrix4(e.matrixWorld),this.intersectsSphere(ia)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(zl.x=o.normal.x>0?e.max.x:e.min.x,zl.y=o.normal.y>0?e.max.y:e.min.y,zl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dm=new en;class Rf{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Dm.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new uo),r[o].setFromProjectionMatrix(Dm,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new uo),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Rf().copy(this)}}class Vg extends Un{constructor(e=[],t=Fr,r,o,l,u,p,f,g,v){super(e,t,r,o,l,u,p,f,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bx extends Un{constructor(e,t,r,o,l,u,p,f,g){super(e,t,r,o,l,u,p,f,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ns extends Un{constructor(e,t,r=Gi,o,l,u,p=ln,f=ln,g,v=sr,M=1){if(v!==sr&&v!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:M};super(x,o,l,u,p,f,v,r,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wg extends ns{constructor(e,t=Gi,r=Fr,o,l,u=ln,p=ln,f,g=sr){const v={width:e,height:e,depth:1},M=[v,v,v,v,v,v];super(e,e,t,r,o,l,u,p,f,g),this.image=M,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xg extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ss extends ui{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const p=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],g=[],v=[],M=[];let x=0,E=0;T("z","y","x",-1,-1,r,t,e,u,l,0),T("z","y","x",1,-1,r,t,-e,u,l,1),T("x","z","y",1,1,e,r,t,o,u,2),T("x","z","y",1,-1,e,r,-t,o,u,3),T("x","y","z",1,-1,e,t,r,o,l,4),T("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(M,2));function T(C,y,S,P,k,D,I,L,_,N,G){const U=D/_,X=I/N,Q=D/2,z=I/2,ne=L/2,ie=_+1,de=N+1;let K=0,H=0;const V=new oe;for(let q=0;q<de;q++){const F=q*X-z;for(let j=0;j<ie;j++){const Ce=j*U-Q;V[C]=Ce*P,V[y]=F*k,V[S]=ne,g.push(V.x,V.y,V.z),V[C]=0,V[y]=0,V[S]=L>0?1:-1,v.push(V.x,V.y,V.z),M.push(j/_),M.push(1-q/N),K+=1}}for(let q=0;q<N;q++)for(let F=0;F<_;F++){const j=x+F+ie*q,Ce=x+F+ie*(q+1),ee=x+(F+1)+ie*(q+1),ge=x+(F+1)+ie*q;f.push(j,Ce,ge),f.push(Ce,ee,ge),H+=6}p.addGroup(E,H,G),E+=H,x+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Cf extends ui{constructor(e=1,t=1,r=4,o=8,l=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:r,radialSegments:o,heightSegments:l},t=Math.max(0,t),r=Math.max(1,Math.floor(r)),o=Math.max(3,Math.floor(o)),l=Math.max(1,Math.floor(l));const u=[],p=[],f=[],g=[],v=t/2,M=Math.PI/2*e,x=t,E=2*M+x,T=r*2+l,C=o+1,y=new oe,S=new oe;for(let P=0;P<=T;P++){let k=0,D=0,I=0,L=0;if(P<=r){const G=P/r,U=G*Math.PI/2;D=-v-e*Math.cos(U),I=e*Math.sin(U),L=-e*Math.cos(U),k=G*M}else if(P<=r+l){const G=(P-r)/l;D=-v+G*t,I=e,L=0,k=M+G*x}else{const G=(P-r-l)/r,U=G*Math.PI/2;D=v+e*Math.sin(U),I=e*Math.cos(U),L=e*Math.sin(U),k=M+x+G*M}const _=Math.max(0,Math.min(1,k/E));let N=0;P===0?N=-.5/o:P===T&&(N=.5/o);for(let G=0;G<=o;G++){const U=G/o,X=U*Math.PI*2,Q=Math.sin(X),z=Math.cos(X);S.x=-I*z,S.y=D,S.z=I*Q,p.push(S.x,S.y,S.z),y.set(-I*z,L,I*Q),y.normalize(),f.push(y.x,y.y,y.z),g.push(U+N,_)}if(P>0){const G=(P-1)*C;for(let U=0;U<o;U++){const X=G+U,Q=G+U+1,z=P*C+U,ne=P*C+U+1;u.push(X,Q,z),u.push(Q,ne,z)}}}this.setIndex(u),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cf(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class hn extends ui{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,p=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:p,thetaLength:f};const g=this;o=Math.floor(o),l=Math.floor(l);const v=[],M=[],x=[],E=[];let T=0;const C=[],y=r/2;let S=0;P(),u===!1&&(e>0&&k(!0),t>0&&k(!1)),this.setIndex(v),this.setAttribute("position",new Zt(M,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(E,2));function P(){const D=new oe,I=new oe;let L=0;const _=(t-e)/r;for(let N=0;N<=l;N++){const G=[],U=N/l,X=U*(t-e)+e;for(let Q=0;Q<=o;Q++){const z=Q/o,ne=z*f+p,ie=Math.sin(ne),de=Math.cos(ne);I.x=X*ie,I.y=-U*r+y,I.z=X*de,M.push(I.x,I.y,I.z),D.set(ie,_,de).normalize(),x.push(D.x,D.y,D.z),E.push(z,1-U),G.push(T++)}C.push(G)}for(let N=0;N<o;N++)for(let G=0;G<l;G++){const U=C[G][N],X=C[G+1][N],Q=C[G+1][N+1],z=C[G][N+1];(e>0||G!==0)&&(v.push(U,X,z),L+=3),(t>0||G!==l-1)&&(v.push(X,Q,z),L+=3)}g.addGroup(S,L,0),S+=L}function k(D){const I=T,L=new We,_=new oe;let N=0;const G=D===!0?e:t,U=D===!0?1:-1;for(let Q=1;Q<=o;Q++)M.push(0,y*U,0),x.push(0,U,0),E.push(.5,.5),T++;const X=T;for(let Q=0;Q<=o;Q++){const ne=Q/o*f+p,ie=Math.cos(ne),de=Math.sin(ne);_.x=G*de,_.y=y*U,_.z=G*ie,M.push(_.x,_.y,_.z),x.push(0,U,0),L.x=ie*.5+.5,L.y=de*.5*U+.5,E.push(L.x,L.y),T++}for(let Q=0;Q<o;Q++){const z=I+Q,ne=X+Q;D===!0?v.push(ne,ne+1,z):v.push(ne+1,ne,z),N+=3}g.addGroup(S,N,D===!0?1:2),S+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bf extends hn{constructor(e=1,t=1,r=32,o=1,l=!1,u=0,p=Math.PI*2){super(0,e,t,r,o,l,u,p),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:p}}static fromJSON(e){return new bf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends ui{constructor(e=[new We(0,-.5),new We(.5,0),new We(0,.5)],t=12,r=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:o},t=Math.floor(t),o=St(o,0,Math.PI*2);const l=[],u=[],p=[],f=[],g=[],v=1/t,M=new oe,x=new We,E=new oe,T=new oe,C=new oe;let y=0,S=0;for(let P=0;P<=e.length-1;P++)switch(P){case 0:y=e[P+1].x-e[P].x,S=e[P+1].y-e[P].y,E.x=S*1,E.y=-y,E.z=S*0,C.copy(E),E.normalize(),f.push(E.x,E.y,E.z);break;case e.length-1:C.normalize(),f.push(C.x,C.y,C.z);break;default:y=e[P+1].x-e[P].x,S=e[P+1].y-e[P].y,E.x=S*1,E.y=-y,E.z=S*0,T.copy(E),E.x+=C.x,E.y+=C.y,E.z+=C.z,E.normalize(),f.push(E.x,E.y,E.z),C.copy(T)}for(let P=0;P<=t;P++){const k=r+P*v*o,D=Math.sin(k),I=Math.cos(k);for(let L=0;L<=e.length-1;L++){M.x=e[L].x*D,M.y=e[L].y,M.z=e[L].x*I,u.push(M.x,M.y,M.z),x.x=P/t,x.y=L/(e.length-1),p.push(x.x,x.y);const _=f[3*L+0]*D,N=f[3*L+1],G=f[3*L+0]*I;g.push(_,N,G)}}for(let P=0;P<t;P++)for(let k=0;k<e.length-1;k++){const D=k+P*e.length,I=D,L=D+e.length,_=D+e.length+1,N=D+1;l.push(I,L,N),l.push(_,N,L)}this.setIndex(l),this.setAttribute("position",new Zt(u,3)),this.setAttribute("uv",new Zt(p,2)),this.setAttribute("normal",new Zt(g,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.points,e.segments,e.phiStart,e.phiLength)}}class Ur extends ui{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,p=Math.floor(r),f=Math.floor(o),g=p+1,v=f+1,M=e/p,x=t/f,E=[],T=[],C=[],y=[];for(let S=0;S<v;S++){const P=S*x-u;for(let k=0;k<g;k++){const D=k*M-l;T.push(D,-P,0),C.push(0,0,1),y.push(k/p),y.push(1-S/f)}}for(let S=0;S<f;S++)for(let P=0;P<p;P++){const k=P+g*S,D=P+g*(S+1),I=P+1+g*(S+1),L=P+1+g*S;E.push(k,D,L),E.push(D,I,L)}this.setIndex(E),this.setAttribute("position",new Zt(T,3)),this.setAttribute("normal",new Zt(C,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.width,e.height,e.widthSegments,e.heightSegments)}}class aa extends ui{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,p=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:p},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+p,Math.PI);let g=0;const v=[],M=new oe,x=new oe,E=[],T=[],C=[],y=[];for(let S=0;S<=r;S++){const P=[],k=S/r,D=u+k*p,I=e*Math.cos(D),L=Math.sqrt(e*e-I*I);let _=0;S===0&&u===0?_=.5/t:S===r&&f===Math.PI&&(_=-.5/t);for(let N=0;N<=t;N++){const G=N/t,U=o+G*l;M.x=-L*Math.cos(U),M.y=I,M.z=L*Math.sin(U),T.push(M.x,M.y,M.z),x.copy(M).normalize(),C.push(x.x,x.y,x.z),y.push(G+_,1-k),P.push(g++)}v.push(P)}for(let S=0;S<r;S++)for(let P=0;P<t;P++){const k=v[S][P+1],D=v[S][P],I=v[S+1][P],L=v[S+1][P+1];(S!==0||u>0)&&E.push(k,D,L),(S!==r-1||f<Math.PI)&&E.push(D,I,L)}this.setIndex(E),this.setAttribute("position",new Zt(T,3)),this.setAttribute("normal",new Zt(C,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pr extends ui{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2,u=0,p=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l,thetaStart:u,thetaLength:p},r=Math.floor(r),o=Math.floor(o);const f=[],g=[],v=[],M=[],x=new oe,E=new oe,T=new oe;for(let C=0;C<=r;C++){const y=u+C/r*p;for(let S=0;S<=o;S++){const P=S/o*l;E.x=(e+t*Math.cos(y))*Math.cos(P),E.y=(e+t*Math.cos(y))*Math.sin(P),E.z=t*Math.sin(y),g.push(E.x,E.y,E.z),x.x=e*Math.cos(P),x.y=e*Math.sin(P),T.subVectors(E,x).normalize(),v.push(T.x,T.y,T.z),M.push(S/o),M.push(C/r)}}for(let C=1;C<=r;C++)for(let y=1;y<=o;y++){const S=(o+1)*C+y-1,P=(o+1)*(C-1)+y-1,k=(o+1)*(C-1)+y,D=(o+1)*C+y;f.push(S,P,D),f.push(P,k,D)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function is(a){const e={};for(const t in a){e[t]={};for(const r in a[t]){const o=a[t][r];if(Im(o))o.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Im(o[0])){const l=[];for(let u=0,p=o.length;u<p;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function kn(a){const e={};for(let t=0;t<a.length;t++){const r=is(a[t]);for(const o in r)e[o]=r[o]}return e}function Im(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Nx(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Yg(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const Px={clone:is,merge:kn};var Lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class da extends po{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lx,this.fragmentShader=Dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new At().setHex(o.value);break;case"v2":this.uniforms[r].value=new We().fromArray(o.value);break;case"v3":this.uniforms[r].value=new oe().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Yt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new mt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new en().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ix extends da{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qs extends po{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Or,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cr extends Qs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ux extends po{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fx extends po{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qg extends ni{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ox extends qg{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const vd=new en,Um=new oe,Fm=new oe;class kx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Um.setFromMatrixPosition(e.matrixWorld),t.position.copy(Um),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(vd,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,u=o?o.z/l.x:1,p=o?o.w/l.y:1,f=o?o.x/l.x:0,g=o?o.y/l.y:0;e.coordinateSystem===lo||e.reversedDepth?t.set(.5*u,0,0,.5*u+f,0,.5*p,0,.5*p+g,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+f,0,.5*p,0,.5*p+g,0,0,.5,.5,0,0,0,1),t.multiply(vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gl=new oe,Hl=new as,Fi=new oe;class Kg extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gl,Hl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Hl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){const o=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Gl,Hl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Hl,Fi.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const br=new oe,Om=new We,km=new We;class Mi extends Kg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Om,km),t.subVectors(km,Om)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(to*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,g=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/g,o*=u.width/f,r*=u.height/g}const p=this.filmOffset;p!==0&&(l+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $g extends Kg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,p=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=g*this.view.offsetX,u=l+g*this.view.width,p-=v*this.view.offsetY,f=p-v*this.view.height}this.projectionMatrix.makeOrthographic(l,u,p,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Bx extends kx{constructor(){super(new $g(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _d extends qg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new Bx}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ka=-90,$a=1;class Nf extends ni{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Mi(Ka,$a,e,t);o.layers=this.layers,this.add(o);const l=new Mi(Ka,$a,e,t);l.layers=this.layers,this.add(l);const u=new Mi(Ka,$a,e,t);u.layers=this.layers,this.add(u);const p=new Mi(Ka,$a,e,t);p.layers=this.layers,this.add(p);const f=new Mi(Ka,$a,e,t);f.layers=this.layers,this.add(f);const g=new Mi(Ka,$a,e,t);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,p,f]=t;for(const g of t)this.remove(g);if(e===Ti)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===lo)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of t)this.add(g),g.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,p,f,g,v]=this.children,M=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(r,3,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,4,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),r.texture.mipmapsAutoUpdate=C,e.setRenderTarget(r,5,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(M,x,E),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class zx extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Gx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,dt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Bm(a,e,t,r){const o=Hx(r);switch(t){case Cg:return a*e;case Ng:return a*e/o.components*o.byteLength;case yf:return a*e/o.components*o.byteLength;case ua:return a*e*2/o.components*o.byteLength;case Sf:return a*e*2/o.components*o.byteLength;case bg:return a*e*3/o.components*o.byteLength;case Bi:return a*e*4/o.components*o.byteLength;case Ef:return a*e*4/o.components*o.byteLength;case $l:case Zl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ql:case Jl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Id:case Fd:return Math.max(a,16)*Math.max(e,8)/4;case Dd:case Ud:return Math.max(a,8)*Math.max(e,8)/2;case Od:case kd:case zd:case Gd:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Bd:case nc:case Hd:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case qd:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case $d:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case jd:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case ef:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case tf:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case nf:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case rf:case af:case sf:return Math.ceil(a/4)*Math.ceil(e/4)*16;case of:case lf:return Math.ceil(a/4)*Math.ceil(e/4)*8;case ic:case cf:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hx(a){switch(a){case ti:case wg:return{byteLength:1,components:1};case oo:case Tg:case Hi:return{byteLength:2,components:1};case _f:case xf:return{byteLength:2,components:4};case Gi:case vf:case wi:return{byteLength:4,components:1};case Ag:case Rg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mf}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zg(){let a=null,e=!1,t=null,r=null;function o(l,u){r=a.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&a!==null&&(r=a.requestAnimationFrame(o),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){a=l}}}function Vx(a){const e=new WeakMap;function t(f,g){const v=f.array,M=f.usage,x=v.byteLength,E=a.createBuffer();a.bindBuffer(g,E),a.bufferData(g,v,M),f.onUploadCallback();let T;if(v instanceof Float32Array)T=a.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)T=a.HALF_FLOAT;else if(v instanceof Uint16Array)T=a.UNSIGNED_SHORT;else if(v instanceof Int16Array)T=a.SHORT;else if(v instanceof Uint32Array)T=a.UNSIGNED_INT;else if(v instanceof Int32Array)T=a.INT;else if(v instanceof Int8Array)T=a.BYTE;else if(v instanceof Uint8Array)T=a.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)T=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:E,type:T,bytesPerElement:v.BYTES_PER_ELEMENT,version:f.version,size:x}}function r(f,g,v){const M=g.array,x=g.updateRanges;if(a.bindBuffer(v,f),x.length===0)a.bufferSubData(v,0,M);else{x.sort(o);let E=0;for(let T=1;T<x.length;T++){const C=x[E],y=x[T];y.start<=C.start+C.count+1?C.count=Math.max(C.count,y.start+y.count-C.start):(++E,x[E]=y)}x.length=E+1;for(let T=0,C=x.length;T<C;T++){const y=x[T];a.bufferSubData(v,y.start*M.BYTES_PER_ELEMENT,M,y.start,y.count)}g.clearUpdateRanges()}g.onUploadCallback()}function o(f,g){return f.start-g.start}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function u(f){f.isInterleavedBufferAttribute&&(f=f.data);const g=e.get(f);g&&(a.deleteBuffer(g.buffer),e.delete(f))}function p(f,g){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const M=e.get(f);(!M||M.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const v=e.get(f);if(v===void 0)e.set(f,t(f,g));else if(v.version<f.version){if(v.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(v.buffer,f,g),v.version=f.version}}return{get:l,remove:u,update:p}}var Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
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
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jx=`#ifdef USE_BATCHING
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
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ty=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ny=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iy=`#ifdef USE_IRIDESCENCE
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
#endif`,ry=`#ifdef USE_BUMPMAP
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hy=`#define PI 3.141592653589793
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
} // validated`,py=`vec3 transformedNormal = objectNormal;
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
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_y=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,by=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Uy=`#ifdef USE_ANISOTROPY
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
#endif`,Fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zy=`PhysicalMaterial material;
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
#endif`,Gy=`uniform sampler2D dfgLUT;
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
}`,Hy=`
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jy=`#if defined( USE_POINTS_UV )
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
#endif`,eS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iS=`#if defined( USE_MORPHCOLORS )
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
#endif`,rS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aS=`#ifdef USE_MORPHTARGETS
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
#endif`,sS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fS=`#ifdef USE_NORMALMAP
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
#endif`,hS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ES=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CS=`float getShadowMask() {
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
}`,bS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NS=`#ifdef USE_SKINNING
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
#endif`,PS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LS=`#ifdef USE_SKINNING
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
#endif`,DS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,US=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OS=`#ifdef USE_TRANSMISSION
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
#endif`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,BS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const VS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WS=`uniform sampler2D t2D;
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
}`,XS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YS=`uniform float backgroundBlurriness;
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
}`,qS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$S=`#include <common>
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
}`,ZS=`#if DEPTH_PACKING == 3200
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
}`,QS=`#define DISTANCE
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
}`,JS=`#define DISTANCE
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
}`,jS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tE=`uniform float scale;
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
}`,nE=`uniform vec3 diffuse;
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
}`,iE=`#include <common>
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
}`,rE=`uniform vec3 diffuse;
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
}`,aE=`#define LAMBERT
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
}`,sE=`#define LAMBERT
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
}`,oE=`#define MATCAP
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
}`,lE=`#define MATCAP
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
}`,cE=`#define NORMAL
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
}`,uE=`#define NORMAL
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
}`,dE=`#define PHONG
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
}`,fE=`#define PHONG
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
}`,hE=`#define STANDARD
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
}`,pE=`#define STANDARD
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
}`,mE=`#define TOON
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
}`,gE=`#define TOON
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
}`,vE=`uniform float size;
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
}`,_E=`uniform vec3 diffuse;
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
}`,xE=`#include <common>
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
}`,yE=`uniform vec3 color;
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
}`,SE=`uniform float rotation;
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
}`,EE=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Wx,alphahash_pars_fragment:Xx,alphamap_fragment:Yx,alphamap_pars_fragment:qx,alphatest_fragment:Kx,alphatest_pars_fragment:$x,aomap_fragment:Zx,aomap_pars_fragment:Qx,batching_pars_vertex:Jx,batching_vertex:jx,begin_vertex:ey,beginnormal_vertex:ty,bsdfs:ny,iridescence_fragment:iy,bumpmap_pars_fragment:ry,clipping_planes_fragment:ay,clipping_planes_pars_fragment:sy,clipping_planes_pars_vertex:oy,clipping_planes_vertex:ly,color_fragment:cy,color_pars_fragment:uy,color_pars_vertex:dy,color_vertex:fy,common:hy,defaultnormal_vertex:py,displacementmap_pars_vertex:my,displacementmap_vertex:gy,emissivemap_fragment:vy,emissivemap_pars_fragment:_y,colorspace_fragment:xy,colorspace_pars_fragment:yy,envmap_fragment:Sy,envmap_common_pars_fragment:Ey,envmap_pars_fragment:My,envmap_pars_vertex:wy,envmap_physical_pars_fragment:Uy,envmap_vertex:Ty,fog_vertex:Ay,fog_pars_vertex:Ry,fog_fragment:Cy,fog_pars_fragment:by,gradientmap_pars_fragment:Ny,lightmap_pars_fragment:Py,lights_lambert_fragment:Ly,lights_lambert_pars_fragment:Dy,lights_pars_begin:Iy,lights_toon_fragment:Fy,lights_toon_pars_fragment:Oy,lights_phong_fragment:ky,lights_phong_pars_fragment:By,lights_physical_fragment:zy,lights_physical_pars_fragment:Gy,lights_fragment_begin:Hy,lights_fragment_maps:Vy,lights_fragment_end:Wy,lightprobes_pars_fragment:Xy,logdepthbuf_fragment:Yy,logdepthbuf_pars_fragment:qy,logdepthbuf_pars_vertex:Ky,logdepthbuf_vertex:$y,map_fragment:Zy,map_pars_fragment:Qy,map_particle_fragment:Jy,map_particle_pars_fragment:jy,metalnessmap_fragment:eS,metalnessmap_pars_fragment:tS,morphinstance_vertex:nS,morphcolor_vertex:iS,morphnormal_vertex:rS,morphtarget_pars_vertex:aS,morphtarget_vertex:sS,normal_fragment_begin:oS,normal_fragment_maps:lS,normal_pars_fragment:cS,normal_pars_vertex:uS,normal_vertex:dS,normalmap_pars_fragment:fS,clearcoat_normal_fragment_begin:hS,clearcoat_normal_fragment_maps:pS,clearcoat_pars_fragment:mS,iridescence_pars_fragment:gS,opaque_fragment:vS,packing:_S,premultiplied_alpha_fragment:xS,project_vertex:yS,dithering_fragment:SS,dithering_pars_fragment:ES,roughnessmap_fragment:MS,roughnessmap_pars_fragment:wS,shadowmap_pars_fragment:TS,shadowmap_pars_vertex:AS,shadowmap_vertex:RS,shadowmask_pars_fragment:CS,skinbase_vertex:bS,skinning_pars_vertex:NS,skinning_vertex:PS,skinnormal_vertex:LS,specularmap_fragment:DS,specularmap_pars_fragment:IS,tonemapping_fragment:US,tonemapping_pars_fragment:FS,transmission_fragment:OS,transmission_pars_fragment:kS,uv_pars_fragment:BS,uv_pars_vertex:zS,uv_vertex:GS,worldpos_vertex:HS,background_vert:VS,background_frag:WS,backgroundCube_vert:XS,backgroundCube_frag:YS,cube_vert:qS,cube_frag:KS,depth_vert:$S,depth_frag:ZS,distance_vert:QS,distance_frag:JS,equirect_vert:jS,equirect_frag:eE,linedashed_vert:tE,linedashed_frag:nE,meshbasic_vert:iE,meshbasic_frag:rE,meshlambert_vert:aE,meshlambert_frag:sE,meshmatcap_vert:oE,meshmatcap_frag:lE,meshnormal_vert:cE,meshnormal_frag:uE,meshphong_vert:dE,meshphong_frag:fE,meshphysical_vert:hE,meshphysical_frag:pE,meshtoon_vert:mE,meshtoon_frag:gE,points_vert:vE,points_frag:_E,shadow_vert:xE,shadow_frag:yE,sprite_vert:SE,sprite_frag:EE};class Pf extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Vg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ss(5,5,5),l=new da({name:"CubemapFromEquirect",uniforms:is(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Yn,blending:Ja});l.uniforms.tEquirect.value=t;const u=new pt(o,l),p=t.minFilter;return t.minFilter===es&&(t.minFilter=Xn),new Nf(1,10,this).update(e,u),t.minFilter=p,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}class Qg{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Nf(1,10,null),this._boxMesh=new pt(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Fr||e.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zm(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function lc(a,e,t){return new Pf(a,{minFilter:es,generateMipmaps:e,type:Hi,colorSpace:rc,depthBuffer:t})}function os(a,e,t){return new da({name:a,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Yn,blending:Ja,depthTest:!1,depthWrite:!1})}function zm(a){return os(a+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gm(a){return os(a+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ME=256,Hm=256,wE=512;class TE{constructor(e){this._cubeMapGenerator=new Qg(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(oc(6/l),16),ME),p=Math.min(2*u,Hm),f=2/p,g=2/u,v=Math.max(Math.sqrt(Math.max(l*l-g*g/3-f*f/6,0)),.25*g);r!==null&&r.width!==u&&(r.dispose(),r=null),r===null&&(r=lc(u,!1,!1),r.texture.minFilter=Xn);const M=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=AE());const x=this._blurMaterial.uniforms;return x.envMap.value=M.texture,x.falloff.value=-.5/(v*v),x.level.value=Math.log2(M.width/p),x.sourceSize.value=p,x.radius.value=u>16?Math.ceil(4*v/f):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Fr||e.mapping===ca?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(oc(o),Hm),wE);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function AE(){return os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ze={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},ki={basic:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:kn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:kn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new At(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:kn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:kn([ze.points,ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:kn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:kn([ze.common,ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:kn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:kn([ze.sprite,ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:kn([ze.common,ze.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:kn([ze.lights,ze.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};ki.physical={uniforms:kn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Vl={r:0,b:0,g:0},RE=new en,Jg=new mt;Jg.set(-1,0,0,0,1,0,0,0,1);function CE(a,e,t,r,o,l){const u=new At(0);let p=o===!0?0:1,f,g,v=null,M=0,x=null,E=new WeakMap,T=null;function C(I){let L=I.isScene===!0?I.background:null;if(L&&L.isTexture){const _=L.mapping;(_===Fr||_===ca||_===ql||_===Kl)&&I.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=y(I):L=e.get(L)}return L}function y(I){const L=I.background;let _=E.get(I);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},E.set(I,_));const N=I.backgroundBlurriness;if(_.texture!==L||_.version!==L.pmremVersion||_.blurriness!==N){const G=L.image;if(!(G&&(L.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;T===null&&(T=new TE(a)),_.renderTarget=T.fromTexture(L,N,_.renderTarget),_.texture!==L&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),L.addEventListener("dispose",_.onTextureDispose),_.texture=L),_.version=L.pmremVersion,_.blurriness=N}return _.renderTarget.texture}function S(I){let L=!1;const _=C(I);_===null?k(u,p):_&&_.isColor&&(k(_,1),L=!0);const N=a.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,l):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(a.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function P(I,L){const _=C(L);_&&_.isCubeTexture?(g===void 0&&(g=new pt(new ss(1,1,1),new da({name:"BackgroundCubeMaterial",uniforms:is(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(N,G,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(g)),g.material.uniforms.envMap.value=_,g.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(RE.makeRotationFromEuler(L.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(Jg),g.material.toneMapped=Ct.getTransfer(_.colorSpace)!==kt,(v!==_||M!==_.version||x!==a.toneMapping)&&(g.material.needsUpdate=!0,v=_,M=_.version,x=a.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null)):_&&_.isTexture&&(f===void 0&&(f=new pt(new Ur(2,2),new da({name:"BackgroundMaterial",uniforms:is(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:la,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=_,f.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,f.material.toneMapped=Ct.getTransfer(_.colorSpace)!==kt,_.matrixAutoUpdate===!0&&_.updateMatrix(),f.material.uniforms.uvTransform.value.copy(_.matrix),(v!==_||M!==_.version||x!==a.toneMapping)&&(f.material.needsUpdate=!0,v=_,M=_.version,x=a.toneMapping),f.layers.enableAll(),I.unshift(f,f.geometry,f.material,0,0,null))}function k(I,L){I.getRGB(Vl,Yg(a)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,L,l)}function D(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),E=new WeakMap,T!==null&&(T.dispose(),T=null)}return{getClearColor:function(){return u},setClearColor:function(I,L=1){u.set(I),p=L,k(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,k(u,p)},render:S,addToRenderList:P,dispose:D}}function bE(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,u=!1;function p(X,Q,z,ne,ie){let de=!1;const K=M(X,ne,z,Q);l!==K&&(l=K,g(l.object)),de=E(X,ne,z,ie),de&&T(X,ne,z,ie),ie!==null&&e.update(ie,a.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,D(X,Q,z,ne),ie!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function f(){return a.createVertexArray()}function g(X){return a.bindVertexArray(X)}function v(X){return a.deleteVertexArray(X)}function M(X,Q,z,ne){const ie=ne.wireframe===!0;let de=r[Q.id];de===void 0&&(de={},r[Q.id]=de);const K=X.isInstancedMesh===!0?X.id:0;let H=de[K];H===void 0&&(H={},de[K]=H);let V=H[z.id];V===void 0&&(V={},H[z.id]=V);let q=V[ie];return q===void 0&&(q=x(f()),V[ie]=q),q}function x(X){const Q=[],z=[],ne=[];for(let ie=0;ie<t;ie++)Q[ie]=0,z[ie]=0,ne[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:z,attributeDivisors:ne,object:X,attributes:{},index:null}}function E(X,Q,z,ne){const ie=l.attributes,de=Q.attributes;let K=0;const H=z.getAttributes();for(const V in H)if(H[V].location>=0){const F=ie[V];let j=de[V];if(j===void 0&&(V==="instanceMatrix"&&X.instanceMatrix&&(j=X.instanceMatrix),V==="instanceColor"&&X.instanceColor&&(j=X.instanceColor)),F===void 0||F.attribute!==j||j&&F.data!==j.data)return!0;K++}return l.attributesNum!==K||l.index!==ne}function T(X,Q,z,ne){const ie={},de=Q.attributes;let K=0;const H=z.getAttributes();for(const V in H)if(H[V].location>=0){let F=de[V];F===void 0&&(V==="instanceMatrix"&&X.instanceMatrix&&(F=X.instanceMatrix),V==="instanceColor"&&X.instanceColor&&(F=X.instanceColor));const j={};j.attribute=F,F&&F.data&&(j.data=F.data),ie[V]=j,K++}l.attributes=ie,l.attributesNum=K,l.index=ne}function C(){const X=l.newAttributes;for(let Q=0,z=X.length;Q<z;Q++)X[Q]=0}function y(X){S(X,0)}function S(X,Q){const z=l.newAttributes,ne=l.enabledAttributes,ie=l.attributeDivisors;z[X]=1,ne[X]===0&&(a.enableVertexAttribArray(X),ne[X]=1),ie[X]!==Q&&(a.vertexAttribDivisor(X,Q),ie[X]=Q)}function P(){const X=l.newAttributes,Q=l.enabledAttributes;for(let z=0,ne=Q.length;z<ne;z++)Q[z]!==X[z]&&(a.disableVertexAttribArray(z),Q[z]=0)}function k(X,Q,z,ne,ie,de,K){K===!0?a.vertexAttribIPointer(X,Q,z,ie,de):a.vertexAttribPointer(X,Q,z,ne,ie,de)}function D(X,Q,z,ne){C();const ie=ne.attributes,de=z.getAttributes(),K=Q.defaultAttributeValues;for(const H in de){const V=de[H];if(V.location>=0){let q=ie[H];if(q===void 0&&(H==="instanceMatrix"&&X.instanceMatrix&&(q=X.instanceMatrix),H==="instanceColor"&&X.instanceColor&&(q=X.instanceColor)),q!==void 0){const F=q.normalized,j=q.itemSize,Ce=e.get(q);if(Ce===void 0)continue;const ee=Ce.buffer,ge=Ce.type,xe=Ce.bytesPerElement,Re=ge===a.INT||ge===a.UNSIGNED_INT||q.gpuType===vf;if(q.isInterleavedBufferAttribute){const ve=q.data,Oe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,gt=q.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ye=0;Ye<V.locationSize;Ye++)S(V.location+Ye,ve.meshPerAttribute);X.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ye=0;Ye<V.locationSize;Ye++)y(V.location+Ye);a.bindBuffer(a.ARRAY_BUFFER,ee);for(let Ye=0;Ye<V.locationSize;Ye++)k(V.location+Ye,j/V.locationSize,ge,F,Oe*xe,(gt+j/V.locationSize*Ye)*xe,Re)}else{if(q.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)S(V.location+ve,q.meshPerAttribute);X.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ve=0;ve<V.locationSize;ve++)y(V.location+ve);a.bindBuffer(a.ARRAY_BUFFER,ee);for(let ve=0;ve<V.locationSize;ve++)k(V.location+ve,j/V.locationSize,ge,F,j*xe,j/V.locationSize*ve*xe,Re)}}else if(K!==void 0){const F=K[H];if(F!==void 0)switch(F.length){case 2:a.vertexAttrib2fv(V.location,F);break;case 3:a.vertexAttrib3fv(V.location,F);break;case 4:a.vertexAttrib4fv(V.location,F);break;default:a.vertexAttrib1fv(V.location,F)}}}}P()}function I(){G();for(const X in r){const Q=r[X];for(const z in Q){const ne=Q[z];for(const ie in ne){const de=ne[ie];for(const K in de)v(de[K].object),delete de[K];delete ne[ie]}}delete r[X]}}function L(X){if(r[X.id]===void 0)return;const Q=r[X.id];for(const z in Q){const ne=Q[z];for(const ie in ne){const de=ne[ie];for(const K in de)v(de[K].object),delete de[K];delete ne[ie]}}delete r[X.id]}function _(X){for(const Q in r){const z=r[Q];for(const ne in z){const ie=z[ne];if(ie[X.id]===void 0)continue;const de=ie[X.id];for(const K in de)v(de[K].object),delete de[K];delete ie[X.id]}}}function N(X){for(const Q in r){const z=r[Q],ne=X.isInstancedMesh===!0?X.id:0,ie=z[ne];if(ie!==void 0){for(const de in ie){const K=ie[de];for(const H in K)v(K[H].object),delete K[H];delete ie[de]}delete z[ne],Object.keys(z).length===0&&delete r[Q]}}}function G(){U(),u=!0,l!==o&&(l=o,g(l.object))}function U(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:p,reset:G,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfObject:N,releaseStatesOfProgram:_,initAttributes:C,enableAttribute:y,disableUnusedAttributes:P}}function NE(a,e,t){let r;function o(f){r=f}function l(f,g){a.drawArrays(r,f,g),t.update(g,r,1)}function u(f,g,v){v!==0&&(a.drawArraysInstanced(r,f,g,v),t.update(g,r,v))}function p(f,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,g,0,v);let x=0;for(let E=0;E<v;E++)x+=g[E];t.update(x,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=p}function PE(a,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");o=a.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(_){return!(_!==Bi&&r.convert(_)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(_){const N=_===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ti&&_!==wi&&!N&&r.convert(_)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function f(_){if(_==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp";const v=f(g);v!==g&&(dt("WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const M=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&M===!1;t.reversedDepthBuffer===!0&&M===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&M===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),T=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=a.getParameter(a.MAX_TEXTURE_SIZE),y=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),S=a.getParameter(a.MAX_VERTEX_ATTRIBS),P=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),k=a.getParameter(a.MAX_VARYING_VECTORS),D=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),I=a.getParameter(a.MAX_SAMPLES),L=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:p,precision:g,logarithmicDepthBuffer:x,reversedDepthBuffer:M,maxTextures:E,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:P,maxVaryings:k,maxFragmentUniforms:D,maxSamples:I,samples:L}}function LE(a){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Nr,p=new mt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(M,x){const E=M.length!==0||x||r!==0||o;return o=x,r=M.length,E},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(M,x){t=v(M,x,0)},this.setState=function(M,x,E){const T=M.clippingPlanes,C=M.clipIntersection,y=M.clipShadows,S=a.get(M);if(!o||T===null||T.length===0||l&&!y)l?v(null):g();else{const P=l?0:r,k=P*4;let D=S.clippingState||null;f.value=D,D=v(T,x,k,E);for(let I=0;I!==k;++I)D[I]=t[I];S.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function g(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(M,x,E,T){const C=M!==null?M.length:0;let y=null;if(C!==0){if(y=f.value,T!==!0||y===null){const S=E+C*4,P=x.matrixWorldInverse;p.getNormalMatrix(P),(y===null||y.length<S)&&(y=new Float32Array(S));for(let k=0,D=E;k!==C;++k,D+=4)u.copy(M[k]).applyMatrix4(P,p),u.normal.toArray(y,D),y[D+3]=u.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}const Vm=256,DE=3,IE=20,jg=256,e0=16,UE=3,FE=new oe,OE=new At;class fo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qg(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:p=FE}=l,f=this._renderer;this._setSize(u);const g=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);const M=f.autoClear,x=f.autoClearColor,E=f.autoClearDepth,T=f.autoClearStencil,C=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,C===null&&(e.background=f.getClearColor(OE));const y=new Nf(r,o,v);return y.position.copy(p),y.update(f,e),f.autoClear=M,f.autoClearColor=x,f.autoClearDepth=E,f.autoClearStencil=T,e.background=C,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(g,t)),this._applyPMREM(g),g}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vm,oc(e))}_fromTexture(e,t){e.mapping===Fr||e.mapping===ca?this._setSize(e.image.length===0?Vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=lc(e,!1,!1),r=Math.log2(e)-DE;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kE(),this._integrationMaterial=BE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/e0);for(let u=0;u<=r;u++){const p=fo.lodToRoughness(u,r);if(u>r-UE)l.roughness.value=p,this._cubeMapGenerator.render(e,u,this._integrationMaterial);else{const f=p>0?Math.log2(t)+.5*Math.log2(6/(jg*Math.pow(p,4)))+.5:0;o.roughness.value=p,o.lodBias.value=f,this._cubeMapGenerator.render(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zE());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,r),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,r)}}function kE(){return os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jg}u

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
	`)}function BE(){return os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function zE(){return os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${IE}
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
	`)}function GE(a){let e=new WeakMap,t=new WeakMap,r=null;function o(x,E=!1){return x==null?null:E?u(x):l(x)}function l(x){if(x&&x.isTexture){const E=x.mapping;if(E===ql||E===Kl)if(e.has(x)){const T=e.get(x).texture;return p(T,x.mapping)}else{const T=x.image;if(T&&T.height>0){const C=new Pf(T.height);return C.fromEquirectangularTexture(a,x),e.set(x,C),x.addEventListener("dispose",g),p(C.texture,x.mapping)}else return null}}return x}function u(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const E=x.mapping,T=E===ql||E===Kl,C=E===Fr||E===ca;if(T||C){let y=t.get(x);const S=y!==void 0?y.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S)return r===null&&(r=new fo(a)),y=T?r.fromEquirectangular(x,y):r.fromCubemap(x,y),y.texture.pmremVersion=x.pmremVersion,t.set(x,y),y.texture;if(y!==void 0)return y.texture;{const P=x.image;return T&&P&&P.height>0||C&&P&&f(P)?(r===null&&(r=new fo(a)),y=T?r.fromEquirectangular(x):r.fromCubemap(x),y.texture.pmremVersion=x.pmremVersion,t.set(x,y),x.addEventListener("dispose",v),y.texture):null}}}return x}function p(x,E){return E===ql?x.mapping=Fr:E===Kl&&(x.mapping=ca),x}function f(x){let E=0;const T=6;for(let C=0;C<T;C++)x[C]!==void 0&&E++;return E===T}function g(x){const E=x.target;E.removeEventListener("dispose",g);const T=e.get(E);T!==void 0&&(e.delete(E),T.dispose())}function v(x){const E=x.target;E.removeEventListener("dispose",v);const T=t.get(E);T!==void 0&&(t.delete(E),T.dispose())}function M(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:M}}function HE(a){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=a.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Ai("WebGLRenderer: "+r+" extension not supported."),o}}}function VE(a,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(T=>delete o[T]);function p(T){f(T.target)}function f(T){T.index!==null&&e.remove(T.index);for(const y in T.attributes)e.remove(T.attributes[y]);T.removeEventListener("dispose",p),delete o[T.id],u.unregister(T);const C=l.get(T);C&&(e.remove(C),l.delete(T)),r.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,t.memory.geometries--}function g(T,C){return o[C.id]!==void 0||(C.addEventListener("dispose",p),o[C.id]=new WeakRef(C),u.register(C,C.id,C),t.memory.geometries++),C}function v(T){const C=T.attributes;for(const y in C)e.update(C[y],a.ARRAY_BUFFER)}function M(T){const C=T.index,y=T.attributes.position;let S=0;if(y===void 0)return;const P=C!==null?C.count:y.count-1,k=y.count>=65535?Hg:Gg,D=new k(Math.ceil(P/3)*6,1),I=D.array;if(C!==null){const _=C.array;S=C.version;for(let N=0,G=0;N<P;N+=3){const U=_[N+0],X=_[N+1],Q=_[N+2];I[G++]=U,I[G++]=X,I[G++]=X,I[G++]=Q,I[G++]=Q,I[G++]=U}}else{S=y.version;for(let _=0,N=0;_<P;_+=3){const G=_+0,U=_+1,X=_+2;I[N++]=G,I[N++]=U,I[N++]=U,I[N++]=X,I[N++]=X,I[N++]=G}}D.version=S;const L=l.get(T);L&&e.remove(L),l.set(T,D)}function x(T){const C=l.get(T);if(C){const y=T.index;y!==null&&C.version<y.version&&M(T)}else M(T);return l.get(T)}function E(){for(const T in o){const C=o[T].deref();C!==void 0&&f(C)}}return{get:g,update:v,getWireframeAttribute:x,dispose:E}}function WE(a,e,t){let r;function o(M){r=M}let l,u;function p(M){l=M.type,u=M.bytesPerElement}function f(M,x){a.drawElements(r,x,l,M*u),t.update(x,r,1)}function g(M,x,E){E!==0&&(a.drawElementsInstanced(r,x,l,M*u,E),t.update(x,r,E))}function v(M,x,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,l,M,0,E);let C=0;for(let y=0;y<E;y++)C+=x[y];t.update(C,r,1)}this.setMode=o,this.setIndex=p,this.render=f,this.renderInstances=g,this.renderMultiDraw=v}function XE(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,p){switch(t.calls++,u){case a.TRIANGLES:t.triangles+=p*(l/3);break;case a.LINES:t.lines+=p*(l/2);break;case a.LINE_STRIP:t.lines+=p*(l-1);break;case a.LINE_LOOP:t.lines+=p*l;break;case a.POINTS:t.points+=p*l;break;default:It("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function YE(a,e,t){const r=new WeakMap,o=new Yt;function l(u,p,f){const g=u.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,M=v!==void 0?v.length:0;let x=r.get(p);if(x===void 0||x.count!==M){let U=function(){N.dispose(),r.delete(p),p.removeEventListener("dispose",U)};var E=U;x!==void 0&&x.texture.dispose();const T=p.morphAttributes.position!==void 0,C=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,S=p.morphAttributes.position||[],P=p.morphAttributes.normal||[],k=p.morphAttributes.color||[];let D=0;T===!0&&(D=1),C===!0&&(D=2),y===!0&&(D=3);let I=p.attributes.position.count*D,L=1;I>e.maxTextureSize&&(L=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const _=new Float32Array(I*L*4*M),N=new Og(_,I,L,M);N.type=wi,N.needsUpdate=!0;const G=D*4;for(let X=0;X<M;X++){const Q=S[X],z=P[X],ne=k[X],ie=I*L*4*X;for(let de=0;de<Q.count;de++){const K=de*G;T===!0&&(o.fromBufferAttribute(Q,de),_[ie+K+0]=o.x,_[ie+K+1]=o.y,_[ie+K+2]=o.z,_[ie+K+3]=0),C===!0&&(o.fromBufferAttribute(z,de),_[ie+K+4]=o.x,_[ie+K+5]=o.y,_[ie+K+6]=o.z,_[ie+K+7]=0),y===!0&&(o.fromBufferAttribute(ne,de),_[ie+K+8]=o.x,_[ie+K+9]=o.y,_[ie+K+10]=o.z,_[ie+K+11]=ne.itemSize===4?o.w:1)}}x={count:M,texture:N,size:new We(I,L)},r.set(p,x),p.addEventListener("dispose",U)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(a,"morphTexture",u.morphTexture,t);else{let T=0;for(let y=0;y<g.length;y++)T+=g[y];const C=p.morphTargetsRelative?1:1-T;f.getUniforms().setValue(a,"morphTargetBaseInfluence",C),f.getUniforms().setValue(a,"morphTargetInfluences",g)}f.getUniforms().setValue(a,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(a,"morphTargetsTextureSize",x.size)}return{update:l}}function qE(a,e,t,r,o){let l=new WeakMap;function u(g){const v=o.render.frame,M=g.geometry,x=e.get(g,M);if(l.get(x)!==v&&(e.update(x),l.set(x,v)),g.isInstancedMesh&&(g.hasEventListener("dispose",f)===!1&&g.addEventListener("dispose",f),l.get(g)!==v&&(t.update(g.instanceMatrix,a.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,a.ARRAY_BUFFER),l.set(g,v))),g.isSkinnedMesh){const E=g.skeleton;l.get(E)!==v&&(E.update(),l.set(E,v))}return x}function p(){l=new WeakMap}function f(g){const v=g.target;v.removeEventListener("dispose",f),r.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:u,dispose:p}}const KE={[vg]:"LINEAR_TONE_MAPPING",[_g]:"REINHARD_TONE_MAPPING",[xg]:"CINEON_TONE_MAPPING",[gf]:"ACES_FILMIC_TONE_MAPPING",[Sg]:"AGX_TONE_MAPPING",[Eg]:"NEUTRAL_TONE_MAPPING",[yg]:"CUSTOM_TONE_MAPPING"};function $E(a,e,t,r,o,l){const u=new zi(e,t,{type:a,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,f=null,g=null;const v=new ui;v.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const M=new Ix({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new pt(v,M),E=new $g(-1,1,1,-1,0,1);let T=null,C=null,y=!1,S,P=null,k=[],D=!1,I=performance.now();this.setSize=function(L,_){u.setSize(L,_),p!==null&&p.setSize(L,_),f!==null&&f.setSize(L,_);for(let N=0;N<k.length;N++){const G=k[N];G.setSize&&G.setSize(L,_)}},this.setEffects=function(L){k=L,D=k.length>0&&k[0].isRenderPass===!0;const _=u.width,N=u.height;k.length>0&&p===null&&(p=new zi(_,N,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),f=new zi(_,N,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));const G=o===!0&&k.some(U=>U.needsDepthTexture===!0);G!==(u.depthTexture!==null)&&(G===!0&&g===null&&(g=new ns(_,N),l===!0&&(g.format=nr,g.type=ts)),u.dispose(),u.depthTexture=G?g:null,u.resolveDepthBuffer=G,u.storeMultisampledDepthBuffer=G);for(let U=0;U<k.length;U++){const X=k[U];X.setSize&&X.setSize(_,N),G&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(g)}},this.begin=function(L,_){if(y||L.toneMapping===rr&&k.length===0)return!1;if(P=_,_!==null){const N=_.width,G=_.height;(u.width!==N||u.height!==G)&&this.setSize(N,G)}return D===!1&&L.setRenderTarget(u),S=L.toneMapping,L.toneMapping=rr,!0},this.hasRenderPass=function(){return D},this.end=function(L){L.toneMapping=S,y=!0;const _=performance.now(),N=(_-I)/1e3;I=_;let G=u,U=p;for(let X=0;X<k.length;X++){const Q=k[X];Q.enabled!==!1&&(Q.render(L,U,G,N),Q.needsSwap!==!1&&(G=U,U=U===p?f:p))}if(T!==L.outputColorSpace||C!==L.toneMapping){T=L.outputColorSpace,C=L.toneMapping,M.defines={},Ct.getTransfer(T)===kt&&(M.defines.SRGB_TRANSFER="");const X=KE[C];X&&(M.defines[X]=""),M.needsUpdate=!0}M.uniforms.tDiffuse.value=G.texture,L.setRenderTarget(P),L.render(x,E),P=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){u.dispose(),p!==null&&p.dispose(),f!==null&&f.dispose(),g!==null&&g.dispose(),v.dispose(),M.dispose()}}const t0=new Un,n0=new ns(1,1),i0=new Wg(1),r0=new Og,a0=new ux,s0=new Vg,Wm=[],Xm=[],Ym=new Float32Array(16),qm=new Float32Array(9),Km=new Float32Array(4);function ls(a,e,t){const r=a[0];if(r<=0||r>0)return a;const o=e*t;let l=Wm[o];if(l===void 0&&(l=new Float32Array(o),Wm[o]=l),e!==0){r.toArray(l,0);for(let u=1,p=0;u!==e;++u)p+=t,a[u].toArray(l,p)}return l}function xn(a,e){if(a.length!==e.length)return!1;for(let t=0,r=a.length;t<r;t++)if(a[t]!==e[t])return!1;return!0}function yn(a,e){for(let t=0,r=e.length;t<r;t++)a[t]=e[t]}function uc(a,e){let t=Xm[e];t===void 0&&(t=new Int32Array(e),Xm[e]=t);for(let r=0;r!==e;++r)t[r]=a.allocateTextureUnit();return t}function ZE(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function QE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2fv(this.addr,e),yn(t,e)}}function JE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;a.uniform3fv(this.addr,e),yn(t,e)}}function jE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4fv(this.addr,e),yn(t,e)}}function eM(a,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,r))return;Km.set(r),a.uniformMatrix2fv(this.addr,!1,Km),yn(t,r)}}function tM(a,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,r))return;qm.set(r),a.uniformMatrix3fv(this.addr,!1,qm),yn(t,r)}}function nM(a,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,r))return;Ym.set(r),a.uniformMatrix4fv(this.addr,!1,Ym),yn(t,r)}}function iM(a,e){const t=this.cache;e=Number(e),t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function rM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2iv(this.addr,e),yn(t,e)}}function aM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;a.uniform3iv(this.addr,e),yn(t,e)}}function sM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4iv(this.addr,e),yn(t,e)}}function oM(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function lM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2uiv(this.addr,e),yn(t,e)}}function cM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;a.uniform3uiv(this.addr,e),yn(t,e)}}function uM(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4uiv(this.addr,e),yn(t,e)}}function dc(a){return a.version===0&&(a.compareFunction=Dg,a.needsUpdate=!0),a}function dM(a,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o);let l;this.type===a.SAMPLER_2D_SHADOW?l=dc(n0):l=t0,t.setTexture2D(e||l,o)}function fM(a,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||a0,o)}function hM(a,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o);let l;this.type===a.SAMPLER_CUBE_SHADOW?l=dc(i0):l=s0,t.setTextureCube(e||l,o)}function pM(a,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||r0,o)}function mM(a){switch(a){case 5126:return ZE;case 35664:return QE;case 35665:return JE;case 35666:return jE;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return sM;case 5125:return oM;case 36294:return lM;case 36295:return cM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return pM}}function gM(a,e){a.uniform1fv(this.addr,e)}function vM(a,e){const t=ls(e,this.size,2);a.uniform2fv(this.addr,t)}function _M(a,e){const t=ls(e,this.size,3);a.uniform3fv(this.addr,t)}function xM(a,e){const t=ls(e,this.size,4);a.uniform4fv(this.addr,t)}function yM(a,e){const t=ls(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function SM(a,e){const t=ls(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function EM(a,e){const t=ls(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function MM(a,e){a.uniform1iv(this.addr,e)}function wM(a,e){a.uniform2iv(this.addr,e)}function TM(a,e){a.uniform3iv(this.addr,e)}function AM(a,e){a.uniform4iv(this.addr,e)}function RM(a,e){a.uniform1uiv(this.addr,e)}function CM(a,e){a.uniform2uiv(this.addr,e)}function bM(a,e){a.uniform3uiv(this.addr,e)}function NM(a,e){a.uniform4uiv(this.addr,e)}function PM(a,e,t){const r=this.cache,o=e.length,l=uc(t,o);xn(r,l)||(a.uniform1iv(this.addr,l),yn(r,l));let u;this.type===a.SAMPLER_2D_SHADOW?u=dc(n0):u=t0;for(let p=0;p!==o;++p)t.setTexture2D(e[p]||u,l[p])}function LM(a,e,t){const r=this.cache,o=e.length,l=uc(t,o);xn(r,l)||(a.uniform1iv(this.addr,l),yn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||a0,l[u])}function DM(a,e,t){const r=this.cache,o=e.length,l=uc(t,o);xn(r,l)||(a.uniform1iv(this.addr,l),yn(r,l));let u;this.type===a.SAMPLER_CUBE_SHADOW?u=dc(i0):u=s0;for(let p=0;p!==o;++p)t.setTextureCube(e[p]||u,l[p])}function IM(a,e,t){const r=this.cache,o=e.length,l=uc(t,o);xn(r,l)||(a.uniform1iv(this.addr,l),yn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||r0,l[u])}function UM(a){switch(a){case 5126:return gM;case 35664:return vM;case 35665:return _M;case 35666:return xM;case 35674:return yM;case 35675:return SM;case 35676:return EM;case 5124:case 35670:return MM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return RM;case 36294:return CM;case 36295:return bM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return IM}}class FM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}}class OM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UM(t.type)}}class kM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const p=o[l];p.setValue(e,t[p.id],r)}}}const xd=/(\w+)(\])?(\[|\.)?/g;function $m(a,e){a.seq.push(e),a.map[e.id]=e}function BM(a,e,t){const r=a.name,o=r.length;for(xd.lastIndex=0;;){const l=xd.exec(r),u=xd.lastIndex;let p=l[1];const f=l[2]==="]",g=l[3];if(f&&(p=p|0),g===void 0||g==="["&&u+2===o){$m(t,g===void 0?new FM(p,a,e):new OM(p,a,e));break}else{let M=t.map[p];M===void 0&&(M=new kM(p),$m(t,M)),t=M}}}class jl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const p=e.getActiveUniform(t,u),f=e.getUniformLocation(t,p.name);BM(p,f,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const p=t[l],f=r[p.id];f.needsUpdate!==!1&&p.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Zm(a,e,t){const r=a.createShader(e);return a.shaderSource(r,t),a.compileShader(r),r}const zM=37297;let GM=0;function HM(a,e){const t=a.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const p=u+1;r.push(`${p===e?">":" "} ${p}: ${t[u]}`)}return r.join(`
`)}const Qm=new mt;function VM(a){Ct._getMatrix(Qm,Ct.workingColorSpace,a);const e=`mat3( ${Qm.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(a)){case ac:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Jm(a,e,t){const r=a.getShaderParameter(e,a.COMPILE_STATUS),l=(a.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const p=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+HM(a.getShaderSource(e),p)}else return l}function WM(a,e){const t=VM(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const XM={[vg]:"Linear",[_g]:"Reinhard",[xg]:"Cineon",[gf]:"ACESFilmic",[Sg]:"AgX",[Eg]:"Neutral",[yg]:"Custom"};function YM(a,e){const t=XM[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wl=new oe;function qM(){Ct.getLuminanceCoefficients(Wl);const a=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KM(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function $M(a){const e=[];for(const t in a){const r=a[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function ZM(a,e){const t={},r=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=a.getActiveAttrib(e,o),u=l.name;let p=1;l.type===a.FLOAT_MAT2&&(p=2),l.type===a.FLOAT_MAT3&&(p=3),l.type===a.FLOAT_MAT4&&(p=4),t[u]={type:l.type,location:a.getAttribLocation(e,u),locationSize:p}}return t}function Js(a){return a!==""}function jm(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eg(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QM=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(a){return a.replace(QM,JM)}function JM(a,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return df(t)}const jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(a){return a.replace(jM,e1)}function e1(a,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function ng(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const t1={[Yl]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function n1(a){return t1[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const i1={[ca]:"ENVMAP_MODE_REFRACTION"};function r1(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const a1={[gg]:"ENVMAP_BLENDING_MULTIPLY",[R_]:"ENVMAP_BLENDING_MIX",[C_]:"ENVMAP_BLENDING_ADD"};function s1(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":a1[a.combine]||"ENVMAP_BLENDING_NONE"}function o1(a,e,t,r){const o=a.getContext(),l=t.defines;let u=t.vertexShader,p=t.fragmentShader;const f=n1(t),g=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=r1(t),M=s1(t),x=KM(t),E=$M(l),T=o.createProgram();let C,y,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Js).join(`
`),C.length>0&&(C+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Js).join(`
`),y.length>0&&(y+=`
`)):(C=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),y=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",t.envMap?"#define "+M:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?xt.tonemapping_pars_fragment:"",t.toneMapping!==rr?YM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,WM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),u=df(u),u=jm(u,t),u=eg(u,t),p=df(p),p=jm(p,t),p=eg(p,t),u=tg(u),p=tg(p),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,C=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,y=["#define varying in",t.glslVersion===fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=S+C+u,k=S+y+p,D=Zm(o,o.VERTEX_SHADER,P),I=Zm(o,o.FRAGMENT_SHADER,k);o.attachShader(T,D),o.attachShader(T,I),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function L(U){if(a.debug.checkShaderErrors){const X=o.getProgramInfoLog(T)||"",Q=o.getShaderInfoLog(D)||"",z=o.getShaderInfoLog(I)||"",ne=X.trim(),ie=Q.trim(),de=z.trim();let K=!0,H=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(K=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(o,T,D,I);else{const V=Jm(o,D,"vertex"),q=Jm(o,I,"fragment");It("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+ne+`
`+V+`
`+q)}else ne!==""?dt("WebGLProgram: Program Info Log:",ne):(ie===""||de==="")&&(H=!1);H&&(U.diagnostics={runnable:K,programLog:ne,vertexShader:{log:ie,prefix:C},fragmentShader:{log:de,prefix:y}})}o.deleteShader(D),o.deleteShader(I),_=new jl(o,T),N=ZM(o,T)}let _;this.getUniforms=function(){return _===void 0&&L(this),_};let N;this.getAttributes=function(){return N===void 0&&L(this),N};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=o.getProgramParameter(T,zM)),G},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=GM++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=I,this}let l1=0;class c1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new u1(e),t.set(e,r)),r}}class u1{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}}function d1(a){return a===ua||a===nc||a===ic}function f1(a,e,t,r,o,l){const u=new kg,p=new c1,f=new Set,g=[],v=new Map,M=r.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(_){return f.add(_),_===0?"uv":`uv${_}`}function T(_,N,G,U,X,Q){const z=U.fog,ne=X.geometry,ie=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,de=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=e.get(_.envMap||ie,de),H=x[_.type];let V=r.precision;_.precision!==null&&(V=r.getMaxPrecision(_.precision),V!==_.precision&&dt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));const q=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,F=q!==void 0?q.length:0;let j=0;ne.morphAttributes.position!==void 0&&(j=1),ne.morphAttributes.normal!==void 0&&(j=2),ne.morphAttributes.color!==void 0&&(j=3);let Ce,ee,ge,xe;if(H){const ke=ki[H];Ce=ke.vertexShader,ee=ke.fragmentShader}else{Ce=_.vertexShader,ee=_.fragmentShader;const ke=p.getVertexShaderStage(_),ft=p.getFragmentShaderStage(_);p.update(_,ke,ft),ge=ke.id,xe=ft.id}const Re=a.getRenderTarget(),ve=a.state.buffers.depth.getReversed(),Oe=X.isInstancedMesh===!0,gt=X.isBatchedMesh===!0,Ye=!!_.map,ct=!!_.matcap,Xe=!!K,rt=Xe&&K.isPMREMTexture===!0,Ft=!!_.aoMap,Et=!!_.lightMap,tn=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,zt=!!_.displacementMap,Mt=!!_.emissiveMap,nn=!!_.metalnessMap,un=!!_.roughnessMap,Sn=_.anisotropy>0,Z=_.clearcoat>0,rn=_.diffuseRoughness>0,wt=_.dispersion>0,Ut=_.retroreflectivity>0,we=_.iridescence>0,qt=_.sheen>0,nt=_.transmission>0,te=Sn&&!!_.anisotropyMap,b=Z&&!!_.clearcoatMap,w=Z&&!!_.clearcoatNormalMap,$=Z&&!!_.clearcoatRoughnessMap,_e=rn&&!!_.diffuseRoughnessMap,he=we&&!!_.iridescenceMap,Ne=we&&!!_.iridescenceThicknessMap,Te=qt&&!!_.sheenColorMap,pe=qt&&!!_.sheenRoughnessMap,me=!!_.specularMap,Pe=!!_.specularColorMap,He=!!_.specularIntensityMap,B=nt&&!!_.transmissionMap,fe=nt&&!!_.thicknessMap,Se=!!_.gradientMap,be=!!_.alphaMap,Ue=_.alphaTest>0,Fe=!!_.alphaHash,st=!!_.extensions;let ye=rr;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ye=a.toneMapping);const ht=rt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Ke={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:ee,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:gt,batchingColor:gt&&X._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&X.instanceColor!==null,instancingMorph:Oe&&X.morphTexture!==null,outputColorSpace:Re===null?a.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:ct,envMap:Xe,envMapMode:Xe&&K.mapping,envMapPMREM:rt,envMapMaxLod:rt?ht.length-1:null,envMapSize:rt?ht[0].width:null,aoMap:Ft,lightMap:Et,bumpMap:tn,normalMap:yt,displacementMap:zt,emissiveMap:Mt,normalMapObjectSpace:yt&&_.normalMapType===P_,normalMapTangentSpace:yt&&_.normalMapType===uf,packedNormalMap:yt&&_.normalMapType===uf&&d1(_.normalMap.format),metalnessMap:nn,roughnessMap:un,anisotropy:Sn,anisotropyMap:te,clearcoat:Z,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:rn,diffuseRoughnessMap:_e,dispersion:wt,retroreflection:Ut,iridescence:we,iridescenceMap:he,iridescenceThicknessMap:Ne,sheen:qt,sheenColorMap:Te,sheenRoughnessMap:pe,specularMap:me,specularColorMap:Pe,specularIntensityMap:He,transmission:nt,transmissionMap:B,thicknessMap:fe,gradientMap:Se,opaque:_.transparent===!1&&_.blending===eo&&_.alphaToCoverage===!1,alphaMap:be,alphaTest:Ue,alphaHash:Fe,combine:_.combine,mapUv:Ye&&E(_.map.channel),aoMapUv:Ft&&E(_.aoMap.channel),lightMapUv:Et&&E(_.lightMap.channel),bumpMapUv:tn&&E(_.bumpMap.channel),normalMapUv:yt&&E(_.normalMap.channel),displacementMapUv:zt&&E(_.displacementMap.channel),emissiveMapUv:Mt&&E(_.emissiveMap.channel),metalnessMapUv:nn&&E(_.metalnessMap.channel),roughnessMapUv:un&&E(_.roughnessMap.channel),anisotropyMapUv:te&&E(_.anisotropyMap.channel),clearcoatMapUv:b&&E(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&E(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&E(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&E(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&E(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&E(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&E(_.sheenColorMap.channel),sheenRoughnessMapUv:pe&&E(_.sheenRoughnessMap.channel),specularMapUv:me&&E(_.specularMap.channel),specularColorMapUv:Pe&&E(_.specularColorMap.channel),specularIntensityMapUv:He&&E(_.specularIntensityMap.channel),transmissionMapUv:B&&E(_.transmissionMap.channel),thicknessMapUv:fe&&E(_.thicknessMap.channel),alphaMapUv:be&&E(_.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(yt||Sn),vertexNormals:!!ne.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ne.attributes.uv&&(Ye||be),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||ne.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:M,reversedDepthBuffer:ve,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:ne.attributes.position!==void 0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:j,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(ke=>ke.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:_.dithering,shadowMapEnabled:a.shadowMap.enabled&&G.length>0,shadowMapType:a.shadowMap.type,toneMapping:ye,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&Ct.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:Mt&&_.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ei,flipSided:_.side===Yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ke.vertexUv1s=f.has(1),Ke.vertexUv2s=f.has(2),Ke.vertexUv3s=f.has(3),f.clear(),Ke}function C(_){const N=[];if(_.shaderID?N.push(_.shaderID):(N.push(_.customVertexShaderID),N.push(_.customFragmentShaderID)),_.defines!==void 0)for(const G in _.defines)N.push(G),N.push(_.defines[G]);return _.isRawShaderMaterial===!1&&(y(N,_),S(N,_)),N.push(_.customProgramCacheKey),N.join()}function y(_,N){_.push(N.precision),_.push(N.outputColorSpace),_.push(N.envMapMode),_.push(N.envMapPMREM),_.push(N.envMapMaxLod),_.push(N.envMapSize),_.push(N.mapUv),_.push(N.alphaMapUv),_.push(N.lightMapUv),_.push(N.aoMapUv),_.push(N.bumpMapUv),_.push(N.normalMapUv),_.push(N.displacementMapUv),_.push(N.emissiveMapUv),_.push(N.metalnessMapUv),_.push(N.roughnessMapUv),_.push(N.anisotropyMapUv),_.push(N.clearcoatMapUv),_.push(N.clearcoatNormalMapUv),_.push(N.clearcoatRoughnessMapUv),_.push(N.diffuseRoughnessMapUv),_.push(N.iridescenceMapUv),_.push(N.iridescenceThicknessMapUv),_.push(N.sheenColorMapUv),_.push(N.sheenRoughnessMapUv),_.push(N.specularMapUv),_.push(N.specularColorMapUv),_.push(N.specularIntensityMapUv),_.push(N.transmissionMapUv),_.push(N.thicknessMapUv),_.push(N.combine),_.push(N.fogExp2),_.push(N.sizeAttenuation),_.push(N.morphTargetsCount),_.push(N.numSunLights),_.push(N.numDirLights),_.push(N.numPointLights),_.push(N.numSpotLights),_.push(N.numSpotLightMaps),_.push(N.numHemiLights),_.push(N.numRectAreaLights),_.push(N.numSunLightShadows),_.push(N.numDirLightShadows),_.push(N.numPointLightShadows),_.push(N.numSpotLightShadows),_.push(N.numSpotLightShadowsWithMaps),_.push(N.numLightProbeGrids),_.push(N.shadowMapType),_.push(N.toneMapping),_.push(N.numClippingPlanes),_.push(N.numClipIntersection),_.push(N.depthPacking)}function S(_,N){u.disableAll(),N.instancing&&u.enable(0),N.instancingColor&&u.enable(1),N.instancingMorph&&u.enable(2),N.matcap&&u.enable(3),N.envMap&&u.enable(4),N.normalMapObjectSpace&&u.enable(5),N.normalMapTangentSpace&&u.enable(6),N.clearcoat&&u.enable(7),N.iridescence&&u.enable(8),N.alphaTest&&u.enable(9),N.vertexColors&&u.enable(10),N.vertexAlphas&&u.enable(11),N.vertexUv1s&&u.enable(12),N.vertexUv2s&&u.enable(13),N.vertexUv3s&&u.enable(14),N.vertexTangents&&u.enable(15),N.anisotropy&&u.enable(16),N.alphaHash&&u.enable(17),N.batching&&u.enable(18),N.dispersion&&u.enable(19),N.retroreflection&&u.enable(24),N.diffuseRoughness&&u.enable(25),N.batchingColor&&u.enable(20),N.gradientMap&&u.enable(21),N.packedNormalMap&&u.enable(22),N.vertexNormals&&u.enable(23),_.push(u.mask),u.disableAll(),N.fog&&u.enable(0),N.useFog&&u.enable(1),N.flatShading&&u.enable(2),N.logarithmicDepthBuffer&&u.enable(3),N.reversedDepthBuffer&&u.enable(4),N.skinning&&u.enable(5),N.morphTargets&&u.enable(6),N.morphNormals&&u.enable(7),N.morphColors&&u.enable(8),N.premultipliedAlpha&&u.enable(9),N.shadowMapEnabled&&u.enable(10),N.doubleSided&&u.enable(11),N.flipSided&&u.enable(12),N.useDepthPacking&&u.enable(13),N.dithering&&u.enable(14),N.transmission&&u.enable(15),N.sheen&&u.enable(16),N.opaque&&u.enable(17),N.pointsUvs&&u.enable(18),N.decodeVideoTexture&&u.enable(19),N.decodeVideoTextureEmissive&&u.enable(20),N.alphaToCoverage&&u.enable(21),N.numLightProbeGrids>0&&u.enable(22),N.hasPositionAttribute&&u.enable(23),_.push(u.mask)}function P(_){const N=x[_.type];let G;if(N){const U=ki[N];G=Px.clone(U.uniforms)}else G=_.uniforms;return G}function k(_,N){let G=v.get(N);return G!==void 0?++G.usedTimes:(G=new o1(a,N,_,o),g.push(G),v.set(N,G)),G}function D(_){if(--_.usedTimes===0){const N=g.indexOf(_);g[N]=g[g.length-1],g.pop(),v.delete(_.cacheKey),_.destroy()}}function I(_){p.remove(_)}function L(){p.dispose()}return{getParameters:T,getProgramCacheKey:C,getUniforms:P,acquireProgram:k,releaseProgram:D,releaseShaderCache:I,programs:g,dispose:L}}function h1(){let a=new WeakMap;function e(u){return a.has(u)}function t(u){let p=a.get(u);return p===void 0&&(p={},a.set(u,p)),p}function r(u){a.delete(u)}function o(u,p,f){a.get(u)[p]=f}function l(){a=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function p1(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function ig(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function rg(){const a=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(x){let E=0;return x.isInstancedMesh&&(E+=2),x.isSkinnedMesh&&(E+=1),E}function p(x,E,T,C,y,S){let P=a[e];return P===void 0?(P={id:x.id,object:x,geometry:E,material:T,materialVariant:u(x),groupOrder:C,renderOrder:x.renderOrder,z:y,group:S},a[e]=P):(P.id=x.id,P.object=x,P.geometry=E,P.material=T,P.materialVariant=u(x),P.groupOrder=C,P.renderOrder=x.renderOrder,P.z=y,P.group=S),e++,P}function f(x,E,T,C,y,S,P){P.reversedDepth===!0&&(y=-y);const k=p(x,E,T,C,y,S);T.transmission>0?r.push(k):T.transparent===!0?o.push(k):t.push(k)}function g(x,E,T,C,y,S){const P=p(x,E,T,C,y,S);T.transmission>0?r.unshift(P):T.transparent===!0?o.unshift(P):t.unshift(P)}function v(x,E){t.length>1&&t.sort(x||p1),r.length>1&&r.sort(E||ig),o.length>1&&o.sort(E||ig)}function M(){for(let x=e,E=a.length;x<E;x++){const T=a[x];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:f,unshift:g,finish:M,sort:v}}function m1(){let a=new WeakMap;function e(r,o){const l=a.get(r);let u;return l===void 0?(u=new rg,a.set(r,[u])):o>=l.length?(u=new rg,l.push(u)):u=l[o],u}function t(){a=new WeakMap}return{get:e,dispose:t}}function g1(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new At};break;case"SpotLight":t={position:new oe,direction:new oe,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return a[e.id]=t,t}}}function v1(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let _1=0;function x1(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function y1(a){const e=new g1,t=v1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new oe,l=new en,u=new en;function p(g){let v=0,M=0,x=0,E=0,T=0,C=0,y=0,S=0,P=0,k=0,D=0,I=0,L=0,_=0,N=0,G=0;g.sort(x1);for(let X=0,Q=g.length;X<Q;X++){const z=g[X],ne=z.color,ie=z.intensity,de=z.distance;let K=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ua?K=z.shadow.map.texture:K=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)v+=ne.r*ie,M+=ne.g*ie,x+=ne.b*ie;else if(z.isSunLight){const H=e.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const V=z.shadow,q=t.get(z);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),r.sunShadow[T]=q,r.sunShadowMap[T]=K;const F=V.getViewportCount();for(let j=0;j<F;j++)r.sunShadowMatrix[C+j]=V.getMatrix(j),r.sunShadowCascade[C+j]=V._cascadeData[j];C+=F,T++}r.sun[E]=H,E++}else if(z.isDirectionalLight){const H=e.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const V=z.shadow,q=t.get(z);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,r.directionalShadow[y]=q,r.directionalShadowMap[y]=K,r.directionalShadowMatrix[y]=z.shadow.matrix,I++}r.directional[y]=H,y++}else if(z.isSpotLight){const H=e.get(z);H.position.setFromMatrixPosition(z.matrixWorld),H.color.copy(ne).multiplyScalar(ie),H.distance=de,H.coneCos=Math.cos(z.angle),H.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),H.decay=z.decay,r.spot[P]=H;const V=z.shadow;if(z.map&&(r.spotLightMap[N]=z.map,N++,V.updateMatrices(z),z.castShadow&&G++),r.spotLightMatrix[P]=V.matrix,z.castShadow){const q=t.get(z);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,r.spotShadow[P]=q,r.spotShadowMap[P]=K,_++}P++}else if(z.isRectAreaLight){const H=e.get(z);H.color.copy(ne).multiplyScalar(ie),H.halfWidth.set(z.width*.5,0,0),H.halfHeight.set(0,z.height*.5,0),r.rectArea[k]=H,k++}else if(z.isPointLight){const H=e.get(z);if(H.color.copy(z.color).multiplyScalar(z.intensity),H.distance=z.distance,H.decay=z.decay,z.castShadow){const V=z.shadow,q=t.get(z);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,r.pointShadow[S]=q,r.pointShadowMap[S]=K,r.pointShadowMatrix[S]=z.shadow.matrix,L++}r.point[S]=H,S++}else if(z.isHemisphereLight){const H=e.get(z);H.skyColor.copy(z.color).multiplyScalar(ie),H.groundColor.copy(z.groundColor).multiplyScalar(ie),r.hemi[D]=H,D++}}k>0&&(a.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=M,r.ambient[2]=x;const U=r.hash;(U.sunLength!==E||U.directionalLength!==y||U.pointLength!==S||U.spotLength!==P||U.rectAreaLength!==k||U.hemiLength!==D||U.numSunShadows!==T||U.numDirectionalShadows!==I||U.numPointShadows!==L||U.numSpotShadows!==_||U.numSpotMaps!==N)&&(r.sun.length=E,r.directional.length=y,r.spot.length=P,r.rectArea.length=k,r.point.length=S,r.hemi.length=D,r.sunShadow.length=T,r.sunShadowMap.length=T,r.sunShadowMatrix.length=C,r.sunShadowCascade.length=C,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.directionalShadowMatrix.length=I,r.pointShadow.length=L,r.pointShadowMap.length=L,r.pointShadowMatrix.length=L,r.spotShadow.length=_,r.spotShadowMap.length=_,r.spotLightMatrix.length=_+N-G,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=G,U.sunLength=E,U.directionalLength=y,U.pointLength=S,U.spotLength=P,U.rectAreaLength=k,U.hemiLength=D,U.numSunShadows=T,U.numDirectionalShadows=I,U.numPointShadows=L,U.numSpotShadows=_,U.numSpotMaps=N,r.version=_1++)}function f(g,v){let M=0,x=0,E=0,T=0,C=0,y=0;const S=v.matrixWorldInverse;for(let P=0,k=g.length;P<k;P++){const D=g[P];if(D.isSunLight){const I=r.sun[M];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(S),M++}else if(D.isDirectionalLight){const I=r.directional[x];I.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(S),x++}else if(D.isSpotLight){const I=r.spot[T];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(S),I.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(S),T++}else if(D.isRectAreaLight){const I=r.rectArea[C];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(S),u.identity(),l.copy(D.matrixWorld),l.premultiply(S),u.extractRotation(l),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),I.halfWidth.applyMatrix4(u),I.halfHeight.applyMatrix4(u),C++}else if(D.isPointLight){const I=r.point[E];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(S),E++}else if(D.isHemisphereLight){const I=r.hemi[y];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(S),y++}}}return{setup:p,setupView:f,state:r}}function ag(a){const e=new y1(a),t=[],r=[],o=[];function l(M){v.camera=M,t.length=0,r.length=0,o.length=0}function u(M){M.isLightProbeGrid?o.push(M):t.push(M)}function p(M){r.push(M)}function f(){e.setup(t),o.sort((M,x)=>M.priority-x.priority||M.id-x.id)}function g(M){e.setupView(t,M)}const v={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:f,setupLightsView:g,pushLight:u,pushShadow:p}}function S1(a){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let p;return u===void 0?(p=new ag(a),e.set(o,[p])):l>=u.length?(p=new ag(a),u.push(p)):p=u[l],p}function r(){e=new WeakMap}return{get:t,dispose:r}}const E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`,w1=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],T1=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],sg=new en,Ks=new oe,yd=new oe;function A1(a,e,t){let r=new uo;const o=new We,l=new We,u=new Yt,p=new Ux,f=new Fx,g={},v=t.maxTextureSize,M={[la]:Yn,[Yn]:la,[ei]:ei},x=new da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:E1,fragmentShader:M1}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const T=new ui;T.setAttribute("position",new sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new pt(T,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let S=this.type;this.render=function(L,_,N){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;this.type===hg&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yl);const G=a.getRenderTarget(),U=a.getActiveCubeFace(),X=a.getActiveMipmapLevel(),Q=a.state;Q.setBlending(Ja),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const z=S!==this.type;z&&_.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(ie=>ie.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,ie=L.length;ne<ie;ne++){const de=L[ne],K=de.shadow;if(K===void 0){dt("WebGLShadowMap:",de,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;o.copy(K.mapSize);const H=K.getFrameExtents();o.multiply(H),l.copy(K.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/H.x),o.x=l.x*H.x,K.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/H.y),o.y=l.y*H.y,K.mapSize.y=l.y));const V=a.state.buffers.depth.getReversed();if(K.camera._reversedDepth=V,K.map===null||z===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===$s){if(de.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new zi(o.x,o.y,{format:ua,type:Hi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),K.map.texture.name=de.name+".shadowMap",K.map.depthTexture=new ns(o.x,o.y,wi),K.map.depthTexture.name=de.name+".shadowMapDepth",K.map.depthTexture.format=sr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ln,K.map.depthTexture.magFilter=ln}else de.isPointLight?(K.map=new Pf(o.x),K.map.depthTexture=new Wg(o.x,Gi)):(K.map=new zi(o.x,o.y),K.map.depthTexture=new ns(o.x,o.y,Gi)),K.map.depthTexture.name=de.name+".shadowMap",K.map.depthTexture.format=sr,this.type===Yl?(K.map.depthTexture.compareFunction=V?Lg:Pg,K.map.depthTexture.minFilter=Xn,K.map.depthTexture.magFilter=Xn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ln,K.map.depthTexture.magFilter=ln);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==o.x||K.map.height!==o.y)&&K.map.setSize(o.x,o.y);const q=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();de.isPointLight!==!0&&K.updateMatrices(de,N);const F=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:N.layers;for(let j=0;j<q;j++){const Ce=K.getCamera(j);if(de.isPointLight){const ee=K.camera,ge=K.matrix,xe=de.distance||ee.far;xe!==ee.far&&(ee.far=xe,ee.updateProjectionMatrix()),Ks.setFromMatrixPosition(de.matrixWorld),ee.position.copy(Ks),yd.copy(ee.position),yd.add(w1[j]),ee.up.copy(T1[j]),ee.lookAt(yd),ee.updateMatrixWorld(),ge.makeTranslation(-Ks.x,-Ks.y,-Ks.z),sg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),K._frustum.setFromProjectionMatrix(sg,ee.coordinateSystem,ee.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)a.setRenderTarget(K.map,j),a.clear();else{j===0&&(a.setRenderTarget(K.map),a.clear());const ee=K.getViewport(j);u.set(l.x*ee.x,l.y*ee.y,l.x*ee.z,l.y*ee.w),Q.viewport(u)}r=K.getFrustum(j),D(_,N,Ce,de,F,this.type)}K.isPointLightShadow!==!0&&this.type===$s&&P(K,N),K.needsUpdate=!1}S=this.type,y.needsUpdate=!1,a.setRenderTarget(G,U,X)};function P(L,_){const N=e.update(C);x.defines.VSM_SAMPLES!==L.blurSamples&&(x.defines.VSM_SAMPLES=L.blurSamples,E.defines.VSM_SAMPLES=L.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),L.mapPass===null?L.mapPass=new zi(o.x,o.y,{format:ua,type:Hi}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),x.uniforms.shadow_pass.value=L.map.depthTexture,x.uniforms.resolution.value.set(L.map.width,L.map.height),x.uniforms.radius.value=L.radius,a.setRenderTarget(L.mapPass),a.clear(),a.renderBufferDirect(_,null,N,x,C,null),E.uniforms.shadow_pass.value=L.mapPass.texture,E.uniforms.resolution.value.set(L.map.width,L.map.height),E.uniforms.radius.value=L.radius,a.setRenderTarget(L.map),a.clear(),a.renderBufferDirect(_,null,N,E,C,null)}function k(L,_,N,G){let U=null;const X=N.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(X!==void 0)U=X;else if(U=N.isPointLight===!0?f:p,a.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const Q=U.uuid,z=_.uuid;let ne=g[Q];ne===void 0&&(ne={},g[Q]=ne);let ie=ne[z];ie===void 0&&(ie=U.clone(),ne[z]=ie,_.addEventListener("dispose",I)),U=ie}if(U.visible=_.visible,U.wireframe=_.wireframe,G===$s?U.side=_.shadowSide!==null?_.shadowSide:_.side:U.side=_.shadowSide!==null?_.shadowSide:M[_.side],U.alphaMap=_.alphaMap,U.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,U.map=_.map,U.clipShadows=_.clipShadows,U.clippingPlanes=_.clippingPlanes,U.clipIntersection=_.clipIntersection,U.displacementMap=_.displacementMap,U.displacementScale=_.displacementScale,U.displacementBias=_.displacementBias,U.wireframeLinewidth=_.wireframeLinewidth,U.linewidth=_.linewidth,N.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const Q=a.properties.get(U);Q.light=N}return U}function D(L,_,N,G,U,X){if(L.visible===!1)return;if(L.layers.test(U)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&X===$s)&&(!L.frustumCulled||L.intersectsFrustum(r))){L.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,L.matrixWorld);const ne=e.update(L),ie=L.material;if(Array.isArray(ie)){const de=ne.groups;for(let K=0,H=de.length;K<H;K++){const V=de[K],q=ie[V.materialIndex];if(q&&q.visible){const F=k(L,q,G,X);L.onBeforeShadow(a,L,_,N,ne,F,V),a.renderBufferDirect(N,null,ne,F,L,V),L.onAfterShadow(a,L,_,N,ne,F,V)}}}else if(ie.visible){const de=k(L,ie,G,X);L.onBeforeShadow(a,L,_,N,ne,de,null),a.renderBufferDirect(N,null,ne,de,L,null),L.onAfterShadow(a,L,_,N,ne,de,null)}}const z=L.children;for(let ne=0,ie=z.length;ne<ie;ne++)D(z[ne],_,N,G,U,X)}function I(L){L.target.removeEventListener("dispose",I);for(const N in g){const G=g[N],U=L.target.uuid;U in G&&(G[U].dispose(),delete G[U])}}}function R1(a,e){function t(){let B=!1;const fe=new Yt;let Se=null;const be=new Yt(0,0,0,0);return{setMask:function(Ue){Se!==Ue&&!B&&(a.colorMask(Ue,Ue,Ue,Ue),Se=Ue)},setLocked:function(Ue){B=Ue},setClear:function(Ue,Fe,st,ye,ht){ht===!0&&(Ue*=ye,Fe*=ye,st*=ye),fe.set(Ue,Fe,st,ye),be.equals(fe)===!1&&(a.clearColor(Ue,Fe,st,ye),be.copy(fe))},reset:function(){B=!1,Se=null,be.set(-1,0,0,0)}}}function r(){let B=!1,fe=!1,Se=null,be=null,Ue=null;return{setReversed:function(Fe){if(fe!==Fe){const st=e.get("EXT_clip_control");Fe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),fe=Fe;const ye=Ue;Ue=null,this.setClear(ye)}},getReversed:function(){return fe},setTest:function(Fe){Fe?ve(a.DEPTH_TEST):Oe(a.DEPTH_TEST)},setMask:function(Fe){Se!==Fe&&!B&&(a.depthMask(Fe),Se=Fe)},setFunc:function(Fe){if(fe&&(Fe=H_[Fe]),be!==Fe){switch(Fe){case Td:a.depthFunc(a.NEVER);break;case Ad:a.depthFunc(a.ALWAYS);break;case Rd:a.depthFunc(a.LESS);break;case so:a.depthFunc(a.LEQUAL);break;case Cd:a.depthFunc(a.EQUAL);break;case bd:a.depthFunc(a.GEQUAL);break;case Nd:a.depthFunc(a.GREATER);break;case Pd:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}be=Fe}},setLocked:function(Fe){B=Fe},setClear:function(Fe){Ue!==Fe&&(Ue=Fe,fe&&(Fe=1-Fe),a.clearDepth(Fe))},reset:function(){B=!1,Se=null,be=null,Ue=null,fe=!1}}}function o(){let B=!1,fe=null,Se=null,be=null,Ue=null,Fe=null,st=null,ye=null,ht=null;return{setTest:function(Ke){B||(Ke?ve(a.STENCIL_TEST):Oe(a.STENCIL_TEST))},setMask:function(Ke){fe!==Ke&&!B&&(a.stencilMask(Ke),fe=Ke)},setFunc:function(Ke,ke,ft){(Se!==Ke||be!==ke||Ue!==ft)&&(a.stencilFunc(Ke,ke,ft),Se=Ke,be=ke,Ue=ft)},setOp:function(Ke,ke,ft){(Fe!==Ke||st!==ke||ye!==ft)&&(a.stencilOp(Ke,ke,ft),Fe=Ke,st=ke,ye=ft)},setLocked:function(Ke){B=Ke},setClear:function(Ke){ht!==Ke&&(a.clearStencil(Ke),ht=Ke)},reset:function(){B=!1,fe=null,Se=null,be=null,Ue=null,Fe=null,st=null,ye=null,ht=null}}}const l=new t,u=new r,p=new o;let f={};const g=new WeakMap;let v={},M={},x={},E=new WeakMap,T=[],C=null,y=!1,S=null,P=null,k=null,D=null,I=null,L=null,_=null,N=new At(0,0,0),G=0,U=!1,X=null,Q=null,z=null,ne=null,ie=null;const de=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,H=0;const V=a.getParameter(a.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),K=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),K=H>=2);let q=null,F={};const j=a.getParameter(a.SCISSOR_BOX),Ce=a.getParameter(a.VIEWPORT),ee=new Yt().fromArray(j),ge=new Yt().fromArray(Ce);function xe(B,fe,Se,be){const Ue=new Uint8Array(4),Fe=a.createTexture();a.bindTexture(B,Fe),a.texParameteri(B,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(B,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let st=0;st<Se;st++)B===a.TEXTURE_3D||B===a.TEXTURE_2D_ARRAY?a.texImage3D(fe,0,a.RGBA,1,1,be,0,a.RGBA,a.UNSIGNED_BYTE,Ue):a.texImage2D(fe+st,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Ue);return Fe}const Re={};Re[a.TEXTURE_2D]=xe(a.TEXTURE_2D,a.TEXTURE_2D,1),Re[a.TEXTURE_CUBE_MAP]=xe(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[a.TEXTURE_2D_ARRAY]=xe(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Re[a.TEXTURE_3D]=xe(a.TEXTURE_3D,a.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),p.setClear(0),ve(a.DEPTH_TEST),u.setFunc(so),yt(!1),zt(om),ve(a.CULL_FACE),Et(Ja);function ve(B){v[B]!==!0&&(a.enable(B),v[B]=!0)}function Oe(B){v[B]!==!1&&(a.disable(B),v[B]=!1)}function gt(B,fe){return B===a.FRAMEBUFFER?x[a.DRAW_FRAMEBUFFER]===fe&&x[a.READ_FRAMEBUFFER]===fe?!1:(a.bindFramebuffer(a.FRAMEBUFFER,fe),x[a.DRAW_FRAMEBUFFER]=fe,x[a.READ_FRAMEBUFFER]=fe,!0):x[B]===fe?!1:(a.bindFramebuffer(B,fe),x[B]=fe,!0)}function Ye(B){return B===a.FRAMEBUFFER&&(B=a.DRAW_FRAMEBUFFER),x[B]||null}function ct(B,fe){let Se=T,be=!1;if(B){Se=E.get(fe),Se===void 0&&(Se=[],E.set(fe,Se));const Ue=B.textures;if(Se.length!==Ue.length||Se[0]!==a.COLOR_ATTACHMENT0){for(let Fe=0,st=Ue.length;Fe<st;Fe++)Se[Fe]=a.COLOR_ATTACHMENT0+Fe;Se.length=Ue.length,be=!0}}else Se[0]!==a.BACK&&(Se[0]=a.BACK,be=!0);be&&a.drawBuffers(Se)}function Xe(B){return C!==B?(a.useProgram(B),C=B,!0):!1}const rt={[Za]:a.FUNC_ADD,[u_]:a.FUNC_SUBTRACT,[d_]:a.FUNC_REVERSE_SUBTRACT};rt[f_]=a.MIN,rt[h_]=a.MAX;const Ft={[p_]:a.ZERO,[m_]:a.ONE,[g_]:a.SRC_COLOR,[pg]:a.SRC_ALPHA,[E_]:a.SRC_ALPHA_SATURATE,[y_]:a.DST_COLOR,[__]:a.DST_ALPHA,[v_]:a.ONE_MINUS_SRC_COLOR,[mg]:a.ONE_MINUS_SRC_ALPHA,[S_]:a.ONE_MINUS_DST_COLOR,[x_]:a.ONE_MINUS_DST_ALPHA,[M_]:a.CONSTANT_COLOR,[w_]:a.ONE_MINUS_CONSTANT_COLOR,[T_]:a.CONSTANT_ALPHA,[A_]:a.ONE_MINUS_CONSTANT_ALPHA};function Et(B,fe,Se,be,Ue,Fe,st,ye,ht,Ke){if(B===Ja){y===!0&&(Oe(a.BLEND),y=!1);return}if(y===!1&&(ve(a.BLEND),y=!0),B!==c_){if(B!==S||Ke!==U){if((P!==Za||I!==Za)&&(a.blendEquation(a.FUNC_ADD),P=Za,I=Za),Ke)switch(B){case eo:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case lm:a.blendFunc(a.ONE,a.ONE);break;case cm:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case um:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:It("WebGLState: Invalid blending: ",B);break}else switch(B){case eo:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case lm:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case cm:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case um:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",B);break}k=null,D=null,L=null,_=null,N.set(0,0,0),G=0,S=B,U=Ke}return}Ue=Ue||fe,Fe=Fe||Se,st=st||be,(fe!==P||Ue!==I)&&(a.blendEquationSeparate(rt[fe],rt[Ue]),P=fe,I=Ue),(Se!==k||be!==D||Fe!==L||st!==_)&&(a.blendFuncSeparate(Ft[Se],Ft[be],Ft[Fe],Ft[st]),k=Se,D=be,L=Fe,_=st),(ye.equals(N)===!1||ht!==G)&&(a.blendColor(ye.r,ye.g,ye.b,ht),N.copy(ye),G=ht),S=B,U=!1}function tn(B,fe){B.side===ei?Oe(a.CULL_FACE):ve(a.CULL_FACE);let Se=B.side===Yn;fe&&(Se=!Se),yt(Se),B.blending===eo&&B.transparent===!1?Et(Ja):Et(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const be=B.stencilWrite;p.setTest(be),be&&(p.setMask(B.stencilWriteMask),p.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),p.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),nn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ve(a.SAMPLE_ALPHA_TO_COVERAGE):Oe(a.SAMPLE_ALPHA_TO_COVERAGE)}function yt(B){X!==B&&(B?a.frontFace(a.CW):a.frontFace(a.CCW),X=B)}function zt(B){B!==o_?(ve(a.CULL_FACE),B!==Q&&(B===om?a.cullFace(a.BACK):B===l_?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Oe(a.CULL_FACE),Q=B}function Mt(B){B!==z&&(K&&a.lineWidth(B),z=B)}function nn(B,fe,Se){B?(ve(a.POLYGON_OFFSET_FILL),(ne!==fe||ie!==Se)&&(ne=fe,ie=Se,u.getReversed()&&(fe=-fe,Se=-Se),a.polygonOffset(fe,Se))):Oe(a.POLYGON_OFFSET_FILL)}function un(B){B?ve(a.SCISSOR_TEST):Oe(a.SCISSOR_TEST)}function Sn(B){B===void 0&&(B=a.TEXTURE0+de-1),q!==B&&(a.activeTexture(B),q=B)}function Z(B,fe,Se){Se===void 0&&(q===null?Se=a.TEXTURE0+de-1:Se=q);let be=F[Se];be===void 0&&(be={type:void 0,texture:void 0},F[Se]=be),(be.type!==B||be.texture!==fe)&&(q!==Se&&(a.activeTexture(Se),q=Se),a.bindTexture(B,fe||Re[B]),be.type=B,be.texture=fe)}function rn(){const B=F[q];B!==void 0&&B.type!==void 0&&(a.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function wt(){try{a.compressedTexImage2D(...arguments)}catch(B){It("WebGLState:",B)}}function Ut(){try{a.compressedTexImage3D(...arguments)}catch(B){It("WebGLState:",B)}}function we(){try{a.texSubImage2D(...arguments)}catch(B){It("WebGLState:",B)}}function qt(){try{a.texSubImage3D(...arguments)}catch(B){It("WebGLState:",B)}}function nt(){try{a.compressedTexSubImage2D(...arguments)}catch(B){It("WebGLState:",B)}}function te(){try{a.compressedTexSubImage3D(...arguments)}catch(B){It("WebGLState:",B)}}function b(){try{a.texStorage2D(...arguments)}catch(B){It("WebGLState:",B)}}function w(){try{a.texStorage3D(...arguments)}catch(B){It("WebGLState:",B)}}function $(){try{a.texImage2D(...arguments)}catch(B){It("WebGLState:",B)}}function _e(){try{a.texImage3D(...arguments)}catch(B){It("WebGLState:",B)}}function he(B){return M[B]!==void 0?M[B]:a.getParameter(B)}function Ne(B,fe){M[B]!==fe&&(a.pixelStorei(B,fe),M[B]=fe)}function Te(B){ee.equals(B)===!1&&(a.scissor(B.x,B.y,B.z,B.w),ee.copy(B))}function pe(B){ge.equals(B)===!1&&(a.viewport(B.x,B.y,B.z,B.w),ge.copy(B))}function me(B,fe){let Se=g.get(fe);Se===void 0&&(Se=new WeakMap,g.set(fe,Se));let be=Se.get(B);be===void 0&&(be=a.getUniformBlockIndex(fe,B.name),a.uniformBlockBinding(fe,be,be),Se.set(B,be))}function Pe(B,fe,Se){const Ue=g.get(fe).get(B);f[Ue]!==Se&&(a.bindBufferBase(a.UNIFORM_BUFFER,Ue,Se),f[Ue]=Se)}function He(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),u.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),v={},M={},q=null,F={},x={},f={},E=new WeakMap,T=[],C=null,y=!1,S=null,P=null,k=null,D=null,I=null,L=null,_=null,N=new At(0,0,0),G=0,U=!1,X=null,Q=null,z=null,ne=null,ie=null,ee.set(0,0,a.canvas.width,a.canvas.height),ge.set(0,0,a.canvas.width,a.canvas.height),l.reset(),u.reset(),p.reset()}return{buffers:{color:l,depth:u,stencil:p},enable:ve,disable:Oe,bindFramebuffer:gt,getBoundFramebuffer:Ye,drawBuffers:ct,useProgram:Xe,setBlending:Et,setMaterial:tn,setFlipSided:yt,setCullFace:zt,setLineWidth:Mt,setPolygonOffset:nn,setScissorTest:un,activeTexture:Sn,bindTexture:Z,unbindTexture:rn,compressedTexImage2D:wt,compressedTexImage3D:Ut,texImage2D:$,texImage3D:_e,pixelStorei:Ne,getParameter:he,updateUBOMapping:me,uniformBlockBinding:Pe,texStorage2D:b,texStorage3D:w,texSubImage2D:we,texSubImage3D:qt,compressedTexSubImage2D:nt,compressedTexSubImage3D:te,scissor:Te,viewport:pe,reset:He}}function C1(a,e,t,r,o,l,u){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new We,v=new WeakMap,M=new Set;let x;const E=new WeakMap,T=new Set,C=new FinalizationRegistry(b=>T.delete(b));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(b,w){return y?new OffscreenCanvas(b,w):sc("canvas")}function P(b,w,$){let _e=1;const he=te(b);if((he.width>$||he.height>$)&&(_e=$/Math.max(he.width,he.height)),_e<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Ne=Math.floor(_e*he.width),Te=Math.floor(_e*he.height);x===void 0&&(x=S(Ne,Te));const pe=w?S(Ne,Te):x;return pe.width=Ne,pe.height=Te,pe.getContext("2d").drawImage(b,0,0,Ne,Te),dt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ne+"x"+Te+")."),pe}else return"data"in b&&dt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),b;return b}function k(b){return b.type===wi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function D(b){a.generateMipmap(b)}function I(b){return b.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?a.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function L(b,w,$,_e,he,Ne=!1){if(b!==null){if(a[b]!==void 0)return a[b];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Te;_e&&(Te=e.get("EXT_texture_norm16"),Te||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=w;if(w===a.RED&&($===a.FLOAT&&(pe=a.R32F),$===a.HALF_FLOAT&&(pe=a.R16F),$===a.UNSIGNED_BYTE&&(pe=a.R8),$===a.UNSIGNED_SHORT&&Te&&(pe=Te.R16_EXT),$===a.SHORT&&Te&&(pe=Te.R16_SNORM_EXT)),w===a.RED_INTEGER&&($===a.UNSIGNED_BYTE&&(pe=a.R8UI),$===a.UNSIGNED_SHORT&&(pe=a.R16UI),$===a.UNSIGNED_INT&&(pe=a.R32UI),$===a.BYTE&&(pe=a.R8I),$===a.SHORT&&(pe=a.R16I),$===a.INT&&(pe=a.R32I)),w===a.RG&&($===a.FLOAT&&(pe=a.RG32F),$===a.HALF_FLOAT&&(pe=a.RG16F),$===a.UNSIGNED_BYTE&&(pe=a.RG8),$===a.UNSIGNED_SHORT&&Te&&(pe=Te.RG16_EXT),$===a.SHORT&&Te&&(pe=Te.RG16_SNORM_EXT)),w===a.RG_INTEGER&&($===a.UNSIGNED_BYTE&&(pe=a.RG8UI),$===a.UNSIGNED_SHORT&&(pe=a.RG16UI),$===a.UNSIGNED_INT&&(pe=a.RG32UI),$===a.BYTE&&(pe=a.RG8I),$===a.SHORT&&(pe=a.RG16I),$===a.INT&&(pe=a.RG32I)),w===a.RGB_INTEGER&&($===a.UNSIGNED_BYTE&&(pe=a.RGB8UI),$===a.UNSIGNED_SHORT&&(pe=a.RGB16UI),$===a.UNSIGNED_INT&&(pe=a.RGB32UI),$===a.BYTE&&(pe=a.RGB8I),$===a.SHORT&&(pe=a.RGB16I),$===a.INT&&(pe=a.RGB32I)),w===a.RGBA_INTEGER&&($===a.UNSIGNED_BYTE&&(pe=a.RGBA8UI),$===a.UNSIGNED_SHORT&&(pe=a.RGBA16UI),$===a.UNSIGNED_INT&&(pe=a.RGBA32UI),$===a.BYTE&&(pe=a.RGBA8I),$===a.SHORT&&(pe=a.RGBA16I),$===a.INT&&(pe=a.RGBA32I)),w===a.RGB&&($===a.UNSIGNED_SHORT&&Te&&(pe=Te.RGB16_EXT),$===a.SHORT&&Te&&(pe=Te.RGB16_SNORM_EXT),$===a.UNSIGNED_INT_5_9_9_9_REV&&(pe=a.RGB9_E5),$===a.UNSIGNED_INT_10F_11F_11F_REV&&(pe=a.R11F_G11F_B10F)),w===a.RGBA){const me=Ne?ac:Ct.getTransfer(he);$===a.FLOAT&&(pe=a.RGBA32F),$===a.HALF_FLOAT&&(pe=a.RGBA16F),$===a.UNSIGNED_BYTE&&(pe=me===kt?a.SRGB8_ALPHA8:a.RGBA8),$===a.UNSIGNED_SHORT&&Te&&(pe=Te.RGBA16_EXT),$===a.SHORT&&Te&&(pe=Te.RGBA16_SNORM_EXT),$===a.UNSIGNED_SHORT_4_4_4_4&&(pe=a.RGBA4),$===a.UNSIGNED_SHORT_5_5_5_1&&(pe=a.RGB5_A1)}return(pe===a.R16F||pe===a.R32F||pe===a.RG16F||pe===a.RG32F||pe===a.RGBA16F||pe===a.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function _(b,w){let $;return b?w===null||w===Gi||w===ts?$=a.DEPTH24_STENCIL8:w===wi?$=a.DEPTH32F_STENCIL8:w===oo&&($=a.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===ts?$=a.DEPTH_COMPONENT24:w===wi?$=a.DEPTH_COMPONENT32F:w===oo&&($=a.DEPTH_COMPONENT16),$}function N(b,w){return k(b)===!0||b.isFramebufferTexture&&b.minFilter!==ln&&b.minFilter!==Xn?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function G(b){const w=new WeakRef(b);r.get(b).__ref=w,T.add(w),C.register(b,w,w)}function U(b){const w=r.get(b).__ref;w!==void 0&&(T.delete(w),C.unregister(w))}function X(b){z(b.target)}function Q(b){ne(b.target)}function z(b){b.removeEventListener("dispose",X),U(b),de(b),b.isVideoTexture&&v.delete(b),b.isHTMLTexture&&M.delete(b)}function ne(b){b.removeEventListener("dispose",Q),U(b),H(b)}function ie(){for(const b of T){const w=b.deref();w!==void 0&&(w.isRenderTarget===!0?ne(w):z(w))}T.clear(),M.clear()}function de(b){const w=r.get(b);if(w.__webglInit===void 0)return;const $=b.source,_e=E.get($);if(_e){const he=_e[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&K(b),Object.keys(_e).length===0&&E.delete($)}r.remove(b)}function K(b){const w=r.get(b);a.deleteTexture(w.__webglTexture);const $=b.source,_e=E.get($);delete _e[w.__cacheKey],u.memory.textures--}function H(b){const w=r.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();const $=b.depthTexture;if($&&$.renderTarget===b&&z($),b.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let Ne=0;Ne<w.__webglFramebuffer[he].length;Ne++)a.deleteFramebuffer(w.__webglFramebuffer[he][Ne]);else a.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)a.deleteFramebuffer(w.__webglFramebuffer[he]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const _e=b.textures;for(let he=0,Ne=_e.length;he<Ne;he++){const Te=r.get(_e[he]);Te.__webglTexture&&(a.deleteTexture(Te.__webglTexture),u.memory.textures--),r.remove(_e[he])}r.remove(b)}let V=0;function q(){V=0}function F(){return V}function j(b){V=b}function Ce(){const b=V;return b>=o.maxTextures&&dt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+o.maxTextures),V+=1,b}function ee(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function ge(b,w){const $=r.get(b);if(b.isVideoTexture&&qt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&$.__version!==b.version){const _e=b.image;if(_e===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et($,b,w);return}}else b.isExternalTexture&&($.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,$.__webglTexture,a.TEXTURE0+w)}function xe(b,w){const $=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&$.__version!==b.version){Et($,b,w);return}else b.isExternalTexture&&($.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,$.__webglTexture,a.TEXTURE0+w)}function Re(b,w){const $=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&$.__version!==b.version){Et($,b,w);return}t.bindTexture(a.TEXTURE_3D,$.__webglTexture,a.TEXTURE0+w)}function ve(b,w){const $=r.get(b);if(b.version>0&&$.__version!==b.version){tn($,b,w);return}t.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture,a.TEXTURE0+w)}const Oe={[tc]:a.REPEAT,[ir]:a.CLAMP_TO_EDGE,[Ld]:a.MIRRORED_REPEAT},gt={[ln]:a.NEAREST,[qu]:a.NEAREST_MIPMAP_NEAREST,[dm]:a.NEAREST_MIPMAP_LINEAR,[Xn]:a.LINEAR,[b_]:a.LINEAR_MIPMAP_NEAREST,[es]:a.LINEAR_MIPMAP_LINEAR},Ye={[D_]:a.NEVER,[Dg]:a.ALWAYS,[I_]:a.LESS,[Pg]:a.LEQUAL,[U_]:a.EQUAL,[Lg]:a.GEQUAL,[F_]:a.GREATER,[O_]:a.NOTEQUAL};function ct(b,w){let $=w.magFilter,_e=w.minFilter;if(w.type===wi&&w.format!==sr&&w.format!==nr&&e.has("OES_texture_float_linear")===!1&&(($!==ln||_e!==ln&&_e!==qu)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=ln,_e=_e!==ln&&_e!==Xn&&w.mipmaps.length>0?qu:ln),a.texParameteri(b,a.TEXTURE_WRAP_S,Oe[w.wrapS]),a.texParameteri(b,a.TEXTURE_WRAP_T,Oe[w.wrapT]),(b===a.TEXTURE_3D||b===a.TEXTURE_2D_ARRAY)&&a.texParameteri(b,a.TEXTURE_WRAP_R,Oe[w.wrapR]),a.texParameteri(b,a.TEXTURE_MAG_FILTER,gt[$]),a.texParameteri(b,a.TEXTURE_MIN_FILTER,gt[_e]),w.compareFunction&&(a.texParameteri(b,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(b,a.TEXTURE_COMPARE_FUNC,Ye[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ln||w.minFilter!==dm&&w.minFilter!==es||w.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const he=e.get("EXT_texture_filter_anisotropic");a.texParameterf(b,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function Xe(b,w){let $=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",X),G(w));const _e=w.source;let he=E.get(_e);he===void 0&&(he={},E.set(_e,he));const Ne=ee(w);if(Ne!==b.__cacheKey){he[Ne]===void 0&&(he[Ne]={texture:a.createTexture(),usedTimes:0},u.memory.textures++,$=!0),he[Ne].usedTimes++;const Te=he[b.__cacheKey];Te!==void 0&&(he[b.__cacheKey].usedTimes--,Te.usedTimes===0&&K(w)),b.__cacheKey=Ne,b.__webglTexture=he[Ne].texture}return $}function rt(b,w,$){return Math.floor(Math.floor(b/$)/w)}function Ft(b,w,$,_e){const Ne=b.updateRanges;if(Ne.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,w.width,w.height,$,_e,w.data);else{Ne.sort((He,B)=>He.start-B.start);let Te=0;for(let He=1;He<Ne.length;He++){const B=Ne[Te],fe=Ne[He],Se=B.start+B.count,be=rt(fe.start,w.width,4),Ue=rt(B.start,w.width,4);fe.start<=Se+1&&be===Ue&&rt(fe.start+fe.count-1,w.width,4)===be?B.count=Math.max(B.count,fe.start+fe.count-B.start):(++Te,Ne[Te]=fe)}Ne.length=Te+1;const pe=t.getParameter(a.UNPACK_ROW_LENGTH),me=t.getParameter(a.UNPACK_SKIP_PIXELS),Pe=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,w.width);for(let He=0,B=Ne.length;He<B;He++){const fe=Ne[He],Se=Math.floor(fe.start/4),be=Math.ceil(fe.count/4),Ue=Se%w.width,Fe=Math.floor(Se/w.width),st=be,ye=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(a.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(a.TEXTURE_2D,0,Ue,Fe,st,ye,$,_e,w.data)}b.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,pe),t.pixelStorei(a.UNPACK_SKIP_PIXELS,me),t.pixelStorei(a.UNPACK_SKIP_ROWS,Pe)}}function Et(b,w,$){let _e=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_e=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_e=a.TEXTURE_3D);const he=Xe(b,w),Ne=w.source;t.bindTexture(_e,b.__webglTexture,a.TEXTURE0+$);const Te=r.get(Ne);if(Ne.version!==Te.__version||he===!0){if(t.activeTexture(a.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ye=Ct.getPrimaries(Ct.workingColorSpace),ht=w.colorSpace===Lr?null:Ct.getPrimaries(w.colorSpace),Ke=w.colorSpace===Lr||ye===ht?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment);let me=P(w.image,!1,o.maxTextureSize);me=nt(w,me);const Pe=l.convert(w.format,w.colorSpace),He=l.convert(w.type);let B=L(w.internalFormat,Pe,He,w.normalized,w.colorSpace,w.isVideoTexture);ct(_e,w);let fe;const Se=w.mipmaps,be=w.isVideoTexture!==!0,Ue=Te.__version===void 0||he===!0,Fe=Ne.dataReady,st=N(w,me);if(w.isDepthTexture)B=_(w.format===nr,w.type),Ue&&(be?t.texStorage2D(a.TEXTURE_2D,1,B,me.width,me.height):t.texImage2D(a.TEXTURE_2D,0,B,me.width,me.height,0,Pe,He,null));else if(w.isDataTexture)if(Se.length>0){be&&Ue&&t.texStorage2D(a.TEXTURE_2D,st,B,Se[0].width,Se[0].height);for(let ye=0,ht=Se.length;ye<ht;ye++)fe=Se[ye],be?Fe&&t.texSubImage2D(a.TEXTURE_2D,ye,0,0,fe.width,fe.height,Pe,He,fe.data):t.texImage2D(a.TEXTURE_2D,ye,B,fe.width,fe.height,0,Pe,He,fe.data);w.generateMipmaps=!1}else be?(Ue&&t.texStorage2D(a.TEXTURE_2D,st,B,me.width,me.height),Fe&&Ft(w,me,Pe,He)):t.texImage2D(a.TEXTURE_2D,0,B,me.width,me.height,0,Pe,He,me.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&Ue&&t.texStorage3D(a.TEXTURE_2D_ARRAY,st,B,Se[0].width,Se[0].height,me.depth);for(let ye=0,ht=Se.length;ye<ht;ye++)if(fe=Se[ye],w.format!==Bi)if(Pe!==null)if(be){if(Fe)if(w.layerUpdates.size>0){const Ke=Bm(fe.width,fe.height,w.format,w.type);for(const ke of w.layerUpdates){const ft=fe.data.subarray(ke*Ke/fe.data.BYTES_PER_ELEMENT,(ke+1)*Ke/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ye,0,0,ke,fe.width,fe.height,1,Pe,ft)}}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ye,0,0,0,fe.width,fe.height,me.depth,Pe,fe.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,ye,B,fe.width,fe.height,me.depth,0,fe.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Fe&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,ye,0,0,0,fe.width,fe.height,me.depth,Pe,He,fe.data):t.texImage3D(a.TEXTURE_2D_ARRAY,ye,B,fe.width,fe.height,me.depth,0,Pe,He,fe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&Ue&&t.texStorage2D(a.TEXTURE_2D,st,B,Se[0].width,Se[0].height);for(let ye=0,ht=Se.length;ye<ht;ye++)fe=Se[ye],w.format!==Bi?Pe!==null?be?Fe&&t.compressedTexSubImage2D(a.TEXTURE_2D,ye,0,0,fe.width,fe.height,Pe,fe.data):t.compressedTexImage2D(a.TEXTURE_2D,ye,B,fe.width,fe.height,0,fe.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Fe&&t.texSubImage2D(a.TEXTURE_2D,ye,0,0,fe.width,fe.height,Pe,He,fe.data):t.texImage2D(a.TEXTURE_2D,ye,B,fe.width,fe.height,0,Pe,He,fe.data)}else if(w.isDataArrayTexture)if(be){if(Ue&&t.texStorage3D(a.TEXTURE_2D_ARRAY,st,B,me.width,me.height,me.depth),Fe)if(w.layerUpdates.size>0){const ye=Bm(me.width,me.height,w.format,w.type);for(const ht of w.layerUpdates){const Ke=me.data.subarray(ht*ye/me.data.BYTES_PER_ELEMENT,(ht+1)*ye/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ht,me.width,me.height,1,Pe,He,Ke)}w.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Pe,He,me.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,B,me.width,me.height,me.depth,0,Pe,He,me.data);else if(w.isData3DTexture)be?(Ue&&t.texStorage3D(a.TEXTURE_3D,st,B,me.width,me.height,me.depth),Fe&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Pe,He,me.data)):t.texImage3D(a.TEXTURE_3D,0,B,me.width,me.height,me.depth,0,Pe,He,me.data);else if(w.isFramebufferTexture){if(Ue)if(be)t.texStorage2D(a.TEXTURE_2D,st,B,me.width,me.height);else{let ye=me.width,ht=me.height;for(let Ke=0;Ke<st;Ke++)t.texImage2D(a.TEXTURE_2D,Ke,B,ye,ht,0,Pe,He,null),ye>>=1,ht>>=1}}else if(w.isHTMLTexture){if(typeof a.texElementSubImage2D=="function"){const ye=a.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==ye){ye.appendChild(me),M.add(w),ye.onpaint=ft=>{const Vt=ft.changedElements;for(const Rn of M)Vt.includes(Rn.image)&&(Rn.needsUpdate=!0)},ye.requestPaint();return}let ht;try{ht=ye.getElementImageDefaultSize(me)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;ye.requestPaint();return}const Ke=Math.ceil(ht.width),ke=Math.ceil(ht.height);if(Ke===0||ke===0)return;(Ue||b.__width!==Ke||b.__height!==ke)&&(t.texImage2D(a.TEXTURE_2D,0,a.RGBA8,Ke,ke,0,a.RGBA,a.UNSIGNED_BYTE,null),b.__width=Ke,b.__height=ke),a.texElementSubImage2D(a.TEXTURE_2D,0,0,0,me,{width:Ke,height:ke}),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(Se.length>0){if(be&&Ue){const ye=te(Se[0]);t.texStorage2D(a.TEXTURE_2D,st,B,ye.width,ye.height)}for(let ye=0,ht=Se.length;ye<ht;ye++)fe=Se[ye],be?Fe&&t.texSubImage2D(a.TEXTURE_2D,ye,0,0,Pe,He,fe):t.texImage2D(a.TEXTURE_2D,ye,B,Pe,He,fe);w.generateMipmaps=!1}else if(be){if(Ue){const ye=te(me);t.texStorage2D(a.TEXTURE_2D,st,B,ye.width,ye.height)}Fe&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,Pe,He,me)}else t.texImage2D(a.TEXTURE_2D,0,B,Pe,He,me);k(w)&&w.mipmapsAutoUpdate===!0&&D(_e),Te.__version=Ne.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function tn(b,w,$){if(w.image.length!==6)return;const _e=Xe(b,w),he=w.source;t.bindTexture(a.TEXTURE_CUBE_MAP,b.__webglTexture,a.TEXTURE0+$);const Ne=r.get(he);if(he.version!==Ne.__version||_e===!0){t.activeTexture(a.TEXTURE0+$);const Te=Ct.getPrimaries(Ct.workingColorSpace),pe=w.colorSpace===Lr?null:Ct.getPrimaries(w.colorSpace),me=w.colorSpace===Lr||Te===pe?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,He=w.image[0]&&w.image[0].isDataTexture,B=[];for(let ke=0;ke<6;ke++)!Pe&&!He?B[ke]=P(w.image[ke],!0,o.maxCubemapSize):B[ke]=He?w.image[ke].image:w.image[ke],B[ke]=nt(w,B[ke]);const fe=B[0],Se=l.convert(w.format,w.colorSpace),be=l.convert(w.type);let Ue=L(w.internalFormat,Se,be,w.normalized,w.colorSpace);const Fe=w.isVideoTexture!==!0,st=Ne.__version===void 0||_e===!0,ye=he.dataReady;let ht=N(w,fe);ct(a.TEXTURE_CUBE_MAP,w);let Ke;if(w.isDepthTexture){if(Ue=_(w.format===nr,w.type),st)if(Fe)t.texStorage2D(a.TEXTURE_CUBE_MAP,1,Ue,fe.width,fe.height);else for(let ke=0;ke<6;ke++)t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ue,fe.width,fe.height,0,Se,be,null)}else if(Pe){Fe&&st&&t.texStorage2D(a.TEXTURE_CUBE_MAP,ht,Ue,fe.width,fe.height);for(let ke=0;ke<6;ke++){Ke=B[ke].mipmaps;for(let ft=0;ft<Ke.length;ft++){const Vt=Ke[ft];w.format!==Bi?Se!==null?Fe?ye&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft,0,0,Vt.width,Vt.height,Se,Vt.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft,Ue,Vt.width,Vt.height,0,Vt.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ye&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft,0,0,Vt.width,Vt.height,Se,be,Vt.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft,Ue,Vt.width,Vt.height,0,Se,be,Vt.data)}}}else{if(Ke=w.mipmaps,Fe&&st){Ke.length>0&&ht++;const ke=te(B[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,ht,Ue,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(He){Fe?ye&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,B[ke].width,B[ke].height,Se,be,B[ke].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ue,B[ke].width,B[ke].height,0,Se,be,B[ke].data);for(let ft=0;ft<Ke.length;ft++){const Rn=Ke[ft].image[ke].image;Fe?ye&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft+1,0,0,Rn.width,Rn.height,Se,be,Rn.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft+1,Ue,Rn.width,Rn.height,0,Se,be,Rn.data)}}else{Fe?ye&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Se,be,B[ke]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ue,Se,be,B[ke]);for(let ft=0;ft<Ke.length;ft++){const Vt=Ke[ft];Fe?ye&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft+1,0,0,Se,be,Vt.image[ke]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ft+1,Ue,Se,be,Vt.image[ke])}}}k(w)&&w.mipmapsAutoUpdate===!0&&D(a.TEXTURE_CUBE_MAP),Ne.__version=he.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function yt(b,w,$,_e,he,Ne){const Te=l.convert($.format,$.colorSpace),pe=l.convert($.type),me=L($.internalFormat,Te,pe,$.normalized,$.colorSpace),Pe=r.get(w),He=r.get($);if(He.__renderTarget=w,!Pe.__hasExternalTextures){const B=Math.max(1,w.width>>Ne),fe=Math.max(1,w.height>>Ne);he===a.TEXTURE_3D||he===a.TEXTURE_2D_ARRAY?t.texImage3D(he,Ne,me,B,fe,w.depth,0,Te,pe,null):t.texImage2D(he,Ne,me,B,fe,0,Te,pe,null)}t.bindFramebuffer(a.FRAMEBUFFER,b),we(w)?p.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,_e,he,He.__webglTexture,0,Ut(w)):(he===a.TEXTURE_2D||he>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,_e,he,He.__webglTexture,Ne),t.bindFramebuffer(a.FRAMEBUFFER,null)}function zt(b,w,$){if(a.bindRenderbuffer(a.RENDERBUFFER,b),w.depthBuffer){const _e=w.depthTexture,he=_e&&_e.isDepthTexture?_e.type:null,Ne=_(w.stencilBuffer,he),Te=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;we(w)?p.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ut(w),Ne,w.width,w.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ut(w),Ne,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,Ne,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Te,a.RENDERBUFFER,b)}else{const _e=w.textures;for(let he=0;he<_e.length;he++){const Ne=_e[he],Te=l.convert(Ne.format,Ne.colorSpace),pe=l.convert(Ne.type),me=L(Ne.internalFormat,Te,pe,Ne.normalized,Ne.colorSpace);we(w)?p.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ut(w),me,w.width,w.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ut(w),me,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,me,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Mt(b,w,$){const _e=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=r.get(w.depthTexture);he.__renderTarget=w;const Ne=_e?w.depthTexture.image[0]:w.depthTexture.image;(!he.__webglTexture||Ne.width!==w.width||Ne.height!==w.height)&&(Ne.width=w.width,Ne.height=w.height,w.depthTexture.needsUpdate=!0),_e?ve(w.depthTexture,0):ge(w.depthTexture,0);const Te=he.__webglTexture,pe=Ut(w),me=_e?a.TEXTURE_CUBE_MAP_POSITIVE_X+$:a.TEXTURE_2D,Pe=w.depthTexture.format===nr?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(w.depthTexture.format===sr)we(w)?p.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Pe,me,Te,0,pe):a.framebufferTexture2D(a.FRAMEBUFFER,Pe,me,Te,0);else if(w.depthTexture.format===nr)we(w)?p.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Pe,me,Te,0,pe):a.framebufferTexture2D(a.FRAMEBUFFER,Pe,me,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(b){const w=r.get(b),$=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const _e=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_e){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_e.removeEventListener("dispose",he)};_e.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=_e}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let _e=0;_e<6;_e++)Mt(w.__webglFramebuffer[_e],b,_e);else b.texture.mipmaps.length>0?Mt(w.__webglFramebuffer[0],b,0):Mt(w.__webglFramebuffer,b,0);else if($){w.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[_e]),w.__webglDepthbuffer[_e]===void 0)w.__webglDepthbuffer[_e]=a.createRenderbuffer(),zt(w.__webglDepthbuffer[_e],b,!1);else{const he=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ne=w.__webglDepthbuffer[_e];a.bindRenderbuffer(a.RENDERBUFFER,Ne),a.framebufferRenderbuffer(a.FRAMEBUFFER,he,a.RENDERBUFFER,Ne)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),zt(w.__webglDepthbuffer,b,!1);else{const he=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ne=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Ne),a.framebufferRenderbuffer(a.FRAMEBUFFER,he,a.RENDERBUFFER,Ne)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function un(b,w,$){const _e=r.get(b);w!==void 0&&yt(_e.__webglFramebuffer,b,b.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),$!==void 0&&nn(b)}function Sn(b){const w=b.texture,$=r.get(b),_e=r.get(w);b.addEventListener("dispose",Q),G(b);const he=b.textures,Ne=b.isWebGLCubeRenderTarget===!0,Te=he.length>1;if(Te||(_e.__webglTexture===void 0&&(_e.__webglTexture=a.createTexture()),_e.__version=w.version,u.memory.textures++),Ne){$.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(w.mipmaps.length>0){$.__webglFramebuffer[pe]=[];for(let me=0;me<w.mipmaps.length;me++)$.__webglFramebuffer[pe][me]=a.createFramebuffer()}else $.__webglFramebuffer[pe]=a.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)$.__webglFramebuffer[pe]=a.createFramebuffer()}else $.__webglFramebuffer=a.createFramebuffer();if(Te)for(let pe=0,me=he.length;pe<me;pe++){const Pe=r.get(he[pe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=a.createTexture(),u.memory.textures++)}if(b.samples>0&&we(b)===!1){$.__webglMultisampledFramebuffer=a.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let pe=0;pe<he.length;pe++){const me=he[pe];$.__webglColorRenderbuffer[pe]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,$.__webglColorRenderbuffer[pe]);const Pe=l.convert(me.format,me.colorSpace),He=l.convert(me.type),B=L(me.internalFormat,Pe,He,me.normalized,me.colorSpace,b.isXRRenderTarget===!0),fe=Ut(b);a.renderbufferStorageMultisample(a.RENDERBUFFER,fe,B,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+pe,a.RENDERBUFFER,$.__webglColorRenderbuffer[pe])}a.bindRenderbuffer(a.RENDERBUFFER,null),b.depthBuffer&&($.__webglDepthRenderbuffer=a.createRenderbuffer(),zt($.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(a.TEXTURE_CUBE_MAP,_e.__webglTexture),ct(a.TEXTURE_CUBE_MAP,w);for(let pe=0;pe<6;pe++)if(w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)yt($.__webglFramebuffer[pe][me],b,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else yt($.__webglFramebuffer[pe],b,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);k(w)?D(a.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let pe=0,me=he.length;pe<me;pe++){const Pe=he[pe],He=r.get(Pe);let B=a.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(B=b.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(B,He.__webglTexture),ct(B,Pe),yt($.__webglFramebuffer,b,Pe,a.COLOR_ATTACHMENT0+pe,B,0),k(Pe)&&D(B)}t.unbindTexture()}else{let pe=a.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(pe=b.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(pe,_e.__webglTexture),ct(pe,w),w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)yt($.__webglFramebuffer[me],b,w,a.COLOR_ATTACHMENT0,pe,me);else yt($.__webglFramebuffer,b,w,a.COLOR_ATTACHMENT0,pe,0);k(w)?D(pe):w.mipmaps.length>0&&a.texParameteri(pe,a.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&nn(b)}function Z(b){const w=b.textures;for(let $=0,_e=w.length;$<_e;$++){const he=w[$];if(k(he)&&he.mipmapsAutoUpdate===!0){const Ne=I(b),Te=r.get(he).__webglTexture;t.bindTexture(Ne,Te),D(Ne),t.unbindTexture()}}}const rn=[];function wt(b){if(b.samples>0){if(we(b)===!1){const w=b.textures,$=b.width,_e=b.height;let he=a.COLOR_BUFFER_BIT;const Ne=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Te=r.get(b),pe=w.length>1;if(pe)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Pe,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Pe,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(he|=a.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(he|=a.STENCIL_BUFFER_BIT)),pe){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Te.__webglColorRenderbuffer[Pe]);const He=r.get(w[Pe]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,He,0)}a.blitFramebuffer(0,0,$,_e,0,0,$,_e,he,a.NEAREST),f===!0&&(rn.length=0,rn.push(a.COLOR_ATTACHMENT0+Pe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&rn.push(Ne),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),pe)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Pe,a.RENDERBUFFER,Te.__webglColorRenderbuffer[Pe]);const He=r.get(w[Pe]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Pe,a.TEXTURE_2D,He,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&f){const w=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function Ut(b){return Math.min(o.maxSamples,b.samples)}function we(b){const w=r.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qt(b){const w=u.render.frame;v.get(b)!==w&&(v.set(b,w),b.update())}function nt(b,w){const $=b.colorSpace,_e=b.format,he=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||$!==rc&&$!==Lr&&(Ct.getTransfer($)===kt?(_e!==Bi||he!==ti)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",$)),w}function te(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(g.width=b.naturalWidth||b.width,g.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(g.width=b.displayWidth,g.height=b.displayHeight):(g.width=b.width,g.height=b.height),g}this.allocateTextureUnit=Ce,this.resetTextureUnits=q,this.getTextureUnits=F,this.setTextureUnits=j,this.setTexture2D=ge,this.setTexture2DArray=xe,this.setTexture3D=Re,this.setTextureCube=ve,this.rebindTextures=un,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=we,this.dispose=ie}function b1(a,e){function t(r,o=Lr){let l;const u=Ct.getTransfer(o);if(r===ti)return a.UNSIGNED_BYTE;if(r===_f)return a.UNSIGNED_SHORT_4_4_4_4;if(r===xf)return a.UNSIGNED_SHORT_5_5_5_1;if(r===Ag)return a.UNSIGNED_INT_5_9_9_9_REV;if(r===Rg)return a.UNSIGNED_INT_10F_11F_11F_REV;if(r===wg)return a.BYTE;if(r===Tg)return a.SHORT;if(r===oo)return a.UNSIGNED_SHORT;if(r===vf)return a.INT;if(r===Gi)return a.UNSIGNED_INT;if(r===wi)return a.FLOAT;if(r===Hi)return a.HALF_FLOAT;if(r===Cg)return a.ALPHA;if(r===bg)return a.RGB;if(r===Bi)return a.RGBA;if(r===sr)return a.DEPTH_COMPONENT;if(r===nr)return a.DEPTH_STENCIL;if(r===Ng)return a.RED;if(r===yf)return a.RED_INTEGER;if(r===ua)return a.RG;if(r===Sf)return a.RG_INTEGER;if(r===Ef)return a.RGBA_INTEGER;if(r===$l||r===Zl||r===Ql||r===Jl)if(u===kt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===$l)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Zl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===$l)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Zl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Dd||r===Id||r===Ud||r===Fd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Dd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Id)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ud)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Fd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Od||r===kd||r===Bd||r===zd||r===Gd||r===nc||r===Hd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Od||r===kd)return u===kt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Bd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===zd)return l.COMPRESSED_R11_EAC;if(r===Gd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===nc)return l.COMPRESSED_RG11_EAC;if(r===Hd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Vd||r===Wd||r===Xd||r===Yd||r===qd||r===Kd||r===$d||r===Zd||r===Qd||r===Jd||r===jd||r===ef||r===tf||r===nf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Vd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Xd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Kd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===$d)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ef)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===tf)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===nf)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===rf||r===af||r===sf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===rf)return u===kt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===af)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===of||r===lf||r===ic||r===cf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===of)return l.COMPRESSED_RED_RGTC1_EXT;if(r===lf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ic)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===cf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ts?a.UNSIGNED_INT_24_8:a[r]!==void 0?a[r]:null}return{convert:t}}const N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`;class L1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new Xg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new da({vertexShader:N1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ur(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D1 extends fa{constructor(e,t){super();const r=this;let o=null,l=1,u=null,p="local-floor",f=1,g=null,v=null,M=null,x=null,E=null,T=null;const C=typeof XRWebGLBinding<"u",y=new L1,S={},P=t.getContextAttributes();let k=null,D=null;const I=[],L=[],_=new We;let N=null,G=null;const U=new Mi;U.viewport=new Yt;const X=new Mi;X.viewport=new Yt;const Q=[U,X],z=new zx;let ne=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ge=I[ee];return ge===void 0&&(ge=new nd,I[ee]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ee){let ge=I[ee];return ge===void 0&&(ge=new nd,I[ee]=ge),ge.getGripSpace()},this.getHand=function(ee){let ge=I[ee];return ge===void 0&&(ge=new nd,I[ee]=ge),ge.getHandSpace()};function de(ee){const ge=L.indexOf(ee.inputSource);if(ge===-1)return;const xe=I[ge];xe!==void 0&&(xe.update(ee.inputSource,ee.frame,g||u),xe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function K(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",K),o.removeEventListener("inputsourceschange",H);for(let ee=0;ee<I.length;ee++){const ge=L[ee];ge!==null&&(L[ee]=null,I[ee].disconnect(ge))}ne=null,ie=null,y.reset();for(const ee in S)delete S[ee];if(e.setRenderTarget(k),E=null,x=null,M=null,o=null,D=null,Ce.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(_.width,_.height,!1),G!==null){const ee=G.camera;ee.fov=G.fov,ee.zoom=G.zoom,ee.updateProjectionMatrix(),G=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){p=ee,r.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||u},this.setReferenceSpace=function(ee){g=ee},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return M===null&&C&&(M=new XRWebGLBinding(o,t)),M},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(k=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",K),o.addEventListener("inputsourceschange",H),P.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(_),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Re=null,ve=null;P.depth&&(ve=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=P.stencil?nr:sr,Re=P.stencil?ts:Gi);const Oe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:l};M=this.getBinding(),x=M.createProjectionLayer(Oe),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new zi(x.textureWidth,x.textureHeight,{format:Bi,type:ti,depthTexture:new ns(x.textureWidth,x.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const xe={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,xe),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new zi(E.framebufferWidth,E.framebufferHeight,{format:Bi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(f),g=null,u=await o.requestReferenceSpace(p),Ce.setContext(o),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(ee){for(let ge=0;ge<ee.removed.length;ge++){const xe=ee.removed[ge],Re=L.indexOf(xe);Re>=0&&(L[Re]=null,I[Re].disconnect(xe))}for(let ge=0;ge<ee.added.length;ge++){const xe=ee.added[ge];let Re=L.indexOf(xe);if(Re===-1){for(let Oe=0;Oe<I.length;Oe++)if(Oe>=L.length){L.push(xe),Re=Oe;break}else if(L[Oe]===null){L[Oe]=xe,Re=Oe;break}if(Re===-1)break}const ve=I[Re];ve&&ve.connect(xe)}}function V(ee,ge){ge===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ge.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let ge=ee.near,xe=ee.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(xe=y.depthFar)),z.near=X.near=U.near=ge,z.far=X.far=U.far=xe,(ne!==z.near||ie!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),ne=z.near,ie=z.far),z.layers.mask=ee.layers.mask|6,U.layers.mask=z.layers.mask&-5,X.layers.mask=z.layers.mask&-3;const Re=ee.parent,ve=z.cameras;V(z,Re);for(let Oe=0;Oe<ve.length;Oe++)V(ve[Oe],Re);z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),G===null&&ee.isPerspectiveCamera&&(G={camera:ee,fov:ee.fov,zoom:ee.zoom}),q(ee,z,Re)};function q(ee,ge,xe){xe===null?ee.matrix.copy(ge.matrixWorld):(ee.matrix.copy(xe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ge.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ge.projectionMatrix),ee.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=co*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(x===null&&E===null))return f},this.setFoveation=function(ee){f=ee,x!==null&&(x.fixedFoveation=ee),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(ee){return S[ee]};let F=null;function j(ee,ge){if(v=ge.getViewerPose(g||u),T=ge,v!==null){const xe=v.views;E!==null&&(e.setRenderTargetFramebuffer(D,E.framebuffer),e.setRenderTarget(D));let Re=!1;xe.length!==z.cameras.length&&(z.cameras.length=0,Re=!0);for(let Ye=0;Ye<xe.length;Ye++){const ct=xe[Ye];let Xe=null;if(E!==null)Xe=E.getViewport(ct);else{const Ft=M.getViewSubImage(x,ct);Xe=Ft.viewport,Ye===0&&(e.setRenderTargetTextures(D,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(D))}let rt=Q[Ye];rt===void 0&&(rt=new Mi,rt.layers.enable(Ye),rt.viewport=new Yt,Q[Ye]=rt),rt.matrix.fromArray(ct.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ct.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ye===0&&(z.matrix.copy(rt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Re===!0&&z.cameras.push(rt)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){M=r.getBinding();const Ye=M.getDepthInformation(xe[0]);Ye&&Ye.isValid&&Ye.texture&&y.init(Ye,o.renderState)}if(ve&&ve.includes("camera-access")&&C){e.state.unbindTexture(),M=r.getBinding();for(let Ye=0;Ye<xe.length;Ye++){const ct=xe[Ye].camera;if(ct){let Xe=S[ct];Xe||(Xe=new Xg,S[ct]=Xe);const rt=M.getCameraImage(ct);Xe.sourceTexture=rt}}}}for(let xe=0;xe<I.length;xe++){const Re=L[xe],ve=I[xe];Re!==null&&ve!==void 0&&ve.update(Re,ge,g||u)}F&&F(ee,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),T=null}const Ce=new Zg;Ce.setAnimationLoop(j),this.setAnimationLoop=function(ee){F=ee},this.dispose=function(){}}}const I1=new en,o0=new mt;o0.set(-1,0,0,0,1,0,0,0,1);function U1(a,e){function t(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,Yg(a)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function o(y,S,P,k,D){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(y,S):S.isMeshLambertMaterial?(l(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(y,S),M(y,S)):S.isMeshPhongMaterial?(l(y,S),v(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(y,S),x(y,S),S.isMeshPhysicalMaterial&&E(y,S,D)):S.isMeshMatcapMaterial?(l(y,S),T(y,S)):S.isMeshDepthMaterial?l(y,S):S.isMeshDistanceMaterial?(l(y,S),C(y,S)):S.isMeshNormalMaterial?l(y,S):S.isLineBasicMaterial?(u(y,S),S.isLineDashedMaterial&&p(y,S)):S.isPointsMaterial?f(y,S,P,k):S.isSpriteMaterial?g(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,t(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Yn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,t(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Yn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,t(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,t(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const P=e.get(S),k=P.envMap,D=P.envMapRotation;k&&(y.envMap.value=k,y.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(D)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(o0),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,y.aoMapTransform))}function u(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform))}function p(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function f(y,S,P,k){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*P,y.scale.value=k*.5,S.map&&(y.map.value=S.map,t(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function M(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function E(y,S,P){y.ior.value=S.ior,S.diffuseRoughness>0&&(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Yn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const P=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function F1(a,e,t,r){let o={},l={};function u(P,k){const D=k.program;r.uniformBlockBinding(P,D,o[P.id])}function p(P,k){let D=o[P.id];D===void 0&&(T(P),D=f(P),o[P.id]=D,P.addEventListener("dispose",y));const I=k.program;r.updateUBOMapping(P,I);const L=e.render.frame;l[P.id]!==L&&(g(P),l[P.id]=L)}function f(P){const k=a.createBuffer(),D=P.__size,I=P.usage;return a.bindBuffer(a.UNIFORM_BUFFER,k),a.bufferData(a.UNIFORM_BUFFER,D,I),a.bindBuffer(a.UNIFORM_BUFFER,null),k}function g(P){const k=o[P.id],D=P.uniforms,I=P.__cache;a.bindBuffer(a.UNIFORM_BUFFER,k);for(let L=0,_=D.length;L<_;L++){const N=D[L];if(Array.isArray(N))for(let G=0,U=N.length;G<U;G++)v(N[G],L,G,I);else v(N,L,0,I)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function v(P,k,D,I){if(x(P,k,D,I)===!0){const L=P.__offset,_=P.value;if(Array.isArray(_)){let N=0;for(let G=0;G<_.length;G++){const U=_[G],X=C(U,!0);M(U,P.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else M(_,P.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,L,P.__data)}}function M(P,k,D){typeof P=="number"||typeof P=="boolean"?k[D]=P:P.isMatrix3?(k[D]=P.elements[0],k[D+1]=P.elements[1],k[D+2]=P.elements[2],k[D+3]=0,k[D+4]=P.elements[3],k[D+5]=P.elements[4],k[D+6]=P.elements[5],k[D+7]=0,k[D+8]=P.elements[6],k[D+9]=P.elements[7],k[D+10]=P.elements[8],k[D+11]=0):ArrayBuffer.isView(P)?k.set(P.subarray(0,k.length-D),D):P.toArray(k,D)}function x(P,k,D,I){const L=P.value,_=k+"_"+D;if(Array.isArray(L)){I[_]===void 0&&(I[_]=[]);const N=I[_];let G=!1;for(let U=0;U<L.length;U++)E(L[U],N,U)===!0&&(G=!0);return G}return E(L,I,_)}function E(P,k,D){if(k[D]===void 0)return typeof P=="number"||typeof P=="boolean"?k[D]=P:ArrayBuffer.isView(P)?k[D]=P.slice():k[D]=P.clone(),!0;{const I=k[D];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return k[D]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(I.equals(P)===!1)return I.copy(P),!0}}return!1}function T(P){const k=P.uniforms;let D=0;const I=16;for(let _=0,N=k.length;_<N;_++){const G=Array.isArray(k[_])?k[_]:[k[_]];for(let U=0,X=G.length;U<X;U++){const Q=G[U],z=Array.isArray(Q.value)?Q.value:[Q.value],ne=Array.isArray(k[_])||Array.isArray(Q.value);let ie=D;for(let K=0,H=z.length;K<H;K++){const V=z[K],q=C(V,ne),F=D%I,j=F%q.boundary,Ce=F+j;D+=j,Ce!==0&&I-Ce<q.storage&&(D+=I-Ce),K===0&&(ie=D),D+=q.storage}const de=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new de((D-ie)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=ie}}const L=D%I;return L>0&&(D+=I-L),P.__size=D,P.__cache={},this}function C(P,k){const D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=16,D.storage=48):P.isMatrix4?(D.boundary=16,D.storage=64):P.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(D.boundary=16,D.storage=P.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",P),k===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function y(P){const k=P.target;k.removeEventListener("dispose",y),a.deleteBuffer(o[k.id]),delete o[k.id],delete l[k.id]}function S(){for(const P in o)a.deleteBuffer(o[P]);o={},l={}}return{bind:u,update:p,dispose:S}}const O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function k1(){return Oi===null&&(Oi=new Rx(O1,16,16,ua,Hi),Oi.name="DFG_LUT",Oi.minFilter=Xn,Oi.magFilter=Xn,Oi.wrapS=ir,Oi.wrapT=ir,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class B1{constructor(e={}){const{canvas:t=z_(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:p=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:M=!1,reversedDepthBuffer:x=!1,outputBufferType:E=ti}=e;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=u;const C=E,y=new Set([Ef,Sf,yf]),S=new Set([ti,Gi,oo,ts,_f,xf]),P=new Uint32Array(4),k=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]};let I=null,L=null;const _=[],N=[];let G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let X=!1,Q=null,z=null,ne=null,ie=null;this._outputColorSpace=jn;let de=0,K=0,H=null,V=-1,q=null;const F=new Yt,j=new Yt;let Ce=null;const ee=new At(0);let ge=0,xe=t.width,Re=t.height,ve=1,Oe=null,gt=null;const Ye=new Yt(0,0,xe,Re),ct=new Yt(0,0,xe,Re);let Xe=!1;const rt=new uo,Ft=new Rf;let Et=!1,tn=!1;const yt=new en,zt=new oe,Mt=new Yt,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let un=!1;function Sn(){return H===null?ve:1}let Z=r;function rn(R,W){return t.getContext(R,W)}let wt,Ut,we,qt,nt,te,b,w,$,_e,he,Ne,Te,pe,me,Pe,He,B,fe,Se,be,Ue,Fe;try{const R={alpha:!0,depth:o,stencil:l,antialias:p,premultipliedAlpha:f,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:M};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mf}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ke,!1),Z===null){const W="webgl2";if(Z=rn(W,R),Z===null)throw rn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(R){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),It("WebGLRenderer: "+R.message),R}function st(){wt=new HE(Z),wt.init(),be=new b1(Z,wt),Ut=new PE(Z,wt,e,be),we=new R1(Z,wt),Ut.reversedDepthBuffer&&x&&we.buffers.depth.setReversed(!0),z=Z.createFramebuffer(),ne=Z.createFramebuffer(),ie=Z.createFramebuffer(),qt=new XE(Z),nt=new h1,te=new C1(Z,wt,we,nt,Ut,be,qt),b=new GE(U),w=new Vx(Z),Ue=new bE(Z,w),$=new VE(Z,w,qt,Ue),_e=new qE(Z,$,w,Ue,qt),B=new YE(Z,Ut,te),me=new LE(nt),he=new f1(U,b,wt,Ut,Ue,me),Ne=new U1(U,nt),Te=new m1,pe=new S1(wt),He=new CE(U,b,we,_e,T,f),Pe=new A1(U,_e,Ut),Fe=new F1(Z,qt,Ut,we),fe=new NE(Z,wt,qt),Se=new WE(Z,wt,qt),qt.programs=he.programs,U.capabilities=Ut,U.extensions=wt,U.properties=nt,U.renderLists=Te,U.shadowMap=Pe,U.state=we,U.info=qt}C!==ti&&(G=new $E(C,t.width,t.height,p,o,l));const ye=new D1(U,Z);this.xr=ye,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const R=wt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=wt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R===void 0||R===ve||(ve=R,this.setSize(xe,Re,!1))},this.getSize=function(R){return R.set(xe,Re)},this.setSize=function(R,W,le=!0){if(ye.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=R,Re=W,t.width=Math.floor(R*ve),t.height=Math.floor(W*ve),le===!0&&(t.style.width=R+"px",t.style.height=W+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(xe*ve,Re*ve).floor()},this.setDrawingBufferSize=function(R,W,le){xe=R,Re=W,ve=le,t.width=Math.floor(R*le),t.height=Math.floor(W*le),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(C===ti){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(Ye)},this.setViewport=function(R,W,le,ae){R.isVector4?Ye.set(R.x,R.y,R.z,R.w):Ye.set(R,W,le,ae),we.viewport(F.copy(Ye).multiplyScalar(Sn()).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,W,le,ae){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,W,le,ae),we.scissor(j.copy(ct).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(R){we.setScissorTest(Xe=R)},this.setOpaqueSort=function(R){Oe=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,le=!0){let ae=0;if(R){let re=!1;if(H!==null){const De=H.texture.format;re=y.has(De)}if(re){const De=H.texture.type,$e=S.has(De),Ie=He.getClearColor(),Be=He.getClearAlpha(),it=Ie.r,at=Ie.g,vt=Ie.b;$e?(P[0]=it,P[1]=at,P[2]=vt,P[3]=Be,Z.clearBufferuiv(Z.COLOR,0,P)):(k[0]=it,k[1]=at,k[2]=vt,k[3]=Be,Z.clearBufferiv(Z.COLOR,0,k))}else ae|=Z.COLOR_BUFFER_BIT}W&&(ae|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ae|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&Z.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),Q=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),G!==null&&G.dispose(),He.dispose(),Te.dispose(),pe.dispose(),te.dispose(),nt.dispose(),b.dispose(),_e.dispose(),$.dispose(),Ue.dispose(),Fe.dispose(),he.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",mo),ye.removeEventListener("sessionend",Ri),Ci.stop()};function ht(R){R.preventDefault(),pm("WebGLRenderer: Context Lost."),X=!0}function Ke(){pm("WebGLRenderer: Context Restored."),X=!1;const R=qt.autoReset,W=Pe.enabled,le=Pe.autoUpdate,ae=Pe.needsUpdate,re=Pe.type;st(),qt.autoReset=R,Pe.enabled=W,Pe.autoUpdate=le,Pe.needsUpdate=ae,Pe.type=re}function ke(R){It("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ft(R){const W=R.target;W.removeEventListener("dispose",ft),Vt(W)}function Vt(R){Rn(R),nt.remove(R)}function Rn(R){const W=nt.get(R).programs;W!==void 0&&(W.forEach(function(le){he.releaseProgram(le)}),(R.isShaderMaterial||R.isNodeMaterial)&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,le,ae,re,De){W===null&&(W=nn);const $e=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ie=hs(R,W,le,ae,re);we.setMaterial(ae,$e);let Be=le.index,it=1;if(ae.wireframe===!0){if(Be=$.getWireframeAttribute(le),Be===void 0)return;it=2}const at=le.drawRange,vt=le.attributes.position;let Je=at.start*it,_t=(at.start+at.count)*it;De!==null&&(Je=Math.max(Je,De.start*it),_t=Math.min(_t,(De.start+De.count)*it)),Be!==null?(Je=Math.max(Je,0),_t=Math.min(_t,Be.count)):vt!=null&&(Je=Math.max(Je,0),_t=Math.min(_t,vt.count));const Gt=_t-Je;if(Gt<0||Gt===1/0)return;Ue.setup(re,ae,Ie,le,Be);let Ot,Lt=fe;if(Be!==null&&(Ot=w.get(Be),Lt=Se,Lt.setIndex(Ot)),re.isMesh)ae.wireframe===!0?(we.setLineWidth(ae.wireframeLinewidth*Sn()),Lt.setMode(Z.LINES)):Lt.setMode(Z.TRIANGLES);else if(re.isLine){let an=ae.linewidth;an===void 0&&(an=1),we.setLineWidth(an*Sn()),re.isLineSegments?Lt.setMode(Z.LINES):re.isLineLoop?Lt.setMode(Z.LINE_LOOP):Lt.setMode(Z.LINE_STRIP)}else re.isPoints?Lt.setMode(Z.POINTS):re.isSprite&&Lt.setMode(Z.TRIANGLES);if(re.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const an=re._multiDrawStarts,Ze=re._multiDrawCounts,pn=re._multiDrawCount,et=Be?w.get(Be).bytesPerElement:1,bi=nt.get(ae).currentProgram.getUniforms();for(let mn=0;mn<pn;mn++)bi.setValue(Z,"_gl_DrawID",mn),Lt.render(an[mn]/et,Ze[mn])}else if(re.isInstancedMesh)Lt.renderInstances(Je,Gt,re.count);else if(le.isInstancedBufferGeometry){const an=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ze=Math.min(le.instanceCount,an);Lt.renderInstances(Je,Gt,Ze)}else Lt.render(Je,Gt)};function ha(R,W,le,ae){Q!==null&&R.isNodeMaterial&&Q.setObject(ae,R),Et===!0&&me.setState(R,le,!1),R.transparent===!0&&R.side===ei&&R.forceSinglePass===!1?(R.side=Yn,R.needsUpdate=!0,zr(R,W,ae),R.side=la,R.needsUpdate=!0,zr(R,W,ae),R.side=ei):zr(R,W,ae)}this.compile=function(R,W,le=null){le===null&&(le=R),Q!==null&&Q.renderStart(R,W,le),L=pe.get(le),L.init(W),N.push(L),le.traverseVisible(function(re){re.isLight&&re.layers.test(W.layers)&&(L.pushLight(re),re.castShadow&&L.pushShadow(re))}),R!==le&&R.traverseVisible(function(re){re.isLight&&re.layers.test(W.layers)&&(L.pushLight(re),re.castShadow&&L.pushShadow(re))}),L.setupLights(),Q!==null&&Q.updateLights(L.state.lightsArray),tn=this.localClippingEnabled,Et=me.init(this.clippingPlanes,tn),Et===!0&&me.setGlobalState(this.clippingPlanes,W),Q!==null&&Pe.render(L.state.shadowsArray,le,W);const ae=new Set;return R.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const De=re.material;if(De)if(Array.isArray(De))for(let $e=0;$e<De.length;$e++){const Ie=De[$e];ha(Ie,le,W,re),ae.add(Ie)}else ha(De,le,W,re),ae.add(De)}),L=N.pop(),Q!==null&&Q.renderEnd(),ae},this.compileAsync=function(R,W,le=null){const ae=this.compile(R,W,le);return new Promise(re=>{function De(){if(ae.forEach(function($e){const Be=nt.get($e).currentProgram;(Be===void 0||Be.isReady())&&ae.delete($e)}),ae.size===0){re(R);return}setTimeout(De,10)}wt.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let cs=null;function fc(R){cs&&cs(R)}function mo(){Ci.stop()}function Ri(){Ci.start()}const Ci=new Zg;Ci.setAnimationLoop(fc),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(R){cs=R,ye.setAnimationLoop(R),R===null?Ci.stop():Ci.start()},ye.addEventListener("sessionstart",mo),ye.addEventListener("sessionend",Ri),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Q!==null&&Q.renderStart(R,W);const le=ye.enabled===!0&&ye.isPresenting===!0,ae=G!==null&&(H===null||le)&&G.begin(U,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(W),W=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(U,R,W,H),L=pe.get(R,N.length),L.init(W),L.state.textureUnits=te.getTextureUnits(),N.push(L),yt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ft.setFromArrayCamera(W):rt.setFromProjectionMatrix(yt,Ti,W.reversedDepth),tn=this.localClippingEnabled,Et=me.init(this.clippingPlanes,tn),I=Te.get(R,_.length),I.init(),_.push(I),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const $e=U.xr.getDepthSensingMesh();$e!==null&&pa($e,W,-1/0,U.sortObjects)}pa(R,W,0,U.sortObjects),I.finish(),Q!==null&&Q.updateLights(L.state.lightsArray),U.sortObjects===!0&&I.sort(Oe,gt),un=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,un&&He.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),Et===!0&&me.beginShadows();const re=L.state.shadowsArray;if(Pe.render(re,R,W),Et===!0&&me.endShadows(),(ae&&G.hasRenderPass())===!1){const $e=I.opaque,Ie=I.transmissive;if(L.setupLights(),W.isArrayCamera){const Be=W.cameras;if(Ie.length>0)for(let it=0,at=Be.length;it<at;it++){const vt=Be[it];us($e,Ie,R,vt)}un&&He.render(R);for(let it=0,at=Be.length;it<at;it++){const vt=Be[it];go(I,R,vt,vt.viewport)}}else Ie.length>0&&us($e,Ie,R,W),un&&He.render(R),go(I,R,W)}H!==null&&K===0&&(te.updateMultisampleRenderTarget(H),te.updateRenderTargetMipmap(H)),ae&&G.end(U),R.isScene===!0&&R.onAfterRender(U,R,W),Ue.resetDefaultState(),V=-1,q=null,N.pop(),N.length>0?(L=N[N.length-1],te.setTextureUnits(L.state.textureUnits),Et===!0&&me.setGlobalState(U.clippingPlanes,L.state.camera)):L=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,Q!==null&&Q.renderEnd()};function pa(R,W,le,ae){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)L.pushLight(R),R.castShadow&&L.pushShadow(R);else if(R.isSprite){const $e=W.isArrayCamera?Ft:rt;if(!R.frustumCulled||R.intersectsFrustum($e)){ae&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);const Ie=_e.update(R),Be=R.material;Be.visible&&I.push(R,Ie,Be,le,Mt.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){const $e=W.isArrayCamera?Ft:rt;if(!R.frustumCulled||R.intersectsFrustum($e)){const Ie=_e.update(R),Be=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Mt.copy(Ie.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(Be)){const it=Ie.groups;for(let at=0,vt=it.length;at<vt;at++){const Je=it[at],_t=Be[Je.materialIndex];_t&&_t.visible&&I.push(R,Ie,_t,le,Mt.z,Je,W)}}else Be.visible&&I.push(R,Ie,Be,le,Mt.z,null,W)}}}const De=R.children;for(let $e=0,Ie=De.length;$e<Ie;$e++)pa(De[$e],W,le,ae)}function go(R,W,le,ae){const{opaque:re,transmissive:De,transparent:$e}=R;L.setupLightsView(le),Et===!0&&me.setGlobalState(U.clippingPlanes,le),ae&&we.viewport(F.copy(ae)),re.length>0&&Br(re,W,le),De.length>0&&Br(De,W,le),$e.length>0&&Br($e,W,le),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function us(R,W,le,ae){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ae.id]===void 0){const Je=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ae.id]=new zi(1,1,{generateMipmaps:!0,type:Je?Hi:ti,minFilter:es,samples:Math.max(4,Ut.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const De=L.state.transmissionRenderTarget[ae.id],$e=ae.viewport||F;De.setSize($e.z*U.transmissionResolutionScale,$e.w*U.transmissionResolutionScale);const Ie=U.getRenderTarget(),Be=U.getActiveCubeFace(),it=U.getActiveMipmapLevel();U.setRenderTarget(De),U.getClearColor(ee),ge=U.getClearAlpha(),ge<1&&U.setClearColor(16777215,.5),U.clear(),un&&He.render(le);const at=U.toneMapping;U.toneMapping=rr;const vt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),L.setupLightsView(ae),Et===!0&&me.setGlobalState(U.clippingPlanes,ae),Br(R,le,ae),te.updateMultisampleRenderTarget(De),te.updateRenderTargetMipmap(De),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let _t=0,Gt=W.length;_t<Gt;_t++){const Ot=W[_t],{object:Lt,geometry:an,material:Ze,group:pn}=Ot;if(Ze.side===ei&&Lt.layers.test(ae.layers)){const et=Ze.side;Ze.side=Yn,Ze.needsUpdate=!0,ds(Lt,le,ae,an,Ze,pn),Ze.side=et,Ze.needsUpdate=!0,Je=!0}}Je===!0&&(te.updateMultisampleRenderTarget(De),te.updateRenderTargetMipmap(De))}U.setRenderTarget(Ie,Be,it),U.setClearColor(ee,ge),vt!==void 0&&(ae.viewport=vt),U.toneMapping=at}function Br(R,W,le){const ae=W.isScene===!0?W.overrideMaterial:null;for(let re=0,De=R.length;re<De;re++){const $e=R[re],{object:Ie,geometry:Be,group:it}=$e;let at=$e.material;at.allowOverride===!0&&ae!==null&&(at=ae),Ie.layers.test(le.layers)&&ds(Ie,W,le,Be,at,it)}}function ds(R,W,le,ae,re,De){Q!==null&&re.isNodeMaterial&&Q.setObject(R,re),R.onBeforeRender(U,W,le,ae,re,De),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),re.onBeforeRender(U,W,le,ae,R,De),re.transparent===!0&&re.side===ei&&re.forceSinglePass===!1?(re.side=Yn,re.needsUpdate=!0,U.renderBufferDirect(le,W,ae,re,R,De),re.side=la,re.needsUpdate=!0,U.renderBufferDirect(le,W,ae,re,R,De),re.side=ei):U.renderBufferDirect(le,W,ae,re,R,De),R.onAfterRender(U,W,le,ae,re,De)}function fs(R){let W=0;for(const le of R)le.texture!==null&&W++;return W}function zr(R,W,le){W.isScene!==!0&&(W=nn);const ae=nt.get(R),re=L.state.lights,De=L.state.shadowsArray,$e=re.state.version,Ie=he.getParameters(R,re.state,De,W,le,L.state.lightProbeGridArray),Be=he.getProgramCacheKey(Ie);let it=ae.programs;ae.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,ae.fog=W.fog;const at=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ae.envMap=b.get(R.envMap||ae.environment,at),ae.envMapRotation=ae.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,it===void 0&&(R.addEventListener("dispose",ft),it=new Map,ae.programs=it,ae.programVariants=new Map);let vt=it.get(Be);if(vt!==void 0){if(ae.currentProgram===vt&&ae.lightsStateVersion===$e)return vo(R,Ie),vt}else Ie.uniforms=he.getUniforms(R),Q!==null&&R.isNodeMaterial&&Q.build(R,le,Ie),R.onBeforeCompile(Ie,U),vt=he.acquireProgram(Ie,Be),it.set(Be,vt),ae.uniforms=Ie.uniforms;const Je=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=me.uniform),vo(R,Ie),ae.needsLights=ma(R),ae.lightsStateVersion=$e,ae.needsLights&&(Je.ambientLightColor.value=re.state.ambient,Je.sunLights.value=re.state.sun,Je.sunLightShadows.value=re.state.sunShadow,Je.directionalLights.value=re.state.directional,Je.directionalLightShadows.value=re.state.directionalShadow,Je.spotLights.value=re.state.spot,Je.spotLightShadows.value=re.state.spotShadow,Je.rectAreaLights.value=re.state.rectArea,Je.ltc_1.value=re.state.rectAreaLTC1,Je.ltc_2.value=re.state.rectAreaLTC2,Je.pointLights.value=re.state.point,Je.pointLightShadows.value=re.state.pointShadow,Je.hemisphereLights.value=re.state.hemi,Je.sunShadowMatrix.value=re.state.sunShadowMatrix,Je.sunShadowCascade.value=re.state.sunShadowCascade,Je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Je.spotLightMatrix.value=re.state.spotLightMatrix,Je.spotLightMap.value=re.state.spotLightMap,Je.pointShadowMatrix.value=re.state.pointShadowMatrix),ae.numLightProbeGrids=fs(L.state.lightProbeGridArray),ae.currentProgram=vt,ae.uniformsList=null,vt}function hc(R,W,le,ae,re){const De=nt.get(R),$e=De.currentProgram.id+","+ae+","+re;let Ie=De.programVariants.get($e);return Ie===void 0?(Ie=zr(R,W,le),De.programVariants.set($e,Ie)):(De.currentProgram=Ie,De.uniformsList=null,De.outputColorSpace=ae,De.toneMapping=re),Ie}function Kt(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=jl.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function vo(R,W){const le=nt.get(R);le.outputColorSpace=W.outputColorSpace,le.batching=W.batching,le.batchingColor=W.batchingColor,le.instancing=W.instancing,le.instancingColor=W.instancingColor,le.instancingMorph=W.instancingMorph,le.skinning=W.skinning,le.morphTargets=W.morphTargets,le.morphNormals=W.morphNormals,le.morphColors=W.morphColors,le.morphTargetsCount=W.morphTargetsCount,le.numClippingPlanes=W.numClippingPlanes,le.numIntersection=W.numClipIntersection,le.vertexAlphas=W.vertexAlphas,le.vertexTangents=W.vertexTangents,le.toneMapping=W.toneMapping}function hs(R,W,le,ae,re){W.isScene!==!0&&(W=nn),te.resetTextureUnits();const De=W.fog,$e=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?W.environment:null,Ie=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ct.workingColorSpace,Be=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,it=b.get(ae.envMap||$e,Be),at=ae.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,vt=!!le.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Je=!!le.morphAttributes.position,_t=!!le.morphAttributes.normal,Gt=!!le.morphAttributes.color;let Ot=rr;ae.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ot=U.toneMapping);const Lt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,an=Lt!==void 0?Lt.length:0,Ze=nt.get(ae),pn=L.state.lights;if(Et===!0&&(tn===!0||R!==q)){const bt=R===q&&ae.id===V;me.setState(ae,R,bt)}let et=!1,bi=!1;ae.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==pn.state.version||re.isBatchedMesh&&Ze.batching===!1||!re.isBatchedMesh&&Ze.batching===!0||re.isBatchedMesh&&Ze.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ze.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ze.instancing===!1||!re.isInstancedMesh&&Ze.instancing===!0||re.isSkinnedMesh&&Ze.skinning===!1||!re.isSkinnedMesh&&Ze.skinning===!0||re.isInstancedMesh&&Ze.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ze.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ze.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ze.instancingMorph===!1&&re.morphTexture!==null||Ze.envMap!==it||ae.fog===!0&&Ze.fog!==De||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==me.numPlanes||Ze.numIntersection!==me.numIntersection)||Ze.vertexAlphas!==at||Ze.vertexTangents!==vt||Ze.morphTargets!==Je||Ze.morphNormals!==_t||Ze.morphColors!==Gt||Ze.morphTargetsCount!==an||Ze.numLightProbeGrids!==fs(L.state.lightProbeGridArray)?et=!0:(Ze.outputColorSpace!==Ie||Ze.toneMapping!==Ot)&&(bi=!0):(et=!0,Ze.__version=ae.version);let mn=Ze.currentProgram;(et===!0||bi===!0)&&(mn=bi===!0?hc(ae,W,re,Ie,Ot):zr(ae,W,re),Q&&ae.isNodeMaterial&&Q.onUpdateProgram(ae,mn,Ze));let or=!1,di=!1,Ni=!1;const Rt=mn.getUniforms(),sn=Ze.uniforms;if(we.useProgram(mn.program)&&(or=!0,di=!0,Ni=!0),ae.id!==V&&(V=ae.id,di=!0),or||q!==R){we.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Rt.setValue(Z,"projectionMatrix",R.projectionMatrix),Rt.setValue(Z,"viewMatrix",R.matrixWorldInverse);const Bt=Rt.map.cameraPosition;Bt!==void 0&&Bt.setValue(Z,zt.setFromMatrixPosition(R.matrixWorld)),Ut.logarithmicDepthBuffer&&Rt.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Rt.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,di=!0,Ni=!0)}if(Ze.needsLights&&(pn.state.sunShadowMap.length>0&&Rt.setValue(Z,"sunShadowMap",pn.state.sunShadowMap,te),pn.state.directionalShadowMap.length>0&&Rt.setValue(Z,"directionalShadowMap",pn.state.directionalShadowMap,te),pn.state.spotShadowMap.length>0&&Rt.setValue(Z,"spotShadowMap",pn.state.spotShadowMap,te),pn.state.pointShadowMap.length>0&&Rt.setValue(Z,"pointShadowMap",pn.state.pointShadowMap,te)),re.isSkinnedMesh){Rt.setOptional(Z,re,"bindMatrix"),Rt.setOptional(Z,re,"bindMatrixInverse");const bt=re.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),Rt.setValue(Z,"boneTexture",bt.boneTexture,te))}re.isBatchedMesh&&(Rt.setOptional(Z,re,"batchingTexture"),Rt.setValue(Z,"batchingTexture",re._matricesTexture,te),Rt.setOptional(Z,re,"batchingIdTexture"),Rt.setValue(Z,"batchingIdTexture",re._indirectTexture,te),Rt.setOptional(Z,re,"batchingColorTexture"),re._colorsTexture!==null&&Rt.setValue(Z,"batchingColorTexture",re._colorsTexture,te));const Cn=le.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&B.update(re,le,mn),(di||Ze.receiveShadow!==re.receiveShadow)&&(Ze.receiveShadow=re.receiveShadow,Rt.setValue(Z,"receiveShadow",re.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&W.environment!==null&&(sn.envMapIntensity.value=W.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=k1()),di){if(Rt.setValue(Z,"toneMappingExposure",U.toneMappingExposure),Ze.needsLights&&_o(sn,Ni),De&&ae.fog===!0&&Ne.refreshFogUniforms(sn,De),Ne.refreshMaterialUniforms(sn,ae,ve,Re,L.state.transmissionRenderTarget[R.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){const bt=D;let Bt=0;for(const gn of L.state.lightProbeGridArray)gn.texture!==null&&(bt.textures[Bt]=gn.texture,bt.min[Bt]=gn.boundingBox.min,bt.max[Bt]=gn.boundingBox.max,bt.resolution[Bt]=gn.resolution,bt.intensity[Bt]=gn.intensity,Bt++);for(const gn in bt)bt[gn].length=Bt;sn.probesSH.value=bt.textures,sn.probesMin.value=bt.min,sn.probesMax.value=bt.max,sn.probesResolution.value=bt.resolution,sn.probesIntensity.value=bt.intensity}jl.upload(Z,Kt(Ze),sn,te)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(jl.upload(Z,Kt(Ze),sn,te),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Rt.setValue(Z,"center",re.center),Rt.setValue(Z,"modelViewMatrix",re.modelViewMatrix),Rt.setValue(Z,"normalMatrix",re.normalMatrix),Rt.setValue(Z,"modelMatrix",re.matrixWorld),ae.uniformsGroups!==void 0){const bt=ae.uniformsGroups;for(let Bt=0,gn=bt.length;Bt<gn;Bt++){const lr=bt[Bt];Fe.update(lr,mn),Fe.bind(lr,mn)}}return mn}function _o(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function ma(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,W,le){const ae=nt.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),nt.get(R.texture).__webglTexture=W,nt.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:le,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const le=nt.get(R);le.__webglFramebuffer=W,le.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,le=0){H=R,de=W,K=le;let ae=null,re=!1,De=!1;if(R){const Ie=nt.get(R);if(Ie.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(Z.FRAMEBUFFER,Ie.__webglFramebuffer),F.copy(R.viewport),j.copy(R.scissor),Ce=R.scissorTest,we.viewport(F),we.scissor(j),we.setScissorTest(Ce),V=-1;return}else if(Ie.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(Ie.__hasExternalTextures)te.rebindTextures(R,nt.get(R.texture).__webglTexture,nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const at=R.depthTexture;if(Ie.__boundDepthTexture!==at){if(at!==null&&nt.has(at)&&(R.width!==at.image.width||R.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(De=!0);const it=nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[W])?ae=it[W][le]:ae=it[W],re=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?ae=nt.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?ae=it[le]:ae=it,F.copy(R.viewport),j.copy(R.scissor),Ce=R.scissorTest}else F.copy(Ye).multiplyScalar(ve).round(),j.copy(ct).multiplyScalar(ve).round(),Ce=Xe;if(le!==0&&(ae=z),we.bindFramebuffer(Z.FRAMEBUFFER,ae)&&we.drawBuffers(R,ae),we.viewport(F),we.scissor(j),we.setScissorTest(Ce),re){const Ie=nt.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,le)}else if(De){const Ie=W;for(let Be=0;Be<R.textures.length;Be++){const it=nt.get(R.textures[Be]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Be,it.__webglTexture,le,Ie)}}else if(R!==null&&le!==0){const Ie=nt.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ie.__webglTexture,le)}V=-1};function xo(R){const W=nt.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=Ut.textureFormatReadable(R.format),W.__typeReadable=Ut.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,le,ae,re,De,$e,Ie=0){if(!(R&&R.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$e!==void 0&&(Be=Be[$e]),Array.isArray(Be)&&(Be=Be[0]),Be){const it=we.getBoundFramebuffer(Z.READ_FRAMEBUFFER);we.bindFramebuffer(Z.READ_FRAMEBUFFER,Be);try{const at=R.textures[Ie],vt=at.format,Je=at.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ie);const _t=xo(at);if(_t.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-ae&&le>=0&&le<=R.height-re&&Z.readPixels(W,le,ae,re,be.convert(vt),be.convert(Je),De)}finally{we.bindFramebuffer(Z.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(R,W,le,ae,re,De,$e,Ie=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$e!==void 0&&(Be=Be[$e]),Array.isArray(Be)&&(Be=Be[0]),Be)if(W>=0&&W<=R.width-ae&&le>=0&&le<=R.height-re){const it=we.getBoundFramebuffer(Z.READ_FRAMEBUFFER);we.bindFramebuffer(Z.READ_FRAMEBUFFER,Be);const at=R.textures[Ie],vt=at.format,Je=at.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ie);const _t=xo(at);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Gt),Z.bufferData(Z.PIXEL_PACK_BUFFER,De.byteLength,Z.STREAM_READ),Z.readPixels(W,le,ae,re,be.convert(vt),be.convert(Je),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(Z.READ_FRAMEBUFFER,it);const Ot=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await G_(Z,Ot,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Gt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,De),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Gt),Z.deleteSync(Ot),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,le=0){const ae=Math.pow(2,-le),re=Math.floor(R.image.width*ae),De=Math.floor(R.image.height*ae),$e=W!==null?W.x:0,Ie=W!==null?W.y:0;te.setTexture2D(R,0),we.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,le,0,0,$e,Ie,re,De),we.unbindTexture()},this.copyTextureToTexture=function(R,W,le=null,ae=null,re=0,De=0){let $e,Ie,Be,it,at,vt,Je,_t,Gt;const Ot=R.isCompressedTexture?R.mipmaps[De]:R.image;if(le!==null)$e=le.max.x-le.min.x,Ie=le.max.y-le.min.y,Be=le.isBox3?le.max.z-le.min.z:1,it=le.min.x,at=le.min.y,vt=le.isBox3?le.min.z:0;else{const Rt=Math.pow(2,-re);$e=Math.floor(R.width*Rt),Ie=Math.floor(R.height*Rt),R.isDataArrayTexture?Be=Ot.depth:R.isData3DTexture?Be=Math.floor(Ot.depth*Rt):Be=1,it=0,at=0,vt=0}ae!==null?(Je=ae.x,_t=ae.y,Gt=ae.z):(Je=0,_t=0,Gt=0);const Lt=be.convert(W.format),an=be.convert(W.type);let Ze;W.isData3DTexture?(te.setTexture3D(W,0),Ze=Z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(te.setTexture2DArray(W,0),Ze=Z.TEXTURE_2D_ARRAY):(te.setTexture2D(W,0),Ze=Z.TEXTURE_2D),we.activeTexture(Z.TEXTURE0),we.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,W.flipY),we.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),we.pixelStorei(Z.UNPACK_ALIGNMENT,W.unpackAlignment);const pn=we.getParameter(Z.UNPACK_ROW_LENGTH),et=we.getParameter(Z.UNPACK_IMAGE_HEIGHT),bi=we.getParameter(Z.UNPACK_SKIP_PIXELS),mn=we.getParameter(Z.UNPACK_SKIP_ROWS),or=we.getParameter(Z.UNPACK_SKIP_IMAGES);we.pixelStorei(Z.UNPACK_ROW_LENGTH,Ot.width),we.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ot.height),we.pixelStorei(Z.UNPACK_SKIP_PIXELS,it),we.pixelStorei(Z.UNPACK_SKIP_ROWS,at),we.pixelStorei(Z.UNPACK_SKIP_IMAGES,vt);const di=R.isDataArrayTexture||R.isData3DTexture,Ni=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const Rt=nt.get(R),sn=nt.get(W),Cn=nt.get(Rt.__renderTarget),bt=nt.get(sn.__renderTarget);we.bindFramebuffer(Z.READ_FRAMEBUFFER,Cn.__webglFramebuffer),we.bindFramebuffer(Z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Bt=0;Bt<Be;Bt++)di&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,nt.get(R).__webglTexture,re,vt+Bt),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,nt.get(W).__webglTexture,De,Gt+Bt)),Z.blitFramebuffer(it,at,it+$e,at+Ie,Je,_t,Je+$e,_t+Ie,Z.DEPTH_BUFFER_BIT,Z.NEAREST);we.bindFramebuffer(Z.READ_FRAMEBUFFER,null),we.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(re!==0||R.isRenderTargetTexture||nt.has(R)){const Rt=nt.get(R),sn=nt.get(W);we.bindFramebuffer(Z.READ_FRAMEBUFFER,ne),we.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ie);for(let Cn=0;Cn<Be;Cn++)di?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Rt.__webglTexture,re,vt+Cn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Rt.__webglTexture,re),Ni?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,sn.__webglTexture,De,Gt+Cn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,sn.__webglTexture,De),re!==0?Z.blitFramebuffer(it,at,it+$e,at+Ie,Je,_t,Je+$e,_t+Ie,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ni?Z.copyTexSubImage3D(Ze,De,Je,_t,Gt+Cn,it,at,$e,Ie):Z.copyTexSubImage2D(Ze,De,Je,_t,it,at,$e,Ie);we.bindFramebuffer(Z.READ_FRAMEBUFFER,null),we.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ni?R.isDataTexture||R.isData3DTexture?Z.texSubImage3D(Ze,De,Je,_t,Gt,$e,Ie,Be,Lt,an,Ot.data):W.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ze,De,Je,_t,Gt,Ot.width,Ot.height,Be,Lt,Ot.data):Z.texSubImage3D(Ze,De,Je,_t,Gt,$e,Ie,Be,Lt,an,Ot):R.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,De,Je,_t,$e,Ie,Lt,an,Ot.data):R.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,De,Je,_t,Ot.width,Ot.height,Lt,Ot.data):Z.texSubImage2D(Z.TEXTURE_2D,De,Je,_t,$e,Ie,Lt,an,Ot);we.pixelStorei(Z.UNPACK_ROW_LENGTH,pn),we.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,et),we.pixelStorei(Z.UNPACK_SKIP_PIXELS,bi),we.pixelStorei(Z.UNPACK_SKIP_ROWS,mn),we.pixelStorei(Z.UNPACK_SKIP_IMAGES,or),De===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ze),we.unbindTexture()},this.initRenderTarget=function(R){nt.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){de=0,K=0,H=null,we.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}const ra={moisturizer:{id:2,key:"moisturizer",kind:"jar",label:"Cloud Nine Moisturizer",eyebrow:"SIGNATURE CREAM JAR",volume:"50 ML · 1.7 FL OZ",price:32,bodyColor:"#ece2d8",lidColor:"#d9b99b",collarColor:"#c8a36a",creamColor:"#f7efe6",labelBg:"#f6f1ea",labelAccent:"#9c7d63",swatch:"#e5cbb5",glowColor:"#e9d2be",tagText:"CERAMIDES · SQUALANE",badge:"01",caption:"Whipped barrier cream revealed as the lid lifts"},serum:{id:3,key:"serum",kind:"dropper",label:"Sunday Glow Serum",eyebrow:"GLASS DROPPER BOTTLE",volume:"30 ML · 1.0 FL OZ",price:38,bodyColor:"#d8a24a",lidColor:"#efe9dc",collarColor:"#c9a45f",creamColor:"#e8a838",labelBg:"#f6f2e8",labelAccent:"#b48436",swatch:"#e2bf73",glowColor:"#f0dfa8",tagText:"VITAMIN C · NIACINAMIDE",badge:"02",caption:"Glass pipette rises smoothly with a glowing serum drop"},cleanser:{id:1,key:"cleanser",kind:"pump",label:"Dew Drop Cleanser",eyebrow:"FROSTED PUMP BOTTLE",volume:"150 ML · 5.0 FL OZ",price:24,bodyColor:"#cad8c8",lidColor:"#f3efe6",collarColor:"#788f79",creamColor:"#eef5ee",labelBg:"#f4f6f0",labelAccent:"#4d6b53",swatch:"#bdd0ba",glowColor:"#d6e5d4",tagText:"OAT EXTRACT · ALOE",badge:"03",caption:"Unlock the pump collar to see the frosted internal stem"},mask:{id:5,key:"mask",kind:"jar",label:"Velvet Clay Detox Mask",eyebrow:"APOTHECARY MASK JAR",volume:"75 ML · 2.5 FL OZ",price:34,bodyColor:"#dfc3bd",lidColor:"#f2ebe3",collarColor:"#b48774",creamColor:"#d9a9a0",labelBg:"#f8f2ef",labelAccent:"#9c685e",swatch:"#d6aaa2",glowColor:"#ecd6d1",tagText:"ROSE KAOLIN · HIBISCUS",badge:"04",caption:"Rose kaolin botanical mask swirled inside matte ceramic"}},z1=Object.values(ra);function G1(a){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.fillStyle=a.labelBg,t.fillRect(0,0,e.width,e.height),t.fillStyle=a.labelAccent,t.globalAlpha=.35,t.fillRect(0,28,e.width,2),t.fillRect(0,e.height-30,e.width,2),t.globalAlpha=1;const r=512;t.textAlign="center",t.fillStyle=a.labelAccent,t.font="600 18px 'DM Sans', system-ui, sans-serif",t.fillText("V I K K Y ' S   F A C T O R Y",r,118),t.fillStyle="#c88e69",t.font="34px serif",t.fillText("✳",r,168),t.fillStyle="#263b32",t.font="500 54px 'Playfair Display', Georgia, serif";const o=a.label.split(" ");o.length>=3?(t.fillText(o.slice(0,2).join(" "),r,245),t.font="italic 500 50px 'Playfair Display', Georgia, serif",t.fillText(o.slice(2).join(" "),r,305)):t.fillText(a.label,r,265),t.fillStyle="#69796c",t.font="600 16px 'DM Sans', system-ui, sans-serif",t.fillText(a.tagText,r,372),t.fillStyle=a.labelAccent,t.font="500 16px 'DM Sans', system-ui, sans-serif",t.fillText(`${a.volume}  ·  SMALL BATCH`,r,424);const l=p=>{t.textAlign="center",t.fillStyle=a.labelAccent,t.font="700 15px 'DM Sans', system-ui, sans-serif",t.fillText("BOTANICAL RITUAL",p,130),t.fillStyle="#263b32",t.font="italic 24px 'Playfair Display', Georgia, serif",t.fillText("Kind to skin, always.",p,182),t.fillStyle="#6b786d",t.font="500 15px 'DM Sans', system-ui, sans-serif",t.fillText("FORMULATED IN SMALL BATCHES",p,250),t.fillText("DERMATOLOGIST TESTED · VEGAN",p,280),t.fillText("CRUELTY FREE · REFILLABLE",p,310),t.strokeStyle=a.labelAccent,t.globalAlpha=.5,t.lineWidth=2,t.strokeRect(p-64,348,128,48),t.globalAlpha=1,t.fillStyle="#263b32",t.font="700 16px 'DM Sans', system-ui, sans-serif",t.fillText(`LAB № ${a.badge}`,p,378)};l(100),l(924);const u=new bx(e);return u.colorSpace=jn,u.anisotropy=4,u.wrapS=tc,u.needsUpdate=!0,u}function H1(a){const e=new fo(a),t=new zg;t.background=new At("#f5f1e8");const r=new pt(new Ur(14,10),new Zs({color:"#fff8ee",side:ei}));r.position.set(-7,6,7),r.lookAt(0,0,0),t.add(r);const o=new pt(new Ur(12,12),new Zs({color:"#e5eee4",side:ei}));o.position.set(8,3,5),o.lookAt(0,0,0),t.add(o);const l=new pt(new Ur(16,16),new Zs({color:"#ffffff",side:ei}));l.position.set(0,10,0),l.rotation.x=Math.PI/2,t.add(l);const u=new pt(new Ur(12,8),new Zs({color:"#f8dfc4",side:ei}));u.position.set(0,2,-9),t.add(u);const p=e.fromScene(t,.04);return e.dispose(),p}function og(a){const e=new Ir,t=new Ir,r=new Ir,o=new Ir,l=G1(a),u=[l],p=new Cr({color:a.bodyColor,roughness:.28,metalness:.02,clearcoat:.45,clearcoatRoughness:.24}),f=new Cr({color:a.lidColor,roughness:.24,metalness:.06,clearcoat:.55,clearcoatRoughness:.18}),g=new Qs({color:a.collarColor,roughness:.22,metalness:.88}),v=new Qs({map:l,roughness:.62,metalness:0});u.push(p,f,g,v);let M={liftY:1.55,tiltX:-.22,twistY:.9,fxRise:.85};if(a.kind==="jar"){const D=[new We(0,-.92),new We(1.06,-.92),new We(1.24,-.82),new We(1.3,-.58),new We(1.3,.4),new We(1.2,.55),new We(1.08,.58),new We(1.08,.72),new We(.95,.72),new We(.95,.3)],I=new io(D,64),L=new pt(I,p);L.castShadow=!0,L.receiveShadow=!0,t.add(L),u.push(I);const _=new Pr(1.08,.045,20,64),N=new pt(_,g);N.rotation.x=Math.PI/2,N.position.y=.58,t.add(N),u.push(_);const G=new Pr(1.07,.022,12,64),U=new pt(G,g);U.rotation.x=Math.PI/2,U.position.y=.67,t.add(U),u.push(G);const X=new hn(1.306,1.306,.86,64,1,!0),Q=new pt(X,v);Q.position.y=-.1,Q.rotation.y=Math.PI,t.add(Q),u.push(X);const z=new Cr({color:a.creamColor,roughness:.16,metalness:0,clearcoat:.78,clearcoatRoughness:.12}),ne=new hn(.96,.96,.16,48),ie=new pt(ne,z);ie.position.y=.5,t.add(ie);const de=new aa(.62,36,24,0,Math.PI*2,0,Math.PI*.45),K=new pt(de,z);K.position.y=.36,K.scale.set(1.22,.58,1.22),t.add(K);const H=new bf(.28,.34,32),V=new pt(H,z);V.position.set(.06,.7,.04),V.rotation.z=-.35,V.rotation.x=.18,t.add(V),u.push(z,ne,de,H);const q=new hn(1.22,1.25,.46,64),F=new pt(q,f);F.position.y=.8,F.castShadow=!0,r.add(F);const j=new Pr(1.16,.075,20,64),Ce=new pt(j,f);Ce.rotation.x=Math.PI/2,Ce.position.y=1,r.add(Ce);const ee=new hn(1.12,1.12,.04,64),ge=new pt(ee,g);ge.position.y=1.06,r.add(ge);const xe=new Pr(1.24,.025,14,64),Re=new pt(xe,g);Re.rotation.x=Math.PI/2,Re.position.y=.58,r.add(Re),u.push(q,j,ee,xe);const ve=new hn(.42,.42,.015,40),Oe=new pt(ve,f);Oe.position.y=1.078,r.add(Oe),u.push(ve);const gt=new Cr({color:a.creamColor,roughness:.08,metalness:.05,transmission:.25,clearcoat:1}),Ye=new aa(.085,24,24);[[-.55,.78,.35,.9],[.48,.88,.22,1.1],[.12,.98,-.45,.72],[-.25,.86,-.35,.65],[.62,.74,-.22,.55]].forEach(([Xe,rt,Ft,Et],tn)=>{const yt=new pt(Ye,gt);yt.position.set(Xe,rt,Ft),yt.scale.setScalar(Et),yt.userData={baseY:rt,phase:tn*1.35,baseScale:Et},o.add(yt)}),u.push(gt,Ye),M={liftY:1.48,tiltX:-.26,twistY:.95,fxRise:.7}}else if(a.kind==="dropper"){const D=new Cr({color:"#d49a43",roughness:.09,metalness:0,transmission:.62,thickness:.65,ior:1.48,clearcoat:1,transparent:!0,opacity:.92}),I=new Cr({color:"#e6a735",roughness:.06,metalness:.04,emissive:"#a06614",emissiveIntensity:.16,clearcoat:.9});u.push(D,I);const L=[new We(0,-1.18),new We(.72,-1.18),new We(.84,-1.06),new We(.86,-.92),new We(.86,.3),new We(.78,.56),new We(.42,.78),new We(.36,.88),new We(.36,1.08),new We(.28,1.08)],_=new io(L,64),N=new pt(_,D);N.castShadow=!0,t.add(N);const G=new hn(.74,.74,1.24,48),U=new pt(G,I);U.position.y=-.46,t.add(U);const X=new hn(.39,.4,.16,48),Q=new pt(X,g);Q.position.y=.92,t.add(Q);const z=new hn(.868,.868,1.05,64,1,!0),ne=new pt(z,v);ne.position.y=-.34,ne.rotation.y=Math.PI,t.add(ne),u.push(_,G,X,z);const ie=new hn(.43,.44,.34,48),de=new pt(ie,g);de.position.y=1.08,r.add(de);const K=new Cf(.22,.32,16,32),H=new pt(K,f);H.position.y=1.48,r.add(H);const V=new Cr({color:"#fff8eb",roughness:.06,transmission:.78,ior:1.5,transparent:!0,opacity:.72}),q=new hn(.085,.055,1.42,24),F=new pt(q,V);F.position.y=.24,r.add(F);const j=new hn(.05,.032,.56,20),Ce=new pt(j,I);Ce.position.y=-.18,r.add(Ce);const ee=new aa(.088,24,24),ge=new pt(ee,I);ge.position.y=-.56,ge.scale.set(.85,1.25,.85),r.add(ge),u.push(ie,K,V,q,j,ee);const xe=new aa(.068,20,20);[[-.45,1,.25,.9],[.42,1.15,-.2,1],[.2,.92,.42,.7],[-.25,1.22,-.35,.6]].forEach(([ve,Oe,gt,Ye],ct)=>{const Xe=new pt(xe,I);Xe.position.set(ve,Oe,gt),Xe.scale.setScalar(Ye),Xe.userData={baseY:Oe,phase:ct*1.6,baseScale:Ye},o.add(Xe)}),u.push(xe),M={liftY:1.56,tiltX:-.14,twistY:1.2,fxRise:.45}}else{const D=[new We(0,-1.24),new We(.76,-1.24),new We(.9,-1.12),new We(.92,.56),new We(.84,.78),new We(.42,.92),new We(.38,1.02)],I=new io(D,64),L=new pt(I,p);L.castShadow=!0,L.receiveShadow=!0,t.add(L);const _=new hn(.41,.43,.22,48),N=new pt(_,g);N.position.y=1.02,t.add(N);const G=new hn(.928,.928,1.25,64,1,!0),U=new pt(G,v);U.position.y=-.32,U.rotation.y=Math.PI,t.add(U),u.push(I,_,G);const X=new hn(.45,.45,.26,48),Q=new pt(X,f);Q.position.y=1.15,r.add(Q);const z=new hn(.14,.14,.95,28),ne=new pt(z,g);ne.position.y=.92,r.add(ne);const ie=new hn(.28,.3,.24,36),de=new pt(ie,f);de.position.y=1.52,r.add(de);const K=new ss(.22,.11,.68),H=new pt(K,f);H.position.set(0,1.52,.38),H.rotation.x=.12,r.add(H),u.push(X,z,ie,K);const V=new Cr({color:"#e6f2e8",roughness:.05,transmission:.72,ior:1.38,clearcoat:1,transparent:!0,opacity:.85}),q=new aa(.095,24,24);[[.08,1.25,.72,1.1],[-.25,1.18,.55,.75],[.34,1.35,.48,.62],[-.08,1.48,.82,.5],[.42,1.1,.18,.85]].forEach(([j,Ce,ee,ge],xe)=>{const Re=new pt(q,V);Re.position.set(j,Ce,ee),Re.scale.setScalar(ge),Re.userData={baseY:Ce,phase:xe*1.15,baseScale:ge},o.add(Re)}),u.push(V,q),M={liftY:1.05,tiltX:-.06,twistY:.75,fxRise:.55}}const x=new Qs({color:"#ece5da",roughness:.84,metalness:.02}),E=new hn(1.78,1.92,.24,64),T=new pt(E,x);T.position.y=a.kind==="jar"?-1.16:-1.42,T.receiveShadow=!0,e.add(T);const C=new Pr(1.88,.014,14,80),y=new pt(C,g);y.rotation.x=Math.PI/2,y.position.y=a.kind==="jar"?-1.035:-1.295,e.add(y);const S=new Qs({color:a.collarColor,roughness:.35,metalness:.65,transparent:!0,opacity:.38}),P=new Pr(2.18,.01,12,96),k=new pt(P,S);return k.rotation.x=Math.PI*.44,k.rotation.y=.25,k.position.y=-.15,e.add(k),u.push(x,E,C,S,P),e.add(t),e.add(r),e.add(o),{root:e,baseGroup:t,lidGroup:r,fxGroup:o,orbitRing:k,openConfig:M,disposables:u}}function lg({activeKey:a="moisturizer",onSelectKey:e,onAddProduct:t,onInspectProduct:r,compact:o=!1,showControls:l=!0}){const u=Ge.useRef(null),p=Ge.useRef(null),[f,g]=Ge.useState(!0),[v,M]=Ge.useState(18),[x,E]=Ge.useState(!1),[T,C]=Ge.useState(null),y=Ge.useRef(-.28),S=Ge.useRef(-.28),P=Ge.useRef(.06),k=Ge.useRef(.06),D=Ge.useRef(.18),I=Ge.useRef(.18),L=Ge.useRef(null),_=Ge.useRef(!1),N=Ge.useRef(0),G=Ge.useRef(0),U=Ge.useRef(0),X=Ge.useRef(null),Q=Ge.useRef(null),z=ra[a]||ra.moisturizer;Ge.useEffect(()=>{L.current=T,T!==null&&(D.current=T)},[T]),Ge.useEffect(()=>{const H=p.current;if(!H)return;let V;try{V=new B1({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{g(!1);return}V.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),V.setSize(H.clientWidth||520,H.clientHeight||520),V.toneMapping=gf,V.toneMappingExposure=1.08,V.shadowMap.enabled=!0,V.shadowMap.type=hg,H.innerHTML="",H.appendChild(V.domElement);const q=new zg;Q.current=q;const F=H1(V);q.environment=F.texture;const j=new Mi(34,(H.clientWidth||520)/(H.clientHeight||520),.1,100);j.position.set(0,.88,o?6.9:6.7),j.lookAt(0,.1,0);const Ce=new Ox("#fffdf8","#d7e0d2",1.15);q.add(Ce);const ee=new _d("#fff6ea",1.85);ee.position.set(-4.5,6.2,5.2),ee.castShadow=!0,ee.shadow.mapSize.set(1024,1024),ee.shadow.radius=6,q.add(ee);const ge=new _d("#dce8dc",.72);ge.position.set(5.2,2,3),q.add(ge);const xe=new _d("#f0cba4",1.1);xe.position.set(.5,3.5,-5.5),q.add(xe);const Re=og(ra[a]||ra.moisturizer);q.add(Re.root),X.current=Re;const ve=new ResizeObserver(ct=>{var rt;const Xe=(rt=ct[0])==null?void 0:rt.contentRect;!Xe||!Xe.width||!Xe.height||(j.aspect=Xe.width/Xe.height,j.updateProjectionMatrix(),V.setSize(Xe.width,Xe.height))});ve.observe(H);let Oe=0;const gt=new Gx,Ye=()=>{Oe=requestAnimationFrame(Ye);const ct=gt.getElapsedTime();S.current+=(y.current-S.current)*.085,k.current+=(P.current-k.current)*.075,I.current+=(D.current-I.current)*.095;const Xe=X.current;if(Xe){const rt=Math.max(0,Math.min(1,I.current)),Ft=Math.sin(ct*1.45)*.065;Xe.root.rotation.y=S.current,Xe.root.rotation.x=k.current,Xe.root.position.y=Ft,Xe.lidGroup.position.y=rt*Xe.openConfig.liftY,Xe.lidGroup.position.z=-rt*.16,Xe.lidGroup.rotation.x=rt*Xe.openConfig.tiltX,Xe.lidGroup.rotation.y=rt*Xe.openConfig.twistY,Xe.fxGroup.children.forEach(Et=>{const{baseY:tn,phase:yt,baseScale:zt}=Et.userData,Mt=rx.smoothstep(rt,.08,.72);Et.visible=Mt>.02,Et.scale.setScalar(zt*Mt*(.9+.14*Math.sin(ct*2.2+yt))),Et.position.y=tn+Mt*Xe.openConfig.fxRise+Math.sin(ct*2+yt)*.09}),Xe.orbitRing.rotation.z=ct*.22,Xe.orbitRing.position.y=-.15+rt*.18,performance.now()-U.current>80&&(U.current=performance.now(),M(Math.round(rt*100)))}V.render(q,j)};return Ye(),()=>{cancelAnimationFrame(Oe),ve.disconnect(),X.current&&(q.remove(X.current.root),X.current.disposables.forEach(ct=>{var Xe;return(Xe=ct.dispose)==null?void 0:Xe.call(ct)})),F.dispose(),V.dispose()}},[o]),Ge.useEffect(()=>{const H=Q.current;if(!H)return;X.current&&(H.remove(X.current.root),X.current.disposables.forEach(q=>{var F;return(F=q.dispose)==null?void 0:F.call(q)}));const V=og(ra[a]||ra.moisturizer);H.add(V.root),X.current=V},[a]),Ge.useEffect(()=>{const H=q=>{const F=u.current;if(!F)return;const j=F.getBoundingClientRect();if(j.bottom<0||j.top>window.innerHeight)return;if(_.current){const xe=q.clientX-N.current;y.current=G.current+xe*.012;return}const Ce=q.clientX/Math.max(window.innerWidth,1)*2-1;y.current=Ce*Math.PI*.92;const ee=Math.max(0,Math.min(1,q.clientY/Math.max(window.innerHeight,1))),ge=Math.max(0,Math.min(1,1-ee*1.18+.08));P.current=(ee-.5)*.24,L.current===null&&(D.current=ge),x||E(!0)},V=()=>{_.current=!1};return window.addEventListener("pointermove",H,{passive:!0}),window.addEventListener("pointerup",V),()=>{window.removeEventListener("pointermove",H),window.removeEventListener("pointerup",V)}},[x]);const ne=H=>{_.current=!0,N.current=H.clientX,G.current=y.current,E(!0)},ie=()=>{E(!0),C(T===null?v>50?0:1:T===1?0:1)},de=()=>{C(null)},K=v>=45;return h.createElement("div",{ref:u,className:`hero3d-stage ${o?"compact":""}`,style:{"--stage-glow":z.glowColor}},h.createElement("div",{className:"hero3d-aurora","aria-hidden":"true"}),h.createElement("div",{className:"hero3d-grid-floor","aria-hidden":"true"}),h.createElement("div",{className:"hero3d-hud-top"},h.createElement("div",{className:"hero3d-badge"},h.createElement(ec,{size:13}),h.createElement("span",null,"INTERACTIVE 3D")),h.createElement("button",{type:"button",className:`hero3d-status-pill ${K?"open":""}`,onClick:ie,title:"Click to toggle Open / Close, or move cursor up / down"},K?h.createElement(Jv,{size:13}):h.createElement(Xl,{size:13}),h.createElement("span",null,K?`OPEN · ${v}%`:`SEALED · ${v}%`),h.createElement("i",{className:"hero3d-status-bar"},h.createElement("em",{style:{width:`${v}%`}})))),h.createElement("div",{className:"hero3d-canvas-wrap",onPointerDown:ne,role:"img","aria-label":`Interactive 3D model of ${z.label}. Move cursor left or right to rotate, up or down to open or close.`},f?h.createElement("div",{ref:p,className:"hero3d-canvas-host"}):h.createElement("div",{className:"hero3d-fallback"},h.createElement(dg,{size:40}),h.createElement("strong",null,z.label),h.createElement("span",null,"3D preview requires WebGL"))),h.createElement("div",{className:`hero3d-gesture-hint ${x?"subtle":""}`},h.createElement("span",null,h.createElement(i_,{size:12})," Move left/right to rotate"),h.createElement("span",{className:"hint-dot"},"·"),h.createElement("span",null,"Move up/down to ",K?"close":"open"),T!==null&&h.createElement("button",{type:"button",className:"hint-reset",onClick:de},"Resume cursor")),l&&h.createElement("div",{className:"hero3d-hud-bottom"},h.createElement("div",{className:"hero3d-switcher",role:"tablist","aria-label":"Choose 3D product"},z1.map(H=>h.createElement("button",{key:H.key,type:"button",role:"tab","aria-selected":a===H.key,className:`hero3d-swatch-btn ${a===H.key?"active":""}`,onClick:()=>{e==null||e(H.key),C(null)}},h.createElement("span",{className:"swatch-dot",style:{background:H.swatch}}),h.createElement("span",{className:"swatch-label"},H.label.split(" ")[0])))),h.createElement("div",{className:"hero3d-active-meta"},h.createElement("button",{type:"button",className:"hero3d-meta-title",onClick:()=>r==null?void 0:r(z.id)},h.createElement("small",null,z.eyebrow),h.createElement("strong",null,z.label)),h.createElement("button",{type:"button",className:"hero3d-add-btn",onClick:()=>t==null?void 0:t(z.id),"aria-label":`Add ${z.label} to bag`},h.createElement(hf,{size:14}),h.createElement("span",null,"$",z.price)))))}function kr({onClose:a,title:e,eyebrow:t,children:r,wide:o=!1}){return h.createElement("div",{className:"modal-backdrop",onClick:a,role:"dialog","aria-modal":"true"},h.createElement("div",{className:`modal-card ${o?"wide":""}`,onClick:l=>l.stopPropagation()},h.createElement("div",{className:"modal-head"},h.createElement("div",null,t&&h.createElement("p",{className:"eyebrow"},t),h.createElement("h2",null,e)),h.createElement("button",{type:"button",className:"icon-button",onClick:a,"aria-label":"Close dialog"},h.createElement(Qa,{size:20}))),h.createElement("div",{className:"modal-body"},r)))}function V1({products:a,onClose:e,onOpenProduct:t,onAddToCart:r}){const[o,l]=Ge.useState(""),u=["Vitamin C","Cleanser","Barrier","SPF","Eye Cream","Set"],p=Ge.useMemo(()=>{const f=o.trim().toLowerCase();return f?a.filter(g=>g.name.toLowerCase().includes(f)||g.type.toLowerCase().includes(f)||g.category.toLowerCase().includes(f)||g.description.toLowerCase().includes(f)||g.ingredients.some(v=>v.toLowerCase().includes(f))||g.tag&&g.tag.toLowerCase().includes(f)):a.slice(0,6)},[a,o]);return h.createElement(kr,{onClose:e,eyebrow:"VIKKY'S FACTORY SEARCH",title:h.createElement(h.Fragment,null,"Find your ",h.createElement("em",null,"formula.")),wide:!0},h.createElement("div",{className:"search-box"},h.createElement(wd,{size:18}),h.createElement("input",{autoFocus:!0,type:"text",value:o,onChange:f=>l(f.target.value),placeholder:"Search cleansers, niacinamide, SPF, sets..."}),o&&h.createElement("button",{type:"button",className:"icon-button",onClick:()=>l(""),"aria-label":"Clear search"},h.createElement(Qa,{size:16}))),h.createElement("div",{className:"trend-row"},h.createElement("span",null,"TRENDING"),u.map(f=>h.createElement("button",{key:f,type:"button",className:"trend-chip",onClick:()=>l(f)},f))),p.length===0?h.createElement("div",{className:"modal-empty"},h.createElement("p",null,"No formulas matched “",o,"”. Try searching for ",h.createElement("em",null,"serum"),", ",h.createElement("em",null,"clay"),", or ",h.createElement("em",null,"hydration"),"."),h.createElement("button",{type:"button",className:"pill-button dark",onClick:()=>l("")},"SHOW ALL PRODUCTS")):h.createElement("div",{className:"search-results"},p.map(f=>h.createElement("div",{className:"search-result-row",key:f.id},h.createElement("img",{src:f.image,alt:f.name,onClick:()=>{t(f),e()}}),h.createElement("div",{className:"search-result-info",onClick:()=>{t(f),e()}},h.createElement("small",null,f.category," · ",f.size),h.createElement("strong",null,f.name),h.createElement("span",null,"$",f.price,".00")),h.createElement("div",{className:"search-result-actions"},h.createElement("button",{type:"button",className:"mini-btn ghost",onClick:()=>{t(f),e()}},"VIEW"),h.createElement("button",{type:"button",className:"mini-btn dark",onClick:()=>r(f)},h.createElement(ao,{size:13})," ADD"))))))}function W1({products:a,wishlistIds:e,onClose:t,onToggleWish:r,onAddToCart:o,onAddAll:l,onOpenProduct:u}){const p=a.filter(f=>e.includes(f.id));return h.createElement("div",{className:"drawer-backdrop",onClick:t},h.createElement("aside",{className:"cart-drawer",onClick:f=>f.stopPropagation()},h.createElement("div",{className:"drawer-head"},h.createElement("div",null,h.createElement("p",{className:"eyebrow"},"YOUR SAVED EDIT"),h.createElement("h2",null,"Wishlist ",h.createElement("em",null,"(",p.length,")"))),h.createElement("button",{type:"button",className:"icon-button",onClick:t,"aria-label":"Close wishlist"},h.createElement(Qa,null))),p.length===0?h.createElement("div",{className:"empty-cart"},h.createElement("div",{className:"empty-flower"},h.createElement(ro,{size:42,strokeWidth:1.2})),h.createElement("h3",null,"Nothing saved",h.createElement("br",null),h.createElement("em",null,"just yet.")),h.createElement("p",null,"Tap the heart on any formula to keep your favorites right here."),h.createElement("button",{type:"button",className:"pill-button dark",onClick:t},"CONTINUE BROWSING ",h.createElement(Ei,{size:16}))):h.createElement(h.Fragment,null,h.createElement("div",{className:"cart-items"},p.map(f=>h.createElement("div",{className:"cart-item",key:f.id},h.createElement("img",{src:f.image,alt:f.name,style:{cursor:"pointer"},onClick:()=>{u(f),t()}}),h.createElement("div",{className:"cart-item-info"},h.createElement("span",null,f.type),h.createElement("h3",null,h.createElement("button",{type:"button",className:"plain-link",onClick:()=>{u(f),t()}},f.name)),h.createElement("b",null,"$",f.price,".00"),h.createElement("div",{className:"wish-item-actions"},h.createElement("button",{type:"button",className:"mini-btn dark",onClick:()=>o(f)},h.createElement(hf,{size:12})," MOVE TO BAG"))),h.createElement("button",{type:"button",className:"remove-item",onClick:()=>r(f.id)},"REMOVE")))),h.createElement("div",{className:"cart-summary"},h.createElement("button",{type:"button",className:"pill-button dark checkout",onClick:()=>{l(p),t()}},"ADD ALL ",p.length," TO BAG ",h.createElement(oa,{size:16}))))))}function X1({product:a,liked:e,onToggleWish:t,onClose:r,onAddToCart:o,onOpenFull:l}){const[u,p]=Ge.useState(1),[f,g]=Ge.useState("standard"),v=f==="refill"?Math.round(a.price*.85):a.price;return h.createElement(kr,{onClose:r,eyebrow:a.type,title:a.name,wide:!0},h.createElement("div",{className:"qv-grid"},h.createElement("div",{className:`qv-image ${a.color}`},h.createElement("img",{src:a.image,alt:a.name}),a.tag&&h.createElement("span",{className:"product-tag"},a.tag)),h.createElement("div",{className:"qv-info"},h.createElement("div",{className:"qv-rating"},h.createElement("span",{className:"stars"},Array.from({length:5}).map((M,x)=>h.createElement(pf,{key:x,size:13,fill:"currentColor"}))),h.createElement("span",null,a.rating.toFixed(1)," · ",a.reviews," reviews")),h.createElement("div",{className:"detail-price"},"$",v,".00 ",h.createElement("span",null," / ",f==="refill"?"Refill Pouch":a.size)),h.createElement("p",{className:"detail-description"},a.description),h.createElement("div",{className:"variant-row"},h.createElement("button",{type:"button",className:`variant-pill ${f==="standard"?"active":""}`,onClick:()=>g("standard")},h.createElement("strong",null,"Vessel · ",a.size),h.createElement("span",null,"$",a.price,".00")),h.createElement("button",{type:"button",className:`variant-pill ${f==="refill"?"active":""}`,onClick:()=>g("refill")},h.createElement("strong",null,"Eco Refill (−15%)"),h.createElement("span",null,"$",Math.round(a.price*.85),".00"))),h.createElement("div",{className:"qv-buy-row"},h.createElement("div",{className:"qty-control large"},h.createElement("button",{type:"button",onClick:()=>p(M=>Math.max(1,M-1)),"aria-label":"Decrease quantity"},h.createElement(Md,{size:14})),h.createElement("span",null,u),h.createElement("button",{type:"button",onClick:()=>p(M=>M+1),"aria-label":"Increase quantity"},h.createElement(ao,{size:14}))),h.createElement("button",{type:"button",className:"pill-button dark qv-add",onClick:()=>{o(a,u,f==="refill"?"Eco Refill":a.size,v),r()}},"ADD TO BAG — $",(v*u).toFixed(2)),h.createElement("button",{type:"button",className:`heart-inline ${e?"liked":""}`,onClick:()=>t(a.id),"aria-label":"Toggle wishlist"},h.createElement(ro,{size:18,fill:e?"currentColor":"none"}))),h.createElement("div",{className:"qv-ingredients"},h.createElement("span",null,"KEY BOTANICALS:")," ",a.ingredients.join(" · ")),h.createElement("button",{type:"button",className:"text-link qv-more",onClick:()=>{l(a),r()}},"OPEN FULL PRODUCT PAGE ",h.createElement(Ei,{size:15})))))}function Y1({products:a,onClose:e,onAddRoutine:t,onOpenProduct:r}){const[o,l]=Ge.useState(0),[u,p]=Ge.useState({skinType:"",goal:"",vibe:""}),f=[{key:"skinType",title:"How does your skin feel midday?",options:[{id:"dry",label:"Tight or thirsty",desc:"Loves creamy hydration & barrier support"},{id:"combo",label:"Balanced with shiny T-zone",desc:"Needs lightweight, breathable layers"},{id:"sensitive",label:"Delicate or easily flushed",desc:"Thrives with soothing, oat-rich calm"},{id:"oily",label:"Freshly dewy to oily",desc:"Enjoys clarifying clay & gentle mists"}]},{key:"goal",title:"What's your main glow goal right now?",options:[{id:"glow",label:"Bright, glassy radiance",desc:"Vitamin C, niacinamide & soft luminosity"},{id:"barrier",label:"Calm, bouncy barrier",desc:"Ceramides, squalane & daily protection"},{id:"clarify",label:"Smooth, refined texture",desc:"Botanical clay & gentle enzyme polish"},{id:"restore",label:"Overnight deep recovery",desc:"Rich facial oils & silk peptides"}]},{key:"vibe",title:"How much time do you have for your ritual?",options:[{id:"minimal",label:"2-minute essentials",desc:"Cleanse, hydrate & go"},{id:"balanced",label:"5-minute glow edit",desc:"A thoughtful layer for AM & PM"},{id:"spa",label:"Full Sunday spa moment",desc:"Mask, mist, oil & lock it all in"}]}],g=Ge.useMemo(()=>{const E=T=>a.find(C=>C.id===T)||a[0];return u.goal==="clarify"||u.skinType==="oily"?[E(1),E(5),E(6)]:u.goal==="restore"?[E(1),E(8),E(7)]:u.goal==="barrier"||u.skinType==="sensitive"?[E(1),E(2),E(4)]:[E(1),E(3),E(2)]},[u,a]),v=g.reduce((E,T)=>E+T.price,0),M=Math.round(v*.85),x=f[o];return h.createElement(kr,{onClose:e,eyebrow:o<3?`SKIN QUIZ · STEP 0${o+1} / 03`:"YOUR CURATED VIKKY'S FACTORY RITUAL",title:o<3?x.title:h.createElement(h.Fragment,null,"Meet your ",h.createElement("em",null,"match.")),wide:!0},o<3?h.createElement(h.Fragment,null,h.createElement("div",{className:"quiz-progress"},h.createElement("i",{style:{width:`${(o+1)/3*100}%`}})),h.createElement("div",{className:"quiz-options"},x.options.map(E=>h.createElement("button",{key:E.id,type:"button",className:`quiz-option ${u[x.key]===E.id?"active":""}`,onClick:()=>{p(T=>({...T,[x.key]:E.id})),l(T=>T+1)}},h.createElement("strong",null,E.label),h.createElement("span",null,E.desc)))),o>0&&h.createElement("button",{type:"button",className:"text-link",onClick:()=>l(E=>E-1)},"← PREVIOUS QUESTION")):h.createElement("div",{className:"quiz-results"},h.createElement("p",{className:"quiz-summary"},"Based on your answers (",h.createElement("strong",null,u.skinType||"balanced")," skin · ",h.createElement("strong",null,u.goal||"glow")," focus), here is your 3-step Vikky's Factory edit — bundle all three for ",h.createElement("strong",null,"15% off"),"."),h.createElement("div",{className:"quiz-grid"},g.map((E,T)=>h.createElement("div",{className:"quiz-card",key:E.id},h.createElement("span",{className:"quiz-step-label"},"STEP 0",T+1),h.createElement("img",{src:E.image,alt:E.name,onClick:()=>{r(E),e()}}),h.createElement("strong",null,E.name),h.createElement("small",null,"$",E.price,".00 · ",E.size)))),h.createElement("div",{className:"quiz-actions"},h.createElement("button",{type:"button",className:"pill-button dark",onClick:()=>{t(g),e()}},"ADD 3-STEP RITUAL — $",M,".00 (WAS $",v,") ",h.createElement(oa,{size:16})),h.createElement("button",{type:"button",className:"text-link",onClick:()=>l(0)},"RETAKE QUIZ"))))}function q1({article:a,relatedProduct:e,onClose:t,onOpenProduct:r,onAddToCart:o}){return h.createElement(kr,{onClose:t,eyebrow:`${a.tag} · ${a.readTime}`,title:a.title,wide:!0},h.createElement("div",{className:"article-hero-img"},h.createElement("img",{src:a.image,alt:a.title})),h.createElement("div",{className:"article-body"},a.paragraphs.map((l,u)=>h.createElement("p",{key:u},l))),e&&h.createElement("div",{className:"article-product-callout"},h.createElement("img",{src:e.image,alt:e.name}),h.createElement("div",null,h.createElement("small",null,"FEATURED IN THIS NOTE"),h.createElement("strong",null,e.name),h.createElement("span",null,"$",e.price,".00 · ",e.size)),h.createElement("div",{className:"article-callout-actions"},h.createElement("button",{type:"button",className:"mini-btn ghost",onClick:()=>{r(e),t()}},"INSPECT"),h.createElement("button",{type:"button",className:"mini-btn dark",onClick:()=>o(e)},"ADD TO BAG"))))}function K1({cart:a,subtotal:e,discount:t,promoCode:r,onClose:o,onOrderComplete:l}){const[u,p]=Ge.useState({name:"",email:"",address:"",city:"",postal:"",payment:"card"}),[f,g]=Ge.useState(""),[v,M]=Ge.useState(null),x=e-t>=50||e===0?0:6,E=Math.max(0,e-t+x),T=C=>{if(C.preventDefault(),!u.name.trim()||!u.email.includes("@")||!u.address.trim()||!u.city.trim()){g("Please fill in your name, valid email, street address, and city.");return}g("");const y=`VF-${Math.floor(1e5+Math.random()*9e5)}`;M(y),l(y)};return v?h.createElement(kr,{onClose:o,eyebrow:"ORDER CONFIRMED",title:h.createElement(h.Fragment,null,"Thank you, ",h.createElement("em",null,u.name.split(" ")[0]||"friend","."))},h.createElement("div",{className:"order-success"},h.createElement(fg,{size:52,className:"success-icon"}),h.createElement("h3",null,"Your Vikky's Factory order is being crafted."),h.createElement("p",{className:"order-id-pill"},"ORDER #",v),h.createElement("p",null,"We sent a demo receipt to ",h.createElement("strong",null,u.email),". Your botanicals will ship in recyclable honeycomb wrap within 24 hours."),h.createElement("div",{className:"order-success-meta"},h.createElement("span",null,h.createElement(a_,{size:15})," ",x===0?"Free Express Shipping":"$6.00 Standard Shipping"),h.createElement("span",null,h.createElement(n_,{size:15})," Total Paid: $",E.toFixed(2))),h.createElement("button",{type:"button",className:"pill-button dark",onClick:o},"BACK TO STOREFRONT ",h.createElement(oa,{size:16})))):h.createElement(kr,{onClose:o,eyebrow:"SECURE CHECKOUT · DEMO",title:h.createElement(h.Fragment,null,"Complete your ",h.createElement("em",null,"ritual.")),wide:!0},h.createElement("div",{className:"checkout-grid"},h.createElement("form",{className:"checkout-form",onSubmit:T},h.createElement("div",{className:"form-group"},h.createElement("label",{htmlFor:"co-name"},"FULL NAME"),h.createElement("input",{id:"co-name",type:"text",placeholder:"Ananya Sharma",value:u.name,onChange:C=>p({...u,name:C.target.value})})),h.createElement("div",{className:"form-group"},h.createElement("label",{htmlFor:"co-email"},"EMAIL ADDRESS"),h.createElement("input",{id:"co-email",type:"email",placeholder:"you@example.com",value:u.email,onChange:C=>p({...u,email:C.target.value})})),h.createElement("div",{className:"form-group"},h.createElement("label",{htmlFor:"co-addr"},"DELIVERY ADDRESS"),h.createElement("input",{id:"co-addr",type:"text",placeholder:"42 Botanical Lane, Apt 4B",value:u.address,onChange:C=>p({...u,address:C.target.value})})),h.createElement("div",{className:"form-two"},h.createElement("div",{className:"form-group"},h.createElement("label",{htmlFor:"co-city"},"CITY"),h.createElement("input",{id:"co-city",type:"text",placeholder:"Bengaluru",value:u.city,onChange:C=>p({...u,city:C.target.value})})),h.createElement("div",{className:"form-group"},h.createElement("label",{htmlFor:"co-zip"},"POSTAL CODE"),h.createElement("input",{id:"co-zip",type:"text",placeholder:"560001",value:u.postal,onChange:C=>p({...u,postal:C.target.value})}))),h.createElement("div",{className:"form-group"},h.createElement("label",null,"PAYMENT METHOD"),h.createElement("div",{className:"pay-methods"},[{id:"card",label:"Card"},{id:"upi",label:"UPI / Apple Pay"},{id:"cod",label:"Cash on Delivery"}].map(C=>h.createElement("button",{key:C.id,type:"button",className:`pay-pill ${u.payment===C.id?"active":""}`,onClick:()=>p({...u,payment:C.id})},h.createElement(jv,{size:14})," ",C.label)))),f&&h.createElement("p",{className:"form-error"},f),h.createElement("button",{type:"submit",className:"pill-button dark checkout"},"PLACE ORDER — $",E.toFixed(2)," ",h.createElement(oa,{size:16})),h.createElement("small",{className:"demo-disclaimer"},"This is a storefront demo — no real payment is charged.")),h.createElement("div",{className:"checkout-summary"},h.createElement("h4",null,"ORDER SUMMARY (",a.reduce((C,y)=>C+y.qty,0),")"),h.createElement("div",{className:"co-items"},a.map(C=>h.createElement("div",{className:"co-item",key:C.cartKey||C.id},h.createElement("img",{src:C.image,alt:C.name}),h.createElement("div",null,h.createElement("strong",null,C.name),h.createElement("span",null,C.variantLabel||C.size," × ",C.qty)),h.createElement("b",null,"$",(C.price*C.qty).toFixed(2))))),h.createElement("div",{className:"co-totals"},h.createElement("div",null,h.createElement("span",null,"Subtotal"),h.createElement("span",null,"$",e.toFixed(2))),t>0&&h.createElement("div",{className:"discount-line"},h.createElement("span",null,"Promo (",r,")"),h.createElement("span",null,"−$",t.toFixed(2))),h.createElement("div",null,h.createElement("span",null,"Shipping"),h.createElement("span",null,x===0?"FREE":`$${x.toFixed(2)}`)),h.createElement("div",{className:"co-grand"},h.createElement("strong",null,"Total"),h.createElement("strong",null,"$",E.toFixed(2)))))))}function $1({type:a,onClose:e,onNotify:t}){const[r,o]=Ge.useState({name:"",email:"",message:""}),[l,u]=Ge.useState(!1),p=v=>{var M;(M=navigator.clipboard)==null||M.writeText(v).catch(()=>{}),t==null||t(`Promo code ${v} copied!`)};if(a==="contact")return h.createElement(kr,{onClose:e,eyebrow:"GET IN TOUCH",title:h.createElement(h.Fragment,null,"Write to ",h.createElement("em",null,"Vikky's Factory."))},l?h.createElement("div",{className:"order-success"},h.createElement(fg,{size:46,className:"success-icon"}),h.createElement("h3",null,"Message received!"),h.createElement("p",null,"Our skin concierge replies within 1 business day at ",h.createElement("strong",null,r.email),"."),h.createElement("button",{type:"button",className:"pill-button dark",onClick:e},"DONE")):h.createElement("form",{className:"checkout-form",onSubmit:v=>{v.preventDefault(),!(!r.name.trim()||!r.email.includes("@")||!r.message.trim())&&u(!0)}},h.createElement("p",{className:"info-lead"},"Questions about ingredients, your routine, or a batch order? We're happy to help."),h.createElement("div",{className:"form-group"},h.createElement("label",{htmlFor:"ct-name"},"YOUR NAME"),h.createElement("input",{id:"ct-name",required:!0,value:r.name,onChange:v=>o({...r,name:v.target.value}),placeholder:"Your name"})),h.createElement("div",{className:"form-group"},h.createElement("label",{htmlFor:"ct-email"},"EMAIL"),h.createElement("input",{id:"ct-email",type:"email",required:!0,value:r.email,onChange:v=>o({...r,email:v.target.value}),placeholder:"you@example.com"})),h.createElement("div",{className:"form-group"},h.createElement("label",{htmlFor:"ct-msg"},"MESSAGE"),h.createElement("textarea",{id:"ct-msg",required:!0,rows:"4",value:r.message,onChange:v=>o({...r,message:v.target.value}),placeholder:"Tell us about your skin goals or order..."})),h.createElement("button",{type:"submit",className:"pill-button dark"},h.createElement(r_,{size:14})," SEND MESSAGE")));const f={shipping:{eyebrow:"SHIPPING & RETURNS",title:"Kind delivery, zero hassle.",items:[["Free Shipping","Orders over $50 qualify for complimentary carbon-neutral express shipping."],["Processing Time","Every Vikky's Factory order is packed fresh in recyclable honeycomb wrap within 24 hours."],["30-Day Glow Guarantee","Not in love with a texture? Return gently used vessels within 30 days for a full refund or swap."],["Eco Refill Program","Save 15% and cut packaging waste by 82% whenever you pick the Eco Refill variant."]]},faq:{eyebrow:"FREQUENTLY ASKED QUESTIONS",title:"Everything you wanted to ask.",items:[["Are all Vikky's Factory formulas vegan?","Yes — 100% plant-derived botanicals, dermatologist-tested, and strictly cruelty-free."],["How does the 3D product preview work?","On desktop, move your cursor left or right to rotate the vessel 360°, and move up or down to open or close the lid! You can also click the status pill or drag the model directly."],["Can I use a promo code?","Yes! Try code VIKKY10 for 10% off your first order, or FACTORY15 for 15% off inside your bag."],["Are products safe for sensitive skin?","All core essentials are fragrance-light, pH-balanced, and formulated with calming oat, aloe, and ceramides."]]},privacy:{eyebrow:"PRIVACY POLICY",title:"Your data stays yours.",items:[["Local Demo Storage","Your bag, wishlist, and newsletter state are stored locally in your browser via localStorage."],["Zero Third-Party Tracking","We never sell or share customer information with advertising networks."],["Questions?","Reach out anytime via our Contact Us form or hello@vikkysfactory.example."]]},terms:{eyebrow:"TERMS OF SERVICE",title:"Simple, transparent terms.",items:[["Small-Batch Craft","Natural botanical pigments and scents may vary slightly from harvest to harvest."],["Demo Storefront","This interactive storefront showcases Vikky's Factory products and checkout flow without processing live charges."],["Ingredient Safety","Always patch test before introducing a new active serum or exfoliant into your daily ritual."]]},promo:{eyebrow:"EXCLUSIVE OFFER",title:"Welcome to Vikky's Factory.",items:[["Free Shipping over $50","Automatically unlocked in your shopping bag with a live progress tracker."],["10% Off First Order","Apply code VIKKY10 in the shopping bag promo box."],["15% Off Bundle Edit","Complete the 3-step Skin Quiz or apply FACTORY15 for 15% off any order."]]}},g=f[a]||f.faq;return h.createElement(kr,{onClose:e,eyebrow:g.eyebrow,title:g.title},h.createElement("div",{className:"info-list"},g.items.map(([v,M])=>h.createElement("div",{className:"info-row",key:v},h.createElement("strong",null,v),h.createElement("p",null,M)))),(a==="promo"||a==="faq")&&h.createElement("div",{className:"promo-copy-row"},h.createElement("button",{type:"button",className:"promo-copy-btn",onClick:()=>p("VIKKY10")},h.createElement(ec,{size:13})," COPY VIKKY10 ",h.createElement(Ed,{size:13})),h.createElement("button",{type:"button",className:"promo-copy-btn",onClick:()=>p("FACTORY15")},h.createElement(js,{size:13})," COPY FACTORY15 ",h.createElement(Ed,{size:13}))))}function ff(a,e){try{const t=window.localStorage.getItem(a);return t?JSON.parse(t):e}catch{return e}}function Z1(){const[a,e]=Ge.useState("home"),[t,r]=Ge.useState(Dt[1]),[o,l]=Ge.useState("photo"),[u,p]=Ge.useState(1),[f,g]=Ge.useState("standard"),[v,M]=Ge.useState("moisturizer"),[x,E]=Ge.useState("FEATURED"),[T,C]=Ge.useState(()=>ff("vf_cart",[])),[y,S]=Ge.useState(()=>ff("vf_wishlist",[2,3])),[P,k]=Ge.useState(!1),[D,I]=Ge.useState(!1),[L,_]=Ge.useState(!1),[N,G]=Ge.useState(!1),[U,X]=Ge.useState(!1),[Q,z]=Ge.useState(null),[ne,ie]=Ge.useState(null),[de,K]=Ge.useState(null),[H,V]=Ge.useState(""),[q,F]=Ge.useState(""),[j,Ce]=Ge.useState(!1),[ee,ge]=Ge.useState("ALL"),[xe,Re]=Ge.useState(""),[ve,Oe]=Ge.useState("FEATURED"),[gt,Ye]=Ge.useState("");Ge.useEffect(()=>{try{window.localStorage.setItem("vf_cart",JSON.stringify(T))}catch{}},[T]),Ge.useEffect(()=>{try{window.localStorage.setItem("vf_wishlist",JSON.stringify(y))}catch{}},[y]);const ct=T.reduce((te,b)=>te+b.qty,0),Xe=T.reduce((te,b)=>te+b.price*b.qty,0),rt=q&&Yu[q]||0,Ft=Xe*rt,Et=Math.max(0,Xe-Ft),tn=Ge.useMemo(()=>x==="BESTSELLERS"?Dt.filter(te=>te.bestseller).slice(0,6):x==="NEW"?Dt.filter(te=>te.isNew).slice(0,6):x==="SETS & GIFTING"?Dt.filter(te=>te.category==="SETS"||te.category==="BODY & LIP"||te.category==="EYE CARE"):Dt.slice(0,6),[x]),yt=Ge.useMemo(()=>{const te=xe.trim().toLowerCase();let b=Dt.filter(w=>{const $=ee==="ALL"||w.category===ee,_e=!te||w.name.toLowerCase().includes(te)||w.type.toLowerCase().includes(te)||w.category.toLowerCase().includes(te)||w.ingredients.some(he=>he.toLowerCase().includes(te));return $&&_e});return ve==="LOW"?b=[...b].sort((w,$)=>w.price-$.price):ve==="HIGH"?b=[...b].sort((w,$)=>$.price-w.price):ve==="BESTSELLERS"?b=[...b].sort((w,$)=>Number($.bestseller)-Number(w.bestseller)||$.reviews-w.reviews):ve==="NEWEST"&&(b=[...b].sort((w,$)=>Number($.isNew)-Number(w.isNew))),b},[ee,xe,ve]);function zt(te){Ye(te),window.clearTimeout(window.__vfToast),window.__vfToast=window.setTimeout(()=>Ye(""),2500)}function Mt(te,b=1,w=te.size,$=te.price){const _e=`${te.id}-${w}`;C(he=>he.find(Te=>Te.cartKey===_e)?he.map(Te=>Te.cartKey===_e?{...Te,qty:Te.qty+b}:Te):[...he,{...te,cartKey:_e,variantLabel:w,price:$,qty:b}]),k(!0),zt(`${te.name} added to your bag`)}function nn(te){const b=Dt.find(w=>w.id===te);b&&Mt(b,1)}function un(te,b=!1){C(w=>{let $=[...w];return te.forEach(_e=>{const he=`${_e.id}-${_e.size}`;$.find(Te=>Te.cartKey===he)?$=$.map(Te=>Te.cartKey===he?{...Te,qty:Te.qty+1}:Te):$.push({..._e,cartKey:he,variantLabel:_e.size,qty:1})}),$}),b&&F("FACTORY15"),k(!0),zt(b?"3-Step Ritual added with 15% off (FACTORY15)!":`${te.length} saved items moved to your bag`)}function Sn(te,b){C(w=>w.map($=>$.cartKey===te?{...$,qty:$.qty+b}:$).filter($=>$.qty>0))}function Z(te){C(b=>b.filter(w=>w.cartKey!==te))}function rn(te){S(b=>{const w=b.includes(te),$=Dt.find(_e=>_e.id===te);return zt(w?`Removed ${($==null?void 0:$.name)||"item"} from wishlist`:`Saved ${($==null?void 0:$.name)||"item"} to wishlist`),w?b.filter(_e=>_e!==te):[...b,te]})}function wt(te){r(te),p(1),g("standard"),l(te.hero3dKey?"3d":"photo"),e("product"),window.scrollTo({top:0,behavior:"smooth"})}function Ut(te){const b=Dt.find(w=>w.id===te);b&&wt(b)}function we(te,b=null){e(te),Ce(!1),b?window.setTimeout(()=>{const w=document.getElementById(b);w==null||w.scrollIntoView({behavior:"smooth"})},60):window.scrollTo({top:0,behavior:"smooth"})}function qt(te){te.preventDefault();const b=H.trim().toUpperCase();Yu[b]?(F(b),V(""),zt(`Promo ${b} applied (${Yu[b]*100}% off)!`)):zt("Try code VIKKY10 or FACTORY15")}const nt=f==="refill"?Math.round(t.price*.85):t.price;return h.createElement("div",{className:"app"},h.createElement("button",{type:"button",className:"announcement",onClick:()=>K("promo")},h.createElement("span",null,"✳")," Free express shipping over $50 · Use ",h.createElement("b",null,"VIKKY10")," for 10% off your first order ",h.createElement("span",null,"✳")),h.createElement("header",{className:"header"},h.createElement("button",{type:"button",className:"mobile-toggle icon-button",onClick:()=>Ce(!j),"aria-label":"Toggle menu"},j?h.createElement(Qa,{size:21}):h.createElement(t_,{size:21})),h.createElement("nav",{className:`nav-left ${j?"show":""}`},h.createElement("button",{type:"button",onClick:()=>we("shop")},"SHOP ALL (",Dt.length,")"),h.createElement("button",{type:"button",onClick:()=>we("home","ritual")},"PHILOSOPHY"),h.createElement("button",{type:"button",onClick:()=>we("home","journal")},"JOURNAL")),h.createElement("button",{type:"button",className:"wordmark",onClick:()=>we("home")},"Vikky's ",h.createElement("em",null,"Factory"),h.createElement("span",null,"✳")),h.createElement("div",{className:"nav-right"},h.createElement("button",{type:"button",className:"nav-about",onClick:()=>G(!0)},"SKIN QUIZ ",h.createElement(Ei,{size:13})),h.createElement("button",{type:"button",className:"nav-icon-btn",onClick:()=>_(!0),"aria-label":"Search products"},h.createElement(wd,{size:16})),h.createElement("button",{type:"button",className:"nav-icon-btn",onClick:()=>I(!0),"aria-label":"Open wishlist"},h.createElement(ro,{size:16}),y.length>0&&h.createElement("b",{className:"badge-dot"},y.length)),h.createElement("button",{type:"button",className:"bag-button",onClick:()=>k(!0),"aria-label":"Open shopping bag"},h.createElement(hf,{size:15}),h.createElement("span",null,"BAG (",ct,")")))),a==="home"&&h.createElement("main",null,h.createElement("section",{className:"hero"},h.createElement("div",{className:"hero-copy"},h.createElement("p",{className:"eyebrow"},h.createElement("span",{className:"eyebrow-line"}),"VIKKY'S FACTORY · INTERACTIVE 3D ATELIER"),h.createElement("h1",null,"Sculpted care,",h.createElement("br",null),h.createElement("em",null,"alive")," in 3D."),h.createElement("p",{className:"hero-desc"},"Move your cursor left or right to rotate our flagship vessels 360°, and glide up or down to open the lid and inspect the botanical texture inside."),h.createElement("div",{className:"hero-cta-row"},h.createElement("button",{type:"button",className:"pill-button dark",onClick:()=>we("shop")},"EXPLORE ALL ",Dt.length," PRODUCTS ",h.createElement(Ei,{size:15})),h.createElement("button",{type:"button",className:"pill-button ghost",onClick:()=>G(!0)},h.createElement(ec,{size:14})," FIND YOUR RITUAL")),h.createElement("div",{className:"hero-stats"},h.createElement("div",null,h.createElement("strong",null,Dt.length),h.createElement("span",null,"Botanical Formulas")),h.createElement("div",null,h.createElement("strong",null,"4.9★"),h.createElement("span",null,"2,900+ Reviews")),h.createElement("div",null,h.createElement("strong",null,"100%"),h.createElement("span",null,"Vegan & Refillable")))),h.createElement(lg,{activeKey:v,onSelectKey:M,onAddProduct:nn,onInspectProduct:Ut}),h.createElement("div",{className:"hero-side-label"},"CRAFTED IN SMALL BATCHES · VIKKY'S FACTORY")),h.createElement("section",{className:"trust-strip","aria-label":"Brand values"},h.createElement("div",{className:"trust-track"},["INTERACTIVE 3D VESSELS","DERMATOLOGIST TESTED","REFILL & SAVE 15%","CRUELTY FREE & VEGAN","SMALL-BATCH BOTANICALS","FREE SHIPPING OVER $50","INTERACTIVE 3D VESSELS","DERMATOLOGIST TESTED","REFILL & SAVE 15%","CRUELTY FREE & VEGAN","SMALL-BATCH BOTANICALS","FREE SHIPPING OVER $50"].map((te,b)=>h.createElement("span",{key:b},h.createElement("b",null,"✳"),te)))),h.createElement("section",{className:"featured section-wrap"},h.createElement("div",{className:"section-heading"},h.createElement("div",null,h.createElement("p",{className:"eyebrow"},"CURATED SHELF"),h.createElement("h2",null,"Your ritual, ",h.createElement("em",null,"elevated."))),h.createElement("button",{type:"button",className:"text-link",onClick:()=>we("shop")},"VIEW ALL ",Dt.length," ESSENTIALS ",h.createElement(Ei,{size:15}))),h.createElement("div",{className:"home-tabs"},["FEATURED","BESTSELLERS","NEW","SETS & GIFTING"].map(te=>h.createElement("button",{key:te,type:"button",className:`home-tab ${x===te?"active":""}`,onClick:()=>E(te)},te))),h.createElement("div",{className:"product-grid"},tn.map(te=>h.createElement(Sd,{key:te.id,product:te,liked:y.includes(te.id),onToggleWish:rn,onOpen:wt,onQuickView:z,onAdd:Mt})))),h.createElement("section",{className:"ritual-steps"},h.createElement("div",{className:"section-heading",style:{marginBottom:0}},h.createElement("div",null,h.createElement("p",{className:"eyebrow"},"THE 3-STEP SYSTEM"),h.createElement("h2",null,"Simple steps, ",h.createElement("em",null,"lasting")," glow.")),h.createElement("button",{type:"button",className:"pill-button dark",onClick:()=>un([Dt[0],Dt[2],Dt[1]],!0)},"ADD FULL RITUAL (−15%) ",h.createElement(oa,{size:14}))),h.createElement("div",{className:"ritual-grid"},[{step:"STEP 01 · CLEANSE",title:"Dew Drop Cleanser",copy:"Soft oat & aloe cushion removes daily buildup without tightness or stripping.",prod:Dt[0]},{step:"STEP 02 · TREAT",title:"Sunday Glow Serum",copy:"Golden Vitamin C and 5% niacinamide awaken dullness for glass-skin radiance.",prod:Dt[2]},{step:"STEP 03 · SEAL",title:"Cloud Nine Moisturizer",copy:"Triple ceramides and squalane lock in dewy bounce in our signature 3D ceramic jar.",prod:Dt[1]}].map(({step:te,title:b,copy:w,prod:$})=>h.createElement("div",{className:"ritual-card",key:te},h.createElement("span",{className:"ritual-num"},te),h.createElement("h3",null,b),h.createElement("p",null,w),h.createElement("div",{className:"ritual-card-foot"},h.createElement("span",null,"$",$.price,".00 · ",$.size),h.createElement("div",{style:{display:"flex",gap:6}},h.createElement("button",{type:"button",className:"mini-btn ghost",onClick:()=>wt($)},"VIEW"),h.createElement("button",{type:"button",className:"mini-btn dark",onClick:()=>Mt($)},"+ BAG"))))))),h.createElement("section",{className:"manifesto",id:"ritual"},h.createElement("div",{className:"manifesto-image"},h.createElement("img",{src:"https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1100&q=85",alt:"Vikky's Factory botanical skincare textures"})),h.createElement("div",{className:"manifesto-copy"},h.createElement("p",{className:"eyebrow"},"A NOTE FROM VIKKY'S FACTORY"),h.createElement("h2",null,"Less noise.",h.createElement("br",null),h.createElement("em",null,"More craft.")),h.createElement("p",null,"Every vessel at Vikky's Factory starts with honest clinical botanicals and ends as an object you're proud to display on your vanity. No clutter, no harsh shortcuts — just thoughtful skincare built for real life."),h.createElement("button",{type:"button",className:"text-link",onClick:()=>G(!0)},"TAKE THE 30-SECOND SKIN QUIZ ",h.createElement(Ei,{size:15})),h.createElement("span",{className:"manifesto-flower","aria-hidden":"true"},"✳"))),h.createElement("section",{className:"section-wrap",id:"journal"},h.createElement("div",{className:"section-heading"},h.createElement("div",null,h.createElement("p",{className:"eyebrow"},"THE FACTORY JOURNAL"),h.createElement("h2",null,"Notes on ",h.createElement("em",null,"slow")," skincare.")),h.createElement("button",{type:"button",className:"text-link",onClick:()=>ie(sm[0])},"READ LATEST STORY ",h.createElement(Ei,{size:15}))),h.createElement("div",{className:"journal-grid"},sm.map(te=>h.createElement("button",{key:te.id,type:"button",className:"journal-card",onClick:()=>ie(te)},h.createElement("div",{className:"journal-card-img"},h.createElement("img",{src:te.image,alt:te.title})),h.createElement("div",{className:"journal-card-body"},h.createElement("small",null,te.tag," · ",te.readTime),h.createElement("h3",null,te.title),h.createElement("p",null,te.excerpt),h.createElement("span",null,"READ NOTE ",h.createElement(Ei,{size:13}))))))),h.createElement("section",{className:"quote-section"},h.createElement("p",{className:"eyebrow"},"OUR PROMISE"),h.createElement("h2",null,"“Great skin is never rushed.",h.createElement("br",null),h.createElement("em",null,"It's crafted gently, every day.”")),h.createElement("span",null,"THE VIKKY'S FACTORY WAY")),h.createElement(Q1,{onNotify:zt})),a==="shop"&&h.createElement("main",{className:"shop-page section-wrap"},h.createElement("div",{className:"shop-intro"},h.createElement("p",{className:"eyebrow"},"THE COMPLETE VIKKY'S FACTORY COLLECTION"),h.createElement("h1",null,"Good things for",h.createElement("br",null),h.createElement("em",null,"your skin.")),h.createElement("p",null,"Browse all ",Dt.length," small-batch formulas across cleansers, serums, masks, eye care, lip butter, and curated gift sets.")),h.createElement("div",{className:"shop-controls-bar"},h.createElement("div",{className:"shop-search-inline"},h.createElement(wd,{size:15}),h.createElement("input",{type:"text",value:xe,onChange:te=>Re(te.target.value),placeholder:"Search products or ingredients..."}),xe&&h.createElement("button",{type:"button",className:"icon-button",onClick:()=>Re(""),"aria-label":"Clear filter search"},h.createElement(Qa,{size:14}))),h.createElement("div",{className:"shop-sort-wrap"},h.createElement("span",null,yt.length," PRODUCTS"),h.createElement("select",{value:ve,onChange:te=>Oe(te.target.value),"aria-label":"Sort products"},h.createElement("option",{value:"FEATURED"},"SORT: FEATURED"),h.createElement("option",{value:"BESTSELLERS"},"BESTSELLERS FIRST"),h.createElement("option",{value:"NEWEST"},"NEWEST ARRIVALS"),h.createElement("option",{value:"LOW"},"PRICE: LOW → HIGH"),h.createElement("option",{value:"HIGH"},"PRICE: HIGH → LOW")))),h.createElement("div",{className:"shop-toolbar"},h.createElement("div",{className:"filter-row"},s_.map(te=>{const b=te==="ALL"?Dt.length:Dt.filter(w=>w.category===te).length;return h.createElement("button",{key:te,type:"button",className:ee===te?"filter active":"filter",onClick:()=>ge(te)},te," (",b,")")}))),yt.length===0?h.createElement("div",{className:"shop-empty"},h.createElement("h3",null,"No formulas matched your filters."),h.createElement("p",null,"Try resetting your search or switching back to All products."),h.createElement("button",{type:"button",className:"pill-button dark",onClick:()=>{ge("ALL"),Re("")}},"RESET FILTERS")):h.createElement("div",{className:"product-grid shop-grid"},yt.map(te=>h.createElement(Sd,{key:te.id,product:te,liked:y.includes(te.id),onToggleWish:rn,onOpen:wt,onQuickView:z,onAdd:Mt}))),h.createElement("div",{className:"shop-bottom-note"},h.createElement(ec,{size:16})," ALL ",Dt.length," FORMULAS ARE VEGAN, REFILLABLE & SMALL-BATCH.")),a==="product"&&h.createElement("main",{className:"product-page section-wrap"},h.createElement("button",{type:"button",className:"back-link",onClick:()=>we("shop")},h.createElement(Qv,{size:15})," BACK TO COLLECTION"),h.createElement("div",{className:"product-detail"},h.createElement("div",{className:"detail-media-wrap"},t.hero3dKey&&h.createElement("div",{className:"media-toggle"},h.createElement("button",{type:"button",className:o==="3d"?"active":"",onClick:()=>l("3d")},h.createElement(dg,{size:11,style:{marginRight:4,verticalAlign:"-1px"}}),"3D VIEW"),h.createElement("button",{type:"button",className:o==="photo"?"active":"",onClick:()=>l("photo")},"PHOTO")),o==="3d"&&t.hero3dKey?h.createElement("div",{style:{height:580}},h.createElement(lg,{activeKey:t.hero3dKey,compact:!0,showControls:!1})):h.createElement("div",{className:`detail-image ${t.color}`},h.createElement("img",{src:t.image,alt:t.name}),h.createElement("span",{className:"detail-image-note"},"VIKKY'S FACTORY · ",t.category))),h.createElement("div",{className:"detail-info"},h.createElement("p",{className:"eyebrow"},t.type),h.createElement("h1",null,t.name,h.createElement("span",{className:"detail-flower"},"✳")),h.createElement("div",{className:"qv-rating"},h.createElement("span",{className:"stars"},Array.from({length:5}).map((te,b)=>h.createElement(pf,{key:b,size:13,fill:"currentColor"}))),h.createElement("span",null,t.rating.toFixed(1)," · ",t.reviews," verified reviews")),h.createElement("div",{className:"detail-price"},"$",nt,".00 ",h.createElement("span",null," / ",f==="refill"?"Eco Refill Pouch":t.size)),h.createElement("p",{className:"detail-description"},t.description),h.createElement("div",{className:"variant-row"},h.createElement("button",{type:"button",className:`variant-pill ${f==="standard"?"active":""}`,onClick:()=>g("standard")},h.createElement("strong",null,"Signature Vessel · ",t.size),h.createElement("span",null,"$",t.price,".00")),h.createElement("button",{type:"button",className:`variant-pill ${f==="refill"?"active":""}`,onClick:()=>g("refill")},h.createElement("strong",null,"Eco Refill Pouch (−15%)"),h.createElement("span",null,"$",Math.round(t.price*.85),".00"))),h.createElement("div",{className:"qv-buy-row"},h.createElement("div",{className:"qty-control large"},h.createElement("button",{type:"button",onClick:()=>p(te=>Math.max(1,te-1)),"aria-label":"Decrease quantity"},h.createElement(Md,{size:14})),h.createElement("span",null,u),h.createElement("button",{type:"button",onClick:()=>p(te=>te+1),"aria-label":"Increase quantity"},h.createElement(ao,{size:14}))),h.createElement("button",{type:"button",className:"pill-button dark qv-add",onClick:()=>Mt(t,u,f==="refill"?"Eco Refill":t.size,nt)},"ADD TO BAG — $",(nt*u).toFixed(2)," ",h.createElement(Ei,{size:15})),h.createElement("button",{type:"button",className:`heart-inline ${y.includes(t.id)?"liked":""}`,onClick:()=>rn(t.id),"aria-label":"Save to wishlist"},h.createElement(ro,{size:18,fill:y.includes(t.id)?"currentColor":"none"}))),h.createElement("p",{className:"shipping-note"},h.createElement(js,{size:15})," Free express shipping on orders over $50 · 30-day glow guarantee"),h.createElement("div",{className:"detail-divider"}),h.createElement("div",{className:"detail-meta"},h.createElement("span",null,"KEY BOTANICALS"),h.createElement("span",null,"01 — 0",t.ingredients.length)),h.createElement("ul",{className:"ingredient-list"},t.ingredients.map((te,b)=>h.createElement("li",{key:te},h.createElement("span",null,"0",b+1),te))),h.createElement("div",{className:"accordion"},h.createElement("details",{open:!0},h.createElement("summary",null,"HOW TO USE ",h.createElement(Xl,{size:15})),h.createElement("p",null,t.howToUse)),h.createElement("details",null,h.createElement("summary",null,"THE DETAILS ",h.createElement(Xl,{size:15})),h.createElement("p",null,"Crafted in small batches by Vikky's Factory. Dermatologist-tested, vegan, cruelty-free, and housed in infinitely recyclable vessels. Patch test before first use.")),h.createElement("details",null,h.createElement("summary",null,"SHIPPING & RETURNS ",h.createElement(Xl,{size:15})),h.createElement("p",null,"Orders over $50 ship free with carbon-neutral delivery. Unused or gently tried products may be exchanged or returned within 30 days."))))),h.createElement("section",{className:"you-may-like"},h.createElement("div",{className:"section-heading"},h.createElement("div",null,h.createElement("p",{className:"eyebrow"},"PAIR IT WITH"),h.createElement("h2",null,"You may also ",h.createElement("em",null,"love."))),h.createElement("button",{type:"button",className:"text-link",onClick:()=>we("shop")},"VIEW ALL ",Dt.length," ",h.createElement(Ei,{size:14}))),h.createElement("div",{className:"product-grid"},Dt.filter(te=>te.id!==t.id).slice(0,3).map(te=>h.createElement(Sd,{key:te.id,product:te,liked:y.includes(te.id),onToggleWish:rn,onOpen:wt,onQuickView:z,onAdd:Mt}))))),h.createElement("footer",{className:"footer"},h.createElement("div",{className:"footer-top"},h.createElement("div",null,h.createElement("button",{type:"button",className:"wordmark footer-logo",onClick:()=>we("home")},"Vikky's ",h.createElement("em",null,"Factory"),h.createElement("span",null,"✳")),h.createElement("p",null,"Small-batch botanical craft.",h.createElement("br",null),"Designed to be experienced in 3D.")),h.createElement("div",{className:"footer-links"},h.createElement("div",null,h.createElement("span",null,"EXPLORE"),h.createElement("button",{type:"button",onClick:()=>we("shop")},"Shop all (",Dt.length,")"),h.createElement("button",{type:"button",onClick:()=>G(!0)},"Skin ritual quiz"),h.createElement("button",{type:"button",onClick:()=>we("home","ritual")},"Our philosophy"),h.createElement("button",{type:"button",onClick:()=>we("home","journal")},"The journal")),h.createElement("div",null,h.createElement("span",null,"SUPPORT"),h.createElement("button",{type:"button",onClick:()=>K("shipping")},"Shipping & returns"),h.createElement("button",{type:"button",onClick:()=>K("faq")},"FAQs & 3D guide"),h.createElement("button",{type:"button",onClick:()=>K("promo")},"Promo codes"),h.createElement("button",{type:"button",onClick:()=>K("contact")},"Contact concierge")),h.createElement("div",null,h.createElement("span",null,"CONNECT"),h.createElement("a",{href:"https://instagram.com",target:"_blank",rel:"noreferrer"},"Instagram ↗"),h.createElement("a",{href:"https://pinterest.com",target:"_blank",rel:"noreferrer"},"Pinterest ↗"),h.createElement("a",{href:"https://tiktok.com",target:"_blank",rel:"noreferrer"},"TikTok ↗"),h.createElement("a",{href:"mailto:hello@vikkysfactory.example"},"hello@vikkysfactory.example")))),h.createElement("div",{className:"footer-bottom"},h.createElement("span",null,"© 2026 VIKKY'S FACTORY"),h.createElement("span",null,"CRAFTED WITH BOTANICAL CARE ✳"),h.createElement("div",{className:"footer-legal"},h.createElement("button",{type:"button",onClick:()=>K("privacy")},"PRIVACY"),h.createElement("span",null,"·"),h.createElement("button",{type:"button",onClick:()=>K("terms")},"TERMS")))),P&&h.createElement("div",{className:"drawer-backdrop",onClick:()=>k(!1)},h.createElement("aside",{className:"cart-drawer",onClick:te=>te.stopPropagation()},h.createElement("div",{className:"drawer-head"},h.createElement("div",null,h.createElement("p",{className:"eyebrow"},"VIKKY'S FACTORY BAG"),h.createElement("h2",null,"Your bag ",h.createElement("em",null,"(",ct,")"))),h.createElement("button",{type:"button",className:"icon-button",onClick:()=>k(!1),"aria-label":"Close bag"},h.createElement(Qa,null))),T.length===0?h.createElement("div",{className:"empty-cart"},h.createElement("div",{className:"empty-flower"},"✳"),h.createElement("h3",null,"Your bag is taking",h.createElement("br",null),h.createElement("em",null,"a little breather.")),h.createElement("p",null,"Explore ",Dt.length," small-batch formulas crafted for your skin."),h.createElement("button",{type:"button",className:"pill-button dark",onClick:()=>{k(!1),we("shop")}},"EXPLORE PRODUCTS ",h.createElement(Ei,{size:15}))):h.createElement(h.Fragment,null,h.createElement("div",{className:"cart-items"},T.map(te=>h.createElement("div",{className:"cart-item",key:te.cartKey},h.createElement("img",{src:te.image,alt:te.name}),h.createElement("div",{className:"cart-item-info"},h.createElement("span",null,te.variantLabel||te.size),h.createElement("h3",null,te.name),h.createElement("b",null,"$",te.price,".00"),h.createElement("div",{className:"qty-control"},h.createElement("button",{type:"button",onClick:()=>Sn(te.cartKey,-1),"aria-label":"Decrease quantity"},h.createElement(Md,{size:13})),h.createElement("span",null,te.qty),h.createElement("button",{type:"button",onClick:()=>Sn(te.cartKey,1),"aria-label":"Increase quantity"},h.createElement(ao,{size:13})))),h.createElement("button",{type:"button",className:"remove-item",onClick:()=>Z(te.cartKey)},"REMOVE")))),h.createElement("div",{className:"cart-summary"},h.createElement("div",{className:"shipping-progress"},h.createElement("span",null,Et>=50?"You've unlocked free express shipping!":`You're $${(50-Et).toFixed(2)} away from free shipping`),h.createElement("div",null,h.createElement("i",{style:{width:`${Math.min(Et/50*100,100)}%`}}))),q?h.createElement("div",{className:"promo-applied"},h.createElement("span",null,h.createElement(js,{size:13})," ",q," applied (−",rt*100,"%)"),h.createElement("button",{type:"button",onClick:()=>F("")},"Remove")):h.createElement("form",{className:"promo-bar",onSubmit:qt},h.createElement("input",{type:"text",placeholder:"Promo code (VIKKY10)",value:H,onChange:te=>V(te.target.value)}),h.createElement("button",{type:"submit",className:"mini-btn dark"},"APPLY")),h.createElement("div",{className:"subtotal"},h.createElement("span",null,"SUBTOTAL"),h.createElement("strong",null,"$",Xe.toFixed(2))),Ft>0&&h.createElement("div",{className:"subtotal discount-line"},h.createElement("span",null,"DISCOUNT (",q,")"),h.createElement("strong",null,"−$",Ft.toFixed(2))),h.createElement("p",null,"Shipping and taxes calculated at checkout."),h.createElement("button",{type:"button",className:"pill-button dark checkout",onClick:()=>{k(!1),X(!0)}},"CONTINUE TO CHECKOUT · $",Et.toFixed(2)," ",h.createElement(oa,{size:15})),h.createElement("span",{className:"secure-note"},"CRAFTED FRESH AT VIKKY'S FACTORY ✳"))))),D&&h.createElement(W1,{products:Dt,wishlistIds:y,onClose:()=>I(!1),onToggleWish:rn,onAddToCart:te=>Mt(te,1),onAddAll:te=>un(te,!1),onOpenProduct:wt}),L&&h.createElement(V1,{products:Dt,onClose:()=>_(!1),onOpenProduct:wt,onAddToCart:te=>Mt(te,1)}),Q&&h.createElement(X1,{product:Q,liked:y.includes(Q.id),onToggleWish:rn,onClose:()=>z(null),onAddToCart:Mt,onOpenFull:wt}),N&&h.createElement(Y1,{products:Dt,onClose:()=>G(!1),onAddRoutine:te=>un(te,!0),onOpenProduct:wt}),ne&&h.createElement(q1,{article:ne,relatedProduct:Dt.find(te=>te.id===ne.relatedProductId),onClose:()=>ie(null),onOpenProduct:wt,onAddToCart:te=>Mt(te,1)}),U&&h.createElement(K1,{cart:T,subtotal:Xe,discount:Ft,promoCode:q,onClose:()=>X(!1),onOrderComplete:te=>{C([]),F(""),zt(`Order #${te} confirmed!`)}}),de&&h.createElement($1,{type:de,onClose:()=>K(null),onNotify:zt}),gt&&h.createElement("div",{className:"toast",role:"status"},h.createElement(js,{size:15}),gt))}function Sd({product:a,liked:e,onToggleWish:t,onOpen:r,onQuickView:o,onAdd:l}){const[u,p]=Ge.useState({rx:0,ry:0}),f=v=>{const M=v.currentTarget.getBoundingClientRect(),x=(v.clientX-M.left)/M.width-.5,E=(v.clientY-M.top)/M.height-.5;p({rx:-E*8,ry:x*10})},g=()=>p({rx:0,ry:0});return h.createElement("article",{className:"product-card"},h.createElement("div",{className:`product-image ${a.color}`,style:{transform:`rotateX(${u.rx}deg) rotateY(${u.ry}deg)`},onMouseMove:f,onMouseLeave:g,onClick:()=>r(a),role:"button",tabIndex:"0",onKeyDown:v=>v.key==="Enter"&&r(a)},h.createElement("img",{src:a.image,alt:a.name,loading:"lazy"}),a.tag&&h.createElement("span",{className:"product-tag"},a.tag),h.createElement("div",{className:"card-floating-btns"},h.createElement("button",{type:"button",className:`heart-button ${e?"liked":""}`,onClick:v=>{v.stopPropagation(),t(a.id)},"aria-label":`Save ${a.name} to wishlist`},h.createElement(ro,{size:16,fill:e?"currentColor":"none"})),h.createElement("button",{type:"button",className:"eye-button",onClick:v=>{v.stopPropagation(),o(a)},"aria-label":`Quick view ${a.name}`},h.createElement(e_,{size:15}))),h.createElement("button",{type:"button",className:"quick-add",onClick:v=>{v.stopPropagation(),l(a,1)}},"QUICK ADD ",h.createElement(ao,{size:14}))),h.createElement("div",{className:"product-card-info"},h.createElement("div",null,h.createElement("p",null,a.type),h.createElement("h3",null,h.createElement("button",{type:"button",onClick:()=>r(a)},a.name))),h.createElement("strong",null,"$",a.price,".00")),h.createElement("div",{className:"product-meta-row"},h.createElement("span",{className:"product-size"},a.size),h.createElement("span",{className:"mini-stars"},h.createElement(pf,{size:11,fill:"currentColor"})," ",a.rating.toFixed(1))))}function Q1({onNotify:a}){const[e,t]=Ge.useState(""),[r,o]=Ge.useState(()=>ff("vf_newsletter",!1)),l=()=>{var u;(u=navigator.clipboard)==null||u.writeText("VIKKY10").catch(()=>{}),a("Copied code VIKKY10 to clipboard!")};return h.createElement("section",{className:"newsletter"},h.createElement("div",null,h.createElement("p",{className:"eyebrow"},"A NOTE, NOW AND THEN"),h.createElement("h2",null,"Good things in",h.createElement("br",null),h.createElement("em",null,"your inbox."))),h.createElement("form",{onSubmit:u=>{if(u.preventDefault(),e.includes("@")){o(!0);try{window.localStorage.setItem("vf_newsletter","true")}catch{}a("Welcome! Use VIKKY10 for 10% off.")}}},h.createElement("label",{htmlFor:"email"},"Small-batch drops, skin notes, and 10% off your first Vikky's Factory order."),h.createElement("div",{className:"email-field"},h.createElement("input",{id:"email",type:"email",required:!0,placeholder:"Your email address",value:e,onChange:u=>t(u.target.value)}),h.createElement("button",{type:"submit","aria-label":"Subscribe"},h.createElement(oa,{size:19}))),r?h.createElement("span",{className:"success-message"},h.createElement(js,{size:14})," You're on the list! Use code",h.createElement("button",{type:"button",className:"promo-copy-btn",onClick:l,style:{padding:"3px 9px",fontSize:9}},"VIKKY10 ",h.createElement(Ed,{size:11}))):h.createElement("small",null,"Unsubscribe anytime — zero spam, just good skin notes.")))}qv.createRoot(document.getElementById("root")).render(h.createElement(Z1,null));
