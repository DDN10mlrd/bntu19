'use strict';
const themeButton=document.getElementById('theme');
const preference=window.matchMedia('(prefers-color-scheme: dark)');
let selectedTheme='auto';
try{selectedTheme=localStorage.getItem('dorm19-theme')||'auto';}catch{}
if(!['auto','light','dark'].includes(selectedTheme)) selectedTheme='auto';
function applyTheme(){const dark=selectedTheme==='dark'||(selectedTheme==='auto'&&preference.matches);document.documentElement.dataset.theme=dark?'dark':'light';themeButton.textContent=selectedTheme==='auto'?'◐':dark?'☀':'☾';themeButton.title='Тема: '+({auto:'системная',dark:'тёмная',light:'светлая'}[selectedTheme]);themeButton.setAttribute('aria-label',themeButton.title+'. Нажмите для переключения');}
themeButton.addEventListener('click',()=>{selectedTheme=({auto:'light',light:'dark',dark:'auto'})[selectedTheme];try{localStorage.setItem('dorm19-theme',selectedTheme);}catch{}applyTheme();});preference.addEventListener?.('change',applyTheme);applyTheme();
const data=window.DORM_DATA;const list=document.getElementById('cards'),search=document.getElementById('search'),count=document.getElementById('count'),empty=document.getElementById('empty');
function node(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n;}
function username(v){const s=String(v??'').trim().replace(/^@/,'');return /^[A-Za-z0-9_]{5,32}$/.test(s)?s:'';}
function tgIcon(){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','17');svg.setAttribute('height','17');svg.setAttribute('aria-hidden','true');svg.classList.add('tg-icon');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('fill','currentColor');path.setAttribute('d','M21.5 3.3 2.8 10.5c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.5c.2.6.1.8.8.8.5 0 .7-.2 1-.5l2.3-2.2 4.9 3.6c.9.5 1.5.2 1.7-.8l3.2-15c.3-1.2-.5-1.8-1.6-1.6ZM9.1 13.2 18.5 7c.5-.3.9-.1.5.2l-7.7 7-.3 3.2-1.9-4.2Z');svg.append(path);return svg;}
function render(){const q=search.value.toLocaleLowerCase('ru').trim();const all=Array.isArray(data?.services)?data.services:[];const items=all.filter(s=>[s.name,s.description,...(s.contacts||[]).flatMap(c=>[c.username,c.note])].join(' ').toLocaleLowerCase('ru').includes(q)).sort((a,b)=>Number(b.pinned===true)-Number(a.pinned===true));list.replaceChildren();count.textContent=`${items.length} из ${all.length}`;empty.hidden=items.length>0;empty.textContent=!data?'Не удалось загрузить каталог.':q?'Ничего не найдено. Попробуй другой запрос.':'Услуги пока не добавлены.';for(const s of items){const card=node('article',s.pinned===true?'service is-pinned':'service');if(s.pinned===true)card.append(node('span','pin-label','📌 Закреплено'));const top=node('div','service-top');top.append(node('span','service-icon',s.icon||'📌'),node('h3','',s.name));card.append(top);if(s.description)card.append(node('p','description',s.description));const contacts=node('div','contacts');const valid=(s.contacts||[]).filter(c=>username(c.username));for(const c of valid){const link=node('a','contact');link.href='https://t.me/'+username(c.username);const body=node('span','contact-body','@'+username(c.username));if(c.note)body.append(node('span','contact-note',c.note));link.append(tgIcon(),body,node('span','', '↗'));contacts.append(link);}if(!valid.length)contacts.append(node('p','no-contacts','Контакты пока не добавлены'));card.append(contacts);list.append(card);}}
search.addEventListener('input',render);render();
const adminName = username(data?.adminTelegram);
if (adminName) {
  const join = document.getElementById('join-link');
  join.href = 'https://t.me/' + adminName;
  join.replaceChildren(tgIcon(), node('span', '', '@' + adminName), node('span', '', '↗'));
  join.setAttribute('aria-label', 'Написать @' + adminName + ' в Telegram');
  join.hidden = false;
  document.getElementById('join-copy').textContent = 'Чтобы добавить услугу в каталог, напиши администратору в Telegram.';
}
if (Array.isArray(data?.info) && data.info.length) {
  document.getElementById('info-section').hidden = false;
  const nav = document.getElementById('info-nav');
  if (nav) nav.hidden = false;
  for (const item of data.info) {
    const el = node('article', 'info-item');
    el.append(node('h3', '', item.title), node('p', '', item.text));
    document.getElementById('info').append(el);
  }
}
document.getElementById('year').textContent = new Date().getFullYear();
