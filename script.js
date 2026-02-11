// Mapbox Access Token - REPLACE WITH YOUR OWN TOKEN
mapboxgl.accessToken = 'pk.eyJ1IjoiaWtydmIxIiwiYSI6ImNta29zd2dyaDBhcW4zY3Bzd3Fyc2l2aTIifQ.SNs0oosPjSf4pZYB1DPCsA';

// =============================================================================
// MAPBOX MAPS INITIALIZATION
// =============================================================================

// Main scrollytelling map
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/dark-v11',
    center: [-117.1611, 32.7157],
    zoom: 10,
    pitch: 45,
    bearing: -17.6
});
// Make the scrollytelling map non-interactive (immutable)
map.scrollZoom.disable();
map.boxZoom.disable();
map.dragRotate.disable();
map.dragPan.disable();
map.doubleClickZoom.disable();
map.keyboard.disable();
map.touchZoomRotate.disable();

// Interactive routing map
const interactiveMap = new mapboxgl.Map({
    container: 'interactive-map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [-117.1611, 32.7157],
    zoom: 13
});

// =============================================================================
// GSAP SCROLLTRIGGER ANIMATIONS
// =============================================================================

gsap.registerPlugin(ScrollTrigger);

// Hero section animations
gsap.to('.hero-content .fade-up', {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.3,
    ease: 'power3.out',
    delay: 0.5
});

// Map zoom and text reveal animation
ScrollTrigger.create({
    trigger: '.map-section',
    start: 'top top',
    end: 'bottom top',
    pin: false,
    onEnter: () => {
        // Zoom into downtown San Diego
        map.flyTo({
            center: [-117.1611, 32.7157],
            zoom: 13.2,
            pitch: 50,
            bearing: -17.6,
            duration: 3000,
            essential: true
        });
        
        // Fade in text overlay after zoom completes
        gsap.to('.map-text', {
            opacity: 1,
            duration: 1.5,
            delay: 3,
            ease: 'power2.out'
        });
    }
});

// Overview section - pill cards stagger animation
gsap.from('.pill-card', {
    scrollTrigger: {
        trigger: '#overview',
        start: 'top 70%',
    },
    opacity: 0,
    y: 60,
    stagger: 0.2,
    duration: 0.8,
    ease: 'power3.out'
});

// Charts section - fade in charts
gsap.from('.chart-wrapper', {
    scrollTrigger: {
        trigger: '#graphs',
        start: 'top 70%',
    },
    opacity: 0,
    y: 40,
    stagger: 0.15,
    duration: 0.7,
    ease: 'power2.out'
});

// Metrics section - scale up animation
gsap.from('.metric-card', {
    scrollTrigger: {
        trigger: '#metrics',
        start: 'top 65%',
    },
    opacity: 0,
    scale: 0.9,
    stagger: 0.12,
    duration: 0.6,
    ease: 'back.out(1.5)'
});

// Cost savings highlight
gsap.from('.cost-savings', {
    scrollTrigger: {
        trigger: '.cost-savings',
        start: 'top 80%',
    },
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    ease: 'power2.out'
});

