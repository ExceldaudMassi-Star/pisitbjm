document.addEventListener('DOMContentLoaded', function () {
    // Initialize Map
    const map = L.map('interactive-map').setView([-3.3194, 114.5908], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Force map resize check after load to ensure it fills container
    setTimeout(function () { map.invalidateSize(); }, 200);

    // Custom Icons
    const attractionIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });

    const culinaryIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });

    const sportIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });

    // Data Arrays
    const attractions = [
        {
            title: "Pasar Terapung Lok Baintan",
            lat: -3.3197,
            lng: 114.5939,
            category: "Attraction",
            image: "assets/images/pasar-terapung.jpg",
            link: "attraction-details.html#pasar-terapung",
            desc: "Traditional floating market."
        },
        {
            title: "Jembatan Barito",
            lat: -3.2167,
            lng: 114.5500,
            category: "Attraction",
            image: "assets/images/jembatan-barito.jpg",
            link: "attraction-details.html#jembatan-barito",
            desc: "Iconic suspension bridge."
        },
        {
            title: "Masjid Raya Sabilal Muhtadin",
            lat: -3.3159,
            lng: 114.5855,
            category: "Attraction",
            image: "assets/images/masjid-raya.jpg",
            link: "attraction-details.html#masjid-raya",
            desc: "Largest mosque in South Kalimantan."
        },
        {
            title: "Pulau Kembang",
            lat: -3.3000,
            lng: 114.5600,
            category: "Attraction",
            image: "assets/images/kandang-seribu.jpg",
            link: "attraction-details.html#pulau-kembang",
            desc: "Monkey forest island."
        },
        {
            title: "Menara Pandang",
            lat: -3.3200,
            lng: 114.5900,
            category: "Attraction",
            image: "assets/images/menara-pandang.jpg",
            link: "attraction-details.html#menara-pandang",
            desc: "City observation tower."
        },
        {
            title: "Siring Sungai Martapura",
            lat: -3.3210,
            lng: 114.5910,
            category: "Attraction",
            image: "assets/images/siring.jpg",
            link: "attraction-details.html#siring",
            desc: "Riverside promenade."
        },
        {
            title: "Festival Jukung Hias",
            lat: -3.3220,
            lng: 114.5920,
            category: "Attraction",
            image: "assets/images/jukung-hias.jpg",
            link: "attraction-details.html#jukung-hias",
            desc: "Decorated boat festival."
        },
        {
            title: "Banjarmasin Art Week",
            lat: -3.3260,
            lng: 114.5980,
            category: "Attraction",
            image: "assets/images/banjarmasinWeekArt.jpg",
            link: "attraction-details.html#art-week",
            desc: "Art exhibition area."
        }
    ];

    const culinary = [
        {
            title: "Soto Banjar",
            lat: -3.3150,
            lng: 114.5850,
            category: "Culinary",
            image: "assets/images/soto-banjar.jpg",
            link: "culinary-details.html#soto-banjar",
            desc: "Famous local chicken soup."
        },
        {
            title: "Ikan Patin Kuah Kuning",
            lat: -3.3200,
            lng: 114.5900,
            category: "Culinary",
            image: "assets/images/ikan-patin.jpg",
            link: "culinary-details.html#ikan-patin",
            desc: "Yellow fish curry."
        },
        {
            title: "Es Campur",
            lat: -3.3210,
            lng: 114.5910,
            category: "Culinary",
            image: "assets/images/es-campur.jpg",
            link: "culinary-details.html#es-campur",
            desc: "Mixed ice dessert."
        },
        {
            title: "Ketupat Kandangan",
            lat: -3.3260,
            lng: 114.5980,
            category: "Culinary",
            image: "assets/images/ketupat-kandangan.jpg",
            link: "culinary-details.html#ketupat-kandangan",
            desc: "Rice cake with snakehead fish."
        }
    ];

    const sports = [
        {
            title: "Upik Futsal",
            lat: -3.3100,
            lng: 114.6000,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#upik-futsal",
            desc: "Premier futsal venue."
        },
        {
            title: "Suria Sports Hall",
            lat: -3.3300,
            lng: 114.5900,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#suria-hall",
            desc: "Badminton hall."
        },
        {
            title: "Borneo Indoor Futsal",
            lat: -3.3050,
            lng: 114.5800,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#borneo-futsal",
            desc: "Semi-indoor futsal courts."
        },
        {
            title: "GOR Hasanuddin HM",
            lat: -3.3250,
            lng: 114.5950,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#gor-hasanuddin",
            desc: "Multi-sport arena."
        },
        {
            title: "Padel Tennis Banjarmasin",
            lat: -3.3400,
            lng: 114.6100,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#padel-tennis",
            desc: "Modern padel courts."
        },
        {
            title: "Fernando Futsal",
            lat: -3.3350,
            lng: 114.6050,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#fernando-futsal",
            desc: "24-hour futsal."
        },
        {
            title: "Hippindo Badminton Hall",
            lat: -3.3150,
            lng: 114.5750,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#hippindo",
            desc: "Professional badminton hall."
        },
        {
            title: "Green Yassin Futsal",
            lat: -3.3220,
            lng: 114.6200,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#green-yassin",
            desc: "Outdoor/Indoor futsal."
        },
        {
            title: "GOR Berkat Abadi",
            lat: -3.2900,
            lng: 114.5800,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#berkat-abadi",
            desc: "Community badminton hall."
        },
        {
            title: "Global Futsal",
            lat: -3.3500,
            lng: 114.6000,
            category: "Sport",
            image: "assets/images/agenda-hero.jpg",
            link: "sport-activities-details.html#global-futsal",
            desc: "Tournament ready futsal."
        }
    ];

    // Layer Groups
    const attractionLayers = L.layerGroup();
    const culinaryLayers = L.layerGroup();
    const sportLayers = L.layerGroup();

    // Helper to create Popup Content
    function createPopup(item) {
        return `
            <div class="popup-card">
                <div class="popup-img" style="background-image: url('${item.image}');"></div>
                <div class="popup-info">
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                    <a href="${item.link}" class="popup-btn">View Details</a>
                </div>
            </div>
        `;
    }

    // Add Markers to Layers
    attractions.forEach(item => {
        L.marker([item.lat, item.lng], { icon: attractionIcon })
            .bindPopup(createPopup(item))
            .addTo(attractionLayers);
    });

    culinary.forEach(item => {
        L.marker([item.lat, item.lng], { icon: culinaryIcon })
            .bindPopup(createPopup(item))
            .addTo(culinaryLayers);
    });

    sports.forEach(item => {
        L.marker([item.lat, item.lng], { icon: sportIcon })
            .bindPopup(createPopup(item))
            .addTo(sportLayers);
    });

    // Add layers to map initially
    attractionLayers.addTo(map);
    culinaryLayers.addTo(map);
    sportLayers.addTo(map);

    // Filter Logic
    document.getElementById('filter-attractions').addEventListener('change', function (e) {
        if (e.target.checked) {
            map.addLayer(attractionLayers);
        } else {
            map.removeLayer(attractionLayers);
        }
    });

    document.getElementById('filter-culinary').addEventListener('change', function (e) {
        if (e.target.checked) {
            map.addLayer(culinaryLayers);
        } else {
            map.removeLayer(culinaryLayers);
        }
    });

    document.getElementById('filter-sports').addEventListener('change', function (e) {
        if (e.target.checked) {
            map.addLayer(sportLayers);
        } else {
            map.removeLayer(sportLayers);
        }
    });
});
