// Product catalogue. To use real photos, add an `image` path to any product,
const PRODUCTS = [
    {
        id: 1, name: "FTY x Jordan 1 High Multicolor",
        category: "Shoes", price: 255, image: "image/Jordan1.jpg",
        hue: 120, featured: true, description: "Bold FTY custom Jordan 1 High. Multicolor leather and suede upper, neon green laces, orange midsole and gum outsole"
    },
    {
        id: 2, name: "Jordan 16 Metallic silver Orange", category: "Shoes", price: 255, image: "image/Jordan 16.jpg",
        hue: 210, featured: false, description: "Jordan 16 in metallic silver. Leather shroud upper covers the laces, orange mesh heel panel,green pull tab, and cushioned sole."
    },
    {
        id: 3, name: "FTY Star Studded Foil Denim",
        category: "Jacket", price: 200, image: "image/Denim.jpg",
        hue: 200, featured: true, description: " Black washed denim with shiny silver foil finish,silver star studs on the shoulders and pockets, button FormDataEvent, trucker FileList."
    },
    {
        id: 4, name: "FTY Crystal Grid Flannel - Puple",
        category: "Shirts", price: 80, hue: 270, featured: false, image: "image/Puple.jpg",
        description: "Purple and black check flannel with crystal details all over,FREE THE YOUTH globe logo on chest, button front."
    },
    {
        id: 5, name: "FTY Crystal Grid Flannel - Red", image: "image/red.jpg",
        category: "Shirts", price: 80, hue: 0, featured: false, description: "Red and black check flannel with crystal details all over, FREE THE YOUTH globe logo on chest, button front."
    },
    {
        id: 6, name: "FTY Camo Bling Bandana", category: "Accessories", image: "image/Bandana.jpg",
        price: 20, hue: 90, featured: false, description: "Green camo bandana with paisley print and big FREE THE YOUTH sun + eagle centre logo, crystal bling all over."
    },
    {
        id: 7, name: "FTY Logo Studded Beanie", category: "Caps", image: "image/Beanie.jpg",
        price: 30, hue: 20, featured: false, description: "Black knit beanie with orange FREE THE YOUTH globe logo and silver star studs."
    },
    {
        id: 8, name: "FTY Naval Bomber Jacket", category: "Jacket", image: "image/Bomber.jpg",
        price: 300, hue: 120, featured: true, description: "Grey camo naval bomber jacket with red FTY logo, medal patches, Ghana flag patch, zip front, black ribbed trims."
    },
    {
        id: 9, name: "FTY Silver Ops Flare Jorts", category: "Bottoms", image: "image/Jorts.jpg",
        price: 170, hue: 90, featured: false, description: "Camo and silver flare jorts with cargo pockets, silver centre panel, FTY and FREE THE YOUTH logos."
    },
    {
        id: 10, name: "FTY Silver Ops Flare Pants", category: "Bottoms", image: "image/Pants.jpg",
        price: 210, hue: 90, featured: true, description: "Camo and silver flare pants with cargo pockets, silver centre panel, drawstring ankles."
    },
    {
        id: 11, name: "FTY x Jordan Football Jersey", category: "Shirts", image: "image/Football.jpg",
        price: 195, hue: 90, featured: true, description: "FTY x Jordan Football Jersey. Relaxed fit, mesh, ribbed V-neck, allover graphic print with big black star, 23, FREE THE YOUTH. 100% Polyester."
    },
    {
        id: 12, name: "FTY Crystal Logo Buckle Belt - Silver", category: "Accessories", image: "image/Belt.jpg",
        price: 170, hue: 200, featured: false, description: "Silver ostrich leather belt with huge crystal-covered FTY buckle, embossed croc effect, punch-hole detailing. 100% calf leather."
    },
    {
        id: 13, name: "FTY Logo Knot - Front Bralette Top - Red", category: "Tops", image: "image/Knot.jpg",
        price: 25, hue: 0, featured: false, description: "Red knot-front bralette top with allover yellow FREE THE YOUTH globe logo print, thin straps."
    },
    {
        id: 14, name: "FTY 10th Anniversary Baseball Jersey", category: "Shirts", image: "image/Jersey.jpg",
        price: 145, hue: 200, featured: true, description: "10th Anniversary Baseball Jersey in silver. Orange FTY logo, navy 10 and stars, stripe trim, V-neck, front button fastening, mesh design, short sleeves."
    },
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n) {
    return "$" + n.toFixed(2);
}
// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
    if (p.image) {
        return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
    }
    return `<div class="placeholder" style="--h:${p.hue}" aria
hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
    return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to 
cart</button>
        </div>
      </div>
    </article>`;
}