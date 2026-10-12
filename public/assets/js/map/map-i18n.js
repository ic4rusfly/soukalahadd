/* Language controls for the vector plan and 3D model. */
(() => {
  'use strict';

  const copy = {
    en: {
      'map.title': 'Souk El Had Market Map — Agadir',
      'map.description': 'A clear illustrated plan and an optional rotating 3D view of Souk El Had in Agadir. The map is for orientation, not live directions.',
      'map.header': 'Souk El Had Market Map',
      'map.webglFallback': 'The look-around view is not available. The market map is still here.',
      'map.vectorError': 'The market map could not be loaded. Refresh the page to try again.',
      'map.viewAria': 'Choose how to view the market', 'map.view2d': 'Market map', 'map.view3d': 'Look around', 'map.backGuide': 'Back to visitor tips ↗',
      'map.canvasAria': 'Interactive illustration of Souk El Had and its market layout', 'map.legendTitle': 'Map colors',
      'map.legendMarket': 'Market sections', 'map.legendBuildings': 'Nearby buildings', 'map.legendAnnex': 'Other buildings', 'map.legendPlaza': 'Open spaces',
      'map.help': 'Drag to look around · Scroll or pinch to zoom\nChoose a start and finish to show an example route.',
      'map.modelDisclaimer': 'This is a simple illustration, not a live location map or confirmed walking directions. Check paths and entrances at the market.',
      'map.modeWaiting': 'Choose where to start or finish, then click a spot in the market…', 'map.modeStart': 'Click a spot in the market to choose your start', 'map.modeEnd': 'Click a spot in the market to choose your finish',
      'map.setStart': 'Choose start', 'map.setEnd': 'Choose finish', 'map.findPath': 'Show example route', 'map.clear': 'Clear choices',
      'map.statusInitial': 'Choose a start and finish to see an example route.', 'map.statusMissingEndpoints': 'Choose both a start and a finish first.', 'map.statusNoWalkable': 'No example route could be drawn near one of those spots. Try a different place.', 'map.statusNoPath': 'No example route was found between those spots. Try another pair.',
      'map.statusPathFound': 'An example route is shown. Check the actual way with market staff.', 'map.statusStartPlaced': 'Start chosen. Now choose the finish.', 'map.statusEndPlaced': 'Finish chosen. Select “Show example route”.',
      'map.planInstruction': 'Market map · Use + or − to make it larger.', 'map.zoomOut': 'Make the map smaller', 'map.zoomIn': 'Make the map larger', 'map.zoomReset': 'Reset map size',
      'map.planAlt': 'Illustrated map of the market sections, nearby buildings and open spaces at Souk El Had.',
      'map.planDisclaimer': 'This map is a simple guide. It may not show every path or entrance, so check your route at the market.'
    },
    fr: {
      'map.title': 'Plan du marché du Souk El Had — Agadir',
      'map.description': 'Un plan illustré et une vue 3D animée du Souk El Had à Agadir. Cette carte aide à se repérer, mais ne donne pas d’itinéraire en direct.',
      'map.header': 'Plan du marché du Souk El Had',
      'map.webglFallback': 'La vue animée est indisponible. Le plan du marché reste accessible.',
      'map.vectorError': 'Le plan du marché n’a pas pu être chargé. Actualisez la page pour réessayer.',
      'map.viewAria': 'Choisir une vue du marché', 'map.view2d': 'Plan du marché', 'map.view3d': 'Regarder autour', 'map.backGuide': 'Retour aux conseils de visite ↗',
      'map.canvasAria': 'Illustration interactive du Souk El Had et du plan du marché', 'map.legendTitle': 'Couleurs du plan',
      'map.legendMarket': 'Allées du marché', 'map.legendBuildings': 'Bâtiments voisins', 'map.legendAnnex': 'Autres bâtiments', 'map.legendPlaza': 'Espaces ouverts',
      'map.help': 'Faites glisser pour regarder autour · Faites défiler ou pincez pour zoomer\nChoisissez un départ et une arrivée pour afficher un trajet indicatif.',
      'map.modelDisclaimer': 'Cette illustration ne montre pas votre position en direct et ne fournit pas d’itinéraire piéton vérifié. Vérifiez les passages et les entrées sur place.',
      'map.modeWaiting': 'Choisissez un départ ou une arrivée, puis cliquez à l’endroit souhaité…', 'map.modeStart': 'Cliquez à l’endroit souhaité pour choisir votre départ', 'map.modeEnd': 'Cliquez à l’endroit souhaité pour choisir votre arrivée',
      'map.setStart': 'Choisir le départ', 'map.setEnd': 'Choisir l’arrivée', 'map.findPath': 'Afficher un trajet indicatif', 'map.clear': 'Effacer les choix',
      'map.statusInitial': 'Choisissez un départ et une arrivée pour voir un trajet indicatif.', 'map.statusMissingEndpoints': 'Choisissez d’abord un départ et une arrivée.', 'map.statusNoWalkable': 'Aucun trajet indicatif n’a pu être tracé près de l’un de ces points. Essayez ailleurs.', 'map.statusNoPath': 'Aucun trajet indicatif trouvé entre ces points. Essayez-en d’autres.',
      'map.statusPathFound': 'Un trajet indicatif est affiché. Vérifiez le chemin réel auprès du personnel.', 'map.statusStartPlaced': 'Départ choisi. Choisissez maintenant l’arrivée.', 'map.statusEndPlaced': 'Arrivée choisie. Sélectionnez « Afficher un trajet indicatif ».',
      'map.planInstruction': 'Plan du marché · Utilisez + ou − pour agrandir.', 'map.zoomOut': 'Réduire la carte', 'map.zoomIn': 'Agrandir la carte', 'map.zoomReset': 'Réinitialiser la carte',
      'map.planAlt': 'Plan illustré des allées, bâtiments voisins et espaces ouverts du Souk El Had.',
      'map.planDisclaimer': 'Ce plan donne seulement un aperçu. Certains passages ou accès peuvent manquer : vérifiez sur place.'
    },
    ar: {
      'map.title': 'خريطة سوق الأحد — أكادير',
      'map.description': 'خريطة توضيحية وعرض ثلاثي الأبعاد دوّار لسوق الأحد في أكادير. الخريطة للاستدلال وليست للاتجاهات المباشرة.',
      'map.header': 'خريطة سوق الأحد',
      'map.webglFallback': 'العرض التفاعلي غير متاح. خريطة السوق ما زالت متوفرة.',
      'map.vectorError': 'تعذّر تحميل خريطة السوق. حدّث الصفحة للمحاولة مرة أخرى.',
      'map.viewAria': 'اختر طريقة عرض السوق', 'map.view2d': 'خريطة السوق', 'map.view3d': 'تجوّل حول السوق', 'map.backGuide': 'العودة إلى نصائح الزيارة ↗',
      'map.canvasAria': 'رسم تفاعلي لسوق الأحد وتوزيع السوق', 'map.legendTitle': 'ألوان الخريطة',
      'map.legendMarket': 'أقسام السوق', 'map.legendBuildings': 'مبانٍ قريبة', 'map.legendAnnex': 'مبانٍ أخرى', 'map.legendPlaza': 'مساحات مفتوحة',
      'map.help': 'اسحب لاستكشاف العرض · مرّر أو باعد بين إصبعيك للتكبير\nاختر نقطة بداية ونهاية لعرض مسار توضيحي.',
      'map.modelDisclaimer': 'هذا رسم توضيحي، ولا يعرض موقعك المباشر أو يقدّم مسارات مشي مؤكدة. تحقّق من الممرات والمداخل في السوق.',
      'map.modeWaiting': 'اختر نقطة بداية أو نهاية، ثم انقر على المكان المناسب في السوق…', 'map.modeStart': 'انقر على المكان المناسب في السوق لاختيار البداية', 'map.modeEnd': 'انقر على المكان المناسب في السوق لاختيار النهاية',
      'map.setStart': 'اختر البداية', 'map.setEnd': 'اختر النهاية', 'map.findPath': 'اعرض مساراً توضيحياً', 'map.clear': 'مسح الاختيارات',
      'map.statusInitial': 'اختر نقطة بداية ونهاية لرؤية مسار توضيحي.', 'map.statusMissingEndpoints': 'اختر نقطة بداية ونهاية أولاً.', 'map.statusNoWalkable': 'تعذّر رسم مسار توضيحي قرب إحدى النقطتين. جرّب مكاناً آخر.', 'map.statusNoPath': 'لم يُعثر على مسار توضيحي بين هاتين النقطتين. جرّب نقطتين أخريين.',
      'map.statusPathFound': 'يظهر مسار توضيحي. تحقّق من الطريق الفعلي مع العاملين في السوق.', 'map.statusStartPlaced': 'تم اختيار البداية. اختر النهاية الآن.', 'map.statusEndPlaced': 'تم اختيار النهاية. اختر «اعرض مساراً توضيحياً».',
      'map.planInstruction': 'خريطة مبسطة · استخدم + أو − للتكبير.', 'map.zoomOut': 'تصغير الخريطة', 'map.zoomIn': 'تكبير الخريطة', 'map.zoomReset': 'إعادة ضبط الخريطة',
      'map.planAlt': 'خريطة توضيحية لأقسام سوق الأحد والمباني القريبة والمساحات المفتوحة.',
      'map.planDisclaimer': 'هذه خريطة مبسطة للإرشاد فقط. قد لا تعرض كل الممرات أو المداخل، فتحقّق منها في السوق.'
    },
    es: {
      'map.title': 'Mapa del mercado Souk El Had — Agadir',
      'map.description': 'Un plano ilustrado y una vista 3D giratoria de Souk El Had en Agadir. El mapa sirve para orientarse, no ofrece indicaciones en directo.',
      'map.header': 'Mapa del mercado Souk El Had',
      'map.webglFallback': 'La vista para mirar alrededor no está disponible. El mapa del mercado sigue aquí.',
      'map.vectorError': 'No se pudo cargar el mapa del mercado. Actualiza la página para volver a intentarlo.',
      'map.viewAria': 'Elige cómo ver el mercado', 'map.view2d': 'Mapa del mercado', 'map.view3d': 'Mirar alrededor', 'map.backGuide': 'Volver a los consejos para visitantes ↗',
      'map.canvasAria': 'Ilustración interactiva del Souk El Had y su distribución', 'map.legendTitle': 'Colores del mapa',
      'map.legendMarket': 'Secciones del mercado', 'map.legendBuildings': 'Edificios cercanos', 'map.legendAnnex': 'Otros edificios', 'map.legendPlaza': 'Espacios abiertos',
      'map.help': 'Arrastra para mirar alrededor · Desplázate o pellizca para ampliar\nElige un inicio y un final para mostrar un recorrido orientativo.',
      'map.modelDisclaimer': 'Es una ilustración, no muestra tu ubicación en tiempo real ni confirma rutas a pie. Comprueba los caminos y las entradas en el mercado.',
      'map.modeWaiting': 'Elige dónde empezar o terminar y haz clic en un lugar del mercado…', 'map.modeStart': 'Haz clic en un lugar del mercado para elegir el inicio', 'map.modeEnd': 'Haz clic en un lugar del mercado para elegir el final',
      'map.setStart': 'Elegir inicio', 'map.setEnd': 'Elegir final', 'map.findPath': 'Mostrar un recorrido orientativo', 'map.clear': 'Borrar selección',
      'map.statusInitial': 'Elige un inicio y un final para ver un recorrido orientativo.', 'map.statusMissingEndpoints': 'Elige primero el inicio y el final.', 'map.statusNoWalkable': 'No se pudo dibujar un recorrido cerca de uno de esos puntos. Prueba en otro lugar.', 'map.statusNoPath': 'No se encontró un recorrido orientativo entre esos puntos. Prueba con otros.',
      'map.statusPathFound': 'Se muestra un recorrido orientativo. Confirma el camino real con el personal del mercado.', 'map.statusStartPlaced': 'Inicio elegido. Ahora marca el final.', 'map.statusEndPlaced': 'Final elegido. Pulsa «Mostrar un recorrido orientativo».',
      'map.planInstruction': 'Mapa sencillo · Usa + o − para ampliar.', 'map.zoomOut': 'Reducir el mapa', 'map.zoomIn': 'Ampliar el mapa', 'map.zoomReset': 'Restablecer el mapa',
      'map.planAlt': 'Mapa ilustrado de las secciones del mercado, edificios cercanos y espacios abiertos.',
      'map.planDisclaimer': 'Este mapa es solo orientativo. Puede que no muestre todos los pasillos o accesos; compruébalos en el mercado.'
    },
    de: {
      'map.title': 'Marktplan Souk El Had — Agadir',
      'map.description': 'Ein illustrierter Plan und eine drehbare 3D-Ansicht des Souk El Had in Agadir. Der Plan dient zur Orientierung, nicht als Live-Wegbeschreibung.',
      'map.header': 'Marktplan Souk El Had',
      'map.webglFallback': 'Die Rundumblick-Ansicht ist nicht verfügbar. Der Marktplan bleibt sichtbar.',
      'map.vectorError': 'Der Marktplan konnte nicht geladen werden. Lade die Seite neu und versuche es noch einmal.',
      'map.viewAria': 'Ansicht des Marktes auswählen', 'map.view2d': 'Marktplan', 'map.view3d': 'Umschauen', 'map.backGuide': 'Zurück zu den Besuchertipps ↗',
      'map.canvasAria': 'Interaktive Illustration des Souk El Had und seiner Marktaufteilung', 'map.legendTitle': 'Farben im Plan',
      'map.legendMarket': 'Marktbereiche', 'map.legendBuildings': 'Gebäude in der Nähe', 'map.legendAnnex': 'Weitere Gebäude', 'map.legendPlaza': 'Offene Bereiche',
      'map.help': 'Zum Umschauen ziehen · Scrollen oder auseinanderziehen zum Vergrößern\nWähle Start und Ziel für einen Beispielweg.',
      'map.modelDisclaimer': 'Die Illustration zeigt keinen Live-Standort und ist keine geprüfte Wegbeschreibung. Prüfe Wege und Eingänge vor Ort.',
      'map.modeWaiting': 'Wähle Start oder Ziel und klicke auf eine Stelle im Markt…', 'map.modeStart': 'Klicke auf eine Stelle im Markt, um den Start zu wählen', 'map.modeEnd': 'Klicke auf eine Stelle im Markt, um das Ziel zu wählen',
      'map.setStart': 'Start wählen', 'map.setEnd': 'Ziel wählen', 'map.findPath': 'Beispielweg anzeigen', 'map.clear': 'Auswahl löschen',
      'map.statusInitial': 'Wähle Start und Ziel, um einen Beispielweg zu sehen.', 'map.statusMissingEndpoints': 'Wähle zuerst Start und Ziel.', 'map.statusNoWalkable': 'In der Nähe eines dieser Punkte ließ sich kein Beispielweg zeichnen. Probiere einen anderen Ort.', 'map.statusNoPath': 'Zwischen diesen Punkten wurde kein Beispielweg gefunden. Probiere andere Punkte.',
      'map.statusPathFound': 'Ein Beispielweg wird angezeigt. Frage das Marktpersonal nach dem tatsächlichen Weg.', 'map.statusStartPlaced': 'Start gewählt. Wähle jetzt das Ziel.', 'map.statusEndPlaced': 'Ziel gewählt. Wähle „Beispielweg anzeigen“.',
      'map.planInstruction': 'Einfacher Plan · Mit + oder − vergrößern.', 'map.zoomOut': 'Plan verkleinern', 'map.zoomIn': 'Plan vergrößern', 'map.zoomReset': 'Ansicht zurücksetzen',
      'map.planAlt': 'Illustrierter Plan mit Marktbereichen, Gebäuden in der Nähe und offenen Flächen.',
      'map.planDisclaimer': 'Dieser Plan dient nur zur Orientierung. Er zeigt möglicherweise nicht alle Wege und Eingänge; prüfe sie vor Ort.'
    },
    it: {
      'map.title': 'Mappa del mercato Souk El Had — Agadir',
      'map.description': 'Una mappa illustrata e una vista 3D rotante del Souk El Had ad Agadir. La mappa aiuta a orientarsi, ma non fornisce indicazioni in tempo reale.',
      'map.header': 'Mappa del mercato Souk El Had',
      'map.webglFallback': 'La vista interattiva non è disponibile. La mappa del mercato resta visibile.',
      'map.vectorError': 'Impossibile caricare la mappa del mercato. Aggiorna la pagina e riprova.',
      'map.viewAria': 'Scegli come vedere il mercato', 'map.view2d': 'Mappa del mercato', 'map.view3d': 'Guarda intorno', 'map.backGuide': 'Torna ai consigli per la visita ↗',
      'map.canvasAria': 'Illustrazione interattiva del Souk El Had e della disposizione del mercato', 'map.legendTitle': 'Colori della mappa',
      'map.legendMarket': 'Aree del mercato', 'map.legendBuildings': 'Edifici vicini', 'map.legendAnnex': 'Altri edifici', 'map.legendPlaza': 'Spazi aperti',
      'map.help': 'Trascina per guardarti attorno · Scorri o pizzica per ingrandire\nScegli partenza e arrivo per mostrare un percorso indicativo.',
      'map.modelDisclaimer': 'È un’illustrazione, non mostra la tua posizione in tempo reale né offre percorsi pedonali verificati. Controlla passaggi e ingressi sul posto.',
      'map.modeWaiting': 'Scegli dove iniziare o finire e fai clic in un punto del mercato…', 'map.modeStart': 'Fai clic in un punto del mercato per scegliere la partenza', 'map.modeEnd': 'Fai clic in un punto del mercato per scegliere l’arrivo',
      'map.setStart': 'Scegli partenza', 'map.setEnd': 'Scegli arrivo', 'map.findPath': 'Mostra percorso indicativo', 'map.clear': 'Cancella le scelte',
      'map.statusInitial': 'Scegli partenza e arrivo per vedere un percorso indicativo.', 'map.statusMissingEndpoints': 'Scegli prima partenza e arrivo.', 'map.statusNoWalkable': 'Non è stato possibile tracciare un percorso vicino a uno dei punti. Prova un altro posto.', 'map.statusNoPath': 'Nessun percorso indicativo trovato tra questi punti. Prova con altri.',
      'map.statusPathFound': 'È mostrato un percorso indicativo. Verifica il tragitto reale con il personale del mercato.', 'map.statusStartPlaced': 'Partenza scelta. Ora scegli l’arrivo.', 'map.statusEndPlaced': 'Arrivo scelto. Seleziona «Mostra percorso indicativo».',
      'map.planInstruction': 'Mappa semplice · Usa + o − per ingrandire.', 'map.zoomOut': 'Riduci la mappa', 'map.zoomIn': 'Ingrandisci la mappa', 'map.zoomReset': 'Reimposta la mappa',
      'map.planAlt': 'Mappa illustrata delle aree del mercato, degli edifici vicini e degli spazi aperti.',
      'map.planDisclaimer': 'Questa mappa è solo indicativa. Potrebbe non mostrare tutti i passaggi o gli ingressi: verifica sul posto.'
    }
  };

  const languageSelect = document.getElementById('language-select');
  const languages = Object.keys(copy);
  const storageKey = 'souk-field-guide-language';
  let language = 'en';
  try {
    const rawSaved = localStorage.getItem(storageKey);
    let saved = rawSaved;
    try { saved = JSON.parse(rawSaved); } catch (_) { /* Accept legacy unquoted values. */ }
    const browserLanguage = navigator.language.slice(0, 2).toLowerCase();
    language = languages.includes(saved) ? saved : (languages.includes(browserLanguage) ? browserLanguage : 'en');
  } catch (_) { /* Use English when storage is unavailable. */ }

  const t = (key) => copy[language]?.[key] ?? copy.en[key] ?? key;
  window.mapT = t;

  function applyLanguage() {
    document.documentElement.lang = ({ en: 'en-GB', fr: 'fr-MA', ar: 'ar-MA', es: 'es-ES', de: 'de-DE', it: 'it-IT' })[language];
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = t('map.title');
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t('map.description');
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = ({ en: 'en_GB', fr: 'fr_MA', ar: 'ar_MA', es: 'es_ES', de: 'de_DE', it: 'it_IT' })[language];
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      const element = document.querySelector(selector);
      if (element) element.content = document.title;
    }
    for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      const element = document.querySelector(selector);
      if (element) element.content = t('map.description');
    }
    document.querySelectorAll('[data-map-i18n]').forEach((element) => {
      element.textContent = t(element.dataset.mapI18n);
    });
    document.querySelectorAll('[data-map-i18n-aria]').forEach((element) => {
      element.setAttribute('aria-label', t(element.dataset.mapI18nAria));
    });
    document.querySelectorAll('[data-map-i18n-title]').forEach((element) => {
      element.setAttribute('title', t(element.dataset.mapI18nTitle));
    });
    if (languageSelect) languageSelect.value = language;
    window.dispatchEvent(new CustomEvent('souk-map-language-change', { detail: { language } }));
  }

  if (languageSelect) {
    languageSelect.addEventListener('change', () => {
      if (!languages.includes(languageSelect.value)) return;
      language = languageSelect.value;
      try { localStorage.setItem(storageKey, JSON.stringify(language)); } catch (_) { /* Continue without persistence. */ }
      applyLanguage();
    });
  }

  let zoom = 1;
  const vector = document.getElementById('map-vector');
  const zoomLabel = document.getElementById('plan-zoom-label');
  const viewport = document.getElementById('plan-viewport');
  const baseViewBox = { x: 0, y: 80, width: 510, height: 510 };
  const setZoom = (value) => {
    zoom = Math.max(0.5, Math.min(3, value));
    if (vector) {
      const width = baseViewBox.width / zoom;
      const height = baseViewBox.height / zoom;
      vector.setAttribute('viewBox', `${baseViewBox.x + (baseViewBox.width - width) / 2} ${baseViewBox.y + (baseViewBox.height - height) / 2} ${width} ${height}`);
    }
    if (zoomLabel) zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
  };
  document.getElementById('plan-zoom-out')?.addEventListener('click', () => setZoom(zoom - 0.25));
  document.getElementById('plan-zoom-in')?.addEventListener('click', () => setZoom(zoom + 0.25));
  document.getElementById('plan-zoom-reset')?.addEventListener('click', () => {
    setZoom(1);
    if (viewport?.scrollTo) viewport.scrollTo({ left: 0, top: 0, behavior: 'smooth' });
  });

  const canvasView = document.getElementById('canvas-wrap');
  const planView = document.getElementById('plan-view');
  const button3d = document.getElementById('show-3d');
  const button2d = document.getElementById('show-2d');
  window.__soukMapView = '2d';
  function setView(view) {
    const show3d = view === '3d';
    window.__soukMapView = show3d ? '3d' : '2d';
    if (canvasView) canvasView.hidden = !show3d;
    if (planView) planView.hidden = show3d;
    button3d?.setAttribute('aria-pressed', String(show3d));
    button2d?.setAttribute('aria-pressed', String(!show3d));
    window.dispatchEvent(new CustomEvent('souk-map-view-change', { detail: { view } }));
    if (show3d) requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  }
  button3d?.addEventListener('click', () => setView('3d'));
  button2d?.addEventListener('click', () => setView('2d'));

  applyLanguage();
  setZoom(1);
})();
