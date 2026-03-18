function imageUrl(seed){
  const images = [
    "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2hvZXN8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNob2VzfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2hvZXN8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNob2VzfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2hvZXxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1659647174714-311ff36d1761?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFkaWRhcyUyMHNob2V8ZW58MHx8MHx8fDA%3D"
  ];
  return images[seed % images.length];
}

const shoes = [
  {
    name: "StreetLine Pro",
    category: "running",
    gender: "men",
    price: 3499,
    rating: "4.7",
    stock: 18,
    sizes: "7, 8, 9, 10, 11",
    image: imageUrl(1)
  },
  {
    name: "Pulse Runner",
    category: "running",
    gender: "women",
    price: 2999,
    rating: "4.6",
    stock: 10,
    sizes: "6, 7, 8, 9, 10",
    image: imageUrl(2)
  },
  {
    name: "City Court",
    category: "basketball",
    gender: "men",
    price: 4299,
    rating: "4.8",
    stock: 8,
    sizes: "8, 9, 10, 11, 12",
    image: imageUrl(3)
  },
  {
    name: "Aura Flex",
    category: "training",
    gender: "women",
    price: 2599,
    rating: "4.5",
    stock: 14,
    sizes: "5, 6, 7, 8, 9",
    image: imageUrl(4)
  }
];

const extraCategories = ["running", "training", "basketball"];
const extraGenders = ["men", "women"];
for(let i = 1; i <= 140; i += 1){
  shoes.push({
    name: `Swift Drop ${i}`,
    category: extraCategories[i % extraCategories.length],
    gender: extraGenders[i % extraGenders.length],
    price: 1999 + (i % 5) * 500,
    rating: (4.2 + (i % 6) * 0.1).toFixed(1),
    stock: 6 + (i % 12),
    sizes: "6, 7, 8, 9, 10",
    image: imageUrl(i + 4)
  });
}

function formatPrice(value){
  return `Rs ${value}`;
}

function getWishlist(){
  const raw = localStorage.getItem("cart");
  if(!raw){
    return [];
  }
  try{
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  }catch(err){
    return [];
  }
}

function saveWishlist(list){
  localStorage.setItem("cart", JSON.stringify(list));
}

function isInWishlist(name){
  return getWishlist().includes(name);
}

function addToWishlist(name){
  const list = getWishlist();
  if(!list.includes(name)){
    list.push(name);
    saveWishlist(list);
  }
}

function removeFromWishlist(name){
  const list = getWishlist().filter((item) => item !== name);
  saveWishlist(list);
}

function getSelectedShoe(){
  return localStorage.getItem("selectedShoe") || "";
}

function setSelectedShoe(name){
  localStorage.setItem("selectedShoe", name);
}

const reviewTemplates = [
  {
    name: "Aarav M.",
    title: "Perfect daily sneaker",
    body: "Cushioning is soft without feeling mushy. Wore it for a full day and had zero fatigue."
  },
  {
    name: "Priya S.",
    title: "Great fit and build",
    body: "True to size with a snug heel lock. The upper feels premium and breathable."
  },
  {
    name: "Rohan K.",
    title: "Good value for money",
    body: "Looks premium in person and the grip is reliable on wet surfaces."
  },
  {
    name: "Nisha T.",
    title: "Stylish and comfy",
    body: "The colorway pops and the midsole has a nice bounce for casual runs."
  },
  {
    name: "Dev P.",
    title: "Solid for workouts",
    body: "Used it for training sessions all week and it stayed supportive."
  },
  {
    name: "Meera J.",
    title: "Lightweight feel",
    body: "Feels lighter than expected and the mesh keeps my feet cool."
  }
];

function buildReviews(seed){
  const baseScore = 4.3 + (seed % 5) * 0.1;
  const count = 96 + (seed % 40);
  const start = seed % reviewTemplates.length;
  const picks = [];
  for(let i = 0; i < 4; i += 1){
    picks.push(reviewTemplates[(start + i) % reviewTemplates.length]);
  }
  return {
    average: baseScore.toFixed(1),
    count,
    items: picks
  };
}

const shoeGrid = document.getElementById("shoeGrid");
const menGrid = document.getElementById("menGrid");
const womenGrid = document.getElementById("womenGrid");
const sportsGrid = document.getElementById("sportsGrid");
const filterButtons = document.querySelectorAll(".chip");

function renderGrid(target, items, includeWishlist){
  target.innerHTML = items.map((shoe) => `
    <a class="card-link" href="shoe.html?id=${encodeURIComponent(shoe.name)}">
      <div class="card">
        <img src="${shoe.image}" alt="${shoe.name}">
        <div class="card-body">
          <h4>${shoe.name}</h4>
          <p class="muted">${shoe.category.toUpperCase()} • ${shoe.gender}</p>
          <p>${formatPrice(shoe.price)}</p>
          <p class="muted">${shoe.rating} rating</p>
          ${includeWishlist ? `<button class="ghost wishlist-add" data-wishlist="${shoe.name}" type="button">Add to cart</button>` : ""}
        </div>
      </div>
    </a>
  `).join("");
}

