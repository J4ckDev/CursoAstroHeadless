async function getCatImage() {
  const res = await fetch("https://api.thecatapi.com/v1/images/search");
  const data = await res.json();
  return data[0].url;
}

export const setupGetCatButton = () => {
  const buttonGetCatImage = document.getElementById("cat-image-button");
  const catImage = document.getElementById("cat-image") as HTMLImageElement;

  if (buttonGetCatImage && catImage) {
    buttonGetCatImage.addEventListener("click", async () => {
      const fact = await getCatImage();
      catImage.src = fact;
    });
  }
};
