(function(){
  'use strict';
  function byId(id){return document.getElementById(id);}
  function toggle(){
    var open=this.getAttribute('aria-expanded')==='true';
    this.setAttribute('aria-expanded',open?'false':'true');
    byId(this.getAttribute('aria-controls')).style.display=open?'none':'block';
  }
  var buttons=document.querySelectorAll('.faq button');
  for(var i=0;i<buttons.length;i++){
    buttons[i].onclick=toggle;
    toggle.call(buttons[i]);
  }
  var supportScript=document.currentScript || document.querySelector('script[src*="assets/support.js"]');
  var wechatImage=new URL('wechat-contact.png?v=f4e12aa201',supportScript.src).href;
  var widget=document.createElement('aside');
  widget.className='consult';
  widget.setAttribute('aria-label','咨询方式');
  widget.innerHTML='<button class="consult-toggle" type="button" aria-controls="consult-panel" aria-expanded="false">咨询<br>方式</button>'+
    '<div id="consult-panel" hidden>'+
    '<button class="consult-close" type="button" aria-label="关闭咨询方式">×</button>'+
    '<strong>咨询方式</strong>'+
    '<a href="tel:+8618952679888">电话：189-5267-9888</a>'+
    '<a href="mailto:18952679888@163.com">邮箱：18952679888@163.com</a>'+
    '<div class="consult-wechat"><span>微信：</span>'+
    '<a class="consult-wechat-image" href="'+wechatImage+'" target="_blank" rel="noopener noreferrer" aria-label="查看微信二维码">'+
    '<img src="'+wechatImage+'" alt="扫码添加微信" width="384" height="382"></a></div></div>';
  document.body.appendChild(widget);
  var trigger=widget.querySelector('.consult-toggle'),panel=byId('consult-panel');
  function setOpen(open){
    trigger.setAttribute('aria-expanded',String(open));
    if(open){panel.removeAttribute('hidden');}
    else{panel.setAttribute('hidden','');}
  }
  function closePanel(){setOpen(false);trigger.focus();}
  trigger.onclick=function(){setOpen(panel.hasAttribute('hidden'));};
  widget.querySelector('.consult-close').onclick=closePanel;
  document.addEventListener('click',function(e){
    if(!widget.contains(e.target))setOpen(false);
  });
  document.addEventListener('keydown',function(e){
    if(e.keyCode===27 && !panel.hasAttribute('hidden'))closePanel();
  });
  document.addEventListener('focusin',function(e){
    if(!widget.contains(e.target))setOpen(false);
  });
}());