// Enhanced image data with 25 images and fixed URLs
const images = [
    {
        id: 1,
        title: "Mountain Landscape",
        description: "Majestic snow-capped mountains under the clear blue sky.",
        tags: ["nature", "landscape", "mountains"],
        category: "nature",
        date: "2023-05-12",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop"
    },
    {
        id: 2,
        title: "Modern Architecture",
        description: "Contemporary building design with glass and steel elements.",
        tags: ["architecture", "modern", "design"],
        category: "architecture",
        date: "2023-08-22",
        imageUrl: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?w=400&h=250&fit=crop"
    },
    {
        id: 3,
        title: "Futuristic Tech",
        description: "Advanced technology concept with holographic interfaces.",
        tags: ["technology", "future", "innovation"],
        category: "technology",
        date: "2023-02-15",
        imageUrl: "https://images.unsplash.com/photo-1677442135722-5fbf8c86eaea?w=400&h=250&fit=crop"
    },
    {
        id: 4,
        title: "City Skyline",
        description: "Urban cityscape at dusk with towering skyscrapers.",
        tags: ["architecture", "urban", "city"],
        category: "architecture",
        date: "2023-07-04",
        imageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=250&fit=crop"
    },
    {
        id: 5,
        title: "Ocean Waves",
        description: "Powerful waves crashing against rocky cliffs at sunset.",
        tags: ["nature", "water", "ocean"],
        category: "nature",
        date: "2023-01-30",
        imageUrl: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=400&h=250&fit=crop"
    },
    {
        id: 6,
        title: "Digital Network",
        description: "Abstract representation of digital connections and data flow.",
        tags: ["technology", "abstract", "digital"],
        category: "technology",
        date: "2023-09-18",
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop"
    },
    {
        id: 7,
        title: "Desert Adventure",
        description: "Vast desert landscape with sand dunes and clear skies.",
        tags: ["travel", "nature", "desert"],
        category: "travel",
        date: "2023-04-05",
        imageUrl: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=250&fit=crop"
    },
    {
        id: 8,
        title: "Colorful Abstraction",
        description: "Vibrant abstract painting with fluid shapes and colors.",
        tags: ["abstract", "art", "colorful"],
        category: "abstract",
        date: "2023-03-22",
        imageUrl: "https://images.unsplash.com/photo-1535598745646-f609941cec1d?w=400&h=250&fit=crop"
    },
    {
        id: 9,
        title: "Ancient Temple",
        description: "Historic temple architecture with intricate carvings.",
        tags: ["architecture", "travel", "history"],
        category: "architecture",
        date: "2023-06-11",
        imageUrl: "https://images.unsplash.com/photo-1588413823420-9a4c3d8d0c0d?w=400&h=250&fit=crop"
    },
    {
        id: 10,
        title: "Forest Path",
        description: "Sunlit forest trail surrounded by tall trees and greenery.",
        tags: ["nature", "forest", "trees"],
        category: "nature",
        date: "2023-10-03",
        imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&h=250&fit=crop"
    },
    {
        id: 11,
        title: "Circuit Board",
        description: "Close-up of an electronic circuit board with components.",
        tags: ["technology", "electronics", "hardware"],
        category: "technology",
        date: "2023-11-15",
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop"
    },
    {
        id: 12,
        title: "Geometric Patterns",
        description: "Abstract composition with geometric shapes and patterns.",
        tags: ["abstract", "design", "patterns"],
        category: "abstract",
        date: "2023-12-01",
        imageUrl: "https://images.unsplash.com/photo-1554773228-1f38662139db?w=400&h=250&fit=crop"
    },
    {
        id: 13,
        title: "Northern Lights",
        description: "Aurora borealis dancing in the night sky.",
        tags: ["nature", "night", "aurora"],
        category: "nature",
        date: "2023-02-28",
        imageUrl: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=400&h=250&fit=crop"
    },
    {
        id: 14,
        title: "Futuristic City",
        description: "Concept art of a futuristic urban environment.",
        tags: ["architecture", "future", "city"],
        category: "architecture",
        date: "2023-09-05",
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop"
    },
    {
        id: 15,
        title: "AI Brain",
        description: "Conceptual representation of artificial intelligence.",
        tags: ["technology", "ai", "future"],
        category: "technology",
        date: "2023-03-15",
        imageUrl: "https://images.unsplash.com/photo-1677442135133-33d364e7d1d6?w=400&h=250&fit=crop"
    },
    {
        id: 16,
        title: "Beach Paradise",
        description: "Tropical beach with crystal clear water and palm trees.",
        tags: ["travel", "beach", "tropical"],
        category: "travel",
        date: "2023-07-22",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=250&fit=crop"
    },
    {
        id: 17,
        title: "Abstract Fluid",
        description: "Colorful fluid dynamics in abstract form.",
        tags: ["abstract", "art", "fluid"],
        category: "abstract",
        date: "2023-04-18",
        imageUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&h=250&fit=crop"
    },
    {
        id: 18,
        title: "Mountain Cabin",
        description: "Cozy cabin nestled in the mountains.",
        tags: ["nature", "mountains", "cabin"],
        category: "nature",
        date: "2023-01-15",
        imageUrl: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=400&h=250&fit=crop"
    },
    {
        id: 19,
        title: "Smart Home",
        description: "Modern smart home with integrated technology.",
        tags: ["technology", "home", "automation"],
        category: "technology",
        date: "2023-10-25",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=250&fit=crop"
    },
    {
        id: 20,
        title: "Historic Castle",
        description: "Ancient castle standing on a hilltop.",
        tags: ["architecture", "history", "castle"],
        category: "architecture",
        date: "2023-05-30",
        imageUrl: "https://images.unsplash.com/photo-1564053489984-317bbd824340?w=400&h=250&fit=crop"
    },
    {
        id: 21,
        title: "Abstract Geometry",
        description: "Minimalist geometric shapes and patterns.",
        tags: ["abstract", "design", "minimal"],
        category: "abstract",
        date: "2023-08-12",
        imageUrl: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&h=250&fit=crop"
    },
    {
        id: 22,
        title: "Mountain Lake",
        description: "Serene lake surrounded by mountains.",
        tags: ["nature", "lake", "mountains"],
        category: "nature",
        date: "2023-06-25",
        imageUrl: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?w=400&h=250&fit=crop"
    },
    {
        id: 23,
        title: "Robotics",
        description: "Advanced robotic arm in a factory setting.",
        tags: ["technology", "robotics", "industry"],
        category: "technology",
        date: "2023-11-05",
        imageUrl: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400&h=250&fit=crop"
    },
    {
        id: 24,
        title: "Japanese Temple",
        description: "Traditional Japanese temple in a serene garden.",
        tags: ["architecture", "japan", "temple"],
        category: "architecture",
        date: "2023-03-08",
        imageUrl: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=250&fit=crop"
    },
    {
        id: 25,
        title: "Color Splash",
        description: "Abstract explosion of vibrant colors.",
        tags: ["abstract", "color", "explosion"],
        category: "abstract",
        date: "2023-12-15",
        imageUrl: "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=400&h=250&fit=crop"
    }
];

