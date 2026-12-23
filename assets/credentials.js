(function(){
  'use strict';
  var dialog=document.getElementById('credential-dialog');
  if(!dialog || typeof dialog.showModal!=='function')return;
  var picture=document.getElementById('credential-dialog-image');
  var title=document.getElementById('credential-dialog-title');
  var opener=null;
  var links=document.querySelectorAll('.credential-open');
  for(var i=0;i<links.length;i++)links[i].addEventListener('click',function(event){
    event.preventDefault();
    opener=this;
    var caption=document.getElementById(this.getAttribute('aria-labelledby'));
    title.textContent=caption.textContent;
    picture.alt=caption.textContent;
    picture.src=this.getAttribute('href');
    dialog.showModal();
  });
  dialog.addEventListener('click',function(event){
    if(event.target===dialog)dialog.close();
  });
  dialog.addEventListener('close',function(){
    if(opener)opener.focus();
  });
}());
