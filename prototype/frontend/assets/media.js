/**
 * Imagens editoriais de arquitetura (Unsplash) — alta resolução.
 * Uso: img('hero') ou imgAttrs('casaExterior1')
 */
const MEDIA = {
  hero: 'photo-1600585154340-be6161a56a0c',
  manifesto: 'photo-1503387762-592deb58ef4e',
  teamAna: 'photo-1573496359142-b8d87734a5a2',
  teamLucas: 'photo-1560250097-0b93528c311a',
  casaExterior1: 'photo-1600596542815-ffad4c1539a9',
  casaExterior2: 'photo-1600585154526-990dced4db0d',
  casaInterior1: 'photo-1600607687939-ce8a6c25118c',
  loftInterior: 'photo-1600210492486-724fe5c67fb0',
  loftLiving: 'photo-1616486338812-3dadae4b4ace',
  comercialOffice: 'photo-1497366216548-37526070297c',
  comercialLobby: 'photo-1497366811353-6870744d04b2',
  casaPiscina: 'photo-1600566753190-17f0baa2a6c3',
  aptoLiving: 'photo-1600573472592-401b289b3d90',
  aptoDetalhe: 'photo-1600047509807-ba8f99d2cd7e',
  escritorioOpen: 'photo-1600880292203-757bb62b4baf',
  interiorJantar: 'photo-1600607687644-c7171b42498f',
  detalheMaterial: 'photo-1600585152915-d0bec72ffb0a'
};

const IMG_WIDTHS = [640, 960, 1280, 1600, 1920];

function resolvePhotoId(keyOrId) {
  const raw = MEDIA[keyOrId] || keyOrId;
  return raw.startsWith('photo-') ? raw : `photo-${raw}`;
}

function img(keyOrId, width = 1920) {
  const id = resolvePhotoId(keyOrId);
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
}

function imgAttrs(keyOrId, sizes = '(max-width: 900px) 100vw, 55vw') {
  const id = resolvePhotoId(keyOrId);
  const base = `https://images.unsplash.com/${id}`;
  const params = 'auto=format&fit=crop&q=85';
  return {
    src: `${base}?${params}&w=1280`,
    srcset: IMG_WIDTHS.map(w => `${base}?${params}&w=${w} ${w}w`).join(', '),
    sizes
  };
}

function buildImg(keyOrId, alt, options = {}) {
  const { sizes, loading = 'lazy', priority = false, className = '' } = options;
  const a = imgAttrs(keyOrId, sizes);
  const cls = className ? ` class="${className}"` : '';
  const pri = priority ? ' fetchpriority="high"' : '';
  return `<img src="${a.src}" srcset="${a.srcset}" sizes="${a.sizes}" alt="${escapeAttr(alt)}" loading="${loading}" decoding="async"${pri}${cls} />`;
}

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function bgUrl(keyOrId, width = 800) {
  return `url('${img(keyOrId, width)}')`;
}
