(function(){
var C=window.NSL_CFG,S=['Booked','Picked up','At NSL hub','In transit','Out for delivery','Delivered'],tok=null,email='';
function $(i){return document.getElementById(i)}
function el(t,x){var e=document.createElement(t);if(x!=null)e.textContent=x;return e}
function say(id,m,ok){var e=$(id);e.textContent=m||'';e.style.color=ok?'#14733a':''}
function save(){try{sessionStorage.setItem('nslt',tok||'');sessionStorage.setItem('nsle',email)}catch(e){}}
function api(path,opt){opt=opt||{};var h={'apikey':C.key,'Content-Type':'application/json','Authorization':'Bearer '+(tok||C.key)};if(opt.prefer)h.Prefer=opt.prefer;
 return fetch(C.url+path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined}).then(function(r){if(r.status===401||r.status===403&&tok&&path.indexOf('rpc')<0){if(r.status===401)throw {code:401}}
  return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null}catch(e){}if(!r.ok)throw {code:r.status,body:j};return j})})}
function auth(kind,em,pw){return fetch(C.url+'/auth/v1/'+kind,{method:'POST',headers:{'apikey':C.key,'Content-Type':'application/json'},body:JSON.stringify({email:em,password:pw})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j})})}
function out(){tok=null;save();$('panel').hidden=true;$('lf').hidden=false}
function enter(){api('/rest/v1/rpc/is_staff',{method:'POST',body:{}}).then(function(ok){if(ok!==true){out();say('lerr','This account is not on the NSL staff list. Ask the owner to add your email.');return}
  $('lf').hidden=true;$('panel').hidden=false;$('who').textContent='Signed in as '+email;load()}).catch(function(){out();say('lerr','Please sign in again.')})}
$('lf').addEventListener('submit',function(e){e.preventDefault();say('lerr','');email=$('em').value.trim();
 auth('token?grant_type=password',email,$('pw').value).then(function(j){tok=j.access_token;save();enter()}).catch(function(j){say('lerr',(j&&(j.msg||j.error_description))||'Sign in failed.')})});
$('su').addEventListener('click',function(){say('lerr','');var em=$('em').value.trim(),pw=$('pw').value;if(!em||pw.length<8){say('lerr','Enter your email and a password of at least 8 characters.');return}
 auth('signup',em,pw).then(function(){say('lerr','Account created. Check your email to confirm it, then sign in. You also need to be on the staff list.',true)}).catch(function(j){say('lerr',(j&&(j.msg||j.error_description))||'Could not create the account.')})});
$('lo').addEventListener('click',out);
function cur(ev){var m=0;(ev||[]).forEach(function(e){if(e.stage>m)m=e.stage});return m}
function load(){api('/rest/v1/shipments?select=awb,to_place,eta,shipment_events(stage)&order=created_at.desc&limit=50').then(function(rows){
 var l=$('list'),dl=$('awbs');while(l.firstChild)l.removeChild(l.firstChild);while(dl.firstChild)dl.removeChild(dl.firstChild);
 if(!rows.length)l.appendChild(el('p','No parcels yet.'));
 rows.forEach(function(r){var d=el('div');d.style.cssText='display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #e3e9f7;flex-wrap:wrap;cursor:pointer';
  var a=el('b',r.awb);d.appendChild(a);d.appendChild(el('span',r.to_place));d.appendChild(el('span',S[cur(r.shipment_events)]));d.onclick=function(){$('u_awb').value=r.awb;$('u_text').focus()};l.appendChild(d);
  var o=el('option');o.value=r.awb;dl.appendChild(o)})}).catch(function(){out();say('lerr','Please sign in again.')})}
function err(id,x){if(x&&x.code===401){out();say('lerr','Session expired. Please sign in again.');return}say(id,x&&x.body&&x.body.code==='23503'?'Tracking number not found.':x&&x.body&&x.body.code==='23505'?'That tracking number already exists.':'Could not save. Please try again.')}
$('nf').addEventListener('submit',function(e){e.preventDefault();say('nerr','');var awb=$('n_awb').value.trim().toUpperCase().replace(/\s+/g,''),to=$('n_to').value.trim();if(!awb||!to){say('nerr','Tracking number and destination are required.');return}
 api('/rest/v1/shipments',{method:'POST',prefer:'return=minimal',body:{awb:awb,to_place:to,from_place:$('n_from').value.trim()||'Guntur, India',service:$('n_svc').value.trim()||'International parcel',eta:$('n_eta').value||null}})
 .then(function(){return api('/rest/v1/shipment_events',{method:'POST',prefer:'return=minimal',body:{awb:awb,stage:0,place:'Guntur',text:'Booking confirmed'}})})
 .then(function(){say('nerr','Parcel '+awb+' added.',true);$('nf').reset();$('n_from').value='Guntur, India';$('n_svc').value='International parcel';load()}).catch(function(x){err('nerr',x)})});
$('uf').addEventListener('submit',function(e){e.preventDefault();say('uerr','');var awb=$('u_awb').value.trim().toUpperCase().replace(/\s+/g,''),t=$('u_text').value.trim();if(!awb||!t){say('uerr','Tracking number and message are required.');return}
 api('/rest/v1/shipment_events',{method:'POST',prefer:'return=minimal',body:{awb:awb,stage:+$('u_stage').value,place:$('u_place').value.trim(),text:t}})
 .then(function(){say('uerr','Updated '+awb+'. Customers see it now.',true);$('u_text').value='';$('u_place').value='';load()}).catch(function(x){err('uerr',x)})});
try{tok=sessionStorage.getItem('nslt')||null;email=sessionStorage.getItem('nsle')||''}catch(e){}
if(tok)enter();
})();