if(shoeGrid){
  renderGrid(shoeGrid, shoes.slice(0, 24), true);
}
if(menGrid){
  renderGrid(menGrid, shoes.filter((shoe) => shoe.gender === "men").slice(0, 12), true);
}
if(womenGrid){
  renderGrid(womenGrid, shoes.filter((shoe) => shoe.gender === "women").slice(0, 12), true);
}
if(sportsGrid){
  renderGrid(sportsGrid, shoes.filter((shoe) => shoe.category !== "casual").slice(0, 12), true);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    const filtered = filter === "all" ? shoes : shoes.filter((shoe) => shoe.category === filter);
    renderGrid(shoeGrid, filtered.slice(0, 24), true);
    wireWishlistButtons();
  });
});

function wireWishlistButtons(){
  document.querySelectorAll(".wishlist-add").forEach((btn) => {
    const name = btn.dataset.wishlist;
    const syncLabel = () => {
      btn.textContent = isInWishlist(name) ? "Saved" : "Add to cart";
    };
    syncLabel();
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if(isInWishlist(name)){
        removeFromWishlist(name);
      }else{
        addToWishlist(name);
      }
      syncLabel();
    });
  });
}

wireWishlistButtons();

document.querySelectorAll("[data-link]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if(btn.dataset.bookNow !== undefined){
      const hasSelection = Boolean(getSelectedShoe()) || getWishlist().length > 0;
      if(!hasSelection){
        alert("Select a shoe or add one to your wishlist before booking.");
        return;
      }
    }
    window.location.href = btn.dataset.link;
  });
});

const detailName = document.getElementById("detailName");
if(detailName){
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const shoe = shoes.find((item) => item.name === id) || shoes[0];
  setSelectedShoe(shoe.name);
  document.getElementById("detailImage").src = shoe.image;
  document.getElementById("detailName").textContent = shoe.name;
  document.getElementById("detailMeta").textContent = `${shoe.category.toUpperCase()} • ${shoe.gender}`;
  document.getElementById("detailPrice").textContent = formatPrice(shoe.price);
  document.getElementById("detailSizes").textContent = shoe.sizes;
  document.getElementById("detailStock").textContent = `${shoe.stock} pairs`;
  document.getElementById("detailRating").textContent = shoe.rating;
  document.getElementById("detailDesc").textContent = "Lightweight cushioning, breathable mesh upper, and responsive grip for daily wear.";

  const wishlistBtn = document.getElementById("wishlistBtn");
  const wishlistStatus = document.getElementById("wishlistStatus");
  if(wishlistBtn && wishlistStatus){
    const updateWishlistUi = () => {
      if(isInWishlist(shoe.name)){
        wishlistBtn.textContent = "Saved in cart";
        wishlistStatus.textContent = "This shoe is saved. Open cart to view it.";
      }else{
        wishlistBtn.textContent = "Add to cart";
        wishlistStatus.textContent = "Save this shoe for later.";
      }
    };
    updateWishlistUi();
    wishlistBtn.addEventListener("click", () => {
      if(isInWishlist(shoe.name)){
        removeFromWishlist(shoe.name);
      }else{
        addToWishlist(shoe.name);
      }
      updateWishlistUi();
    });
  }

  const reviewGrid = document.getElementById("reviewGrid");
  const reviewSummary = document.getElementById("reviewSummary");
  if(reviewGrid && reviewSummary){
    const seed = shoe.name.length;
    const reviews = buildReviews(seed);
    reviewSummary.textContent = `${reviews.average} average based on ${reviews.count} reviews`;
    reviewGrid.innerHTML = reviews.items.map((review) => `
      <div class="offer">
        <h4>${review.title}</h4>
        <p class="muted">${review.name}</p>
        <p>${review.body}</p>
      </div>
    `).join("");
  }
}

const bookBtn = document.getElementById("bookBtn");
if(bookBtn){
  const bookingSelection = document.getElementById("bookingSelection");
  const selectedName = getSelectedShoe();
  const wishlistNames = getWishlist();

  if(bookingSelection){
    const selectedShoe = shoes.find((item) => item.name === selectedName);
    const wishlistItems = wishlistNames
      .map((name) => shoes.find((item) => item.name === name))
      .filter(Boolean);

    if(selectedShoe || wishlistItems.length){
      bookingSelection.innerHTML = `
        <h3>Your selection</h3>
        ${selectedShoe ? `<p><strong>Selected shoe:</strong> ${selectedShoe.name} (${formatPrice(selectedShoe.price)})</p>` : ""}
        ${wishlistItems.length ? `<p><strong>Cart items:</strong> ${wishlistItems.map((item) => item.name).join(", ")}</p>` : ""}
      `;
    }else{
      bookingSelection.innerHTML = `
        <h3>No shoe selected</h3>
        <p class="muted">Open a shoe and add it to wishlist before booking.</p>
      `;
    }
  }

  if(!selectedName && wishlistNames.length === 0){
    bookBtn.disabled = true;
    bookBtn.style.opacity = "0.6";
    const status = document.getElementById("bookingStatus");
    if(status){
      status.textContent = "Select a shoe or add one to your wishlist to continue.";
    }
  }

  bookBtn.addEventListener("click", () => {
    const selected = getSelectedShoe();
    const wishlist = getWishlist();
    if(!selected && wishlist.length === 0){
      return;
    }
    const size = document.getElementById("sizeSelect").value;
    const delivery = document.getElementById("deliverySelect").value;
    const qty = document.getElementById("qtyInput").value;
    const query = new URLSearchParams({
      size,
      delivery,
      qty
    });
    if(selected){
      query.set("shoe", selected);
    }
    if(wishlist.length){
      query.set("wishlist", wishlist.join(","));
    }
    window.location.href = `billing.html?${query.toString()}`;
  });
}

