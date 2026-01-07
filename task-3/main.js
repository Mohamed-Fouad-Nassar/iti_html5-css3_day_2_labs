const imgs = document.querySelectorAll("img");
const right = document.querySelector(".right");
const left = document.querySelector(".left");

function updateStockUI(img) {
  const stockText = img.nextElementSibling;
  stockText.textContent = `Stock: ${img.dataset.stock}`;
}

let draggedItem;

function addDragStartListener(img) {
  img.addEventListener("dragstart", (e) => {
    draggedItem = {
      image: e.target,
      parent: e.target.parentElement.parentElement,
    };
  });
}

// add drag start to all images
imgs.forEach((img) => addDragStartListener(img));

// allow drop in left and right
[right, left].forEach((div) => {
  div.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
});

// add drop to right
right.addEventListener("drop", (e) => {
  e.preventDefault();

  if (draggedItem.parent !== left) return;

  const img = draggedItem.image;
  let stock = parseInt(img.dataset.stock);
  if (stock <= 0) {
    console.log("Out of stock");
    return;
  }

  stock--;
  img.dataset.stock = stock;
  updateStockUI(img);
  if (stock == 0)
    draggedItem.parent.removeChild(draggedItem.image.parentElement);

  const imgSrc = img.getAttribute("src");
  const isExists = right.querySelector(`img[src="${imgSrc}"]`);

  if (isExists) {
    const rightStock = parseInt(isExists.dataset.stock);
    isExists.dataset.stock = rightStock + 1;
    updateStockUI(isExists);
  } else {
    const divClone = document.createElement("div");
    divClone.classList.add("cart-item");

    const imgClone = img.cloneNode(true);
    imgClone.dataset.stock = 1;
    addDragStartListener(imgClone);
    divClone.appendChild(imgClone);

    const stockClone = document.createElement("p");
    stockClone.textContent = "Stock: 1";
    divClone.appendChild(stockClone);

    updateStockUI(imgClone);

    right.appendChild(divClone);
  }
});

// add drop to left
left.addEventListener("drop", (e) => {
  e.preventDefault();

  if (draggedItem.parent !== right) return;

  const img = draggedItem.image;
  let stock = parseInt(img.dataset.stock);
  if (stock <= 0) {
    console.log("Out of stock");
    return;
  }

  stock--;
  img.dataset.stock = stock;
  updateStockUI(img);
  if (stock == 0)
    draggedItem.parent.removeChild(draggedItem.image.parentElement);

  const imgSrc = img.getAttribute("src");
  const isExists = left.querySelector(`img[src="${imgSrc}"]`);

  if (isExists) {
    const leftStock = parseInt(isExists.dataset.stock);
    isExists.dataset.stock = leftStock + 1;
    updateStockUI(isExists);
  } else {
    const divClone = document.createElement("div");
    divClone.classList.add("product");

    const imgClone = img.cloneNode(true);
    imgClone.dataset.stock = 1;
    addDragStartListener(imgClone);
    divClone.appendChild(imgClone);

    const stockClone = document.createElement("p");
    stockClone.textContent = "Stock: 1";
    divClone.appendChild(stockClone);

    updateStockUI(imgClone);

    left.appendChild(divClone);
  }
});
