// Add one entry here for each event and point photos at its photo records.
const galleryEvents = [
  { id: 'november-2026', title: 'November 15, 2026', photos: window.dinoMedia.photos },
  { id: 'january-2024', title: 'January 17–29, 2024', photos: januaryPhotos },
];

const eventSelect = document.querySelector('#gallery-event');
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
  eventSelect.add(new Option(event.title, event.id));
});

function activeEvent() {
  return galleryEvents.find(event => event.id === eventSelect.value) ?? galleryEvents[0];
}

function renderAlbum() {
  const event = activeEvent();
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
    renderMedia(visiblePhotos, '#album-photos', 'photo');
  }
  position.textContent = carousel && count ? (photoIndex + 1) + ' of ' + count : '';
}

function selectFromLink() {
  const event = galleryEvents.find(entry => '#' + entry.id === location.hash);
  eventSelect.value = (event ?? galleryEvents[0]).id;
  photoIndex = 0;
  renderAlbum();
}

function changePhoto(offset) {
  const count = activeEvent().photos.length;
  if (count < 2) return;
  photoIndex = (photoIndex + offset + count) % count;
  renderAlbum();
}

eventSelect.addEventListener('change', () => {
  history.replaceState(null, '', '#' + eventSelect.value);
  photoIndex = 0;
  renderAlbum();
});
viewSelect.addEventListener('change', renderAlbum);
previous.addEventListener('click', () => changePhoto(-1));
next.addEventListener('click', () => changePhoto(1));
window.addEventListener('hashchange', selectFromLink);
selectFromLink();
