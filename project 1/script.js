/**
 * ARCHITECT — Interactive Scripts & Micro-interactions
 * Custom written for a fluid, elegant user experience.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------
       1. DATA PORTOFOLIO (PROJECT DETAILS)
    ------------------------------------------------------------- */
    const projectsData = {
        'project-canggu': {
            title: 'Villa Minimalis Canggu',
            category: 'Rumah Tinggal',
            location: 'Canggu, Bali',
            area: '320 m²',
            year: '2025',
            concept: 'Menggabungkan arsitektur modern tropis dengan minimalisme fungsional. Villa ini didesain dengan konsep terbuka (open-plan) yang memaksimalkan sirkulasi udara alami dan pencahayaan matahari secara silang, mengurangi ketergantungan pada pendingin ruangan elektrik.',
            materials: 'Beton Ekspos, Kayu Jati Reklamasi, Kaca Low-E, Batu Alam Bali',
            image: 'assets/images/project1-canggu.png'
        },
        'project-sudirman': {
            title: 'Apartemen Monokrom Sudirman',
            category: 'Interior',
            location: 'Sudirman, Jakarta',
            area: '185 m²',
            year: '2024',
            concept: 'Desain interior eksklusif untuk penthouse mewah dengan palet monokromatik. Setiap furnitur dirancang secara kustom dengan material premium untuk memastikan keselarasan bentuk dan efisiensi penyimpanan, memberikan kesan tinggal di galeri seni modern.',
            materials: 'Marmer Statuario, Baja Hitam Matte, Kayu Oak Hitam, Kulit Italia',
            image: 'assets/images/project2-sudirman.png'
        },
        'project-senopati': {
            title: 'Kanto Kantor Beton Senopati',
            category: 'Komersial',
            location: 'Senopati, Jakarta',
            area: '850 m²',
            year: '2024',
            concept: 'Kantor kreatif berkonsep brutalist-green. Menampilkan struktur beton bertulang ekspos yang berani yang disandingkan dengan vegetasi gantung di sepanjang fasad luar untuk menciptakan penyejuk udara pasif dan meningkatkan produktivitas pekerja.',
            materials: 'Raw Concrete, Baja Struktural, Kaca Tempered, Alumunium Hitam',
            image: 'assets/images/project3-senopati.png'
        },
        'project-bandung': {
            title: 'Paviliun Warisan Bandung',
            category: 'Renovasi',
            location: 'Dago, Bandung',
            area: '240 m²',
            year: '2026',
            concept: 'Proyek restorasi bangunan kolonial Belanda yang dipadukan dengan ekstensi paviliun kaca modern. Struktur asli dipertahankan secara utuh sementara paviliun baru berfungsi sebagai ruang keluarga yang menyatu dengan taman belakang hijau.',
            materials: 'Bata Ekspos Kuno, Kaca Berisolasi Ganda, Rangka Baja Ringan, Kayu Ulin',
            image: 'assets/images/project4-bandung.png'
        },
        'project-kemang': {
            title: 'Taman Zen Kemang',
            category: 'Landscape',
            location: 'Kemang, Jakarta',
            area: '120 m²',
            year: '2025',
            concept: 'Landscape halaman belakang rumah tinggal yang ditransformasikan menjadi taman meditasi bergaya Zen modern. Penataan batu alam asimetris, air terjun kecil dengan gemericik air yang menenangkan, serta tanaman bambu untuk meredam kebisingan kota.',
            materials: 'Batu Kali Hitam, Batu Kerikil Putih, Kayu Teak Reklamasi, Beton Cor',
            image: 'assets/images/project5-kemang.png'
        }
    };

    /* -------------------------------------------------------------
       2. PRELOADER & HERO ENTRANCE ANIMATION
    ------------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    const heroElements = document.querySelectorAll('.hero-content .reveal-item');
    
    // Hide preloader after page fully loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }
            
            // Trigger Hero animations
            heroElements.forEach((el, index) => {
                setTimeout(() => {
                    el.classList.add('show');
                }, index * 200);
            });
        }, 800); // 800ms loading time for elegant layout rendering
    });

    // Fallback if window load takes too long
    setTimeout(() => {
        if (preloader && preloader.style.opacity !== '0') {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            heroElements.forEach(el => el.classList.add('show'));
        }
    }, 3000);

    /* -------------------------------------------------------------
       3. NAVIGATION & SCROLL HANDLERS
    ------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // 3a. Scroll Progress Bar
        const scrollPercent = (scrollTop / docHeight) * 100;
        if (scrollProgressBar) {
            scrollProgressBar.style.width = `${scrollPercent}%`;
        }

        // 3b. Navbar Scrolled Background Toggle
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // 3c. Active Nav Link State Based on Viewport scroll position
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Offset for navbar height
            const sectionHeight = section.offsetHeight;
            if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* -------------------------------------------------------------
       4. MOBILE MENU NAVIGATION
    ------------------------------------------------------------- */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close mobile menu when clicking nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    /* -------------------------------------------------------------
       5. REVEAL ANIMATIONS (INTERSECTION OBSERVER)
    ------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // If target is inside the about section, trigger numbers animation
                    if (entry.target.classList.contains('about-text-column')) {
                        triggerCounters();
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('active'));
        triggerCounters();
    }

    /* -------------------------------------------------------------
       6. STATISTICS COUNTER ANIMATION
    ------------------------------------------------------------- */
    let countersActive = false;
    
    function triggerCounters() {
        if (countersActive) return;
        countersActive = true;
        
        const counterNumbers = document.querySelectorAll('.stat-number');
        counterNumbers.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // Animation duration in ms
            const stepTime = Math.abs(Math.floor(duration / target));
            
            let count = 0;
            const timer = setInterval(() => {
                count++;
                counter.textContent = count;
                if (count >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }

    /* -------------------------------------------------------------
       7. PORTFOLIO FILTER SYSTEM
    ------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                // Animate fade out
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95) translateY(20px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        item.classList.remove('filtered-out');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        item.classList.add('filtered-out');
                    }
                }, 400);
            });
        });
    });

    /* -------------------------------------------------------------
       8. PROJECT DETAILS DYNAMIC MODAL (WITH DEEP-LINKING)
    ------------------------------------------------------------- */
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');

    // Function to populate and open modal
    function openProjectModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        modalBody.innerHTML = `
            <span class="modal-project-cat">${data.category}</span>
            <h2 class="modal-project-title">${data.title}</h2>
            
            <div class="modal-gallery">
                <div class="modal-img-wrapper">
                    <img src="${data.image}" alt="${data.title}">
                </div>
            </div>
            
            <div class="modal-details-grid">
                <div class="modal-desc-col">
                    <h4>Konsep Desain</h4>
                    <p class="modal-desc-text">${data.concept}</p>
                </div>
                <div class="modal-specs-col">
                    <h4>Spesifikasi Proyek</h4>
                    <div class="modal-spec-list">
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">Lokasi</span>
                            <span class="modal-spec-value">${data.location}</span>
                        </div>
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">Luas Bangunan</span>
                            <span class="modal-spec-value">${data.area}</span>
                        </div>
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">Tahun Pengerjaan</span>
                            <span class="modal-spec-value">${data.year}</span>
                        </div>
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">Material Utama</span>
                            <span class="modal-spec-value">${data.materials}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
        
        // Push state for back button navigation
        if (window.location.hash !== `#${projectId}`) {
            history.pushState({ modalProject: projectId }, '', `#${projectId}`);
        }
    }

    // Function to close modal
    function closeProjectModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto'; // Enable scrolling
        
        // Clear hash from URL cleanly
        if (window.location.hash) {
            history.pushState('', document.title, window.location.pathname + window.location.search);
        }
    }

    // Attach event listeners to project links
    document.querySelectorAll('.portfolio-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const projectSlug = link.getAttribute('href').substring(1);
            if (projectsData[projectSlug]) {
                e.preventDefault();
                openProjectModal(projectSlug);
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeProjectModal);
    }

    // Close modal clicking outside container
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeProjectModal();
        }
    });

    // Close modal with ESC key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeProjectModal();
        }
    });

    // Handle back button / URL hash changes
    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.modalProject) {
            openProjectModal(e.state.modalProject);
        } else {
            // Close if open
            if (modal.classList.contains('open')) {
                modal.classList.remove('open');
                modal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = 'auto';
            }
        }
    });

    // Open project directly if URL has hashtag on page load
    const initialHash = window.location.hash.substring(1);
    if (initialHash && projectsData[initialHash]) {
        // Delay slightly for window transition
        setTimeout(() => {
            openProjectModal(initialHash);
        }, 1200);
    }

    /* -------------------------------------------------------------
       9. TESTIMONIAL CAROUSEL SLIDER
    ------------------------------------------------------------- */
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const prevTestimonialBtn = document.getElementById('prev-testimonial');
    const nextTestimonialBtn = document.getElementById('next-testimonial');
    let currentSlideIndex = 0;
    let autoPlayInterval;

    function showSlide(index) {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        
        currentSlideIndex = (index + testimonialSlides.length) % testimonialSlides.length;
        testimonialSlides[currentSlideIndex].classList.add('active');
    }

    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(() => {
            showSlide(currentSlideIndex + 1);
        }, 6000); // Transitions slide every 6 seconds
    }

    function stopAutoPlay() {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
    }

    if (prevTestimonialBtn && nextTestimonialBtn && testimonialSlides.length > 0) {
        prevTestimonialBtn.addEventListener('click', () => {
            showSlide(currentSlideIndex - 1);
            startAutoPlay(); // Reset timer on click
        });

        nextTestimonialBtn.addEventListener('click', () => {
            showSlide(currentSlideIndex + 1);
            startAutoPlay(); // Reset timer on click
        });

        // Initialize Carousel
        startAutoPlay();
    }

    /* -------------------------------------------------------------
       10. FAQ ACCORDION (DYNAMIC HEIGHT TRANSITION)
    ------------------------------------------------------------- */
    const accordionQuestions = document.querySelectorAll('.faq-question');

    accordionQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Collapse other open items for cleaner UX
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                question.setAttribute('aria-expanded', 'false');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
                // Set height to scrollHeight for smooth transition
                answer.style.maxHeight = `${answer.scrollHeight}px`;
            }
        });
    });

    /* -------------------------------------------------------------
       11. CONTACT FORM HANDLING & VALIDATION
    ------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnLoader = document.getElementById('btn-loader');
    const formResponse = document.getElementById('form-response');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Disable submit button & show loader
            submitBtn.disabled = true;
            submitBtn.style.pointerEvents = 'none';
            btnLoader.style.display = 'inline-block';
            formResponse.textContent = '';
            formResponse.className = 'form-response';

            // Simulate server submission (API call)
            setTimeout(() => {
                // Success output
                submitBtn.disabled = false;
                submitBtn.style.pointerEvents = 'auto';
                btnLoader.style.display = 'none';
                
                formResponse.className = 'form-response success';
                formResponse.textContent = 'Terima kasih! Pesan Anda telah berhasil dikirim. Tim kami akan menghubungi Anda dalam waktu 1x24 jam.';
                
                // Clear input values
                contactForm.reset();
            }, 1800); // 1.8s simulation delay
        });
    }

    /* -------------------------------------------------------------
       12. PARALLAX EFFECT FOR IMAGES
    ------------------------------------------------------------- */
    const parallaxImages = document.querySelectorAll('.parallax-img');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        
        parallaxImages.forEach(img => {
            const parent = img.parentElement;
            const parentRect = parent.getBoundingClientRect();
            const parentTop = parentRect.top + scrollTop;
            
            // Check if element is currently visible in viewport
            if (parentRect.top < window.innerHeight && parentRect.bottom > 0) {
                // Calculate scroll distance relative to parent
                const relativeScroll = scrollTop - parentTop;
                
                // Shift image up/down slowly (speed factor 0.12)
                const translateY = relativeScroll * 0.12;
                
                // Add minor scale to prevent clipping border edges
                img.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.08)`;
            }
        });
    });

});
