(function(){
var STAGES=['Booked','Picked up','At NSL hub','In transit','Out for delivery','Delivered'];
var form=document.getElementById('tf'),inp=document.getElementById('awb'),out=document.getElementById('tres'),data=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fmt(s){var d=new Date(s.replace(' ','T'));return isNaN(d)?s:d.toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}
function fmtD(s){var d=new Date(s);return isNaN(d)?s:d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
function wa(q){return 'https://wa.me/918686988933?text='+encodeURIComponent(q)}
function clear(){while(out.firstChild)out.removeChild(out.firstChild)}
function notFound(id){clear();var c=el('div','tcard');c.appendChild(el('h2',null,'We could not find that number'));
 c.appendChild(el('p','sub','Please check the tracking number "'+id+'" and try again. New bookings can take a few hours to appear.'));
 var a=el('a','btn wa','Ask NSL on WhatsApp');a.href=wa('Parcel status request. Tracking / AWB number: '+id);a.target='_blank';a.rel='noopener';c.appendChild(a);out.appendChild(c);out.scrollIntoView({behavior:'smooth',block:'nearest'})}
function show(id,p){clear();var ev=p.events.slice().sort(function(a,b){return a.time<b.time?-1:1}),cur=0;ev.forEach(function(e){if(e.stage>cur)cur=e.stage});
 var c=el('div','tcard'),h=el('div','thead'),l=el('div'),pill=el('span','pill s'+cur,STAGES[cur]);
 l.appendChild(el('small',null,'Tracking number'));l.appendChild(el('b',null,id));h.appendChild(l);h.appendChild(pill);c.appendChild(h);
 if(p.demo)c.appendChild(el('div','demo','Demo shipment with sample data'));
 var m=el('div','tmeta');[['From',p.from],['To',p.to],['Service',p.service],[cur===5?'Delivered on':'Expected delivery',cur===5?fmtD(ev[ev.length-1].time.split(' ')[0]):fmtD(p.eta)]].forEach(function(r){var d=el('div');d.appendChild(el('small',null,r[0]));d.appendChild(el('b',null,r[1]));m.appendChild(d)});c.appendChild(m);
 var bar=el('ol','tbar');STAGES.forEach(function(s,i){var li=el('li',i<cur?'done':i===cur?'now':'');li.appendChild(el('i'));li.appendChild(el('span',null,s));bar.appendChild(li)});c.appendChild(bar);
 var tl=el('ul','tline');ev.slice().reverse().forEach(function(e,i){var li=el('li',i===0?'last':'');li.appendChild(el('b',null,e.text));li.appendChild(el('span',null,e.place+' · '+fmt(e.time)));tl.appendChild(li)});c.appendChild(tl);
 var a=el('a','btn out','Questions? Chat on WhatsApp');a.href=wa('Hello NSL, about parcel '+id);a.target='_blank';a.rel='noopener';c.appendChild(a);
 out.appendChild(c);out.scrollIntoView({behavior:'smooth',block:'nearest'})}
function run(id){id=(id||'').trim().toUpperCase().replace(/\s+/g,'');if(!id){inp.focus();return}
 history.replaceState(null,'','?awb='+encodeURIComponent(id));
 function go(){var p=data&&data[id];if(p&&id.charAt(0)!=='_')show(id,p);else notFound(id)}
 if(data)return go();
 fetch('tracking.json?'+Date.now()).then(function(r){return r.json()}).then(function(j){data=j;go()}).catch(function(){clear();var c=el('div','tcard');c.appendChild(el('p','sub','Tracking is not available right now. Please message us on WhatsApp.'));out.appendChild(c)})}
form.addEventListener('submit',function(e){e.preventDefault();run(inp.value)});
var q=new URLSearchParams(location.search).get('awb');if(q){inp.value=q;run(q)}
})();
