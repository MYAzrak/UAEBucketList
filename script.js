const tripData = {
    "Abu Dhabi": {
        "Abu Dhabi City": {
            "Culture & Museums": ["Louvre Abu Dhabi", "Sheikh Zayed Grand Mosque", "Qasr Al Watan", "Cultural Foundation", "Weapons Museum", "TeamLab Phenomena"],
            "Nature & Wildlife": ["Mangrove National Park", "Jubail Mangrove Park", "Al Wathba Fossil Dunes", "Al Wathba Salt Lake", "National Aquarium"],
            "Leisure": ["Emirates Park Zoo"]
        },
        "Al Ain": {
            "Nature & Parks": ["Jebel Hafeet", "Green Mubazzarah Hot Springs", "Al Ain Oasis"],
            "Culture & Heritage": ["Al Ain Zoo", "Qasr Al Muwaiji"]
        },
        "Liwa & Al Dhafra": {
            "Desert & Adventure": ["Moreeb Dune (Tal Moreeb)", "Empty Quarter Desert", "Qasr Al Sarab Desert Resort", "Liwa Oasis", "Al Dhafra Region"]
        },
        "Sir Bani Yas Island": {
            "Wildlife & Nature": ["Arabian Wildlife Park", "Mangrove Kayaking", "Ancient Monastery Ruins"]
        },
        "Ruwais": {
            "Nature & Leisure": ["Bab Al Nojoum", "Mangrove Kayaking"]
        }
    },
    "Dubai": {
        "Old Dubai & Deira": {
            "Historical & Heritage": ["Al Fahidi Historical Neighbourhood", "Al Fahidi Fort", "Dubai Creek", "Gold Souk", "Spice Souk", "1-AED Abra Boat Ride"],
            "Wildlife": ["Ras Al Khor Wildlife Sanctuary (Flamingos)"]
        },
        "Central Dubai": {
            "Parks & Leisure": ["Zabeel Park", "Green Planet", "Dubai Safari Park", "Dubai Miracle Garden", "Love Lake"],
            "Culture & Arts": ["Alserkal Avenue", "Dubai Creek Harbour"],
            "Marina": ["Jumeirah Islands", "Atlantis Aquarium", "Boat Cruise"]
        },
        "Al Qudra": {
            "Desert & Nature": ["Al Qudra Lakes", "Desert Camping", "Cycling Track", "Wildlife Spotting"]
        },
        "Hatta": {
            "Nature & Scenery": ["Hatta Dam", "Hatta Rock Pools", "Hatta Hill Park", "Hatta Honey Bee Garden"],
            "Adventure & Heritage": ["Hatta Wadi Hub", "Hatta Heritage Village"]
        },
        "Madha & Nahwa": {
            "Heritage & Exploration": ["Madha Fort", "Nahwa Village", "Mountain Driving Routes", "Wadis & Hiking Spots"]
        },
        "Al Madam": {
            "Desert & Ghost Sites": ["Al Madam Ghost Village", "Desert Dunes", "Stargazing Spots", "Desert Camping"]
        }
    },
    "Sharjah": {
        "Sharjah City": {
            "Culture & Museums": ["Sharjah Museum of Islamic Civilization", "Sharjah Classic Cars Museum", "Arabia's Wildlife Centre"],
            "Parks & Islands": ["Al Noor Island", "Kalba Corniche Park"],
            "Wetlands & Nature": ["Wasit Wetland Centre", "Al Hefaiyah Lake"]
        },
        "Mleiha": {
            "Archaeology & Heritage": ["Mleiha Archaeological Centre", "Fossil Rock", "Cave Explorations"],
            "Desert & Stargazing": ["Desert Safari", "Stargazing Camps"]
        },
        "Al Dhaid": {
            "Nature": ["Al Dhaid Oasis"]
        },
        "Kalba": {
            "Nature & Scenery": ["Kalba Mangrove Reserve", "Kalba Hanging Gardens", "Kalba Corniche Park"],
            "Culture": ["House of Wisdom Kalba", "Al Hefaiyah Mountain Conservation Centre"]
        },
        "Khorfakkan": {
            "Nature & Scenery": ["Al Rafisah Dam", "Khor Fakkan Waterfall", "Shees Park", "Al Suhub Rest Area"],
            "Heritage": ["Najd Al Maqsar Heritage Village"]
        },
        "Buhais": {
            "Geology": ["Buhais Geology Park"]
        }
    },
    "Ras Al Khaimah": {
        "Jebel Jais Area": {
            "Adventure & Hiking": ["Jebel Jais", "Jais Sledder", "Hiking Trails & Viewing Decks", "Camping Areas", "Wadi Ghalilah – Stairway to Heaven", "Wadi Naqab"]
        },
        "RAK City & Coast": {
            "Heritage": ["Dhayah Fort", "Al Hamra Village", "Al Rams Village", "Al Jazirah Al Hamra Ghost Town"],
            "Beach & Marine": ["Al Marjan Island", "Flamingo Beach", "Suwaidi Pearl Farm"],
            "Springs & Nature": ["Khatt Springs"]
        },
        "Wadi Shees": {
            "Wadi & Off-Road": ["Wadi Shees"]
        }
    },
    "Fujairah": {
        "Fujairah City": {
            "Forts & Heritage": ["Fujairah Fort", "Al Bidya Mosque", "Al Hayl Castle"],
            "Adventure": ["Fujairah Adventures Park", "Seven Summits Hiking Trails"]
        },
        "Dibba": {
            "Coast & Snorkeling": ["Snoopy Island", "Dibba Rock", "Umbrella Beach"],
            "Mountains & Trails": ["Dibba Mountain Trails", "Spectrum Hike / Rainbow Mountains", "Ghar Khail Mountains"]
        },
        "Wadi Country": {
            "Wadis & Hiking": ["Wadi Wurayah Waterfalls", "Wadi Maidaq", "Wadi Zikt", "Wadi Abadilah", "Wadi Thayr Trail"],
            "Nature Reserve": ["Wadi Wurayah National Park"]
        },
        "Masafi": {
            "Markets & Local": ["Masafi Friday Market", "Local Farms", "Hajar Mountain Drives"],
            "Wadis": ["Wadi Shawka", "Mountain Picnic Areas"]
        },
        "Bidiyah": {
            "Desert & Mountains": ["Bidiyah Desert & Mountains"]
        }
    },
    "Ajman": {
        "Ajman City": {
            "Culture & Heritage": ["Ajman Museum", "Al Murabba Watchtower"],
            "Nature Reserve": ["Al Zorah Nature Reserve"],
            "Corniche & Marina": ["Ajman Corniche", "Ajman Marina"]
        }
    },
    "Umm Al Quwain": {
        "UAQ City": {
            "Heritage": ["Umm Al Quwain Fort", "Falaj Al Mualla"],
            "Beach & Marine": ["UAQ Mangrove Beach", "UAQ Marine Club", "Siniyah Island"],
            "Leisure": ["Dreamland Aqua Park"]
        }
    },
    "Cross-Emirate": {
        "Scenic Drives": {
            "Drives": ["Hajar Mountains Drive"]
        }
    }
};

