(function(){
  'use strict';
  var form = document.querySelector('form.suchkarte'), liste = document.querySelector('.liste');
  if (!form || !liste) return;

  // Postleitzahl, Ort, Breite, Länge
  var ORTE = ('60311 Frankfurt am Main 50.11 8.68;01067 Dresden 51.05 13.74;02625 Bautzen 51.18 14.42;02826 Görlitz 51.15 14.98;03046 Cottbus 51.76 14.33;04109 Leipzig 51.34 12.37;04600 Altenburg 50.99 12.44;06108 Halle (Saale) 51.48 11.97;06366 Köthen 51.75 11.98;06484 Quedlinburg 51.79 11.15;06844 Dessau 51.83 12.24;07545 Gera 50.88 12.08;07743 Jena 50.93 11.59;08056 Zwickau 50.72 12.49;08523 Plauen 50.50 12.14;09111 Chemnitz 50.83 12.92;09599 Freiberg 50.91 13.34;'
    + '10115 Berlin 52.52 13.39;12555 Berlin-Köpenick 52.45 13.58;13507 Berlin-Tegel 52.58 13.28;14163 Berlin-Zehlendorf 52.43 13.26;14467 Potsdam 52.40 13.06;14770 Brandenburg an der Havel 52.41 12.55;15230 Frankfurt (Oder) 52.34 14.55;15711 Königs Wusterhausen 52.30 13.63;16225 Eberswalde 52.83 13.82;16816 Neuruppin 52.92 12.80;17033 Neubrandenburg 53.56 13.26;17489 Greifswald 54.09 13.38;18055 Rostock 54.09 12.14;18435 Stralsund 54.31 13.08;19053 Schwerin 53.63 11.41;19348 Perleberg 53.07 11.86;'
    + '20095 Hamburg 53.55 10.00;21073 Hamburg-Harburg 53.46 9.98;21335 Lüneburg 53.25 10.41;21680 Stade 53.60 9.48;22844 Norderstedt 53.70 10.00;23552 Lübeck 53.87 10.69;23966 Wismar 53.89 11.46;24103 Kiel 54.32 10.13;24534 Neumünster 54.07 9.98;24937 Flensburg 54.78 9.44;25524 Itzehoe 53.92 9.52;25746 Heide 54.20 9.10;25980 Westerland 54.91 8.31;26122 Oldenburg 53.14 8.21;26382 Wilhelmshaven 53.53 8.11;26603 Aurich 53.47 7.48;26721 Emden 53.37 7.21;26789 Leer 53.23 7.46;27472 Cuxhaven 53.86 8.69;27568 Bremerhaven 53.54 8.58;27749 Delmenhorst 53.05 8.63;28195 Bremen 53.08 8.80;29221 Celle 52.62 10.08;29525 Uelzen 52.97 10.56;'
    + '30159 Hannover 52.37 9.74;31134 Hildesheim 52.15 9.95;31655 Stadthagen 52.32 9.20;31785 Hameln 52.10 9.36;32052 Herford 52.11 8.67;32423 Minden 52.29 8.92;32756 Detmold 51.94 8.88;33098 Paderborn 51.72 8.75;33330 Gütersloh 51.91 8.38;33602 Bielefeld 52.02 8.53;34117 Kassel 51.32 9.50;34497 Korbach 51.27 8.87;35037 Marburg 50.81 8.77;35390 Gießen 50.58 8.68;35576 Wetzlar 50.55 8.50;36037 Fulda 50.55 9.68;36251 Bad Hersfeld 50.87 9.71;37073 Göttingen 51.53 9.93;37269 Eschwege 51.19 10.05;38100 Braunschweig 52.26 10.52;38440 Wolfsburg 52.42 10.79;38640 Goslar 51.91 10.43;38820 Halberstadt 51.90 11.05;39104 Magdeburg 52.13 11.63;39576 Stendal 52.61 11.86;'
    + '40213 Düsseldorf 51.23 6.77;41061 Mönchengladbach 51.19 6.44;41460 Neuss 51.20 6.69;42103 Wuppertal 51.26 7.15;42651 Solingen 51.17 7.08;44135 Dortmund 51.51 7.47;44787 Bochum 51.48 7.22;45127 Essen 51.46 7.01;45657 Recklinghausen 51.61 7.20;45879 Gelsenkirchen 51.51 7.10;46045 Oberhausen 51.47 6.85;46236 Bottrop 51.52 6.93;46397 Bocholt 51.84 6.62;46483 Wesel 51.66 6.62;47051 Duisburg 51.43 6.76;47533 Kleve 51.79 6.14;47798 Krefeld 51.33 6.56;48143 Münster 51.96 7.63;48431 Rheine 52.28 7.44;48529 Nordhorn 52.43 7.07;49074 Osnabrück 52.28 8.05;49377 Vechta 52.73 8.29;49661 Cloppenburg 52.85 8.04;49808 Lingen 52.52 7.32;'
    + '50667 Köln 50.94 6.96;51373 Leverkusen 51.03 6.98;51643 Gummersbach 51.03 7.56;52062 Aachen 50.78 6.08;52349 Düren 50.80 6.48;53111 Bonn 50.74 7.10;53879 Euskirchen 50.66 6.79;54290 Trier 49.76 6.64;55116 Mainz 50.00 8.27;55543 Bad Kreuznach 49.84 7.86;56068 Koblenz 50.36 7.60;57072 Siegen 50.87 8.02;58095 Hagen 51.36 7.47;58636 Iserlohn 51.38 7.69;59065 Hamm 51.68 7.82;59494 Soest 51.57 8.11;59821 Arnsberg 51.40 8.06;'
    + '61169 Friedberg 50.34 8.75;61348 Bad Homburg 50.23 8.62;63065 Offenbach 50.10 8.76;63450 Hanau 50.13 8.92;63667 Nidda 50.41 9.01;63739 Aschaffenburg 49.97 9.15;64283 Darmstadt 49.87 8.65;65183 Wiesbaden 50.08 8.24;65428 Rüsselsheim 49.99 8.41;65549 Limburg 50.39 8.06;66111 Saarbrücken 49.23 7.00;66482 Zweibrücken 49.25 7.36;67059 Ludwigshafen 49.48 8.44;67346 Speyer 49.32 8.43;67549 Worms 49.63 8.36;67655 Kaiserslautern 49.44 7.77;68159 Mannheim 49.49 8.47;69117 Heidelberg 49.41 8.71;'
    + '70173 Stuttgart 48.78 9.18;71032 Böblingen 48.69 9.01;71634 Ludwigsburg 48.90 9.19;72070 Tübingen 48.52 9.06;72250 Freudenstadt 48.46 8.41;72764 Reutlingen 48.49 9.21;73033 Göppingen 48.70 9.65;73430 Aalen 48.84 10.09;74072 Heilbronn 49.14 9.22;74523 Schwäbisch Hall 49.11 9.74;75172 Pforzheim 48.89 8.70;76133 Karlsruhe 49.01 8.40;76530 Baden-Baden 48.76 8.24;77652 Offenburg 48.47 7.94;78050 Villingen-Schwenningen 48.06 8.46;78462 Konstanz 47.66 9.18;79098 Freiburg 47.99 7.85;79539 Lörrach 47.61 7.66;79761 Waldshut-Tiengen 47.62 8.21;'
    + '80331 München 48.14 11.57;82362 Weilheim 47.84 11.14;82467 Garmisch-Partenkirchen 47.49 11.10;83022 Rosenheim 47.86 12.12;83278 Traunstein 47.87 12.64;84028 Landshut 48.54 12.15;84453 Mühldorf 48.25 12.52;84489 Burghausen 48.17 12.83;85049 Ingolstadt 48.76 11.42;85354 Freising 48.40 11.74;86150 Augsburg 48.37 10.90;86720 Nördlingen 48.85 10.49;87435 Kempten 47.73 10.32;87700 Memmingen 47.98 10.18;88045 Friedrichshafen 47.65 9.48;88212 Ravensburg 47.78 9.61;89073 Ulm 48.40 9.99;89518 Heidenheim 48.68 10.15;'
    + '90402 Nürnberg 49.45 11.08;91052 Erlangen 49.60 11.00;91522 Ansbach 49.30 10.57;92224 Amberg 49.44 11.86;92637 Weiden 49.68 12.16;93047 Regensburg 49.02 12.10;94032 Passau 48.57 13.46;94315 Straubing 48.88 12.57;95028 Hof 50.32 11.92;95444 Bayreuth 49.95 11.58;96047 Bamberg 49.89 10.89;96450 Coburg 50.26 10.96;97070 Würzburg 49.79 9.93;97421 Schweinfurt 50.05 10.23;98527 Suhl 50.61 10.69;98617 Meiningen 50.57 10.42;99084 Erfurt 50.98 11.03;99423 Weimar 50.98 11.33;99734 Nordhausen 51.50 10.79;99817 Eisenach 50.98 10.32;99974 Mühlhausen 51.21 10.45')
    .split(';').map(function(z){ var m = z.match(/^(\d{5}) (.+) ([\d.]+) ([\d.]+)$/); return {plz:+m[1], name:m[2], b:+m[3], l:+m[4]}; });

  // Tag | Uhrzeit | Titel | Ort | Breite Länge | Gruppe | Art | Plätze
  var TERMINE = [
    '2026-12-28|17|Hobby-Badminton|Meerbusch-Strümp|51.28 6.67||Sport|8',
    '2026-12-28||Ausflug zur historischen Schwanenburg|Kleve|51.79 6.14|Niederrhein|Ausflug|',
    '2026-12-29|19|Komm und tanz mit uns!|Berlin-Zehlendorf|52.43 13.26||Sport|25',
    '2026-12-29|19|Sing mit am Dienstag!|Löhne|52.19 8.69|Ostwestfalen-Lippe|Kultur|',
    '2026-12-29|15|Vital-Erlebnistour|Gütersloh|51.91 8.38||Ausflug|15',
    '2026-12-29|16|Trines Strick-Café|Schieder-Schwalenberg|51.88 9.20|Ostwestfalen-Lippe|Kurs|',
    '2026-12-29|11|BergGesundZeit, Training mit Kneippen|Schönau am Königssee|47.60 12.98||Sport|',
    '2026-12-30||Tanzcafé in Frankfurt|Frankfurt am Main|50.11 8.68||Kultur|',
    '2026-12-30|17|Singen auf der Würfelwiese|Halle (Saale)|51.48 11.97||Kultur|',
    '2026-12-30|10|Hatha-Yoga|Chemnitz|50.83 12.92|Chemnitz|Sport|10',
    '2026-12-31|12|Bauernmarkt|Kleve|51.79 6.14|Deutsch-Holländische Grenzregion|Ausflug|',
    '2026-12-31|15|Linedance|Halle (Saale)|51.48 11.97||Sport|',
    '2027-01-01|19|Brettspiel- und Kartenspielrunde|Düsseldorf|51.23 6.77||Stammtisch|6',
    '2027-01-01|19|Wohnzimmerlesung mit Entspannungsprogramm|Gütersloh|51.91 8.38||Kultur|20',
    '2027-01-02|8|Etwas von Hamburg, mit Hafenfahrt|Hamburg|53.55 10.00||Ausflug|',
    '2027-01-04|15|Kino, Kino, Kino|Reutlingen|48.49 9.21|Reutlingen|Kultur|',
    '2027-01-05|9:45|Kurzwanderung|Frankfurt (Oder)|52.34 14.55|Frankfurt-Oder|Ausflug|20',
    '2027-01-07|14|Digitaler Stammtisch für Senioren|Wolfsburg|52.42 10.79||Stammtisch|7',
    '2027-01-07||Wandern und Geselligkeit in den Haßbergen|Haßfurt|50.03 10.51|Mainfranken|Ausflug|10',
    '2027-01-07|17|Treffen der Diabetiker-Selbsthilfegruppe Alsfeld|Romrod|50.71 9.22||Gesundheit|',
    '2027-01-13|13|Stammtisch der Gruppe Hamburg|Hamburg|53.55 10.00|Hamburg|Stammtisch|',
    '2027-01-13|18|Treffen der Diabetiker-Selbsthilfegruppe|Nidda-Bad Salzhausen|50.42 9.00||Gesundheit|',
    '2027-01-13|18:15|Boule|Göppingen-Faurndau|48.70 9.62|Forum für Göppingen|Sport|10',
    '2027-01-14|13|Bowling und danach gemeinsam essen|Berlin|52.52 13.39|Berlin-Süd|Sport|5',
    '2027-01-15|18|Selbsthilfegruppe Herz|Weilburg an der Lahn|50.48 8.26||Gesundheit|',
    '2027-01-16|10:30|RepairCafé|Westrhauderfehn|53.12 7.55|Ostfriesland|Stammtisch|',
    '2027-01-17|14|Treffpunkt Zulf|Burghausen|48.17 12.83||Stammtisch|',
    '2027-01-20|12:30|Regionaltreffen im Januar|Rosenheim|47.86 12.12|Rosenheim|Stammtisch|',
    '2027-01-21|10|Wohlfühlfrühstück|Tübingen|48.52 9.06|Reutlingen|Stammtisch|',
    '2027-01-21|20|Jazz Session im Schwarzen Adler|Rheinberg|51.55 6.60|Essen|Kultur|',
    '2027-01-23|10:30|AV-Kreis Essen|Essen-Frohnhausen|51.45 6.97||Kurs|',
    '2027-01-27||Kegelgruppe|Berlin|52.52 13.39||Sport|',
    '2027-01-27|19|Treffen der Diabetiker-Selbsthilfegruppe|Schotten|50.50 9.12||Gesundheit|',
    '2027-01-28|15|Stammtisch|Reutlingen|48.49 9.21|Reutlingen|Stammtisch|',
    '2027-01-29|18|Monatliches Treffen|Hildesheim|52.15 9.95|Hildesheim aktiv|Stammtisch|15',
    '2027-01-30|16:30|Kegelgruppe Drei|Hespe|52.34 9.11|Schaumburger Land|Sport|4',
    '2027-02-04|14|Kaffeeplausch|Lörrach|47.61 7.66|Basel und das Dreiländereck|Stammtisch|',
    '2027-02-10|12:30|Regionaltreffen im Februar|Rosenheim|47.86 12.12|Rosenheim|Stammtisch|'
  ].map(function(z){
    var f = z.split('|'), k = f[4].split(' '), t = f[0].split('-');
    return {tag:new Date(+t[0], t[1]-1, +t[2]), uhr:f[1], titel:f[2], ort:f[3], b:+k[0], l:+k[1], gruppe:f[5], art:f[6], platz:f[7]};
  });

  var heute = new Date(); heute.setHours(0,0,0,0);
  TERMINE = TERMINE.filter(function(t){ return t.tag >= heute; });
  if (!TERMINE.length) return;               // Fenster vorbei: feste Liste stehen lassen

  var feld = form.querySelector('input'), radius = form.querySelector('select');
  var chips = [].slice.call(document.querySelectorAll('.chip')), stand = document.querySelector('.filterzeile p');
  var WT = ['So','Mo','Di','Mi','Do','Fr','Sa'], art = 'Alle', alle = false;
  stand.setAttribute('aria-live', 'polite');

  function glatt(s){ return s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim(); }
  function finde(s){
    var plz = (s.match(/\d{4,5}/) || [''])[0];
    if (plz) {
      if (plz.length === 4) plz = '0' + plz;
      return ORTE.slice().sort(function(a, b){ return Math.abs(a.plz - plz) - Math.abs(b.plz - plz); })[0];
    }
    var q = glatt(s), treffer = null;
    if (q.length < 3) return null;
    [function(n){ return n === q; }, function(n){ return n.indexOf(q) === 0; }, function(n){ return q.indexOf(n) === 0; }].forEach(function(p){
      if (!treffer) treffer = ORTE.filter(function(o){ return p(glatt(o.name)); })[0] || null; });
    return treffer;
  }
  function km(a, b){
    var r = Math.PI / 180, x = Math.sin((b.b - a.b) * r / 2), y = Math.sin((b.l - a.l) * r / 2);
    return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a.b * r) * Math.cos(b.b * r) * y * y));
  }
  function el(t, k, text){ var e = document.createElement(t); if (k) e.className = k; if (text != null) e.textContent = text; return e; }
  function karte(t){
    var a = el('a', 'ereignis'), d = el('div', 'datum'), m = el('div'), ort = [t.ort + (t.uhr ? ', ' + t.uhr.replace('.', ':') + ' Uhr' : '')];
    a.href = '#';
    d.appendChild(el('b', '', t.tag.getDate() + '.' + (t.tag.getMonth() + 1) + '.')); d.appendChild(el('span', '', WT[t.tag.getDay()]));
    if (t.km != null) ort.push(t.km < 8 ? 'ganz in Deiner Nähe' : 'etwa ' + Math.round(t.km) + ' km entfernt');
    if (t.gruppe) ort.push('Regionalgruppe ' + t.gruppe);
    m.appendChild(el('h3', '', t.titel)); m.appendChild(el('p', 'meta', ort.join(' · ')));
    a.appendChild(d); a.appendChild(m); a.appendChild(el('span', 'art', t.platz ? t.platz + ' Plätze' : 'Plätze frei'));
    return a;
  }
  function zeige(){
    var text = feld.value.trim(), hier = text ? finde(text) : null, weit = parseInt(radius.value, 10) || 9999;
    var l = TERMINE.filter(function(t){ return art === 'Alle' || t.art === art; });
    l.forEach(function(t){ t.km = hier ? km(hier, t) : null; });
    var nah = hier ? l.filter(function(t){ return t.km <= weit; }) : l, fern = hier ? l.filter(function(t){ return t.km > weit; }) : [];
    fern.sort(function(a, b){ return a.km - b.km; });
    liste.textContent = '';
    if (text && !hier) stand.textContent = 'Diesen Ort kennt der Entwurf noch nicht. Versuch es mit der Postleitzahl.';
    else if (hier) stand.textContent = (nah.length === 1 ? 'Ein Termin' : (nah.length || 'Kein') + (nah.length ? ' Termine' : ' Termin')) + (weit < 9999 ? ' im Umkreis von ' + weit + ' Kilometern um ' : ' von ') + hier.name;
    else stand.textContent = art === 'Alle' ? '246 Termine, die nächsten zuerst' : (l.length === 1 ? 'Ein Termin' : l.length + ' Termine') + ', die nächsten zuerst';
    var erste = alle || hier ? nah : nah.slice(0, 9);
    erste.forEach(function(t){ liste.appendChild(karte(t)); });
    if (erste.length < nah.length) {
      var p = el('p', 'weiter'), k = el('button', 'mehr mehr-knopf', 'Weitere Termine laden');
      k.type = 'button'; k.onclick = function(){ alle = true; zeige(); };
      p.appendChild(k); liste.appendChild(p);
    }
    if (fern.length) {
      liste.appendChild(el('h2', 'fern', nah.length ? 'Etwas weiter weg' : 'Das liegt am nächsten'));
      fern.slice(0, 5).forEach(function(t){ liste.appendChild(karte(t)); });
    }
  }

  chips.forEach(function(c){
    c.setAttribute('aria-pressed', c.classList.contains('aktiv'));
    c.addEventListener('click', function(){
      chips.forEach(function(x){ var an = x === c; x.classList.toggle('aktiv', an); x.setAttribute('aria-pressed', an); });
      art = c.textContent.trim(); alle = false; zeige();
    });
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (feld.value.trim() && radius.value === 'alle') radius.value = '50';
    zeige(); hin();
  });
  liste.addEventListener('click', function(e){ var a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });
  function hin(){
    if (window.innerWidth >= 900) return;
    var kopf = document.querySelector('header.kopfleiste'), z = document.querySelector('.filterzeile');
    window.scrollTo({top: z.getBoundingClientRect().top + window.pageYOffset - (kopf ? kopf.offsetHeight : 0) - 16, behavior: 'instant'});
  }

  var q = new URLSearchParams(location.search), ort = q.get('ort');
  if (ort) { feld.value = ort.slice(0, 60); if (q.get('umkreis')) radius.value = q.get('umkreis'); if (!radius.value) radius.value = '50'; }
  zeige();
  if (ort) { hin(); window.addEventListener('load', hin, {once:true}); }
})();
