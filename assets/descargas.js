// Pide confirmación antes de descargar los enlaces marcados con data-descarga
(function(){
  var links=document.querySelectorAll('a[data-descarga]');
  if(!links.length)return;

  var dlg=null;
  function build(){
    dlg=document.createElement('dialog');
    dlg.className='dl-dialog';
    dlg.setAttribute('aria-labelledby','dl-t');
    dlg.innerHTML='<div class="in">'+
      '<h2 id="dl-t">¿Descargar este archivo?</h2>'+
      '<p>Al confirmar, se guardará un archivo en tu dispositivo.</p>'+
      '<div class="file"><b id="dl-n"></b><small id="dl-m"></small></div>'+
      '<ul><li>Contiene datos ficticios para practicar.</li>'+
      '<li>Antes de subirlo a una IA, borra las columnas <b>Cliente</b> y <b>Teléfono</b>.</li>'+
      '<li>Se abre con Excel, Google Sheets o la app de hojas de cálculo de tu celular.</li></ul>'+
      '<div class="acts"><button type="button" id="dl-no">Cancelar</button><a id="dl-si" download>Sí, descargar</a></div>'+
      '</div>';
    document.body.appendChild(dlg);
    dlg.querySelector('#dl-no').addEventListener('click',function(){dlg.close()});
    dlg.querySelector('#dl-si').addEventListener('click',function(){setTimeout(function(){dlg.close()},0)});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  }

  function ask(a){
    var name=a.getAttribute('data-descarga');
    var meta=a.getAttribute('data-meta')||'';
    var href=a.getAttribute('href');
    if(typeof HTMLDialogElement!=='function'){
      if(window.confirm('Vas a descargar "'+name+'" ('+meta+').\nSon datos ficticios. Antes de subirlo a una IA, borra las columnas Cliente y Teléfono.\n\n¿Continuar con la descarga?')){
        window.location.href=href;
      }
      return;
    }
    if(!dlg)build();
    dlg.querySelector('#dl-n').textContent=name;
    dlg.querySelector('#dl-m').textContent=meta;
    dlg.querySelector('#dl-si').setAttribute('href',href);
    dlg.showModal();
    dlg.querySelector('#dl-no').focus();
  }

  for(var i=0;i<links.length;i++){
    links[i].addEventListener('click',function(e){
      e.preventDefault();
      ask(this);
    });
  }
})();