// Interactive section
gsap.from('.interactive-container', {
    scrollTrigger: {
        trigger: '#interactive',
        start: 'top 70%',
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power2.out'
});

// =============================================================================
// CHART.JS VISUALIZATIONS
// =============================================================================

const chartColors = {
    primary: '#1e3a5f',
    secondary: '#2d8659',
    accent: '#f4c430',
    gray: '#6b7280'
};

// Chart 1: Delivery Time Reduction (Line Chart)
const ctx1 = document.getElementById('chart1').getContext('2d');
new Chart(ctx1, {
    type: 'line',
    data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June'],
        datasets: [{
            label: 'Average Delivery Time (minutes)',
            data: [45, 42, 38, 35, 28, 26],
            borderColor: chartColors.primary,
            backgroundColor: 'rgba(30, 58, 95, 0.1)',
            tension: 0.4,
            fill: true,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: chartColors.primary,
            pointBorderColor: '#fff',
            pointBorderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: chartColors.gray,
                    font: { size: 12 }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: { size: 14 },
                bodyFont: { size: 13 }
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                ticks: {
                    color: chartColors.gray,
                    callback: function(value) {
                        return value + ' min';
                    }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: { color: chartColors.gray },
                grid: {
                    display: false
                }
            }
        }
    }
});

// Chart 2: Cumulative Cost Savings (Bar Chart)
const ctx2 = document.getElementById('chart2').getContext('2d');
new Chart(ctx2, {
    type: 'bar',
    data: {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [{
            label: 'Quarterly Savings ($K)',
            data: [125, 198, 247, 277],
            backgroundColor: [
                chartColors.primary,
                chartColors.secondary,
                chartColors.accent,
                chartColors.gray
            ],
            borderRadius: 8,
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: chartColors.gray,
                    font: { size: 12 }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                callbacks: {
                    label: function(context) {
                        return 'Savings: $' + context.parsed.y + 'K';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    color: chartColors.gray,
                    callback: function(value) {
                        return '$' + value + 'K';
                    }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: { color: chartColors.gray },
                grid: {
                    display: false
                }
            }
        }
    }
});

// Chart 3: Route Efficiency by District (Radar Chart)
const ctx3 = document.getElementById('chart3').getContext('2d');
new Chart(ctx3, {
    type: 'radar',
    data: {
        labels: ['Gaslamp Quarter', 'Marina District', 'East Village', 'Little Italy', 'Cortez Hill'],
        datasets: [{
            label: 'Efficiency Score',
            data: [92, 88, 85, 90, 87],
            borderColor: chartColors.primary,
            backgroundColor: 'rgba(30, 58, 95, 0.2)',
            pointBackgroundColor: chartColors.primary,
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: chartColors.primary,
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: chartColors.gray,
                    font: { size: 12 }
                }
            }
        },
        scales: {
            r: {
                beginAtZero: true,
                max: 100,
                ticks: {
                    color: chartColors.gray,
                    backdropColor: 'transparent',
                    stepSize: 20
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                },
                pointLabels: {
                    color: chartColors.gray,
                    font: { size: 11 }
                }
            }
        }
    }
});

// Chart 4: Fleet Utilization Rate (Doughnut Chart)
const ctx4 = document.getElementById('chart4').getContext('2d');
new Chart(ctx4, {
    type: 'doughnut',
    data: {
        labels: ['Active Routes', 'Available Crews', 'Maintenance'],
        datasets: [{
            data: [75, 20, 5],
            backgroundColor: [
                chartColors.primary,
                chartColors.secondary,
                chartColors.accent
            ],
            borderWidth: 0,
            hoverOffset: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: chartColors.gray,
                    font: { size: 12 },
                    padding: 15,
                    usePointStyle: true
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                callbacks: {
                    label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        return label + ': ' + value + '%';
                    }
                }
            }
        }
    }
});

// =============================================================================
// INTERACTIVE ROUTING SYSTEM
// =============================================================================

let currentRoute = null;
let routeMarkers = [];

// Add coverage area to interactive map
interactiveMap.on('load', () => {
    // Coverage polygon for downtown San Diego
    interactiveMap.addSource('coverage', {
        type: 'geojson',
        data: {
            type: 'Feature',
            properties: {},
            geometry: {
                type: 'Polygon',
                coordinates: [[
                    [-117.180, 32.700],
                    [-117.180, 32.730],
                    [-117.140, 32.730],
                    [-117.140, 32.700],
                    [-117.180, 32.700]
                ]]
            }
        }
    });

    interactiveMap.addLayer({
        id: 'coverage-fill',
        type: 'fill',
        source: 'coverage',
        paint: {
            'fill-color': '#2d8659',
            'fill-opacity': 0.15
        }
    });

    interactiveMap.addLayer({
        id: 'coverage-outline',
        type: 'line',
        source: 'coverage',
        paint: {
            'line-color': '#2d8659',
            'line-width': 2,
            'line-dasharray': [4, 2]
        }
    });
});

// Generate route function
function generateRoute() {
    // Clear existing route and markers
    clearRoute();
    
    // Get selected crews
    const selectedCrews = [];
    document.querySelectorAll('.checkbox-item input[type="checkbox"]:checked').forEach(checkbox => {
        selectedCrews.push(checkbox.value);
    });
    
    if (selectedCrews.length === 0) {
        alert('Please select at least one crew to generate a route.');
        return;
    }
    
    // Get priority level
    const priority = document.getElementById('priority').value;
    
    // Generate random stops based on number of crews and priority
    const numStops = calculateStops(selectedCrews.length, priority);
    const routePoints = generateRoutePoints(numStops);
    
    // Add markers to map
    addRouteMarkers(routePoints);
    
    // Draw route line
    drawRouteLine(routePoints);
    
    // Calculate and display metrics
    const metrics = calculateRouteMetrics(routePoints, priority);
    displayRouteMetrics(metrics);
    
    // Fit map to show entire route
    fitMapToRoute(routePoints);
}

// Clear existing route
function clearRoute() {
    // Remove route layer if exists
    if (interactiveMap.getLayer('route-line')) {
        interactiveMap.removeLayer('route-line');
    }
    if (interactiveMap.getSource('route')) {
        interactiveMap.removeSource('route');
    }
    
    // Remove all markers
    routeMarkers.forEach(marker => marker.remove());
    routeMarkers = [];
}

// Calculate number of stops
function calculateStops(crewCount, priority) {
    const baseStops = crewCount * 3;
    const priorityMultiplier = {
        'express': 0.7,
        'standard': 1,
        'economy': 1.3
    };
    
    return Math.floor(baseStops * priorityMultiplier[priority]) + Math.floor(Math.random() * 3);
}

// Generate random route points in downtown SD
function generateRoutePoints(numStops) {
    const points = [];
    const centerLng = -117.1611;
    const centerLat = 32.7157;
    const spread = 0.015;
    
    for (let i = 0; i < numStops; i++) {
        points.push([
            centerLng + (Math.random() - 0.5) * spread,
            centerLat + (Math.random() - 0.5) * spread
        ]);
    }
    
    return points;
}

// Add markers to map
function addRouteMarkers(points) {
    points.forEach((point, index) => {
        const el = document.createElement('div');
        el.className = 'route-marker';
        el.style.width = '28px';
        el.style.height = '28px';
        el.style.borderRadius = '50%';
        el.style.backgroundColor = index === 0 ? '#2d8659' : (index === points.length - 1 ? '#1e3a5f' : '#f4c430');
        el.style.border = '3px solid white';
        el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
        el.style.display = 'flex';
        el.style.alignItems = 'center';
        el.style.justifyContent = 'center';
        el.style.fontSize = '12px';
        el.style.fontWeight = 'bold';
        el.style.color = 'white';
        el.textContent = index + 1;
        
        const marker = new mapboxgl.Marker(el)
            .setLngLat(point)
            .setPopup(
                new mapboxgl.Popup({ offset: 25 })
                    .setHTML(`
                        <div style="padding: 8px;">
                            <strong>Stop ${index + 1}</strong><br>
                            ${index === 0 ? 'Start Point' : index === points.length - 1 ? 'End Point' : 'Delivery Stop'}
                        </div>
                    `)
            )
            .addTo(interactiveMap);
        
        routeMarkers.push(marker);
    });
}

// Draw route line
function drawRouteLine(points) {
    interactiveMap.addSource('route', {
        type: 'geojson',
        data: {
            type: 'Feature',
            properties: {},
            geometry: {
                type: 'LineString',
                coordinates: points
            }
        }
    });
    
    interactiveMap.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        paint: {
            'line-color': '#1e3a5f',
            'line-width': 4,
            'line-opacity': 0.8
        }
    });
}

