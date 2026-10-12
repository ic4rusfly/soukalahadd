(() => {
  'use strict';

  const svg = document.getElementById('map-vector');
  const layer = document.getElementById('vector-polygons');
  if (!svg || !layer) return;

  const sourceLabels = {
    market: 'Market block outline',
    building: 'Building outline',
    teal: 'Ancillary structure outline',
    plaza: 'Open area outline'
  };

  fetch('/assets/map/data/souk_local.json')
    .then((response) => {
      if (!response.ok) throw new Error(`Vector outline data returned ${response.status}`);
      return response.json();
    })
    .then((polygons) => {
      const fragment = document.createDocumentFragment();
      polygons.forEach((feature) => {
        const points = feature.o;
        if (!Array.isArray(points) || points.length < 3) return;
        const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const rings = [points, ...(feature.h || [])];
        const pathData = rings.map((ring) => ring.map(([x, y], index) => `${index ? 'L' : 'M'} ${x} ${y}`).join(' ') + ' Z').join(' ');
        polygon.setAttribute('d', pathData);
        polygon.setAttribute('fill-rule', 'evenodd');
        polygon.setAttribute('clip-rule', 'evenodd');
        polygon.setAttribute('class', `vector-feature vector-feature--${feature.c || 'market'}`);
        polygon.setAttribute('aria-hidden', 'true');
        polygon.dataset.layer = feature.c || 'market';
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        title.textContent = sourceLabels[feature.c] || 'Mapped outline';
        polygon.append(title);
        fragment.append(polygon);
      });
      layer.replaceChildren(fragment);
      svg.dataset.loaded = 'true';
    })
    .catch((error) => {
      console.error('Could not load the vector plan.', error);
      const message = document.getElementById('vector-load-error');
      if (message) message.hidden = false;
    });
})();
