(function(){
  'use strict';
  var liste = document.querySelector('.sprech'); if (!liste) return;
  var folgen = [].slice.call(liste.children), chips = [].slice.call(document.querySelectorAll('.sprech-themen .chip'));
  var stand = document.querySelector('.sprech-stand'), mehr = document.querySelector('.sprech-mehr'), grund = stand.textContent;
  var thema = '', alle = false, ERSTE = 6, jetzt = null, ton = new Audio();
  ton.preload = 'none';

  /* ---------- Auswahl ---------- */
  function zeige(){
    var n = 0;
    folgen.forEach(function(f){
      var passt = !thema || (' ' + f.dataset.thema + ' ').indexOf(' ' + thema + ' ') > -1;
      if (passt) n++;
      f.hidden = f !== jetzt && (!passt || (!thema && !alle && n > ERSTE));
    });
    var an = chips.filter(function(c){ return c.dataset.thema === thema; })[0];
    stand.textContent = thema ? n + (n === 1 ? ' Sprechstunde' : ' Sprechstunden') + ' zum Thema ' + an.textContent : grund;
    mehr.hidden = !!thema || alle;
  }
  chips.forEach(function(c){
    c.addEventListener('click', function(){
      thema = c.dataset.thema;
      chips.forEach(function(x){ x.classList.toggle('aktiv', x === c); x.setAttribute('aria-pressed', x === c); });
      zeige();
    });
  });
  mehr.addEventListener('click', function(){ alle = true; zeige(); folgen[ERSTE].querySelector('.sprech-knopf').focus({preventScroll:true}); });

  /* ---------- Anhoeren ---------- */
  var lauf = document.createElement('div'); lauf.className = 'sprech-lauf';
  lauf.innerHTML = '<button type="button" class="sprech-zurueck" aria-label="15 Sekunden zurück"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9.2 9.6A10.2 10.2 0 1 1 5.8 17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M10.6 4.4 8.6 10.2l6 1.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="16.2" y="20.6" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">15</text></svg></button>'
    + '<input type="range" min="0" max="100" step="1" value="0" aria-label="Stelle in der Folge"><span class="sprech-zeit">0:00</span>';
  var regler = lauf.querySelector('input'), uhr = lauf.querySelector('.sprech-zeit'), zieht = false;
  function zeit(s){ s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function dauer(){ return isFinite(ton.duration) && ton.duration ? ton.duration : +jetzt.dataset.sek; }
  function text(f, t){ f.querySelector('.sprech-knopf span').textContent = t; }
  function beschrifte(f, tut){ f.querySelector('.sprech-knopf').setAttribute('aria-label', f.querySelector('h3').textContent + ', ' + tut); }
  function rest(){
    var r = dauer() - ton.currentTime; text(jetzt, r < 60 ? 'Noch ' + Math.max(0, Math.ceil(r)) + ' Sek' : 'Noch ' + Math.round(r / 60) + ' Min');
    if (!zieht) { regler.max = Math.floor(dauer()); regler.value = Math.floor(ton.currentTime); }
    regler.style.setProperty('--w', (regler.value / regler.max * 100).toFixed(2) + '%');
    regler.setAttribute('aria-valuetext', zeit(+regler.value) + ' von ' + zeit(dauer()));
    uhr.textContent = zeit(+regler.value);
  }
  function weg(f){
    f.classList.remove('laeuft', 'laedt', 'offen'); text(f, f.dataset.min + ' Min'); beschrifte(f, 'anhören, ' + f.dataset.min + ' Minuten');
    var h = f.querySelector('.sprech-fehler'); if (h) h.remove();
  }
  function spiele(f){
    if (jetzt !== f) {
      ton.pause(); if (jetzt) weg(jetzt);
      jetzt = f; ton.src = f.dataset.ton; ton.playbackRate = 1; f.appendChild(lauf); f.classList.add('offen', 'laedt'); rest(); text(f, 'Lädt …');
      if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({title: f.querySelector('h3').textContent, artist: f.querySelector('p').textContent, album: document.title});
    }
    var p = ton.play(); if (p) p.catch(function(e){ if (e.name !== 'AbortError') fehler(); });
  }
  function fehler(){
    if (!jetzt || jetzt.querySelector('.sprech-fehler')) return;
    var f = jetzt, p = document.createElement('p'); lauf.remove(); weg(f); jetzt = null;
    p.className = 'sprech-fehler'; p.setAttribute('role', 'alert');
    p.innerHTML = 'Die Folge lässt sich gerade nicht laden. <a target="_blank" rel="noopener">Auf Spotify anhören</a>';
    p.querySelector('a').href = f.dataset.link; f.appendChild(p);
  }
  folgen.forEach(function(f){
    beschrifte(f, 'anhören, ' + f.dataset.min + ' Minuten');
    f.querySelector('.sprech-knopf').addEventListener('click', function(){ if (jetzt === f && !ton.paused) ton.pause(); else spiele(f); });
  });
  ton.addEventListener('playing', function(){ jetzt.classList.remove('laedt'); jetzt.classList.add('laeuft'); beschrifte(jetzt, 'anhalten'); rest(); });
  ton.addEventListener('pause', function(){ if (jetzt) { jetzt.classList.remove('laeuft', 'laedt'); beschrifte(jetzt, 'weiterhören'); } });
  ton.addEventListener('timeupdate', function(){ if (jetzt && ton.readyState > 1) rest(); });
  ton.addEventListener('ended', function(){ var f = jetzt; lauf.remove(); jetzt = null; weg(f); zeige(); });
  ton.addEventListener('error', function(){ if (ton.getAttribute('src')) fehler(); });
  lauf.querySelector('button').addEventListener('click', function(){ ton.currentTime = Math.max(0, ton.currentTime - 15); rest(); });
  regler.addEventListener('input', function(){ zieht = true; rest(); });
  regler.addEventListener('change', function(){ zieht = false; ton.currentTime = +regler.value; });

  /* ---------- Sprungziel, zum Beispiel tv.html#copd ---------- */
  function ziel(){
    var e = null; try { e = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (x) {}
    if (!e) return;
    var f = folgen.indexOf(e) > -1;
    if (f && e.hidden) { thema = ''; alle = true; chips.forEach(function(x, i){ x.classList.toggle('aktiv', !i); x.setAttribute('aria-pressed', !i); }); }
    zeige();
    requestAnimationFrame(function(){
      e.scrollIntoView({block: f ? 'center' : 'start', behavior: 'instant'});
      if (f) { e.classList.remove('gefunden'); void e.offsetWidth; e.classList.add('gefunden'); }
    });
  }
  zeige(); ziel(); addEventListener('hashchange', ziel); if (document.readyState !== 'complete') addEventListener('load', ziel, {once: true});
})();
