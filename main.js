function shuffleImage() {
  const randomIndex = Math.floor(Math.random() * thumbnails.length);
  const randomSrc = thumbnails[randomIndex].src;
  mainImg.src = randomSrc;
}
