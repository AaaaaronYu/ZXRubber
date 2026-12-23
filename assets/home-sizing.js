(function(){
  'use strict';
  if(!document.body.classList.contains('home-page'))return;
  var dict=window.zxTranslations||{};
  var codes=['zh','ja','en','de','vi','hi'];
  var selector='.hero h1,.hero p,.hero .btn,.hero .secondary,.surub-overview h3,.surub-overview p,.surub-overview .btn,.home-card-name,.about-band h2,.about-band p,.home-about-links a,.foot-columns h3,.foot-columns a,.foot-base';
  // Capture Chinese markup before language.js translates the live page.
  var entries=Array.prototype.map.call(document.querySelectorAll(selector),function(el){
    var group=el.matches('.home-card-name')?'cards':el.matches('.hero .btn,.hero .secondary')?'hero-actions':null;
    return {el:el,source:el.innerHTML,inlineMin:el.style.minHeight,group:group};
  });
  function translatedMarkup(source,index){
    var template=document.createElement('template');
    template.innerHTML=source;
    if(index<0)return template.innerHTML;
    var walker=document.createTreeWalker(template.content,4,null,false),node;
    while((node=walker.nextNode())){
      var text=node.nodeValue.trim(),entry=dict[text];
      if(entry && entry[index])node.nodeValue=node.nodeValue.replace(text,entry[index]);
    }
    return template.innerHTML;
  }
  function synchronize(){
    var groups={};
    entries.forEach(function(entry){entry.el.style.minHeight=entry.inlineMin;});
    var values=entries.map(function(entry){
      var el=entry.el,width=el.getBoundingClientRect().width;
      if(!width)return 0;
      var height=parseFloat(getComputedStyle(el).minHeight)||0;
      codes.forEach(function(code,i){
        var probe=el.cloneNode(false);
        probe.removeAttribute('id');
        probe.removeAttribute('href');
        probe.setAttribute('aria-hidden','true');
        probe.setAttribute('tabindex','-1');
        probe.lang=code;
        probe.innerHTML=translatedMarkup(entry.source,i-1);
        probe.style.cssText+=';position:absolute!important;visibility:hidden!important;pointer-events:none!important;width:'+width+'px!important;max-width:none!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;';
        el.parentNode.appendChild(probe);
        height=Math.max(height,probe.getBoundingClientRect().height);
        probe.remove();
      });
      height=Math.ceil(height);
      if(entry.group)groups[entry.group]=Math.max(groups[entry.group]||0,height);
      return height;
    });
    entries.forEach(function(entry,i){
      var height=entry.group?groups[entry.group]:values[i];
      if(height)entry.el.style.minHeight=height+'px';
    });
  }
  var resizeTimer;
  function schedule(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(synchronize,100);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',synchronize);
  else synchronize();
  if(document.fonts)document.fonts.ready.then(schedule);
  window.addEventListener('resize',schedule);
}());