const images = {
    "Louvre Abu Dhabi": "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
    "Sheikh Zayed Grand Mosque": "https://images.unsplash.com/photo-1542668595-fa9394e5b686?auto=format&fit=crop&q=80&w=1200",
    "Dubai Miracle Garden": "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?auto=format&fit=crop&w=1200&q=80",
    "Hatta Dam": "https://images.unsplash.com/photo-1635664374260-969986652190?auto=format&fit=crop&q=80&w=1200",
    "Sharjah Museum of Islamic Civilization": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Sharjah_Museum_of_Islamic_Civilization_18.jpg",
    "Al Noor Island": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Al_Noor_Island.png/1200px-Al_Noor_Island.png",
    "Jebel Jais": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Jebel_Jais_Mountain_Ranges_as_viewed_from_Ras_Al_Khaimah%2C_United_Arab_Emirates.jpg",
    "Fujairah Fort": "https://upload.wikimedia.org/wikipedia/commons/a/a1/The_Fujairah_Fort.jpg",
    "Ajman Museum": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Main_Entrance_of_Ajman_Museum_1.jpg/800px-Main_Entrance_of_Ajman_Museum_1.jpg",
    "Umm Al Quwain Fort": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Umm_al-Quwain_Fort%2C_UAE_05.jpg",
    "Mleiha Archaeological Centre": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/The_Mleiha_Archaeological_Centre%2C_built_around_a_4%2C500_year_old_Umm_Al_Nar_Tomb.jpg/1280px-The_Mleiha_Archaeological_Centre%2C_built_around_a_4%2C500_year_old_Umm_Al_Nar_Tomb.jpg",
    "Snoopy Island": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Snoopy_Island%2C_Al_Aqaa_-_Fujairah.jpg"
};

const placeholderImg = "https://via.placeholder.com/400x300?text=UAE+Location";

const contentDiv = document.getElementById('content');
const breadcrumbDiv = document.getElementById('breadcrumb');

function showEmirates() {
    breadcrumbDiv.innerHTML = '<button onclick="showEmirates()"></button>';
    contentDiv.innerHTML = '';
    for (const emirate in tripData) {
        const btn = document.createElement('button');
        btn.className = 'btn';
        btn.innerText = emirate;
        btn.onclick = () => showAreas(emirate);
        contentDiv.appendChild(btn);
    }
}

function showAreas(emirate) {
    breadcrumbDiv.innerHTML = `<button onclick="showEmirates()"></button>`;
    const btn = document.createElement('button');
    btn.innerText = emirate;
    btn.onclick = () => showAreas(emirate);
    breadcrumbDiv.appendChild(btn);

    contentDiv.innerHTML = '';
    for (const area in tripData[emirate]) {
        const btn = document.createElement('button');
        btn.className = 'btn';
        btn.innerText = area;
        btn.onclick = () => showLocations(emirate, area);
        contentDiv.appendChild(btn);
    }
}

function showLocations(emirate, area) {
    breadcrumbDiv.innerHTML = `<button onclick="showEmirates()">UAE</button>`;
    const eBtn = document.createElement('button');
    eBtn.innerText = emirate;
    eBtn.onclick = () => showAreas(emirate);
    breadcrumbDiv.appendChild(eBtn);

    const aBtn = document.createElement('button');
    aBtn.innerText = area;
    aBtn.onclick = () => showLocations(emirate, area);
    breadcrumbDiv.appendChild(aBtn);

    contentDiv.innerHTML = '';
    const areas = tripData[emirate][area];
    for (const category in areas) {
        areas[category].forEach(location => {
            const card = document.createElement('div');
            card.className = 'location-card';
            
            const img = document.createElement('img');
            img.src = images[location] || placeholderImg;
            img.alt = location;
            
            const h3 = document.createElement('h3');
            h3.innerText = location;
            
            const p = document.createElement('p');
            p.innerText = category;
            
            card.appendChild(img);
            card.appendChild(h3);
            card.appendChild(p);
            
            card.onclick = () => {
                const query = encodeURIComponent(`${location} ${emirate} UAE`);
                window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
            };
            
            contentDiv.appendChild(card);
        });
    }
}

showEmirates();
