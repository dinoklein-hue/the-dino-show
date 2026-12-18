// Add one entry here for each event and point photos at its photo records.
const galleryEvents = [
  { id: 'november-2026', title: 'The Wrap Party', cover: 'gallery/2026-11-15/img-4852.webp', photos: window.dinoMedia.photos },
  {
    id: 'valle-de-guadalupe-festival',
    title: 'Valle de Guadalupe Vino y Salsa y Buchata Festival',
    cover: 'gallery/valle-de-guadalupe-festival/001.webp',
    photos: Array.from({ length: 16 }, (_, index) => ({
      src: `gallery/valle-de-guadalupe-festival/${String(index + 1).padStart(3, '0')}.webp`,
    })),
  },
  {
    id: 'fortis-femina-wildflower-film-festival',
    title: 'Fortis Femina Wildflower Film Festival',
    cover: 'gallery/fortis-femina-wildflower-film-festival/008.webp',
    photos: Array.from({ length: 8 }, (_, index) => ({
      src: `gallery/fortis-femina-wildflower-film-festival/${String(index + 1).padStart(3, '0')}.webp`,
    })),
  },
  {
    id: 'a-fragile-flower-premiere',
    title: 'A Fragile Flower Premiere',
    cover: 'gallery/a-fragile-flower-premiere/010.webp',
    photos: Array.from({ length: 18 }, (_, index) => ({
      src: `gallery/a-fragile-flower-premiere/${String(index + 1).padStart(3, '0')}.webp`,
    })),
  },
  {
    id: 'american-film-convention',
    title: 'American Film Convention',
    cover: 'gallery/american-film-convention/068.webp',
    photos: Array.from({ length: 76 }, (_, index) => ({
      src: `gallery/american-film-convention/${String(index + 1).padStart(3, '0')}.webp`,
    })),
  },
  {
    id: 'million-dollar-mingle',
    title: 'Bentley Polo - Million Dollar Mingle Fashion Show & Red Carpet Event',
    cover: 'gallery/million-dollar-mingle/003.webp',
    photos: Array.from({ length: 29 }, (_, index) => ({
      src: `gallery/million-dollar-mingle/${String(index + 1).padStart(3, '0')}.webp`,
    })),
  },
  {
    id: 'heart-of-hollywood',
    title: 'Heart of Hollywood Red Carpet Event',
    cover: 'gallery/heart-of-hollywood/011.webp',
    photos: Array.from({ length: 37 }, (_, index) => index + 1)
      .filter(number => number !== 31)
      .map(number => ({
        src: `gallery/heart-of-hollywood/${String(number).padStart(3, '0')}.webp`,
      })),
  },
  {
    id: 'cine-gear-expo-la-2024',
    title: 'Cine Gear Expo LA 2024',
    cover: 'gallery/cine-gear-expo-la-2024/038.webp',
    photos: Array.from({ length: 48 }, (_, index) => index + 1)
      .filter(number => number !== 33 && number !== 48)
      .map(number => ({
        src: `gallery/cine-gear-expo-la-2024/${String(number).padStart(3, '0')}.webp`,
      })),
  },
  { id: 'january-2024', title: 'Chandler International Film Festival', cover: 'gallery/2024-01/event-cover.webp', photos: januaryPhotos },
];

const eventList = document.querySelector('#event-list');
const album = document.querySelector('#gallery-album');
const viewSelect = document.querySelector('#gallery-view');
const albumTitle = document.querySelector('#album-title');
const albumCount = document.querySelector('#album-count');
const photoList = document.querySelector('#album-photos');
const navigation = document.querySelector('#album-navigation');
const position = document.querySelector('#album-position');
const previous = document.querySelector('#album-previous');
const next = document.querySelector('#album-next');
let photoIndex = 0;

galleryEvents.forEach(event => {
  const card = document.createElement('a');
  card.className = 'media-card event-card';
  card.href = '#' + event.id;
  const image = document.createElement('img');
  image.src = event.cover;
  image.alt = '';
  image.loading = 'lazy';
  const heading = document.createElement('h3');
  heading.textContent = event.title;
  card.append(image, heading);
  eventList.append(card);
});

function activeEvent() {
  return galleryEvents.find(event => '#' + event.id === location.hash);
}

function renderAlbum() {
  const event = activeEvent();
  album.hidden = !event;
  for (const card of eventList.children) {
    if (card.hash === location.hash) card.setAttribute('aria-current', 'location');
    else card.removeAttribute('aria-current');
  }
  if (!event) return;
  const count = event.photos.length;
  const carousel = viewSelect.value === 'carousel';
  albumTitle.textContent = event.title;
  albumCount.textContent = count === 1 ? '1 photo' : count + ' photos';
  photoList.classList.toggle('album-carousel', carousel);
  navigation.hidden = !carousel || count === 0;
  previous.disabled = next.disabled = count < 2;
  photoList.replaceChildren();
  if (count) {
    const visiblePhotos = carousel ? [event.photos[photoIndex]] : event.photos;
    const firstIndex = carousel ? photoIndex : 0;
    const titledPhotos = visiblePhotos.map((photo, index) => {
      const title = event.title + ' · Photo ' + (firstIndex + index + 1);
      return { ...photo, title, alt: title };
    });
    renderMedia(titledPhotos, '#album-photos', 'photo');
  }
  position.textContent = carousel && count ? (photoIndex + 1) + ' of ' + count : '';
}

function selectFromLink() {
  photoIndex = 0;
  renderAlbum();
  if (!album.hidden) album.focus();
}

function changePhoto(offset) {
  const count = activeEvent().photos.length;
  if (count < 2) return;
  photoIndex = (photoIndex + offset + count) % count;
  renderAlbum();
}

eventList.addEventListener('click', event => {
  if (event.target.closest('a')?.hash === location.hash) album.focus();
});
viewSelect.addEventListener('change', renderAlbum);
previous.addEventListener('click', () => changePhoto(-1));
next.addEventListener('click', () => changePhoto(1));
window.addEventListener('hashchange', selectFromLink);
selectFromLink();
