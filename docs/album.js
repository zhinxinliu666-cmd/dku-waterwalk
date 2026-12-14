// Lightweight camera roll. Designed to work without modules, WebGL or WebAssembly.
(function (win, doc) {
  'use strict';
  var last = 0, panel, failed;
  win.openAlbum = function (unavailable) {
    var data = win.campusPhotos || [];
    if (panel) {
      if (unavailable) panel.fail();
      return;
    }
    if (!doc.body) {
      doc.addEventListener('DOMContentLoaded', function () { win.openAlbum(unavailable); });
      return;
    }
    var menu = doc.getElementById('sheet'), oldFocus = doc.activeElement;
    if (menu && menu.open && menu.close) { menu.close(); oldFocus = doc.getElementById('quality'); }
    var root = doc.createElement('section'), items = [], startX, startY;
    function make(parent,tag,cls,txt) {
      var node = doc.createElement(tag);
      if(cls) node.className=cls;
      if(txt) node.textContent=txt;
      parent.appendChild(node);
      return node;
    }
    function button(parent,cls,txt,action) {
      var el = make(parent,'button',cls,txt);
      el.type='button';el.onclick=action;
      return el;
    }
    root.id='dkuAlbum';
    root.setAttribute('role','dialog');
    root.setAttribute('aria-modal','true');
    root.setAttribute('aria-label','昆山杜克大学校园图集');
    root.tabIndex=-1;
    make(root,'style','',[
      '#dkuAlbum{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483600;background:#061b30;background:radial-gradient(ellipse at top,#1e4660,#081f35 65%,#041729);color:white;display:flex;flex-direction:column;align-items:stretch;padding:14px 3.5vw 16px;padding-top:max(14px,env(safe-area-inset-top));padding-bottom:max(16px,env(safe-area-inset-bottom));overflow:auto;font:16px/1.45 Arial,"PingFang SC","Microsoft YaHei",sans-serif}',
      '#dkuAlbum .da-head,#dkuAlbum .da-foot,#dkuAlbum .da-info{display:flex;align-items:center;justify-content:space-between;flex:none;gap:16px}',
      '#dkuAlbum .da-brand{font-size:18px;letter-spacing:2px;font-weight:600}#dkuAlbum .da-status{color:#acdeda;font-size:14px;letter-spacing:1px;margin:2px 0 0}',
      '#dkuAlbum button{font-size:14px;color:#fff;border:1px solid #7895a8;background:#1a3b55;border-radius:25px;height:44px;min-width:70px;padding:0 16px;flex:none}',
      '#dkuAlbum button:hover{background:#285372}#dkuAlbum button:focus{outline:2px solid #adf0e3;outline-offset:1px}',
      '#dkuAlbum .da-frame{position:relative;flex:1 1 auto;min-height:150px;margin:13px 0;touch-action:pan-y}',
      '#dkuAlbum .da-image{position:absolute;width:100%;height:100%;object-fit:contain;object-position:center;top:0;left:0;display:block;user-select:none;-webkit-user-drag:none}',
      '#dkuAlbum .da-info{margin-bottom:13px}#dkuAlbum .da-name{font-size:24px;font-weight:600;letter-spacing:1px}#dkuAlbum .da-place{font-size:16px;color:#d6e5ef;margin-top:2px;max-width:54em}',
      '#dkuAlbum .da-count{font-size:16px;color:#bceae4;white-space:nowrap;letter-spacing:1px;font-variant-numeric:tabular-nums}',
      '#dkuAlbum .da-reel{display:flex;max-width:100%;min-width:0;overflow-x:auto;overflow-y:hidden;padding:4px 0;scrollbar-width:thin;scrollbar-color:#578199 transparent}',
      '#dkuAlbum .da-shot{background:none;min-width:0;width:82px;height:50px;padding:2px;border-radius:7px;border:2px solid transparent;margin:0 2px;opacity:.63}',
      '#dkuAlbum .da-shot img{display:block;width:100%;height:100%;border-radius:4px;object-fit:cover}#dkuAlbum .da-shot[aria-pressed=true]{border-color:#acf1e6;opacity:1}#dkuAlbum .da-shot:hover,#dkuAlbum .da-shot:focus{opacity:1}',
      '@media(max-width:640px){#dkuAlbum .da-frame{margin:10px 0;flex-basis:54vw;max-height:82vw}#dkuAlbum .da-image{border-radius:8px}#dkuAlbum .da-info{flex:1 0 auto;align-items:flex-start;margin:12px 0}#dkuAlbum .da-name{font-size:22px}#dkuAlbum .da-place{line-height:1.65}#dkuAlbum button{min-width:58px;padding:0 10px}#dkuAlbum .da-brand{font-size:16px}#dkuAlbum .da-foot{gap:6px}#dkuAlbum .da-shot{width:65px;height:44px}}',
      '@media(max-height:510px){#dkuAlbum{padding:7px 2vw}#dkuAlbum .da-brand,#dkuAlbum .da-name{font-size:16px}#dkuAlbum .da-frame{margin:5px 0;min-height:100px;flex-basis:auto}#dkuAlbum .da-info{flex:none;align-items:center;margin:0 0 4px}#dkuAlbum .da-place{font-size:14px;display:inline;margin-left:10px}#dkuAlbum .da-name{display:inline}#dkuAlbum .da-count{font-size:14px}#dkuAlbum button{height:36px}#dkuAlbum .da-shot{width:58px;height:34px}#dkuAlbum .da-status{margin:0;font-size:13px}#dkuAlbum .da-brand{display:inline;margin-right:12px}#dkuAlbum .da-status{display:inline}}'
    ].join(''));
    var head=make(root,'div','da-head'), brand=make(head,'div');
    make(brand,'div','da-brand','昆山杜克大学');
    var status=make(brand,'div','da-status','校园图集 · 模型渲染');
    function close() {
      if(failed) { win.location.reload();return; }
      win.removeEventListener('keydown',keys,true);
      win.removeEventListener('keyup',block,true);
      if(root.parentNode)root.parentNode.removeChild(root);
      panel=null;
      if(oldFocus && oldFocus.focus)oldFocus.focus();
    }
    var leave=button(head,'da-close','返回漫游',close);
    panel={fail:function(){
      failed=true;
      status.textContent='三维场景未能载入，已切换到图集';
      leave.textContent='重新载入';
    }};
    failed=false;
    if(unavailable) panel.fail();
    var frame=make(root,'div','da-frame'), image=make(frame,'img','da-image');
    image.draggable=false;
    var info=make(root,'div','da-info'), caption=make(info,'div');
    info.setAttribute('aria-live','polite');
    var name=make(caption,'div','da-name'), place=make(caption,'div','da-place'), count=make(info,'div','da-count');
    var foot=make(root,'div','da-foot');
    var back=button(foot,'da-back','上一张',function(){show(last-1);});
    var reel=make(foot,'div','da-reel');
    reel.setAttribute('role','group');reel.setAttribute('aria-label','选择地点');
    var next=button(foot,'da-next','下一张',function(){show(last+1);});
    function thumb(i) {
      var el=button(reel,'da-shot','',function(){show(i);});
      el.title=data[i][0];el.setAttribute('aria-label',el.title);
      var img=make(el,'img');img.alt='';img.src=data[i][2];
      items.push(el);
    }
    for(var i=0;i<data.length;i++)thumb(i);
    function show(i) {
      if (!items.length) {
        foot.style.display='none';frame.style.display='none';
        name.textContent='图集暂时无法显示';
        place.textContent='请在新版 Chrome、Edge 或 Safari 浏览器中打开完整网页文件。';
        return;
      }
      last=(i+items.length)%items.length;
      var cur=data[last];
      image.alt=cur[0]+' · 校园模型渲染';image.src=cur[2];
      name.textContent=cur[0];place.textContent=cur[1];
      count.textContent=(last+1)+' / '+items.length;
      for(var k=0;k<items.length;k++)items[k].setAttribute('aria-pressed',k===last?'true':'false');
      var a=items[last].getBoundingClientRect(),b=reel.getBoundingClientRect();
      reel.scrollLeft+=(a.left+a.right-b.left-b.right)*.5;
    }
    function block(e){e.stopPropagation();}
    function keys(e) {
      if(e.altKey || e.ctrlKey || e.metaKey)return;
      block(e);
      var k=e.keyCode;
      if(k===37 || e.key==='ArrowLeft')show(last-1);
      else if(k===39 || e.key==='ArrowRight')show(last+1);
      else if(k===27 || e.key==='Escape'){if(!failed)close();}
      else if(k===9 || e.key==='Tab'){
        var first=doc.activeElement===leave, end=doc.activeElement===next;
        if(e.shiftKey && first) (items.length?next:leave).focus();
        else if(!e.shiftKey && (end||(!items.length&&first)))leave.focus();
        else return;
      }else return;
      e.preventDefault();
    }
    frame.ontouchstart=function(e){var p=e.touches[0];startX=p.clientX;startY=p.clientY;};
    frame.ontouchend=function(e){
      var p=e.changedTouches[0], dx=p.clientX-startX,dy=p.clientY-startY;
      if(Math.abs(dx)>33 && Math.abs(dx)>1.5*Math.abs(dy))show(last+(dx<0?1:-1));
    };
    (doc.fullscreenElement||doc.body).appendChild(root);
    show(last);leave.focus();
    win.addEventListener('keydown',keys,true);
    win.addEventListener('keyup',block,true);
  };
})(window,document);

(function(){
 var b=document.getElementById('slowAlbum');
 b.onclick=function(){window.openAlbum(false)};
 setTimeout(function(){
  if(document.body.classList.contains('boot'))b.hidden=false;
 },4500);
 window.addEventListener('load',function(){
  if(!window.WebAssembly||!window.Promise||!window.PointerEvent||typeof document.getElementById('sheet').showModal!=='function')window.openAlbum(true);
 });
})();