// Calculate route metrics
function calculateRouteMetrics(points, priority) {
    const numStops = points.length;
    const baseDistance = numStops * 1.8;
    const distance = (baseDistance + Math.random() * 3).toFixed(1);
    
    const priorityTime = {
        'express': 0.8,
        'standard': 1,
        'economy': 1.2
    };
    
    const baseDuration = numStops * 6;
    const duration = Math.floor(baseDuration * priorityTime[priority] + Math.random() * 10);
    
    const efficiency = Math.floor(85 + Math.random() * 10);
    
    return {
        distance,
        duration,
        stops: numStops,
        efficiency
    };
}

// Display route metrics
function displayRouteMetrics(metrics) {
    document.getElementById('route-info').style.display = 'block';
    document.getElementById('route-distance').textContent = metrics.distance + ' miles';
    document.getElementById('route-duration').textContent = metrics.duration + ' minutes';
    document.getElementById('route-stops').textContent = metrics.stops;
    document.getElementById('route-efficiency').textContent = metrics.efficiency + '%';
}

// Fit map to route
function fitMapToRoute(points) {
    const bounds = points.reduce((bounds, coord) => {
        return bounds.extend(coord);
    }, new mapboxgl.LngLatBounds(points[0], points[0]));
    
    interactiveMap.fitBounds(bounds, {
        padding: { top: 50, bottom: 50, left: 50, right: 50 },
        duration: 1000
    });
}

// =============================================================================
// SMOOTH SCROLL NAVIGATION
// =============================================================================

document.querySelectorAll('nav a, .btn-cta, .btn-secondary').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const headerOffset = 60;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// =============================================================================
// HEADER SCROLL EFFECT
// =============================================================================

let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.08)';
    }
    
    lastScroll = currentScroll;
});

// =============================================================================
// INITIALIZE
// =============================================================================

console.log('San Diego Logistics Platform initialized successfully');
console.log('Remember to replace the Mapbox token with your own at: https://www.mapbox.com/');
