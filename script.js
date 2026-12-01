let photos = ["images/photo1.jpg", "images/photo2.jpg"];
let current = 0;
let myPhoto = document.getElementById("myPhoto");
let label = document.getElementById("photoLabel");
function showPhoto() {
  myPhoto.src = photos[current];
  label.textContent = "Photo " + (current + 1) + " of 2";
}
function nextImage() { current = (current + 1) % photos.length; showPhoto(); }
function prevImage() { current = (current - 1 + photos.length) % photos.length; showPhoto(); }
myPhoto.addEventListener("click", nextImage)