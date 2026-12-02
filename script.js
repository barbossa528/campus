// Campus Image Slider

document.addEventListener("DOMContentLoaded", function () {

    const images = [
        "images/campus/campus1.jpg",
        "images/campus/campus2.jpg",
        "images/campus/campus3.jpg",
        "images/campus/campus4.jpg"
    ];

    let currentIndex = 0;

    const sliderImage = document.getElementById("slider-image");
    const prevButton = document.getElementById("prev-slide");
    const nextButton = document.getElementById("next-slide");

    if (sliderImage && prevButton && nextButton) {

        function showSlide() {
            sliderImage.src = images[currentIndex];
        }

        function nextSlide() {
            currentIndex++;

            if (currentIndex >= images.length) {
                currentIndex = 0;
            }

            showSlide();
        }

        function prevSlide() {
            currentIndex--;

            if (currentIndex < 0) {
                currentIndex = images.length - 1;
            }

            showSlide();
        }

        nextButton.addEventListener("click", nextSlide);
        prevButton.addEventListener("click", prevSlide);

        setInterval(nextSlide, 5000);
    }

});


// Interactive Campus Map

document.addEventListener("DOMContentLoaded", function () {

    const mapInfo = document.getElementById("map-info");

    if (!mapInfo) return;

    const areaInfo = {

        "A": {
            name: "Education",
            events: [
                "event-finance"
            ]
        },

        "A1": {
            name: "Multi Purpose Hall",
            events: [
                "event-entrepreneurship",
                "event-music",
                "event-maritime"
            ]
        },

        "B": {
            name: "Administration",
            events: []
        },

        "B1": {
            name: "Sport Facilities",
            events: [
                "event-fitness"
            ]
        },

        "C": {
            name: "Dining Hall & Library",
            events: [
                "event-art"
            ]
        },

        "D1": {
            name: "Education & Laboratories",
            events: [
                "event-ai",
                "event-cybersecurity",
                "event-robotics"
            ]
        },

        "D2": {
            name: "Education & Laboratories",
            events: [
                "event-first-aid",
                "event-logistics"
            ]
        },

        "D3": {
            name: "Training Pool",
            events: []
        },

        "Waterfront": {
            name: "Waterfront",
            events: [
                "event-sailing"
            ]
        }

    };


    // Display selected area information

    function displayAreaInfo(areaId) {

        const area = areaInfo[areaId];

        mapInfo.textContent = "";

        const heading = document.createElement("h3");

        heading.textContent = areaId + " - " + area.name;

        mapInfo.appendChild(heading);


        // Areas without events

        if (area.events.length === 0) {

            const message = document.createElement("p");

            message.textContent =
                "No upcoming events in this area.";

            mapInfo.appendChild(message);

        }


        // Display event links

        area.events.forEach(function (eventId) {

            const card = document.getElementById(eventId);

            const link = document.createElement("a");

            link.href = "#" + eventId;

            link.textContent =
                card.querySelector("h3").textContent;

            const paragraph = document.createElement("p");

            paragraph.appendChild(link);

            mapInfo.appendChild(paragraph);

        });

    }


    // Clickable map areas

    document.querySelectorAll(
        'map[name="campus-map"] area'
    ).forEach(function (area) {

        area.addEventListener("click", function (event) {

            event.preventDefault();

            displayAreaInfo(this.id.replace("area-", ""));

        });

    });


    // Campus area buttons

    document.querySelectorAll(
        ".map-area-buttons button"
    ).forEach(function (button) {

        button.addEventListener("click", function () {

            displayAreaInfo(this.dataset.area);

        });

    });

});

