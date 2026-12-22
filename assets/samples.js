(function () {
  function setup(row, groups) {
    var strip = row.querySelector('.strip');
    var cards = Array.prototype.slice.call(strip.children);
    var arrows = row.querySelectorAll('button');
    var bar = document.createElement('div'), pool, start;
    bar.className = 'filters';
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label',row.parentNode.querySelector('h2').innerText+' '+window.zxText('产品分类'));
    row.parentNode.insertBefore(bar,row);
    strip.setAttribute('aria-live','polite');
    function show(step) {
      start = (start + step + pool.length) % pool.length;
      while (strip.firstChild) strip.removeChild(strip.firstChild);
      for (var k=0; k<3; k++) {
        var card=pool[(start+k)%pool.length], img=card.querySelector('img');
        if (!img.getAttribute('src')) img.src=img.getAttribute('data-src');
        card.style.display='block';
        strip.appendChild(card);
      }
    }
    var marker=document.createElement('span'), active;
    marker.className='selection';
    marker.setAttribute('aria-hidden','true');
    function alignMarker(){
      var rect=active.getBoundingClientRect(), track=bar.getBoundingClientRect();
      marker.style.width=rect.width+'px';
      marker.style.height=rect.height+'px';
      marker.style.transform='translate('+(rect.left-track.left)+'px,'+(rect.top-track.top)+'px)';
    }
    function add(group) {
      var button=document.createElement('button');
      button.type='button';
      button.textContent=window.zxText(group[0]);
      bar.appendChild(button);
      button.onclick=function () {
        var i,j,t;
        for(i=0;i<groups.length;i++)
          bar.children[i].setAttribute('aria-pressed',bar.children[i]===button?'true':'false');
        active=button;
        alignMarker();
        pool=cards.filter(function(card){
          return !group[1] || group[1].indexOf(parseInt(card.href.match(/item-(\d+)/)[1],10))!==-1;
        });
        for(i=pool.length-1;i>0;i--){
          j=Math.floor(Math.random()*(i+1));
          t=pool[i]; pool[i]=pool[j]; pool[j]=t;
        }
        start=0;
        show(0);
      };
    }
    groups.forEach(add);
    arrows[0].onclick=function(){show(-1);};
    arrows[1].onclick=function(){show(1);};
    bar.firstChild.onclick();
    bar.appendChild(marker);
    window.addEventListener("resize",alignMarker);
    if(document.fonts) document.fonts.ready.then(alignMarker);
  }
  var rows=document.querySelectorAll('.samples:not(.solo)');
  setup(rows[0],[
    ['全部产品'],['棉纺胶辊',[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]],
    ['精梳与并条',[20,21,22,23,24,25,26,27,28,29]],['细纱与粗纱胶圈',[30,31,32,33]],
    ['毛纺器材',[34,35,36,37,38,39,40,44,45,46,47,48,49]],['专用辊件',[41,42,43,50]]
  ]);
  setup(rows[1],[
    ['全部产品'],['锭带与 TC 带',[51,52,61,62]],['提升带',[55,56,57,59,60,63,64]],
    ['输送与导棉',[53,60,65]],['齿形带与圆带',[54,58,66]]
  ]);
})();