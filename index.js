// Challenge 2:
// Replace the arguments below according to your preference.

// Function to set favourite movie genre
function favouriteMovieGenre(genre) {
  console.log("Favourite movie genre:", genre);
}

// Function to set favourite fruit
function favouriteFruit(fruit) {
  console.log("Favourite fruit:", fruit);
}

// Function to set favourite mode
function favouriteMode(mode) {
  console.log("Favourite mode:", mode);
}

// Function to set favourite edge style
function favouriteEdgeStyle(style) {
  console.log("Favourite edge style:", style);
}

// space, scary, military, romantic, cowboy, fantasy, superhero
favouriteMovieGenre("space");

// watermelon, tomato, banana, orange, avocado, blueberry
favouriteFruit("avocado");

// light, dark
favouriteMode("dark");

// sharp, soft, round
favouriteEdgeStyle("sharp");


// Get the image
const image = document.querySelector("img");

// Create a container
const container = document.createElement("div");
container.style.textAlign = "center";
container.style.marginTop = "20px";

// Move all elements (except image) into the container
let nextElement = image.nextElementSibling;

while (nextElement) {
  const current = nextElement;
  nextElement = current.nextElementSibling;
  container.appendChild(current);
}

// Insert container after image
image.insertAdjacentElement("afterend", container);

// Style the image
image.style.display = "block";
image.style.margin = "0 auto";
image.style.borderRadius = "50%";
document.body.style.backgroundColor = "#FFE135";

