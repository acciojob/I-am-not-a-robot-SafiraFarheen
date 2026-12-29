const imageContainer = document.getElementById("image-container");
const resetBtn = document.getElementById("reset");
const verifyBtn = document.getElementById("verify");
const para = document.getElementById("para");

const imageClasses = ["img1", "img2", "img3", "img4", "img5"];
let selectedImages = [];

function loadImages() {
  imageContainer.innerHTML = "";

  // 1. Pick a random class from imageClasses to duplicate
  const randomIndex = Math.floor(Math.random() * imageClasses.length);
  const duplicateClass = imageClasses[randomIndex];

  // 2. Make an array of 6 classes (5 unique + 1 duplicate)
  const tiles = [...imageClasses, duplicateClass];

  // 3. Shuffle the 6 classes randomly
  tiles.sort(() => Math.random() - 0.5);

  // 4. Create an <img> for each class and add it to the page
  tiles.forEach((cls) => {
    const img = document.createElement("img");
    img.classList.add(cls);
    img.dataset.img = cls;
    img.addEventListener("click", () => handleImageClick(img));
    imageContainer.appendChild(img);
  });
}

function handleImageClick(img) {
  // Prevent double-clicking the exact same tile
  if (selectedImages.includes(img)) return;

  img.classList.add("selected");
  selectedImages.push(img);

  // State 2: At least one tile clicked -> show Reset
  resetBtn.style.display = "inline-block";

  // State 3: Show Verify only when exactly 2 tiles are selected
  if (selectedImages.length === 2) {
    verifyBtn.style.display = "inline-block";
  } else {
    verifyBtn.style.display = "none";
  }
}

resetBtn.addEventListener("click", () => {
  selectedImages.forEach((img) => img.classList.remove("selected"));
  selectedImages = [];
  resetBtn.style.display = "none";
  verifyBtn.style.display = "none";
  para.textContent = "";
  para.innerHTML = ""; // ensures the element is completely empty
});

verifyBtn.addEventListener("click", () => {
  verifyBtn.style.display = "none";

  const [first, second] = selectedImages;
  if (first.dataset.img === second.dataset.img) {
    para.textContent = "You are a human. Congratulations!";
  } else {
    para.textContent =
      "We can't verify you as a human. You selected the non-identical tiles.";
  }
});

// Start the app when the page loads
loadImages();