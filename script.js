let foods = [];
let selectedCategory = "all";
let menuGrid = document.getElementsByClassName("menu-grid")[0];

function getCategory(categoryName) {
  categoryName = categoryName.toLowerCase();

  if (categoryName.indexOf("dessert") !== -1 ||
      categoryName.indexOf("snack") !== -1 ||
      categoryName.indexOf("breakfast") !== -1 ||
      categoryName.indexOf("sweet") !== -1) {
    return "dessert";
  }

  if (categoryName.indexOf("appetizer") !== -1 ||
      categoryName.indexOf("starter") !== -1 ||
      categoryName.indexOf("side") !== -1 ||
      categoryName.indexOf("small chop") !== -1) {
    return "starter";
  }

  return "main";
}

function showFoods() {
  let searchText = document.getElementById("food-search").value.toLowerCase();
  let visibleFoods = [];
  let i;
  menuGrid.innerHTML = "";

  for (i = 0; i < foods.length; i++) {
    let food = foods[i];
    let category = getCategory(food.category || "");
    let description = food.description || "";
    let nameMatches = food.name.toLowerCase().indexOf(searchText) !== -1;
    let descriptionMatches = description.toLowerCase().indexOf(searchText) !== -1;
    let categorySearchMatches = (food.category || "").toLowerCase().indexOf(searchText) !== -1;
    let categoryMatches = selectedCategory === "all" || selectedCategory === category;

    if ((nameMatches || descriptionMatches || categorySearchMatches) && categoryMatches) {
      visibleFoods.push({
        food: food,
        category: category,
        description: description
      });
    }
  }

  let sortOrder = document.getElementById("food-sort").value;
  if (sortOrder === "name-asc") {
    visibleFoods.sort(function(left, right) {
      return left.food.name.localeCompare(right.food.name);
    });
  } else if (sortOrder === "price-asc" || sortOrder === "price-desc") {
    let direction = sortOrder === "price-asc" ? 1 : -1;
    visibleFoods.sort(function(left, right) {
      let leftPrice = parseFloat(String(left.food.price).replace(/[^\d.-]/g, ""));
      let rightPrice = parseFloat(String(right.food.price).replace(/[^\d.-]/g, ""));

      if (isNaN(leftPrice)) {
        return isNaN(rightPrice) ? 0 : 1;
      }
      if (isNaN(rightPrice)) {
        return -1;
      }
      return (leftPrice - rightPrice) * direction;
    });
  }

  for (i = 0; i < visibleFoods.length; i++) {
    let food = visibleFoods[i].food;
    let category = visibleFoods[i].category;
    let description = visibleFoods[i].description;
    let image = "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=82";

    if (category === "starter") {
      image = "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82";
    }

    if (category === "dessert") {
      image = "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=82";
    }

    if (food.imageUrl && (food.imageUrl.indexOf("https://") === 0 ||
        food.imageUrl.indexOf("http://") === 0)) {
      image = food.imageUrl;
    }

    let dish = document.createElement("article");
    dish.className = "dish";
    dish.setAttribute("data-category", category);

    let photo = document.createElement("div");
    photo.className = "dish-photo";

    let dishImage = document.createElement("img");
    dishImage.className = "dish-image";
    dishImage.src = image;
    dishImage.alt = food.name;
    dishImage.loading = "lazy";

    let title = document.createElement("h3");
    title.className = "dish-photo-title";
    title.textContent = food.name;

    let dishBody = document.createElement("div");
    dishBody.className = "dish-body";

    let dishDescription = document.createElement("p");
    dishDescription.textContent = description;

    let price = document.createElement("span");
    price.className = "price";
    price.textContent = "₦" + food.price;

    photo.appendChild(dishImage);
    photo.appendChild(title);
    dishBody.appendChild(dishDescription);
    dishBody.appendChild(price);
    dish.appendChild(photo);
    dish.appendChild(dishBody);
    menuGrid.appendChild(dish);
  }

  if (visibleFoods.length === 0) {
    document.getElementById("menu-empty").hidden = false;
  } else {
    document.getElementById("menu-empty").hidden = true;
  }
}

function searchFoods() {
  selectedCategory = "all";
  document.getElementById("filter-all").className = "filter active";
  document.getElementById("filter-starter").className = "filter";
  document.getElementById("filter-main").className = "filter";
  document.getElementById("filter-dessert").className = "filter";
  showFoods();
}

function filterFoods(category, button) {
  selectedCategory = category;
  document.getElementById("filter-all").className = "filter";
  document.getElementById("filter-starter").className = "filter";
  document.getElementById("filter-main").className = "filter";
  document.getElementById("filter-dessert").className = "filter";
  button.className = "filter active";
  showFoods();
}

function addFood(event) {
  event.preventDefault();

  let newFood = {
    name: document.getElementsByName("name")[0].value,
    description: document.getElementsByName("description")[0].value,
    category: document.getElementsByName("category")[0].value,
    price: document.getElementsByName("price")[0].value,
    imageUrl: document.getElementsByName("image")[0].value
  };

  foods.push(newFood);
  document.getElementById("add-food-form").reset();
  document.getElementById("food-search").value = "";
  document.getElementById("menu-add-status").textContent = newFood.name + " was added to this menu.";
  filterFoods("all", document.getElementById("filter-all"));
}

function loadFoods() {
  let dishes = menuGrid.getElementsByClassName("dish");

  for (let i = 0; i < dishes.length; i++) {
    let dish = dishes[i];
    let title = dish.getElementsByClassName("dish-photo-title")[0];
    let description = dish.getElementsByTagName("p")[0];
    let price = dish.getElementsByClassName("price")[0];
    let image = dish.getElementsByClassName("dish-image")[0];

    foods.push({
      name: title.textContent,
      description: description.textContent,
      category: dish.getAttribute("data-category") || "main",
      price: price.textContent.replace(/^\s*₦\s*/, "").trim(),
      imageUrl: image.src
    });
  }

  showFoods();
}

loadFoods();
