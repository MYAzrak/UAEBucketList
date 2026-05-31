const tripData = {
    "Abu Dhabi": {
        "Abu Dhabi City": {
            "Culture & Museums": [
                "Louvre Abu Dhabi",
                "Sheikh Zayed Grand Mosque",
                "Qasr Al Watan",
                "Cultural Foundation",
                "TeamLab Phenomena",
            ],
            "Nature & Wildlife": [
                "Mangrove National Park",
                "Jubail Mangrove Park",
                "Al Wathba Fossil Dunes",
                "Al Wathba Salt Lake",
                "National Aquarium",
            ],
            Leisure: ["Emirates Park Zoo"],
        },
        "Al Ain": {
            "Nature & Parks": [
                "Jebel Hafeet",
                "Green Mubazzarah Hot Springs",
                "Al Ain Oasis",
            ],
            "Culture & Heritage": ["Al Ain Zoo", "Qasr Al Muwaiji"],
        },
        "Liwa & Al Dhafra": {
            "Desert & Adventure": [
                "Moreeb Dune (Tal Moreeb)",
                "Liwa Oasis",
                "Al Dhafra Region",
            ],
        },
    },
    Dubai: {
        "Old Dubai & Deira": {
            "Historical & Heritage": [
                "Al Fahidi Historical Neighbourhood",
                "Al Fahidi Fort",
                "Dubai Creek",
                "Gold Souk",
                "Spice Souk",
                "1-AED Abra Boat Ride",
            ],
            Wildlife: ["Ras Al Khor Wildlife Sanctuary (Flamingos)"],
        },
        "Central Dubai": {
            "Parks & Leisure": [
                "Zabeel Park",
                "Green Planet",
                "Dubai Safari Park",
                "Dubai Miracle Garden",
                "Love Lake",
            ],
            "Culture & Arts": ["Alserkal Avenue", "Dubai Creek Harbour"],
        },
        "Al Qudra": {
            "Desert & Nature": ["Al Qudra Lakes"],
        },
        Hatta: {
            "Nature & Scenery": [
                "Hatta Dam",
                "Hatta Rock Pools",
                "Hatta Hill Park",
                "Hatta Honey Bee Garden",
            ],
            "Adventure & Heritage": ["Hatta Heritage Village"],
        },
        "Madha & Nahwa": {
            "Heritage & Exploration": ["Nahwa Village"],
        },
        "Al Madam": {
            "Desert & Ghost Sites": ["Al Madam Ghost Village"],
        },
    },
    Sharjah: {
        "Sharjah City": {
            "Culture & Museums": [
                "Sharjah Museum of Islamic Civilization",
                "Sharjah Classic Cars Museum",
                "Arabia's Wildlife Centre",
                "House of Wisdom",
            ],
            "Parks & Islands": ["Al Noor Island", "Kalba Corniche Park"],
            "Wetlands & Nature": ["Wasit Wetland Centre", "Al Hefaiyah Lake"],
        },
        Mleiha: {
            "Archaeology & Heritage": [
                "Mleiha Archaeological Centre",
                "Fossil Rock",
                "Cave Explorations",
            ],
        },
        "Al Dhaid": {
            Nature: ["Al Dhaid Oasis"],
        },
        Kalba: {
            "Nature & Scenery": [
                "Kalba Mangrove Reserve",
                "Kalba Hanging Gardens",
                "Kalba Corniche Park",
            ],
            Culture: ["Al Hefaiyah Mountain Conservation Centre"],
        },
        Khorfakkan: {
            "Nature & Scenery": [
                "Al Rafisah Dam",
                "Khor Fakkan Waterfall",
                "Shees Park",
                "Al Suhub Rest Area",
            ],
            Heritage: ["Najd Al Maqsar Heritage Village"],
        },
        Buhais: {
            Geology: ["Buhais Geology Park"],
        },
    },
    "Ras Al Khaimah": {
        "Jebel Jais Area": {
            "Adventure & Hiking": [
                "Jebel Jais",
                "Jais Sledder",
                "Wadi Ghalilah – Stairway to Heaven",
                "Wadi Naqab",
            ],
        },
        "RAK City & Coast": {
            Heritage: ["Dhayah Fort", "Al Hamra Village", "Al Rams Village"],
            "Beach & Marine": ["Suwaidi Pearl Farm"],
        },
    },
    Fujairah: {
        "Fujairah City": {
            "Forts & Heritage": [
                "Fujairah Fort",
                "Al Bidya Mosque",
                "Al Hayl Castle",
            ],
            Adventure: [
                "Fujairah Adventures Park",
                "Seven Summits Hiking Trails",
            ],
        },
        Dibba: {
            "Coast & Snorkeling": ["Snoopy Island", "Dibba Rock"],
            "Mountains & Trails": [
                "Dibba Mountain Trails",
                "Spectrum Hike / Rainbow Mountains",
                "Ghar Khail Mountains",
            ],
        },
        "Wadi Country": {
            "Wadis & Hiking": [
                "Wadi Wurayah Waterfalls",
                "Wadi Maidaq",
                "Wadi Zikt",
                "Wadi Abadilah",
                "Wadi Thayr Trail",
            ],
            "Nature Reserve": ["Wadi Wurayah National Park"],
        },
        Masafi: {
            "Markets & Local": [
                "Masafi Friday Market",
                "Hajar Mountain Drives",
            ],
            Wadis: ["Wadi Shawka"],
        },
        Bidiyah: {
            "Desert & Mountains": ["Bidiyah Desert & Mountains"],
        },
    },
    Ajman: {
        "Ajman City": {
            "Culture & Heritage": ["Ajman Museum"],
            "Nature Reserve": ["Al Zorah Nature Reserve"],
            "Corniche & Marina": ["Ajman Corniche"],
        },
    },
    "Umm Al Quwain": {
        "UAQ City": {
            Heritage: ["Umm Al Quwain Fort", "Falaj Al Mualla"],
            "Beach & Marine": ["Siniyah Island"],
        },
    },
};