// Event Registration and Dashboard
document.addEventListener("DOMContentLoaded", function () {
    const events = [
    {
        "id": "event-entrepreneurship",
        "name": "Entrepreneurship Workshop",
        "club": "Business and Entrepreneurship Club",
        "registered": 35,
        "capacity": 100
    },
    {
        "id": "event-ai",
        "name": "Introduction to Artificial Intelligence",
        "club": "IT Club",
        "registered": 42,
        "capacity": 80
    },
    {
        "id": "event-sailing",
        "name": "Sailing Experience Day",
        "club": "Sailing Club",
        "registered": 20,
        "capacity": 40
    },
    {
        "id": "event-cybersecurity",
        "name": "Cybersecurity Workshop",
        "club": "PRU-Tech Club",
        "registered": 48,
        "capacity": 80
    },
    {
        "id": "event-finance",
        "name": "Investment and Financial Literacy",
        "club": "Economics and Finance Club",
        "registered": 65,
        "capacity": 100
    },
    {
        "id": "event-robotics",
        "name": "Robotics Workshop",
        "club": "Robotics Club",
        "registered": 24,
        "capacity": 40
    },
    {
        "id": "event-music",
        "name": "Campus Music Festival",
        "club": "Music Club",
        "registered": 120,
        "capacity": 200
    },
    {
        "id": "event-art",
        "name": "Photography and Art Exhibition",
        "club": "Art Club",
        "registered": 45,
        "capacity": 100
    },
    {
        "id": "event-fitness",
        "name": "Fitness and Training Day",
        "club": "Martial Arts and Fitness Club",
        "registered": 30,
        "capacity": 60
    },
    {
        "id": "event-maritime",
        "name": "Maritime Career Summit",
        "club": "Maritime Club",
        "registered": 85,
        "capacity": 150
    },
    {
        "id": "event-first-aid",
        "name": "First Aid Training",
        "club": "Disaster Search and Rescue Club",
        "registered": 32,
        "capacity": 50
    },
    {
        "id": "event-logistics",
        "name": "Supply Chain and Logistics Seminar",
        "club": "Logistics Club",
        "registered": 55,
        "capacity": 100
    }
];
    const storageKey = "campus-registrations-v1";
    let joined = [];
    function loadRegistrations() {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
            joined = Array.isArray(saved) ? saved : [];
        } catch (error) {
            joined = [];
        }
    }
    function updateDashboard() {
        let total = 0;
        events.forEach(function (event) {
            const count = event.registered + (joined.includes(event.id) ? 1 : 0);
            total += count;
            const card = document.getElementById(event.id);
            if (card) {
                card.querySelector(".participant-count").textContent = count + " / " + event.capacity;
                const button = card.querySelector(".join-event");
                button.textContent = joined.includes(event.id) ? "Cancel Registration" : count >= event.capacity ? "Event Full" : "Join Event";
                button.disabled = count >= event.capacity && !joined.includes(event.id);
                button.classList.toggle("joined", joined.includes(event.id));
            }
            const row = document.querySelector('[data-event="' + event.id + '"]');
            if (row) {
                row.querySelector(".registered").textContent = count;
                row.querySelector(".event-status").textContent = count >= event.capacity ? "Full" : "Open";
            }
            const progress = document.getElementById("progress-" + event.id);
            const label = document.getElementById("label-" + event.id);
            if (progress && label) {
                progress.value = count;
                label.textContent = event.name + " (" + count + "/" + event.capacity + ")";
            }
        });
        const totalEvents = document.getElementById("total-events");
        const totalRegistrations = document.getElementById("total-registrations");
        if (totalEvents) totalEvents.textContent = events.length;
        if (totalRegistrations) totalRegistrations.textContent = total;
    }
    loadRegistrations();
    events.forEach(function (event) {
        const card = document.getElementById(event.id);
        if (!card) return;
        card.querySelector(".join-event").addEventListener("click", function () {
            loadRegistrations();
            if (joined.includes(event.id)) {
                joined = joined.filter(function (id) { return id !== event.id; });
            } else if (event.registered < event.capacity) {
                joined.push(event.id);
            }
            try {
                localStorage.setItem(storageKey, JSON.stringify(joined));
            } catch (error) {
                loadRegistrations();
                alert("Registration could not be saved. Please use a local web server or GitHub Pages.");
            }
            updateDashboard();
        });
    });
    window.addEventListener("storage", function () { loadRegistrations(); updateDashboard(); });
    window.addEventListener("pageshow", function () { loadRegistrations(); updateDashboard(); });
    updateDashboard();
});
