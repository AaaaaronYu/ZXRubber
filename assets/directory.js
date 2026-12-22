(function(){
  var links=document.querySelectorAll('.series-index a'), current=-1;
  function update(){
    var next=0;
    for(var i=0;i<links.length;i++){
      if(document.getElementById(links[i].hash.slice(1)).getBoundingClientRect().top<=45) next=i;
    }
    if(next===current) return;
    if(current>=0) links[current].removeAttribute('aria-current');
    links[next].setAttribute('aria-current','location');
    current=next;
  }
  window.addEventListener('scroll',update);
  window.addEventListener('resize',update);
  window.addEventListener('load',update);
  update();
})();