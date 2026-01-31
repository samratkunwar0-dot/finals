
// Step 1: Get DOM elements
let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom.querySelector('.carousel .list');
let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
let timeDom = document.querySelector('.carousel .time');

// Step 2: Append the first thumbnail to the end initially (to align with the main slider)
thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);

let timeRunning = 3000; // Animation duration (must match CSS)
let timeAutoNext = 7000; // Auto-scroll delay

let runTimeOut;
let runNextAuto = setTimeout(() => {
    nextDom.click();
}, timeAutoNext);

nextDom.onclick = function(){
    showSlider('next');    
}

prevDom.onclick = function(){
    showSlider('prev');    
}

function showSlider(type){
    let  SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
    let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.carousel .thumbnail .item');
    
    if(type === 'next'){
        // Move first item to the end
        SliderDom.appendChild(SliderItemsDom[0]);
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');
    }else{
        // Move last item to the beginning
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');
    }

    // Reset the "next" or "prev" class after animation finishes so we can trigger it again
    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    // Reset Auto Slide timer
    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
        nextDom.click();
    }, timeAutoNext);
}
// --- AWARENESS CARD SLIDER LOGIC ---
// Separated to handle the "Stop Global Warming" section
const cardList = document.getElementById('cardList');
const nextBtnAwareness = document.getElementById('next-btn');
const prevBtnAwareness = document.getElementById('prev-btn');

if (nextBtnAwareness && prevBtnAwareness) {
    nextBtnAwareness.onclick = function() {
        // Move 320px (card width + gap) to the right
        cardList.scrollBy({ left: 320, behavior: 'smooth' });
    };

    prevBtnAwareness.onclick = function() {
        // Move 320px to the left
        cardList.scrollBy({ left: -320, behavior: 'smooth' });
    };
}

// Drag to Scroll Feature (Lun Dev Style)
let isDown = false;
let startX;
let scrollLeft;

cardList.addEventListener('mousedown', (e) => {
    isDown = true;
    cardList.style.cursor = 'grabbing';
    startX = e.pageX - cardList.offsetLeft;
    scrollLeft = cardList.scrollLeft;
});

cardList.addEventListener('mouseleave', () => {
    isDown = false;
    cardList.style.cursor = 'grab';
});

cardList.addEventListener('mouseup', () => {
    isDown = false;
    cardList.style.cursor = 'grab';
});

cardList.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - cardList.offsetLeft;
    const walk = (x - startX) * 2; 
    cardList.scrollLeft = scrollLeft - walk;
});
//GOOGLE MAPS AND PINPOINT LOGIC 
let map;
let marker;

//Custom Night Mode Style 
const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#263c3f" }] },
  { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#6b9a76" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9ca5b3" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#746855" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#515c6d" }] },
  { featureType: "water", elementType: "labels.text.stroke", stylers: [{ color: "#17263c" }] }
];

async function initMap() {
  //Import Maps Library
  const { Map } = await google.maps.importLibrary("maps");

  // Initialize Map focused on Kathmandu
  map = new Map(document.getElementById("map"), {
    center: { lat: 27.7172, lng: 85.3240 },
    zoom: 12,
    styles: darkMapStyle,
    mapTypeControl: false,
    streetViewControl: false
  });

  //Add Click Listener to the map
  map.addListener("click", (e) => {
    //Drop the pin
    placeMarker(e.latLng);
    
    //Fetch/Simulate Data for that location
    fetchData(e.latLng.lat(), e.latLng.lng());
  });
}

function placeMarker(latLng) {
  //If marker exists move it If not create it
  if (marker) {
    marker.setPosition(latLng);
  } else {
    marker = new google.maps.Marker({
      position: latLng,
      map: map,
      animation: google.maps.Animation.DROP
    });
  }
  map.panTo(latLng); //Smoothly scroll map to the pin
}

//API sucided so random DATA!
function fetchData(lat, lng) {
    //Updating UI
    const coordsEl = document.getElementById("coords-display");
    const loadingEl = document.getElementById("loading-state");
    const dataEl = document.getElementById("data-display");

    coordsEl.innerText = `Analyzing: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    loadingEl.style.display = "block";
    dataEl.style.opacity = "0.3"; // Dim the old data

    //simulate network delay
    setTimeout(() => {
        
    //realastic but plastic data ..
        
        const isKathmandu = (lat > 27.65 && lat < 27.75 && lng > 85.25 && lng < 85.40);
        
        let aqi, temp, color;

        if (isKathmandu) {
            //City Data (Polluted)
            aqi = rdm(130, 190); 
            temp = rdm(18, 24);
            pm25 = rdm(60, 100);
            pm10 = rdm(80, 120);
            o3 = rdm(40, 70);
            status = "Unhealthy";
            color = "#e74c3c"; //Red
        } else {
             //Mountain Data (Clean)
            aqi = rdm(20, 60);
            temp = rdm(5, 15);
            pm25 = rdm(5, 20);
            pm10 = rdm(10, 30);
            o3 = rdm(10, 30);
            status = "Good";
            color = "#2ecc71"; 
        }

        //Dashboard Update
        loadingEl.style.display = "none";
        dataEl.style.opacity = "1";

        //AQI
        const aqiValEl = document.getElementById("aqi-value");
        aqiValEl.innerText = aqi;
        aqiValEl.style.color = color;
        
        const aqiStatusEl = document.getElementById("aqi-status");
        aqiStatusEl.innerText = status;
        aqiStatusEl.style.backgroundColor = color;
        aqiStatusEl.style.color = isKathmandu ? "white" : "#000";

        //Temp
        document.getElementById("temp-value").innerText = temp + "°C";
        const tempBar = document.getElementById("temp-bar");
        tempBar.style.width = (temp * 3) + "%"; 
        tempBar.style.backgroundColor = temp < 15 ? "#3498db" : "#f39c12"; 
    }, 1200);
}

//Helper for random numbers
function rdm(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}



// Start everything
initMap();