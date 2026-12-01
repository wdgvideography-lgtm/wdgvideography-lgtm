/* WDG visit counter (Business Management → Site Health). No cookies, nothing stored in the browser,
   no IP addresses kept. Sends: one count per page view (page, which site sent you, phone/tablet/computer),
   the country your device's time zone points to, which advert or tagged link sent you (utm_source/utm_campaign),
   how long the page was on screen, a count when you tap call/email/WhatsApp or send a contact form,
   and page errors (with web/email addresses, quoted text and long numbers removed). Load with
   <script src="/visits.js" data-k="<site key>" defer></script>. */
(function(){try{
var s=document.currentScript,k=s&&s.getAttribute("data-k");if(!k||window.__wdgVisits)return;window.__wdgVisits=1;
var u="https://gprzuzgjesnmkaxsrnio.supabase.co/functions/v1/site-visit",ua=navigator.userAgent||"";
var m=(/iPad|Tablet/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)||(/Android/i.test(ua)&&!/Mobile/i.test(ua)))?2:(/Mobi|iPhone|Android/i.test(ua)?1:0);
var p=location.pathname;
function send(o){o.k=k;o.p=o.p||p;o.m=m;var d=JSON.stringify(o);try{if(navigator.sendBeacon&&navigator.sendBeacon(u,new Blob([d],{type:"text/plain"})))return}catch(e){}try{fetch(u,{method:"POST",body:d,keepalive:true,mode:"no-cors"})}catch(e){}}
// Time on screen: add up the visible spells; send what's new each time the page is hidden or left.
var vis=document.visibilityState!=="hidden",since=Date.now(),ms=0,sentAny=false,done={};
function flush(path){if(vis){ms+=Date.now()-since;since=Date.now()}var t=Math.round(ms/1000);if(t>=1){send({e:"time",t:t,c:sentAny?1:undefined,p:path||p});sentAny=true;ms=0}}
var z="";try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
function tagOf(){try{var q=new URLSearchParams(location.search),g={s:q.get("utm_source")||"",c:q.get("utm_campaign")||"",a:q.get("gclid")?"g":q.get("fbclid")?"f":q.get("msclkid")?"m":""};return g.s||g.a?{s:g.s.slice(0,60),c:g.c.slice(0,60),a:g.a}:undefined}catch(e){}}
function start(ref,first){ms=0;sentAny=false;done={};since=Date.now();send({r:ref,z:z,g:first?tagOf():undefined})}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"){flush();vis=false}else{vis=true;since=Date.now()}});
window.addEventListener("pagehide",function(){flush();vis=false});
window.addEventListener("pageshow",function(e){if(e.persisted){vis=true;since=Date.now()}});
start(document.referrer,1);
// Single-page sites: count each new page the visitor moves to.
function moved(){var n=location.pathname;if(n===p)return;var old=p;flush(old);p=n;start(location.origin+old)}
try{["pushState","replaceState"].forEach(function(f){var o=history[f];history[f]=function(){var r=o.apply(this,arguments);setTimeout(moved,0);return r}});window.addEventListener("popstate",moved)}catch(e){}
// Got in touch: taps on call / email / WhatsApp links and contact forms sent (not search boxes or sign-ups).
function ev(e){if(done[e])return;done[e]=1;send({e:e})}
document.addEventListener("click",function(x){var a=x.target&&x.target.closest&&x.target.closest("a[href]");if(!a)return;var h=(a.getAttribute("href")||"").trim();if(/^tel:/i.test(h))ev("call");else if(/^mailto:/i.test(h))ev("email");else if(/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\b|^whatsapp:/i.test(h))ev("whatsapp")},true);
document.addEventListener("submit",function(x){var f=x.target;if(!f||!f.querySelector)return;if(f.getAttribute("role")==="search"||f.querySelector('input[type="search"],input[name="q"],input[name="s"]'))return;if(/subscribe|newsletter|mailchimp|login|signin|sign-in/i.test((f.getAttribute("action")||"")+" "+(f.id||"")+" "+(f.className||"")))return;if(f.querySelector('input[type="password"]'))return;ev("form")},true);
var errs=0;window.addEventListener("error",function(x){if(errs>=3||!x||!x.message)return;errs++;send({x:String(x.message).slice(0,300)})});
}catch(e){}})();