// A robust inline SVG placeholder with a transparent background
const placeholderImg = `data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22600%22%20height%3D%22400%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20font-family%3D%22Arial%22%20font-size%3D%2220%22%20fill%3D%22%23666666%22%20text-anchor%3D%22middle%22%20dy%3D%22.3em%22%3EPhoto%20Not%20Found%20on%20Wikipedia%3C/text%3E%3C/svg%3E`;

const contentDiv = document.getElementById("content");
const breadcrumbDiv = document.getElementById("breadcrumb");

// Cache to store found image URLs and avoid repeated API calls across reloads
// Limited to the latest 10 images to save space
const CACHE_KEY = "uae_bucket_list_images";
const MAX_CACHE_ITEMS = 10;
let imageCache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");

function saveCache() {
    // Convert cache object to array to sort and trim
    let items = Object.entries(imageCache);

    if (items.length > MAX_CACHE_ITEMS) {
        // Sort by timestamp (newest first) and keep top 10
        items.sort((a, b) => b[1].timestamp - a[1].timestamp);
        items = items.slice(0, MAX_CACHE_ITEMS);

        // Rebuild object
        imageCache = Object.fromEntries(items);
    }

    localStorage.setItem(CACHE_KEY, JSON.stringify(imageCache));
}

async function getAutomatedImage(location, emirate) {
    const cacheKey = `${emirate}-${location}`;

    // Check cache and update timestamp if found
    if (imageCache[cacheKey]) {
        imageCache[cacheKey].timestamp = Date.now();
        saveCache();
        return imageCache[cacheKey].url;
    }

    // Array of search attempts
    const searchQueries = [
        location,
        `${location}, ${emirate}`,
        `${location} UAE`,
    ];

    // 1. Try Wikipedia API with multiple query variations
    for (const query of searchQueries) {
        try {
            const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&pithumbsize=600&titles=${encodeURIComponent(query)}`;
            const response = await fetch(wikiUrl);
            const data = await response.json();
            const pages = data.query.pages;
            const pageId = Object.keys(pages)[0];

            if (pageId !== "-1" && pages[pageId].thumbnail) {
                const url = pages[pageId].thumbnail.source;
                // Store with timestamp for LRU cleanup
                imageCache[cacheKey] = {
                    url: url,
                    timestamp: Date.now(),
                };
                saveCache();
                return url;
            }
        } catch (e) {
            continue;
        }
    }

    // 2. If no Wikipedia image found, we don't cache the placeholder
    return placeholderImg;
}

function showEmirates() {
    breadcrumbDiv.innerHTML = '<button onclick="showEmirates()">UAE</button>';
    contentDiv.innerHTML = "";
    for (const emirate in tripData) {
        const btn = document.createElement("button");
        btn.className = "btn";
        btn.innerText = emirate;
        btn.onclick = () => showAreas(emirate);
        contentDiv.appendChild(btn);
    }
}

function showAreas(emirate) {
    breadcrumbDiv.innerHTML = `<button onclick="showEmirates()">UAE</button>`;
    const btn = document.createElement("button");
    btn.innerText = emirate;
    btn.onclick = () => showAreas(emirate);
    breadcrumbDiv.appendChild(btn);

    contentDiv.innerHTML = "";
    for (const area in tripData[emirate]) {
        const btn = document.createElement("button");
        btn.className = "btn";
        btn.innerText = area;
        btn.onclick = () => showLocations(emirate, area);
        contentDiv.appendChild(btn);
    }
}

// Cache for visited locations
const VISITED_KEY = "uae_bucket_list_visited";
let visitedLocations = JSON.parse(localStorage.getItem(VISITED_KEY) || "[]");

function saveVisited() {
    localStorage.setItem(VISITED_KEY, JSON.stringify(visitedLocations));
}

async function showLocations(emirate, area) {
    breadcrumbDiv.innerHTML = `<button onclick="showEmirates()">UAE</button>`;
    const eBtn = document.createElement("button");
    eBtn.innerText = emirate;
    eBtn.onclick = () => showAreas(emirate);
    breadcrumbDiv.appendChild(eBtn);

    const aBtn = document.createElement("button");
    aBtn.innerText = area;
    aBtn.onclick = () => showLocations(emirate, area);
    breadcrumbDiv.appendChild(aBtn);

    contentDiv.innerHTML = "";
    const areas = tripData[emirate][area];

    for (const category in areas) {
        for (const location of areas[category]) {
            const card = document.createElement("div");
            card.className = `location-card${visitedLocations.includes(location) ? " visited" : ""}`;

            // Checkbox for "Visited"
            const visitedContainer = document.createElement("div");
            visitedContainer.className = "visited-container";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.id = `visited-${location}`;
            checkbox.checked = visitedLocations.includes(location);

            checkbox.onclick = (e) => {
                e.stopPropagation(); // Don't open Google Maps when clicking checkbox
                if (checkbox.checked) {
                    if (!visitedLocations.includes(location))
                        visitedLocations.push(location);
                    card.classList.add("visited");
                } else {
                    visitedLocations = visitedLocations.filter(
                        (item) => item !== location,
                    );
                    card.classList.remove("visited");
                }
                saveVisited();
            };

            const label = document.createElement("label");
            label.htmlFor = `visited-${location}`;
            label.innerText = " Visited";
            label.onclick = (e) => e.stopPropagation();

            visitedContainer.appendChild(checkbox);
            visitedContainer.appendChild(label);

            const img = document.createElement("img");
            img.src = placeholderImg; // Temporary placeholder while loading
            img.alt = location;

            // Fetch automated image asynchronously
            getAutomatedImage(location, emirate).then((url) => {
                img.src = url;
            });

            const h3 = document.createElement("h3");
            h3.innerText = location;

            const p = document.createElement("p");
            p.innerText = category;

            card.appendChild(img);
            card.appendChild(h3);
            card.appendChild(p);
            card.appendChild(visitedContainer); // Add checkbox at the bottom

            card.onclick = () => {
                const query = encodeURIComponent(`${location} ${emirate} UAE`);
                window.open(
                    `https://www.google.com/maps/search/?api=1&query=${query}`,
                    "_blank",
                );
            };

            contentDiv.appendChild(card);
        }
    }
}

showEmirates();
