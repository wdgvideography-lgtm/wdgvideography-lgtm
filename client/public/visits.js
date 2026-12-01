/* WDG visit counter (Business Management → Site Health). No cookies, nothing stored in the browser,
   no IP addresses kept. Sends: one count per page view (page, which site sent you, phone/tablet/computer),
   time on the page when you leave, a count when you tap call/email/WhatsApp or send a form, and
   page errors (with addresses, emails and numbers removed). Load with data-k="<site key>". */
(function(){try{
var s=document.currentScript,k=s&&s.getAttribute("data-k");if(!k)return;
var u="https://gprzuzgjesnmkaxsrnio.supabase.co/functions/v1/site-visit",ua=navigator.userAgent||"";
var m=(/iPad|Tablet/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)||(/Android/i.test(ua)&&!/Mobile/i.test(ua)))?2:(/Mobi|iPhone|Android/i.test(ua)?1:0);
var p=location.pathname;
function send(o){o.k=k;o.p=p;o.m=m;var d=JSON.stringify(o);try{if(navigator.sendBeacon&&navigator.sendBeacon(u,new Blob([d],{type:"text/plain"})))return}catch(e){}try{fetch(u,{method:"POST",body:d,keepalive:true,mode:"no-cors"})}catch(e){}}
send({r:document.referrer});
var shown=Date.now(),seen=0,timed=false;
function away(){if(document.visibilityState==="hidden"||away.force){seen+=Date.now()-shown;shown=Date.now();if(!timed&&seen>=1000){timed=true;send({e:"time",t:Math.round(seen/1000)})}}else{shown=Date.now()}}
document.addEventListener("visibilitychange",away);
window.addEventListener("pagehide",function(){away.force=true;away()});
var done={};function ev(e){if(done[e])return;done[e]=1;send({e:e})}
document.addEventListener("click",function(x){var a=x.target&&x.target.closest&&x.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";if(/^tel:/i.test(h))ev("call");else if(/^mailto:/i.test(h))ev("email");else if(/(wa\.me|whatsapp)/i.test(h))ev("whatsapp")},true);
document.addEventListener("submit",function(){ev("form")},true);
var errs=0;window.addEventListener("error",function(x){if(errs>=3||!x||!x.message)return;errs++;send({x:String(x.message).slice(0,300)})});
}catch(e){}})();
