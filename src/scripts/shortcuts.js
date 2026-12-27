const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=v=>{if(!v)return '';try{const u=new URL(v,'https://nashmusic.org');return /^https?:$/.test(u.protocol)?u.href:'';}catch{return '';}};
export function shortcuts(c){
const cardFile='/Nash-Turbeville.vcf';
const networks=[
  ['Facebook','https://www.facebook.com/NashTurbeville','Follow @NashTurbeville'],
  ['Instagram','https://www.instagram.com/nashturbeville/','Follow @NashTurbeville'],
  ['Email','mailto:Nash.Turbeville\u0040gmail.com','Nash.Turbeville\u0040gmail.com'],
  ['WhatsApp','https://wa.me/12545373870','Message Nash directly']
];
const marks={
  Venmo:['#087bc1','<path d="M8 10l6-1 2 14c3-4 4-9 3-13l6-1c2 6-2 13-7 19h-7z" transform="translate(0 -2)" />'],
  'Cash App':['#00cf53','<path fill="none" stroke="white" stroke-width="3" stroke-linecap="round" d="M22 10C16 5 7 11 13 15L19 17C25 21 15 27 9 22M18 6l-.5 2M14 24l-.5 2"/>'],
  'Apple Pay':['#111','<path d="M18 9c2 0 4-2.5 4-5-2 0-4.5 2.5-4 5M25 12c-3-4-6-2-8-1-2 0-5-3-8 1-4 5 1 15 4 15 2 0 2-1 4-1s3 1 4 1c2 0 4-4 5-6-4-2-5-6-1-9"/>'],
  Zelle:['#6d1ed4','<path d="M14 5h4v4h6v3l-10 8h10v4h-6v3h-4v-3H8v-3l10-8H9V9h5z"/>'],
  Facebook:['#1768ed','<path d="M14 32V19h-4v-5h4v-3q0-7 7-7h3v5h-2q-3 0-3 3v2h5l-1 5h-4v13z"/>'],
  Instagram:['url(#insta)','<defs><linearGradient id="insta" x2=".7" y2="1"><stop stop-color="#683ed0"/><stop offset=".55" stop-color="#d82177"/><stop offset="1" stop-color="#f79832"/></linearGradient></defs><g fill="none" stroke="white" stroke-width="2.3"><rect x="6" y="6" width="20" height="20" rx="6"/><circle cx="16" cy="16" r="5"/></g><circle cx="22" cy="10" r="1.5"/>'],
  Email:['#956932','<path fill="none" stroke="white" stroke-width="2" stroke-linejoin="round" d="M6 9h20v14H6zM6 9l10 9L26 9"/>'],
  WhatsApp:['#139951','<path fill="none" stroke="white" stroke-width="2" d="M6 26l1.5-5A10 10 0 1 1 11 25z"/><path d="M11 11l3-1 1.5 4-1.5 1q1 3 4 4l1.5-2 3.5 2q-1 5-7 1-6-4-5-9"/>']
};
function icon(name){
  const [color,shape]=marks[name];
  return `<svg aria-hidden="true" width="28" height="28" viewBox="0 0 32 32" fill="white"><rect width="32" height="32" rx="8" fill="${color}"/>${shape}</svg>`;
}
function tipLinks(){
  return [
    ['Venmo',url(c.venmoUrl),'Send a tip to @Nash-Turbeville'],
    ['Cash App',url(c.cashAppUrl),'Send a tip to $texasaggie2015'],
    ['Apple Pay',url(c.stripeUrl),'Use Apple Pay on supported devices or pay by card through Stripe.'],
    ['Zelle',null,'Copy my number for your banking app.']
  ];
}
function links(items,detail=false){
  return items.map(([name,href,hint])=>{
    const inside=`${icon(name)}<span>${name}${detail?`<small>${esc(hint)}</small>`:''}</span>`;
    if(name==='Zelle')return `<button type="button" class="link-tile" aria-expanded="false" aria-controls="bank-info" data-bank>${inside}</button>`;
    return href?`<a class="link-tile" href="${esc(href)}">${inside}</a>`:'';
  }).join('');
}
function bankInfo(){
  return `<div id="bank-info" hidden><strong>Zelle · ${esc(c.zellePhone)}</strong> <button class="text-link" data-copy-zelle type="button">Copy number</button><p>Open Zelle in your banking app, enter this number and check that the recipient is Nash Turbeville before sending.</p></div>`;
}
function quickLinks(){
  return `<section class="express" aria-label="Quick links"><div class="express-inner">
    <div><h2>Leave a tip</h2><div class="tiles">${links(tipLinks())}</div>${bankInfo()}</div>
    <div><h2>Connect</h2><div class="tiles">${links(networks)}</div></div>
  </div></section>`;
}
function contactLinks(){
  const areas=[[cardFile,'Save Nash Turbeville to contacts, (254) 537-3870'],...[2,1,0].map(i=>[networks[i][1],networks[i][0]+' · '+(i===2?networks[i][2]:'@NashTurbeville')])];
  return `<div class="connect-top">
    <div><div class="piano-card"><img src="/nash-contact.jpg" width="644" height="724" alt="Nash Turbeville, singing pianist"/>
    ${areas.map(([href,label])=>`<a href="${href}" aria-label="${label}" title="${label}"></a>`).join('')}</div>
    <a class="button outline full" href="${cardFile}">Save contact · (254) 537-3870</a></div>
    <div class="connect-copy"><h1>Contact <em>me.</em></h1><p>Tap the card to save my number, email me or find me on social media.</p>
    <div class="tiles detailed">${links(networks,true)}</div>
    <section class="tips-box"><h2>Leave a tip</h2><p>Thanks for supporting live music! Tips are always optional.</p>
    <div class="tiles detailed">${links(tipLinks(),true)}</div>${bankInfo()}</section></div>
    </div><h2 class="inquiry-heading">Bookings &amp; lessons</h2>`;
}
return {quickLinks,contactLinks};
}
