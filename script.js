/**
 * LUMEN // STUDIO - PREMIUM GALLERY JS
 * High-performance, premium interactions, and custom modal handling.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================================================
    // 1. GALLERY DATASETS (Minimum 20 images per gallery)
    // =========================================================================
    
    const galleryOneData = [
        { id: 'g1-1', url: 'https://picsum.photos/600/800?random=1', title: 'Monolithic Rise', category: 'ARCHITECTURE', specs: 'Sony A7R V • 24mm • f/4 • ISO 100', photographer: 'Elena Rostova' },
        { id: 'g1-2', url: 'https://picsum.photos/600/450?random=2', title: 'Grid Lock', category: 'MINIMAL', specs: 'Leica M11 • 35mm • f/1.4 • ISO 64', photographer: 'Marcus Vance' },
        { id: 'g1-3', url: 'https://picsum.photos/600/900?random=3', title: 'Brutalist Void', category: 'ARCHITECTURE', specs: 'Sony A7R V • 16-35mm • f/2.8 • ISO 100', photographer: 'Elena Rostova' },
        { id: 'g1-4', url: 'https://picsum.photos/600/600?random=4', title: 'Passing Shadows', category: 'STREET', specs: 'Fujifilm GFX 100S • 50mm • f/2 • ISO 160', photographer: 'Kaito Sato' },
        { id: 'g1-5', url: 'https://picsum.photos/600/750?random=5', title: 'Angles of Glass', category: 'ARCHITECTURE', specs: 'Leica M11 • 28mm • f/5.6 • ISO 100', photographer: 'Marcus Vance' },
        { id: 'g1-6', url: 'https://picsum.photos/600/500?random=6', title: 'Concrete Symmetry', category: 'MINIMAL', specs: 'Sony A7R V • 50mm • f/1.2 • ISO 50', photographer: 'Anya Chen' },
        { id: 'g1-7', url: 'https://picsum.photos/600/950?random=7', title: 'The Iron Spine', category: 'ARCHITECTURE', specs: 'Canon EOS R5 • 70-200mm • f/4 • ISO 200', photographer: 'Lucas Thorne' },
        { id: 'g1-8', url: 'https://picsum.photos/600/400?random=8', title: 'Geometry of Sun', category: 'STREET', specs: 'Fujifilm X-T5 • 23mm • f/1.4 • ISO 400', photographer: 'Kaito Sato' },
        { id: 'g1-9', url: 'https://picsum.photos/600/850?random=9', title: 'Structured Sky', category: 'ARCHITECTURE', specs: 'Sony A7R V • 24mm • f/8 • ISO 100', photographer: 'Elena Rostova' },
        { id: 'g1-10', url: 'https://picsum.photos/600/700?random=10', title: 'Concrete Ribs', category: 'MINIMAL', specs: 'Leica M11 • 50mm • f/2 • ISO 100', photographer: 'Marcus Vance' },
        { id: 'g1-11', url: 'https://picsum.photos/600/650?random=11', title: 'Subway Exit', category: 'STREET', specs: 'Sony A7IV • 35mm • f/1.8 • ISO 800', photographer: 'Anya Chen' },
        { id: 'g1-12', url: 'https://picsum.photos/600/900?random=12', title: 'Divided Horizon', category: 'ARCHITECTURE', specs: 'Canon EOS R5 • 24-70mm • f/2.8 • ISO 100', photographer: 'Lucas Thorne' },
        { id: 'g1-13', url: 'https://picsum.photos/600/550?random=13', title: 'Scale & Shadow', category: 'STREET', specs: 'Fujifilm GFX 100S • 45mm • f/4 • ISO 200', photographer: 'Kaito Sato' },
        { id: 'g1-14', url: 'https://picsum.photos/600/800?random=14', title: 'Brutalist Steps', category: 'MINIMAL', specs: 'Leica M11 • 28mm • f/2.8 • ISO 100', photographer: 'Marcus Vance' },
        { id: 'g1-15', url: 'https://picsum.photos/600/480?random=15', title: 'Overpass Curves', category: 'ARCHITECTURE', specs: 'Sony A7R V • 12-24mm • f/4 • ISO 100', photographer: 'Elena Rostova' },
        { id: 'g1-16', url: 'https://picsum.photos/600/720?random=16', title: 'Stepping Stones', category: 'MINIMAL', specs: 'Sony A7R V • 90mm Macro • f/5.6 • ISO 100', photographer: 'Anya Chen' },
        { id: 'g1-17', url: 'https://picsum.photos/600/930?random=17', title: 'Facade Grid', category: 'ARCHITECTURE', specs: 'Canon EOS R5 • 50mm • f/1.8 • ISO 100', photographer: 'Lucas Thorne' },
        { id: 'g1-18', url: 'https://picsum.photos/600/620?random=18', title: 'Alleyway Light', category: 'STREET', specs: 'Fujifilm X-T5 • 18mm • f/2 • ISO 640', photographer: 'Kaito Sato' },
        { id: 'g1-19', url: 'https://picsum.photos/600/870?random=19', title: 'Vector Flight', category: 'ARCHITECTURE', specs: 'Leica M11 • 35mm • f/8 • ISO 200', photographer: 'Marcus Vance' },
        { id: 'g1-20', url: 'https://picsum.photos/600/530?random=20', title: 'Brutalist Dome', category: 'MINIMAL', specs: 'Sony A7IV • 24mm • f/2.8 • ISO 100', photographer: 'Anya Chen' }
    ];

    const galleryTwoData = [
        { id: 'g2-1', url: 'https://picsum.photos/600/820?random=21', title: 'Ethereal Mist', category: 'LANDSCAPE', specs: 'Fujifilm GFX 100S • 32-64mm • f/11 • ISO 100', photographer: 'Elena Rostova' },
        { id: 'g2-2', url: 'https://picsum.photos/600/440?random=22', title: 'Velvet Petal', category: 'FINE ART', specs: 'Sony A7R V • 90mm Macro • f/2.8 • ISO 100', photographer: 'Anya Chen' },
        { id: 'g2-3', url: 'https://picsum.photos/600/910?random=23', title: 'Desert Contour', category: 'LANDSCAPE', specs: 'Canon EOS R5 • 70-200mm • f/5.6 • ISO 100', photographer: 'Lucas Thorne' },
        { id: 'g2-4', url: 'https://picsum.photos/600/610?random=24', title: 'Silent Forest', category: 'LANDSCAPE', specs: 'Sony A7R V • 50mm • f/2 • ISO 200', photographer: 'Elena Rostova' },
        { id: 'g2-5', url: 'https://picsum.photos/600/740?random=25', title: 'Ripple Waves', category: 'FINE ART', specs: 'Leica M11 • 50mm • f/1.4 • ISO 64', photographer: 'Marcus Vance' },
        { id: 'g2-6', url: 'https://picsum.photos/600/510?random=26', title: 'Misty Pines', category: 'LANDSCAPE', specs: 'Fujifilm GFX 100S • 110mm • f/4 • ISO 100', photographer: 'Kaito Sato' },
        { id: 'g2-7', url: 'https://picsum.photos/600/960?random=27', title: 'Frozen Form', category: 'FINE ART', specs: 'Sony A7R V • 50mm • f/5.6 • ISO 100', photographer: 'Anya Chen' },
        { id: 'g2-8', url: 'https://picsum.photos/600/410?random=28', title: 'Canyon Glow', category: 'LANDSCAPE', specs: 'Canon EOS R5 • 15-35mm • f/4 • ISO 100', photographer: 'Lucas Thorne' },
        { id: 'g2-9', url: 'https://picsum.photos/600/840?random=29', title: 'Eroded Texture', category: 'FINE ART', specs: 'Leica M11 • 35mm • f/2.8 • ISO 100', photographer: 'Marcus Vance' },
        { id: 'g2-10', url: 'https://picsum.photos/600/710?random=30', title: 'Basalt Pillars', category: 'LANDSCAPE', specs: 'Sony A7R V • 24-70mm • f/8 • ISO 100', photographer: 'Elena Rostova' },
        { id: 'g2-11', url: 'https://picsum.photos/600/640?random=31', title: 'Driftwood Spine', category: 'FINE ART', specs: 'Fujifilm X-T5 • 33mm • f/2 • ISO 160', photographer: 'Kaito Sato' },
        { id: 'g2-12', url: 'https://picsum.photos/600/890?random=32', title: 'Feather Detail', category: 'FINE ART', specs: 'Sony A7IV • 100mm Macro • f/5.6 • ISO 200', photographer: 'Anya Chen' },
        { id: 'g2-13', url: 'https://picsum.photos/600/540?random=33', title: 'Sinuous Stream', category: 'LANDSCAPE', specs: 'Canon EOS R5 • 24mm • f/11 • ISO 100', photographer: 'Lucas Thorne' },
        { id: 'g2-14', url: 'https://picsum.photos/600/810?random=34', title: 'Veins of Earth', category: 'FINE ART', specs: 'Leica M11 • 50mm • f/4 • ISO 100', photographer: 'Marcus Vance' },
        { id: 'g2-15', url: 'https://picsum.photos/600/490?random=35', title: 'Alpine Reflection', category: 'LANDSCAPE', specs: 'Sony A7R V • 16-35mm • f/5.6 • ISO 100', photographer: 'Elena Rostova' },
        { id: 'g2-16', url: 'https://picsum.photos/600/730?random=36', title: 'Whispering Dune', category: 'LANDSCAPE', specs: 'Fujifilm GFX 100S • 50mm • f/8 • ISO 100', photographer: 'Kaito Sato' },
        { id: 'g2-17', url: 'https://picsum.photos/600/940?random=37', title: 'Lichen Form', category: 'FINE ART', specs: 'Sony A7R V • 90mm Macro • f/8 • ISO 100', photographer: 'Anya Chen' },
        { id: 'g2-18', url: 'https://picsum.photos/600/630?random=38', title: 'Coastline Curve', category: 'LANDSCAPE', specs: 'Canon EOS R5 • 24-70mm • f/4 • ISO 100', photographer: 'Lucas Thorne' },
        { id: 'g2-19', url: 'https://picsum.photos/600/880?random=39', title: 'Golden Frost', category: 'FINE ART', specs: 'Leica M11 • 50mm • f/2.8 • ISO 200', photographer: 'Marcus Vance' },
        { id: 'g2-20', url: 'https://picsum.photos/600/520?random=40', title: 'Silent Peak', category: 'LANDSCAPE', specs: 'Sony A7IV • 70-200mm • f/4 • ISO 100', photographer: 'Elena Rostova' }
    ];

    // Global gallery objects state
    let activeGallery = null; // Currently viewed gallery dataset in Lightbox
    let currentImageIndex = 0; // Current index of active gallery in Lightbox

    // =========================================================================
    // 2. DOM ELEMENT SELECTORS
    // =========================================================================
    
    // Grids
    const galleryOneGrid = document.getElementById('gallery-one-grid');
    const galleryTwoGrid = document.getElementById('gallery-two-grid');
    
    // Header & Navigation
    const header = document.getElementById('main-header');
    const navLinks = document.getElementById('nav-links');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinkElements = document.querySelectorAll('.nav-link');
    
    // Loading Screen
    const loadingScreen = document.getElementById('loading-screen');
    const loaderBar = document.getElementById('loader-bar');
    const loaderProgressText = document.getElementById('loader-progress-text');
    
    // Custom Cursor
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    
    // Scroll progress bar
    const scrollProgress = document.getElementById('scroll-progress');
    
    // Lightbox Modal Elements
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCategory = document.getElementById('lightbox-category');
    const lightboxIndex = document.getElementById('lightbox-index');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxSpecs = document.getElementById('lightbox-specs');
    const lightboxPhotographer = document.getElementById('lightbox-photographer');
    const lightboxSpinner = document.getElementById('lightbox-spinner');
    
    const lightboxCloseBtn = document.getElementById('lightbox-close');
    const lightboxPrevBtn = document.getElementById('lightbox-prev');
    const lightboxNextBtn = document.getElementById('lightbox-next');
    
    // Contact Form
    const contactForm = document.getElementById('contact-form');
    const formSuccessMessage = document.getElementById('form-success');
    
    // Hero Slides
    const heroSlides = document.querySelectorAll('.hero-slide');
    
    // Back to top button
    const backToTopBtn = document.getElementById('back-to-top-btn');

    // =========================================================================
    // 3. GENERATING GALLERY DOM ELEMENTS
    // =========================================================================
    
    function renderGallery(data, gridElement, galleryId) {
        if (!gridElement) return;
        
        let htmlContent = '';
        
        data.forEach((item, index) => {
            htmlContent += `
                <article class="gallery-card reveal" id="${galleryId}-card-${index}" data-gallery="${galleryId}" data-index="${index}">
                    <div class="gallery-card-img-wrapper image-loading">
                        <img 
                            src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3D%2F%2Fwww.w3.org%2F2000%2Fsvg' viewBox%3D'0 0 600 800'%2F%3E" 
                            data-src="${item.url}" 
                            alt="${item.title} by ${item.photographer}" 
                            class="lazy-img"
                            width="600"
                            height="${item.url.match(/random=\d+/)?.[0]?.split('=')[1] % 2 === 0 ? 600 : 800}"
                        >
                    </div>
                    <div class="gallery-card-overlay">
                        <span class="gallery-card-category">${item.category}</span>
                        <h3 class="gallery-card-title">${item.title}</h3>
                        <div class="gallery-card-specs-row">
                            <span class="gallery-card-specs">${item.specs.split(' • ')[0]}</span>
                            <span class="gallery-card-icon">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                            </span>
                        </div>
                    </div>
                </article>
            `;
        });
        
        gridElement.innerHTML = htmlContent;
    }
    
    // Initial Render of both grids
    renderGallery(galleryOneData, galleryOneGrid, 'gallery-one');
    renderGallery(galleryTwoData, galleryTwoGrid, 'gallery-two');

    // =========================================================================
    // 4. IMAGE PRELOAD & LAZY LOADING
    // =========================================================================
    
    // Set up native/custom lazy loading
    const lazyImages = document.querySelectorAll('.lazy-img');
    
    const lazyLoadImage = (image) => {
        const realSrc = image.getAttribute('data-src');
        if (!realSrc) return;
        
        image.src = realSrc;
        image.removeAttribute('data-src');
        
        image.addEventListener('load', () => {
            const wrapper = image.closest('.gallery-card-img-wrapper');
            if (wrapper) {
                wrapper.classList.remove('image-loading');
            }
            image.classList.add('loaded');
        });
        
        image.addEventListener('error', () => {
            const wrapper = image.closest('.gallery-card-img-wrapper');
            if (wrapper) {
                wrapper.classList.remove('image-loading');
            }
        });
    };
    
    // Use Intersection Observer for lazy loading if supported
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    lazyLoadImage(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '0px 0px 300px 0px' // Load images before they come into view
        });
        
        lazyImages.forEach(image => imageObserver.observe(image));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(image => lazyLoadImage(image));
    }

    // Dynamic Loader Progress Calculator
    const preloadCriticalImages = () => {
        // Gather critical assets: Hero Slide backgrounds + first 4 images of each gallery
        const criticalUrls = [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1920&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop',
            galleryOneData[0].url,
            galleryOneData[1].url,
            galleryTwoData[0].url,
            galleryTwoData[1].url
        ];
        
        let loadedCount = 0;
        const totalCritical = criticalUrls.length;
        
        const updateProgressBar = () => {
            loadedCount++;
            const pct = Math.round((loadedCount / totalCritical) * 100);
            
            if (loaderBar) loaderBar.style.width = `${pct}%`;
            if (loaderProgressText) loaderProgressText.textContent = `${pct}%`;
            
            if (loadedCount >= totalCritical) {
                setTimeout(fadeLoaderOut, 400);
            }
        };
        
        criticalUrls.forEach(url => {
            const img = new Image();
            img.onload = updateProgressBar;
            img.onerror = updateProgressBar;
            img.src = url;
        });
        
        // Backup timeout (resolution fail-safe)
        setTimeout(() => {
            fadeLoaderOut();
        }, 3000);
    };

    const fadeLoaderOut = () => {
        if (loadingScreen && !loadingScreen.classList.contains('fade-out')) {
            loadingScreen.classList.add('fade-out');
            
            // Trigger Hero reveal animation
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                heroContent.classList.add('reveal-active');
            }
            
            // Enable mouse coordinates mapping
            initCustomCursor();
        }
    };
    
    // Initialize image preload
    preloadCriticalImages();

    // =========================================================================
    // 5. CUSTOM PREMIUM CURSOR
    // =========================================================================
    
    let mouseX = 0, mouseY = 0; // Current mouse coords
    let cursorX = 0, cursorY = 0; // Lerped coordinates for outer ring
    let cursorActive = false;
    
    const initCustomCursor = () => {
        // Only trigger custom cursor on desktop pointer devices
        if (window.matchMedia('(pointer: fine)').matches) {
            cursor.style.opacity = '1';
            cursorDot.style.opacity = '1';
            
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                // Keep the dot locked precisely to mouse
                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
            });
            
            // Easing animation loop using linear interpolation (lerp)
            const renderCursor = () => {
                // Lerp formula: current + (target - current) * easeFactor
                cursorX += (mouseX - cursorX) * 0.15;
                cursorY += (mouseY - cursorY) * 0.15;
                
                cursor.style.left = `${cursorX}px`;
                cursor.style.top = `${cursorY}px`;
                
                requestAnimationFrame(renderCursor);
            };
            requestAnimationFrame(renderCursor);
            
            // Hover effect delegation (Highly efficient!)
            document.addEventListener('mouseover', (e) => {
                const target = e.target;
                
                // Matches standard interactive elements
                const isHoverable = target.closest('a, button, input, textarea, select, .gallery-card, .lightbox-close, .lightbox-prev, .lightbox-next, .scroll-down-indicator, .back-to-top');
                
                if (isHoverable) {
                    cursor.classList.add('hovered');
                    cursorDot.classList.add('hovered');
                } else {
                    cursor.classList.remove('hovered');
                    cursorDot.classList.remove('hovered');
                }
            });
            
            // Click visual effect
            document.addEventListener('mousedown', () => {
                cursor.classList.add('active-click');
            });
            
            document.addEventListener('mouseup', () => {
                cursor.classList.remove('active-click');
            });
            
            // Hide custom cursor elements when cursor leaves viewport
            document.addEventListener('mouseleave', () => {
                cursor.style.opacity = '0';
                cursorDot.style.opacity = '0';
            });
            
            document.addEventListener('mouseenter', () => {
                cursor.style.opacity = '1';
                cursorDot.style.opacity = '1';
            });
        }
    };

    // =========================================================================
    // 6. STICKY HEADER & SCROLL PROGRESS
    // =========================================================================
    
    const handleScrollEffects = () => {
        const scrollY = window.scrollY;
        
        // Sticky Header Toggle
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Scroll Progress Bar
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0) {
            const scrollPercentage = (scrollY / docHeight) * 100;
            scrollProgress.style.width = `${scrollPercentage}%`;
        }
    };
    
    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Run on startup to verify correct layout

    // =========================================================================
    // 7. HERO BG SLIDESHOW (Ken Burns Slideshow)
    // =========================================================================
    
    let currentSlideIndex = 0;
    
    const cycleHeroSlides = () => {
        if (heroSlides.length === 0) return;
        
        heroSlides[currentSlideIndex].classList.remove('active');
        
        currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
        
        heroSlides[currentSlideIndex].classList.add('active');
    };
    
    // Cycle background slide every 6 seconds
    setInterval(cycleHeroSlides, 6000);

    // =========================================================================
    // 8. INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
    // =========================================================================
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // Unobserve once revealed to save resources
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px' // animate slightly before card hits bottom margin
        });
        
        // Track sections, section headers, form containers and gallery cards
        const elementsToReveal = document.querySelectorAll('.reveal, .gallery-card');
        elementsToReveal.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        document.querySelectorAll('.reveal, .gallery-card').forEach(el => el.classList.add('reveal-active'));
    }

    // =========================================================================
    // 9. MOBILE NAVIGATION OVERLAY
    // =========================================================================
    
    const toggleMobileMenu = () => {
        const isActive = navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', isActive);
        
        // Lock page scroll when mobile menu is active
        if (isActive) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };
    
    menuToggle.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking nav link
    navLinkElements.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            toggleMobileMenu();
        }
    });

    // =========================================================================
    // 10. SCROLL MONITOR & NAV HIGHLIGHTING
    // =========================================================================
    
    const sections = document.querySelectorAll('section[id], header[id]');
    
    const highlightNavOnScroll = () => {
        const scrollPosition = window.scrollY + 150; // Offset for sticky header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    
    window.addEventListener('scroll', highlightNavOnScroll);

    // =========================================================================
    // 11. FULLSCREEN LIGHTBOX MODAL SYSTEM
    // =========================================================================
    
    const openLightbox = (galleryId, index) => {
        // Determine active dataset
        if (galleryId === 'gallery-one') {
            activeGallery = galleryOneData;
        } else if (galleryId === 'gallery-two') {
            activeGallery = galleryTwoData;
        } else {
            return;
        }
        
        currentImageIndex = parseInt(index);
        
        // Show Lightbox Modal
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock main scroll
        
        loadLightboxImage(currentImageIndex);
    };
    
    const loadLightboxImage = (index) => {
        if (!activeGallery || index < 0 || index >= activeGallery.length) return;
        
        const photo = activeGallery[index];
        
        // Display loading spinner
        lightboxSpinner.classList.add('visible');
        
        // Fade out active image to prepare for transition
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.97)';
        
        // Set new values
        const newImg = new Image();
        newImg.onload = () => {
            lightboxImg.src = photo.url;
            lightboxImg.alt = photo.title;
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
            lightboxSpinner.classList.remove('visible');
        };
        newImg.onerror = () => {
            lightboxSpinner.classList.remove('visible');
        };
        newImg.src = photo.url;
        
        // Details updates
        lightboxCategory.textContent = photo.category;
        lightboxIndex.textContent = `${String(index + 1).padStart(2, '0')} / ${String(activeGallery.length).padStart(2, '0')}`;
        lightboxTitle.textContent = photo.title;
        lightboxSpecs.textContent = photo.specs;
        lightboxPhotographer.textContent = photo.photographer;
    };
    
    const closeLightbox = () => {
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock scroll
        
        // Wipe image content to free GPU memory
        setTimeout(() => {
            lightboxImg.src = '';
        }, 500);
    };
    
    const navigateLightbox = (direction) => {
        if (!activeGallery) return;
        
        if (direction === 'next') {
            currentImageIndex = (currentImageIndex + 1) % activeGallery.length;
        } else if (direction === 'prev') {
            currentImageIndex = (currentImageIndex - 1 + activeGallery.length) % activeGallery.length;
        }
        
        loadLightboxImage(currentImageIndex);
    };
    
    // Lightbox Event Listeners
    
    // Click on Card opens Lightbox (Delegation)
    document.addEventListener('click', (e) => {
        const card = e.target.closest('.gallery-card');
        if (card) {
            const galleryId = card.getAttribute('data-gallery');
            const index = card.getAttribute('data-index');
            openLightbox(galleryId, index);
        }
    });
    
    // Close button click
    lightboxCloseBtn.addEventListener('click', closeLightbox);
    
    // Navigation arrows click
    lightboxPrevBtn.addEventListener('click', () => navigateLightbox('prev'));
    lightboxNextBtn.addEventListener('click', () => navigateLightbox('next'));
    
    // Click outside image on modal background closes lightbox
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.classList.contains('lightbox-content-wrapper') || e.target.classList.contains('lightbox-image-container')) {
            closeLightbox();
        }
    });
    
    // Keybind listeners (ESC, Left, Right Arrow Keys)
    window.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            navigateLightbox('next');
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox('prev');
        }
    });

    // =========================================================================
    // 12. PARALLAX BANNER TRANSLATION
    // =========================================================================
    
    const parallaxBg = document.querySelector('.parallax-bg');
    const parallaxBanner = document.querySelector('.parallax-banner');
    
    const runParallax = () => {
        if (!parallaxBg || !parallaxBanner || window.innerWidth < 768) return;
        
        const bannerRect = parallaxBanner.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        // Only run math if banner is inside current viewport
        if (bannerRect.top < viewportHeight && bannerRect.bottom > 0) {
            const visiblePercent = (bannerRect.bottom / (viewportHeight + bannerRect.height)) * 100;
            // Translate background based on viewport location
            parallaxBg.style.transform = `translateY(${-15 + (visiblePercent * 0.15)}%)`;
        }
    };
    
    window.addEventListener('scroll', runParallax);

    // =========================================================================
    // 13. PREMIUM CONTACT FORM VALIDATION & SUBMISSION
    // =========================================================================
    
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('.form-input');
        
        // Remove error classes on focus/input
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('invalid');
            });
        });
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isFormValid = true;
            
            // Name validation
            const nameInput = document.getElementById('form-name');
            if (nameInput.value.trim() === '') {
                nameInput.classList.add('invalid');
                isFormValid = false;
            }
            
            // Email validation
            const emailInput = document.getElementById('form-email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailInput.classList.add('invalid');
                isFormValid = false;
            }
            
            // Message validation
            const messageInput = document.getElementById('form-message');
            if (messageInput.value.trim() === '') {
                messageInput.classList.add('invalid');
                isFormValid = false;
            }
            
            if (isFormValid) {
                const submitBtn = document.getElementById('form-submit-btn');
                const originalText = submitBtn.querySelector('span').textContent;
                
                // Show sending animation state
                submitBtn.disabled = true;
                submitBtn.querySelector('span').textContent = 'Sending Message...';
                submitBtn.querySelector('.arrow-icon').style.display = 'none';
                
                // Simulate REST post delay
                setTimeout(() => {
                    // Show success banner
                    formSuccessMessage.classList.add('active');
                    
                    // Reset inputs
                    contactForm.reset();
                    inputs.forEach(input => input.classList.remove('invalid'));
                    
                    // Restore button state
                    submitBtn.disabled = false;
                    submitBtn.querySelector('span').textContent = originalText;
                    submitBtn.querySelector('.arrow-icon').style.display = '';
                    
                    // Fade success overlay out after 5 seconds
                    setTimeout(() => {
                        formSuccessMessage.classList.remove('active');
                    }, 5000);
                    
                }, 1800);
            }
        });
    }

    // =========================================================================
    // 14. SMOOTH PAGE NAVIGATION & FOOTER BACK-TO-TOP
    // =========================================================================
    
    // Add smooth scrolling behavior overrides for old browsers
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Ignore blank anchors
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Back to top button visibility toggle
    const toggleBackToTopBtn = () => {
        if (window.scrollY > 800) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    };
    
    window.addEventListener('scroll', toggleBackToTopBtn);

});
