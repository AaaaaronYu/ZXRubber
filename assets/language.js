(function(){
  'use strict';
  var codes=['zh','ja','en','de','vi','hi'];
  var names=['简体中文','日本語','English','Deutsch','Tiếng Việt','हिन्दी'];
  var match=location.search.match(/[?&]lang=(zh|ja|en|de|vi|hi)(&|$)/);
  var lang=match?match[1]:null, key='zx-language';
  try {
    if(match) localStorage.setItem(key,lang);
    else {
      var saved=localStorage.getItem(key);
      if(codes.indexOf(saved)>=0)lang=saved;
    }
  }catch(e){}
  if(!lang){
    var preferences=[];
    if(typeof navigator!=='undefined'){
      preferences=navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language||''];
    }
    for(var preference=0;preference<preferences.length;preference++){
      var base=String(preferences[preference]).toLowerCase().split(/[-_]/)[0];
      if(codes.indexOf(base)>=0){lang=base;break;}
    }
  }
  if(!lang)lang='en';
  var index=codes.indexOf(lang)-1, dict=window.zxTranslations||{};
  function translate(value){
    if(index<0) return value;
    var entry=Object.prototype.hasOwnProperty.call(dict,value)?dict[value]:null;
    if(entry && entry[index]) return entry[index];
    if(/[·|]/.test(value)) return value.split(/( · | \| )/).map(function(part){
      return dict[part] && dict[part][index] || part;
    }).join('');
    return value;
  }
  window.zxText=translate;
  var root=document.documentElement;
  root.lang=lang==='zh'?'zh-CN':lang;
  if(index>=0){
    root.className+=' localized';
    var trigger=document.querySelector('.consult-toggle');
    if(trigger) trigger.textContent=translate('咨询方式');
    var walker=document.createTreeWalker(document,4,null,false),node;
    while((node=walker.nextNode())){
      if(/^(SCRIPT|STYLE|NOSCRIPT)$/.test(node.parentNode.nodeName)) continue;
      var word=node.nodeValue.trim();
      if(word && dict[word]) node.nodeValue=node.nodeValue.replace(word,translate(word));
    }
    document.title=translate(document.title);
    var meta=document.querySelector('meta[name=description]');
    if(meta) meta.content=translate(meta.content);
    var els=document.querySelectorAll('[alt],[aria-label]');
    for(var i=0;i<els.length;i++){
      var el=els[i], attr=el.hasAttribute('alt')?'alt':'aria-label';
      el.setAttribute(attr,translate(el.getAttribute(attr)));
    }
    var route=document.querySelector('img[src="assets/route.svg"]');
    if(route)route.src='assets/route-'+lang+'.svg';
  }
  function urlFor(href,code){
    var parts=href.split('#');
    var path=parts[0].replace(/([?&])lang=[^&]*/g,'$1').replace(/[?&]$/,'').replace('?&','?');
    return path+(path.indexOf('?')<0?'?':'&')+'lang='+code+(parts.length>1?'#'+parts[1]:'');
  }
  if(match||index>=0){
    var links=document.querySelectorAll('a[href]');
    for(var j=0;j<links.length;j++){
      var href=links[j].getAttribute('href');
      if(/^[^:?#]+\.html(#|$)/.test(href)) links[j].setAttribute('href',urlFor(href,lang));
    }
  }
  var wordmark=document.querySelector('header .brand img + img');
  if(index>=0 && wordmark){
    wordmark.src=wordmark.src.replace('zhongxiang-name.png','zx-rub.svg');
    wordmark.alt='ZX Rub — From China, For the World';
  }
  var host=document.createElement('div'), toggle=document.createElement('button');
  var panel=document.createElement('div'), choices=[];
  host.className='language-picker';
  toggle.type='button';
  toggle.className='language-toggle';
  toggle.setAttribute('aria-label',translate('切换语言')+' · '+names[index+1]);
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-controls','language-options');
  toggle.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20M4 6.5Q12 10 20 6.5M4 17.5Q12 14 20 17.5"/></svg>';
  panel.id='language-options';
  panel.setAttribute('role','group');
  panel.setAttribute('aria-label',translate('切换语言'));
  panel.setAttribute('hidden','');
  function close(){
    panel.setAttribute('hidden','');
    toggle.setAttribute('aria-expanded','false');
  }
  function open(){
    panel.removeAttribute('hidden');
    toggle.setAttribute('aria-expanded','true');
  }
  codes.forEach(function(code,i){
    var opt=document.createElement('button');
    opt.type='button';
    opt.lang=code;
    opt.textContent=names[i];
    if(code===lang) opt.setAttribute('aria-current','true');
    opt.onclick=function(){
      close();
      if(code===lang){toggle.focus();return;}
      try{localStorage.setItem(key,code);}catch(e){}
      location.href=urlFor(location.href,code);
    };
    choices.push(opt);
    panel.appendChild(opt);
  });
  toggle.onclick=function(){
    if(panel.hasAttribute('hidden'))open(); else close();
  };
  host.appendChild(toggle);
  host.appendChild(panel);
  document.querySelector('header nav').appendChild(host);
  host.addEventListener('keydown',function(e){
    var k=e.keyCode,i=choices.indexOf(e.target);
    if(k===27){close();toggle.focus();return;}
    if(k!==38 && k!==40 && k!==36 && k!==35)return;
    e.preventDefault();
    open();
    if(k===36)i=0;
    else if(k===35)i=choices.length-1;
    else if(i<0)i=index+1;
    else i=(i+(k===40?1:-1)+choices.length)%choices.length;
    choices[i].focus();
  });
  function outside(e){if(!host.contains(e.target))close();}
  document.addEventListener('click',outside);
  document.addEventListener('focusin',outside);
  window.addEventListener('pageshow',function(){close();});
})();