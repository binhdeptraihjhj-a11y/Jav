(function(){
  var money=850, keep=0, keepKg=0;
  function $(id){return document.getElementById(id)}
  function cap(){
    var m=$('h-money'); if(m) m.textContent=money;
    var tm=$('tg-money'); if(tm) tm.textContent=money;
    var k=$('h-keep'); if(k) k.textContent=keep+' con · '+keepKg.toFixed(2)+' kg';
  }
  function toast(t){
    var d=document.createElement('div'); d.textContent=t;
    d.style.cssText='background:#ffc940;color:#000;padding:8px 12px;border-radius:8px;margin:6px';
    ($('toasts')||document.body).appendChild(d);
    setTimeout(()=>d.remove(),2500);
  }
  document.addEventListener('click', function(e){
    var b=e.target.closest('button'); if(!b) return;
    if(b.id==='btn-mix') toast('Đã trộn mồi: chậu câu +50 lần');
    if(b.id==='btn-xa') toast('Đã kẹp xả, ổ đang lên...');
    if(b.id==='btn-setup') toast('Đã cân phao: Cân 10 nấc - câu 6 nấc');
  });
  var cv=$('cv');
  if(cv) cv.addEventListener('click', function(){
    var st=$('status'); if(st) st.textContent='Đã quăng vào ổ... đang đợi cá...';
    setTimeout(function(){
      if(st) st.textContent='Phao tụt! Bấm Vớt cá nhanh!';
      var net=$('a-net'); if(net) net.classList.remove('hidden');
      if(net) net.onclick=function(){
        var kg=(Math.random()*3+0.3).toFixed(2);
        var ca=['Rô phi','Chép','Trắm','Mè'][Math.floor(Math.random()*4)];
        var tien=Math.round(parseFloat(kg)*25);
        money+=tien; keep++; keepKg+=parseFloat(kg); cap();
        net.classList.add('hidden');
        if(st) st.textContent='Dính '+ca+' '+kg+'kg! +'+tien+'k';
        toast('Dính '+ca+' '+kg+'kg! +'+tien+'k');
      };
    },2000);
  });
  cap();
})();
