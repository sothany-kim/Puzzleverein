/* Puzzleverein Österreich – kleine Funktionen (Menü, News-Vorschau, Formular) */
(function(){
  // Jahr im Footer
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();

  // Mobiles Menü
  var nav=document.getElementById('hauptmenue'), burger=document.querySelector('.burger');
  if(burger){
    burger.addEventListener('click',function(){
      var open=nav.classList.toggle('open'); burger.setAttribute('aria-expanded',String(open));
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.focus();}
    });
  }

  // Startseite: die 3 obersten Beiträge aus aktuelles.html übernehmen
  var teaser=document.getElementById('news-teaser');
  if(teaser){
    fetch('aktuelles.html').then(function(r){return r.text();}).then(function(html){
      var doc=new DOMParser().parseFromString(html,'text/html');
      var posts=[].slice.call(doc.querySelectorAll('#news-all article.post'),0,3);
      if(!posts.length) return;
      teaser.innerHTML='';
      posts.forEach(function(p){
        var body=p.querySelector('.body'); var first=body?body.querySelector('p'):null;
        if(body){ body.remove(); }
        if(first){ p.appendChild(first); }
        var a=document.createElement('a'); a.className='more'; a.href='aktuelles.html#'+p.id;
        a.innerHTML='Weiterlesen →<span class="sr">: '+(p.querySelector('h3')||{}).textContent+'</span>';
        p.appendChild(a); p.removeAttribute('id');
        teaser.appendChild(document.importNode(p,true));
      });
    }).catch(function(){ /* z. B. lokal geöffnet: Link bleibt stehen */ });
  }

  // Mitgliedsantrag
  var form=document.getElementById('antrag');
  if(!form) return;
  var err=document.getElementById('formerror'), btn=document.getElementById('submitbtn'),
      success=document.getElementById('success'), bday=document.getElementById('geburtsdatum');
  bday.max=new Date().toISOString().slice(0,10);

  function check(input){
    var f=input.closest('.field'), ok=input.checkValidity();
    if(input===bday&&ok){var d=new Date(input.value);ok=d<new Date()&&d.getFullYear()>1900;}
    if(f){f.classList.toggle('invalid',!ok);input.setAttribute('aria-invalid',String(!ok));}
    return ok;
  }
  form.querySelectorAll('.field input[required]').forEach(function(i){
    i.addEventListener('blur',function(){if(i.value)check(i);});
    i.addEventListener('input',function(){if(i.closest('.field').classList.contains('invalid'))check(i);});
  });

  form.addEventListener('submit',function(e){
    e.preventDefault();
    var first=null;
    form.querySelectorAll('.field input[required]').forEach(function(i){if(!check(i)&&!first)first=i;});
    var ds=document.getElementById('datenschutz'), dsw=document.getElementById('chk-ds-wrap');
    dsw.classList.toggle('invalid',!ds.checked);
    if(!ds.checked&&!first)first=ds;
    if(first){err.textContent='Bitte prüfe die markierten Felder.';err.classList.add('show');first.focus();return;}
    err.classList.remove('show');
    btn.disabled=true;btn.textContent='Wird gesendet …';

    var data=new FormData(form);
    var key=data.get('access_key');
    var send = (!key||key.indexOf('HIER')===0)
      ? new Promise(function(res){console.warn('Kein Web3Forms-Key eingetragen – Versand nur simuliert.');setTimeout(res,600);})
      : fetch(form.action,{method:'POST',headers:{'Accept':'application/json'},body:data})
          .then(function(r){return r.json();}).then(function(j){if(!j.success)throw new Error(j.message);});
    send.then(function(){
      document.getElementById('s-name').textContent=data.get('vorname');
      document.getElementById('s-mail').textContent=data.get('email');
      form.style.display='none'; success.classList.add('show'); success.setAttribute('tabindex','-1'); success.focus();
    }).catch(function(){
      err.textContent='Das hat leider nicht geklappt. Bitte versuch es später noch einmal.';
      err.classList.add('show'); btn.disabled=false; btn.textContent='Antrag absenden';
    });
  });
})();