// Render gallery images
function renderGallery(items) {
    const gallery = document.getElementById('image-gallery');
    gallery.innerHTML = '';
    
    if (items.length === 0) {
        gallery.innerHTML = '<div class="no-results">No images found matching your criteria</div>';
        return;
    }
    
    items.forEach(image => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.category = image.category;
        item.dataset.tags = image.tags.join(' ');
        
        item.innerHTML = `
            <div class="gallery-img-container">
                <img src="${image.imageUrl}" alt="${image.title}" class="gallery-img">
                <span class="category-badge">${image.category}</span>
            </div>
            <div class="image-info">
                <div>
                    <h3 class="image-title">${image.title}</h3>
                    <p class="image-desc">${image.description}</p>
                </div>
                <div class="image-tags">
                    ${image.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        
        gallery.appendChild(item);
    });
    
    // Update counter
    document.getElementById('image-counter').textContent = 
        `Showing ${items.length} of ${images.length} images`;
}

// Filter images based on category and search term
function filterImages() {
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    let filtered = images;
    
    // Apply category filter
    if (activeFilter !== 'all') {
        filtered = filtered.filter(image => image.category === activeFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(image => 
            image.title.toLowerCase().includes(searchTerm) ||
            image.description.toLowerCase().includes(searchTerm) ||
            image.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
    }
    
    // Apply sorting
    const sortValue = document.getElementById('sort-select').value;
    switch(sortValue) {
        case 'date-new':
            filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case 'date-old':
            filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
            break;
        case 'category':
            filtered.sort((a, b) => a.category.localeCompare(b.category));
            break;
        default:
            // Default sorting (by ID)
            filtered.sort((a, b) => a.id - b.id);
    }
    
    renderGallery(filtered);
}

// Initialize event listeners
function initEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            // Apply filters
            filterImages();
        });
    });
    
    // Search input
    document.getElementById('search-input').addEventListener('input', filterImages);
    
    // Search button
    document.getElementById('search-btn').addEventListener('click', filterImages);
    
    // Sort select
    document.getElementById('sort-select').addEventListener('change', filterImages);
}

// Initialize the gallery
function initGallery() {
    renderGallery(images);
    initEventListeners();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initGallery);