const searchBtn = document.querySelector(".search-btn");
if(searchBtn){
  searchBtn.addEventListener("click", () => {
    window.location.href = "search.html";
  });
}

const billSummary = document.getElementById("billSummary");
const payBtn = document.getElementById("payBtn");
if(billSummary){
  const params = new URLSearchParams(window.location.search);
  const size = params.get("size") || "8";
  const delivery = params.get("delivery") || "Standard";
  const qty = Number(params.get("qty") || 1);
  const selectedName = params.get("shoe") || getSelectedShoe();
  const wishlistParam = params.get("wishlist");
  const wishlistNames = wishlistParam ? wishlistParam.split(",") : getWishlist();
  const billingItems = document.getElementById("billingItems");

  if(billingItems){
    const selectedShoe = shoes.find((item) => item.name === selectedName);
    const wishlistItems = wishlistNames
      .map((name) => shoes.find((item) => item.name === name))
      .filter(Boolean);
    billingItems.innerHTML = `
      <h3>Items in your booking</h3>
      ${selectedShoe ? `<p><strong>Selected shoe:</strong> ${selectedShoe.name} (${formatPrice(selectedShoe.price)})</p>` : ""}
      ${wishlistItems.length ? `<p><strong>Cart shoes:</strong> ${wishlistItems.map((item) => item.name).join(", ")}</p>` : ""}
      ${!selectedShoe && wishlistItems.length === 0 ? `<p class="muted">No shoes selected. Go back and pick a shoe.</p>` : ""}
    `;
  }
  const unitPrice = 2499;
  const total = unitPrice * qty;
  billSummary.textContent = `Size ${size}, ${delivery}, quantity ${qty}. Total Rs ${total}.`;
}
if(payBtn){
  payBtn.addEventListener("click", () => {
    const params = new URLSearchParams(window.location.search);
    const fullName = document.getElementById("fullName").value.trim();
    const shipDay = document.getElementById("shipDay").value;
    const addrLine = document.getElementById("addrLine").value;
    const addrCity = document.getElementById("addrCity").value;
    const addrNote = document.getElementById("addrNote").value;
    if(!fullName || !addrLine.trim() || !addrCity.trim()){
      alert("Please fill in full name, address, and city before paying.");
      return;
    }
    params.set("shipDay", shipDay);
    params.set("addrLine", addrLine);
    params.set("addrCity", addrCity);
    params.set("addrNote", addrNote);
    window.location.href = `billing-success.html?${params.toString()}`;
  });
}

const deliverySummary = document.getElementById("deliverySummary");
if(deliverySummary){
  const params = new URLSearchParams(window.location.search);
  const shipDay = params.get("shipDay") || "In 2 days";
  const addrLine = params.get("addrLine") || "Address";
  const addrCity = params.get("addrCity") || "City";
  deliverySummary.textContent = `Shipping ${shipDay} to ${addrLine}, ${addrCity}.`;
}

const wishlistGrid = document.getElementById("cartGrid");
if(wishlistGrid){
  const emptyState = document.getElementById("cartEmpty");
  const wishlistItems = getWishlist()
    .map((name) => shoes.find((item) => item.name === name))
    .filter(Boolean);

  if(emptyState){
    emptyState.style.display = wishlistItems.length ? "none" : "block";
  }

  wishlistGrid.innerHTML = wishlistItems.map((shoe) => `
    <div class="card">
      <img src="${shoe.image}" alt="${shoe.name}">
      <div class="card-body">
        <h4>${shoe.name}</h4>
        <p class="muted">${shoe.category.toUpperCase()} • ${shoe.gender}</p>
        <p>${formatPrice(shoe.price)}</p>
        <div class="hero-actions" style="margin-top: 10px;">
          <button class="secondary" data-link="shoe.html?id=${encodeURIComponent(shoe.name)}">View details</button>
          <button class="ghost" data-remove="${shoe.name}">Remove</button>
        </div>
      </div>
    </div>
  `).join("");

  wishlistGrid.querySelectorAll("[data-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.location.href = btn.dataset.link;
    });
  });

  wishlistGrid.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      const name = btn.dataset.remove;
      removeFromWishlist(name);
      btn.closest(".card").remove();
      const remaining = wishlistGrid.querySelectorAll(".card").length;
      if(emptyState){
        emptyState.style.display = remaining ? "none" : "block";
      }
    });
  });
}
