const januaryPhotos = Array.from({ length: 124 }, (_, index) => {
  const number = index + 1;
  return {
    title: `January 2024 · Photo ${number}`,
    src: `gallery/2024-01/${String(number).padStart(3, '0')}.webp`,
  };
});

renderMedia(januaryPhotos, '#january-photo-list', 'photo');
