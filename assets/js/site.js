(function(){var c=document.querySelectorAll('.chip');if(!c.length)return;var items=document.querySelectorAll('.songs li[data-g]');
c.forEach(function(b){b.addEventListener('click',function(){c.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');var f=b.dataset.f;
items.forEach(function(li){li.hidden=!(f==='all'||(f==='en'?li.dataset.en==='1':li.dataset.g.split('|').indexOf(f)>-1))})})})})();
