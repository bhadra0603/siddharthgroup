/**
 * Siddharth Group Construction Website - Main Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Project Data for Dynamic Modals
    const projectsData = {
        'siddharth-elite': {
            title: 'Siddharth Elite',
            location: 'Vavol, Gandhinagar',
            tag: 'Ongoing',
            image: 'images/project-bungalows.png',
            desc: 'Siddharth Elite is our signature luxury residential development in Vavol, Gandhinagar. Designed for the discerning few, it offers ultra-spacious 3 & 4 BHK duplex bungalows and premium apartments. Featuring grand high-ceiling architecture, private lawns, and a private clubhouse, Elite sets a new benchmark for upscale living.',
            brochure: 'pdf/siddharth_elite_brochure.pdf',
            features: [
                'Private Front Lawn & Driveway',
                'Premium Wooden and Stone Facades',
                'Vastu Compliant Floor Plans',
                'Premium Vitrified Tile Flooring',
                'Decorative Main Entrance Gate',
                'Internal RCC Roads with Streetlights'
            ]
        },
        'siddharth-skyline': {
            title: 'Siddharth Skyline',
            location: 'Vavol, Gandhinagar',
            tag: 'Completed',
            image: 'images/project-skyz.png',
            desc: 'Siddharth Skyline represents the future of urban living in Vavol. Rising high above the Gandhinagar landscape, Skyline offers premium 3 BHK residences featuring floor-to-ceiling glass windows, massive balconies, and smart automation systems. Experience high-altitude living with modern terrace gardens.',
            brochure: 'pdf/siddharth_skyline_brochure.pdf',
            features: [
                'Smart Home Automation Ready',
                'Modern Clubhouse & Party Lawn',
                'EV Charging Stations in Basement',
                'Glass Elevator Concept',
                'Jogging Track & Yoga Studio',
                'State-of-the-Art Fitness Center'
            ]
        },
        'siddharth-heights': {
            title: 'Siddharth Heights',
            location: 'Vavol, Gandhinagar',
            tag: 'Completed',
            image: 'images/project-haven.png',
            desc: 'Siddharth Heights is a completed, RERA-approved residential project featuring beautifully designed 2 & 3 BHK flats. Crafted for comfortable family living, Heights combines maximum space efficiency with standard amenities like children play zones, landscaped gardens, and a community hall.',
            brochure: 'pdf/siddharth_heights_brochure.pdf',
            features: [
                'RERA Registered Architecture',
                'Earthquake Resistant RCC Frame',
                'Premium Sanitary Ware Fittings',
                'Dedicated Car Parking Allocations',
                'Central Community Hall',
                '24/7 Security Gatehouse'
            ]
        },
        'siddharth-vaikunth': {
            title: 'Siddharth Vaikunth',
            location: 'Vavol, Gandhinagar',
            tag: 'Upcoming',
            image: 'images/project-vaikunth.png',
            desc: 'Siddharth Vaikunth is our upcoming ultra-luxury residential community in Vavol, Gandhinagar. Designed to define ultimate luxury, Vaikunth will feature grand 5 BHK independent villas with private swimming pools, individual elevators, smart automated features, and sprawling landscaped gardens.',
            brochure: 'pdf/siddharth_vaikunth_brochure.pdf',
            features: [
                '5 BHK Grand Ultra-Spacious Layouts',
                'Private Swimming Pool & Deck',
                'Home Elevator inside each Villa',
                '100% Vastu Compliant Design',
                'Spacious Private Rooftop Terrace',
                'Multi-Car Underground Garage'
            ]
        }
    };

    /* ==========================================================================
       Header Scroll Effect
       ========================================================================== */
    const header = document.querySelector('.header');
    
    const checkScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check in case page starts scrolled

    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    const navOverlay = document.getElementById('navOverlay');
    const mobileClose = document.getElementById('mobileClose');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('active');
        navOverlay.classList.toggle('active');
        
        // Disable page scroll when menu is active
        if (mobileNav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    if (hamburger && mobileNav && navOverlay && mobileClose) {
        hamburger.addEventListener('click', toggleMenu);
        mobileClose.addEventListener('click', toggleMenu);
        navOverlay.addEventListener('click', toggleMenu);
        
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                // If it is an internal anchor link or after click close it
                toggleMenu();
            });
        });
    }

    /* ==========================================================================
       Theme Toggle (Dark / Light Theme)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('themeToggle');
    
    // Check local storage for preference, fallback to dark theme (obsidian is default)
    const storedTheme = localStorage.getItem('theme');
    
    if (storedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            
            // Save selection
            if (document.body.classList.contains('light-theme')) {
                localStorage.setItem('theme', 'light');
            } else {
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    /* ==========================================================================
       Scroll Reveal Animations
       ========================================================================== */
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const triggerBottom = (window.innerHeight / 5) * 4.5;
        
        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            
            if (revealTop < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger immediately to catch above-fold elements

    /* ==========================================================================
       Project Portfolio Category Filtering
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Remove active class from all buttons
                filterButtons.forEach(button => button.classList.remove('active'));
                
                // Add active class to current button
                btn.classList.add('active');
                
                const filterValue = btn.getAttribute('data-filter');
                
                projectCards.forEach(card => {
                    const projectCategory = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || filterValue === projectCategory) {
                        card.classList.remove('hidden');
                        // Optional: trigger reveal animation on items when re-displayed
                        setTimeout(() => {
                            card.classList.add('active');
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

    /* ==========================================================================
       Interactive Modals (Project details)
       ========================================================================== */
    const detailModal = document.getElementById('detailModal');
    const closeDetailModalBtn = document.getElementById('closeDetailModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalLocation = document.getElementById('modalLocation');
    const modalTag = document.getElementById('modalTag');
    const modalDescText = document.getElementById('modalDescText');
    const modalFeaturesList = document.getElementById('modalFeaturesList');
    
    const openProjectModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data || !detailModal) return;
        
        // Populate modal data
        if (modalImage) modalImage.src = data.image;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalLocation) modalLocation.textContent = data.location;
        if (modalTag) {
            modalTag.textContent = data.tag;
            modalTag.className = 'project-tag'; // reset
            // add additional color logic if necessary
        }
        if (modalDescText) modalDescText.textContent = data.desc;
        
        // Populate features list
        if (modalFeaturesList) {
            modalFeaturesList.innerHTML = '';
            data.features.forEach(feat => {
                const li = document.createElement('li');
                li.textContent = feat;
                modalFeaturesList.appendChild(li);
            });
        }
        
        // Populate brochure link
        const modalBrochureLink = document.getElementById('modalBrochureLink');
        if (modalBrochureLink) {
            modalBrochureLink.href = data.brochure || '#';
            if (data.brochure) {
                modalBrochureLink.style.display = 'inline-flex';
            } else {
                modalBrochureLink.style.display = 'none';
            }
        }
        
        // Open the modal
        detailModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // block page scroll
    };

    const closeProjectModal = () => {
        if (!detailModal) return;
        detailModal.classList.remove('active');
        document.body.style.overflow = ''; // restore scroll
    };

    // Attach click events to project details triggers
    const detailTriggers = document.querySelectorAll('[data-project-trigger]');
    detailTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = trigger.getAttribute('data-project-trigger');
            openProjectModal(projectId);
        });
    });

    if (closeDetailModalBtn) {
        closeDetailModalBtn.addEventListener('click', closeProjectModal);
    }
    
    // Close modal on outer clicks
    if (detailModal) {
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) {
                closeProjectModal();
            }
        });
    }

    /* ==========================================================================
       Contact Form Validation & Toast Feedback
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const successToast = document.getElementById('successToast');
    
    const validateField = (inputElement) => {
        const parent = inputElement.parentElement;
        let isValid = true;
        
        if (!inputElement.value.trim()) {
            isValid = false;
        } else if (inputElement.type === 'email') {
            // Basic email regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(inputElement.value.trim());
        } else if (inputElement.type === 'tel') {
            // Basic phone regex (at least 10 digits)
            const phoneRegex = /^[0-9+\s-]{10,15}$/;
            isValid = phoneRegex.test(inputElement.value.replace(/\s+/g, ''));
        }
        
        if (isValid) {
            parent.classList.remove('invalid');
        } else {
            parent.classList.add('invalid');
        }
        
        return isValid;
    };

    if (contactForm) {
        const inputs = contactForm.querySelectorAll('.form-input, .form-textarea');
        
        // Add live verification on blur
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                validateField(input);
            });
            input.addEventListener('input', () => {
                if (input.parentElement.classList.contains('invalid')) {
                    validateField(input);
                }
            });
        });
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;
            
            inputs.forEach(input => {
                const isFieldValid = validateField(input);
                if (!isFieldValid) {
                    isFormValid = false;
                }
            });
            
            if (isFormValid) {
                // Save Inquiry to LocalStorage Database as fallback / cache
                const newInquiry = {
                    id: 'inq_' + Date.now(),
                    name: document.getElementById('contactName').value.trim(),
                    email: document.getElementById('contactEmail').value.trim(),
                    phone: document.getElementById('contactPhone').value.trim(),
                    project: document.getElementById('contactProject').value,
                    message: document.getElementById('contactMessage').value.trim(),
                    date: new Date().toLocaleString('en-IN')
                };
                
                const inquiries = JSON.parse(localStorage.getItem('siddharth_inquiries')) || [];
                inquiries.unshift(newInquiry); // Add to the top
                localStorage.setItem('siddharth_inquiries', JSON.stringify(inquiries));

                // Sync with Google Sheets if Web App URL is configured
                const appsScriptUrl = localStorage.getItem('siddharth_apps_script_url');
                if (appsScriptUrl) {
                    fetch(appsScriptUrl, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(newInquiry)
                    }).catch(err => console.error('Failed syncing to Google Sheets database:', err));
                }

                showSuccessToast();
                contactForm.reset();
            }
        });
    }
    
    const showSuccessToast = () => {
        if (!successToast) return;
        
        successToast.classList.add('show');
        
        // Hide toast after 4.5 seconds
        setTimeout(() => {
            successToast.classList.remove('show');
        }, 4500);
    };

    /* ==========================================================================
       Testimonials Slide Carousel
       ========================================================================== */
    const testTrack = document.getElementById('testTrack');
    const prevBtn = document.getElementById('testPrevBtn');
    const nextBtn = document.getElementById('testNextBtn');
    const slides = document.querySelectorAll('.testimonial-slide');
    
    if (testTrack && prevBtn && nextBtn && slides.length > 0) {
        let currentIndex = 0;
        
        const updateSliderPosition = () => {
            testTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
        };
        
        nextBtn.addEventListener('click', () => {
            if (currentIndex < slides.length - 1) {
                currentIndex++;
            } else {
                currentIndex = 0; // Wrap around
            }
            updateSliderPosition();
        });
        
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = slides.length - 1; // Wrap around
            }
            updateSliderPosition();
        });
        
        // Optional: Auto play carousel every 6 seconds
        let autoPlayTimer = setInterval(() => {
            nextBtn.click();
        }, 6000);
        
        // Reset timer on manual click
        const resetAutoPlay = () => {
            clearInterval(autoPlayTimer);
            autoPlayTimer = setInterval(() => {
                nextBtn.click();
            }, 6000);
        };
        
        prevBtn.addEventListener('click', resetAutoPlay);
        nextBtn.addEventListener('click', resetAutoPlay);
    }

    /* ==========================================================================
       Admin Dashboard Controller
       ========================================================================== */
    const adminDashboard = document.getElementById('adminDashboard');
    if (adminDashboard) {
        const lockScreen = document.getElementById('lockScreen');
        const passcodeForm = document.getElementById('passcodeForm');
        const passcodeError = document.getElementById('passcodeError');
        const passcodeField = document.getElementById('passcodeField');
        const adminLogOutBtn = document.getElementById('adminLogOutBtn');
        
        // Passcode Lock Mechanism
        const correctPasscode = 'Siddharth2026';
        
        const checkLoginStatus = () => {
            const isLoggedIn = sessionStorage.getItem('admin_logged_in');
            if (isLoggedIn === 'true') {
                lockScreen.style.display = 'none';
                renderDashboard();
            } else {
                lockScreen.style.display = 'flex';
            }
        };
        
        if (passcodeForm) {
            passcodeForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const entered = passcodeField.value;
                if (entered === correctPasscode) {
                    sessionStorage.setItem('admin_logged_in', 'true');
                    lockScreen.style.display = 'none';
                    passcodeError.style.display = 'none';
                    passcodeField.value = '';
                    renderDashboard();
                } else {
                    passcodeError.style.display = 'block';
                    passcodeField.classList.add('shake');
                    setTimeout(() => passcodeField.classList.remove('shake'), 500);
                }
            });
        }
        
        if (adminLogOutBtn) {
            adminLogOutBtn.addEventListener('click', () => {
                sessionStorage.removeItem('admin_logged_in');
                checkLoginStatus();
            });
        }
        
        // Dashboard Render Logic
        const tbody = document.getElementById('inquiriesTableBody');
        const totalCountEl = document.getElementById('adminTotalCount');
        const eliteCountEl = document.getElementById('adminEliteCount');
        const skylineCountEl = document.getElementById('adminSkylineCount');
        const heightsCountEl = document.getElementById('adminHeightsCount');
        const vaikunthCountEl = document.getElementById('adminVaikunthCount');
        
        // Setup Integration Panel elements
        const appsScriptUrlField = document.getElementById('appsScriptUrlField');
        const saveDbUrlBtn = document.getElementById('saveDbUrlBtn');
        const viewInstructionsBtn = document.getElementById('viewInstructionsBtn');
        const setupGuideBox = document.getElementById('setupGuideBox');
        const scriptCodeTextarea = document.getElementById('scriptCodeTextarea');

        const appsScriptCode = `function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  var inquiries = [];
  
  if (data.length > 1) {
    var headers = data[0];
    for (var i = 1; i < data.length; i++) {
      var row = data[i];
      var inquiry = {};
      for (var j = 0; j < headers.length; j++) {
        inquiry[headers[j]] = row[j];
      }
      inquiries.push(inquiry);
    }
  }
  
  // Sort descending by ID / newest first
  inquiries.sort(function(a, b) {
    return b.id.localeCompare(a.id);
  });
  
  return ContentService.createTextOutput(JSON.stringify(inquiries))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader('Access-Control-Allow-Origin', '*');
}

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var params = JSON.parse(e.postData.contents);
  
  // Create headers if new sheet
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id', 'name', 'email', 'phone', 'project', 'message', 'date']);
  }
  
  if (params.action === 'clear') {
    sheet.clear();
    sheet.appendRow(['id', 'name', 'email', 'phone', 'project', 'message', 'date']);
    return ContentService.createTextOutput(JSON.stringify({status: 'success'}))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*');
  }
  
  if (params.action === 'delete') {
    var idToDelete = params.id;
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (data[i][0] === idToDelete) {
        sheet.deleteRow(i + 1);
        break;
      }
    }
    return ContentService.createTextOutput(JSON.stringify({status: 'success'}))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*');
  }
  
  // Save entry
  sheet.appendRow([
    params.id,
    params.name,
    params.email,
    params.phone,
    params.project,
    params.message,
    params.date
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({status: 'success'}))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader('Access-Control-Allow-Origin', '*');
}

function doOptions(e) {
  return ContentService.createTextOutput("")
    .setHeader('Access-Control-Allow-Origin', '*')
    .setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
    .setHeader('Access-Control-Allow-Headers', 'Content-Type');
}`;

        const dbSetupPanel = document.getElementById('dbSetupPanel');
        const toggleDbSettingsBtn = document.getElementById('toggleDbSettingsBtn');

        const updatePanelVisibility = () => {
            const hasUrl = localStorage.getItem('siddharth_apps_script_url');
            if (dbSetupPanel) {
                dbSetupPanel.style.display = hasUrl ? 'none' : 'block';
            }
        };

        // Initialize visibility
        updatePanelVisibility();

        if (toggleDbSettingsBtn && dbSetupPanel) {
            toggleDbSettingsBtn.addEventListener('click', () => {
                const isHidden = dbSetupPanel.style.display === 'none';
                dbSetupPanel.style.display = isHidden ? 'block' : 'none';
            });
        }

        if (scriptCodeTextarea) {
            scriptCodeTextarea.value = appsScriptCode;
        }

        if (appsScriptUrlField) {
            appsScriptUrlField.value = localStorage.getItem('siddharth_apps_script_url') || '';
        }

        if (viewInstructionsBtn && setupGuideBox) {
            viewInstructionsBtn.addEventListener('click', () => {
                const isHidden = setupGuideBox.style.display === 'none';
                setupGuideBox.style.display = isHidden ? 'block' : 'none';
                viewInstructionsBtn.textContent = isHidden ? 'Hide Setup Guide' : 'View Setup Guide';
            });
        }

        if (saveDbUrlBtn && appsScriptUrlField) {
            saveDbUrlBtn.addEventListener('click', () => {
                const urlVal = appsScriptUrlField.value.trim();
                if (urlVal === '') {
                    localStorage.removeItem('siddharth_apps_script_url');
                    alert('Google Sheets database sync disabled. Switched back to LocalStorage (device-only).');
                } else {
                    localStorage.setItem('siddharth_apps_script_url', urlVal);
                    alert('Google Sheets database URL saved successfully! Syncing active.');
                }
                updatePanelVisibility();
                renderDashboard();
            });
        }

        const fetchInquiries = async () => {
            const url = localStorage.getItem('siddharth_apps_script_url');
            if (url) {
                try {
                    const res = await fetch(url);
                    const data = await res.json();
                    localStorage.setItem('siddharth_inquiries', JSON.stringify(data)); // cache locally
                    return data;
                } catch (err) {
                    console.error('Failed to fetch remote database rows, loading local cache:', err);
                    return JSON.parse(localStorage.getItem('siddharth_inquiries')) || [];
                }
            }
            return JSON.parse(localStorage.getItem('siddharth_inquiries')) || [];
        };

        const renderDashboard = async () => {
            const url = localStorage.getItem('siddharth_apps_script_url');
            if (tbody && url) {
                tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color: var(--accent-gold); padding: 2.5rem;"><span class="spinner">⏳</span> Synchronizing with Google Sheets...</td></tr>`;
            }
            
            const inquiries = await fetchInquiries();
            
            // Calculate stats
            if (totalCountEl) totalCountEl.textContent = inquiries.length;
            if (eliteCountEl) eliteCountEl.textContent = inquiries.filter(i => i.project === 'elite').length;
            if (skylineCountEl) skylineCountEl.textContent = inquiries.filter(i => i.project === 'skyline').length;
            if (heightsCountEl) heightsCountEl.textContent = inquiries.filter(i => i.project === 'heights').length;
            if (vaikunthCountEl) vaikunthCountEl.textContent = inquiries.filter(i => i.project === 'vaikunth').length;
            
            // Render table rows
            if (tbody) {
                tbody.innerHTML = '';
                if (inquiries.length === 0) {
                    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color: var(--text-muted); padding: 2.5rem;">No inquiries found. Submit the contact form or click "Load Demo Data" below.</td></tr>`;
                    return;
                }
                
                inquiries.forEach((inq) => {
                    const tr = document.createElement('tr');
                    
                    // Aligned Badge Type
                    let badgeClass = 'badge-general';
                    let projectLabel = 'General';
                    if (inq.project === 'elite') { badgeClass = 'badge-elite'; projectLabel = 'Elite'; }
                    else if (inq.project === 'skyline') { badgeClass = 'badge-skyline'; projectLabel = 'Skyline'; }
                    else if (inq.project === 'heights') { badgeClass = 'badge-heights'; projectLabel = 'Heights'; }
                    else if (inq.project === 'vaikunth') { badgeClass = 'badge-vaikunth'; projectLabel = 'Vaikunth'; }
                    
                    tr.innerHTML = `
                        <td style="font-size:0.8rem; color:var(--text-muted);">${inq.date || 'N/A'}</td>
                        <td style="font-weight:600;">${escapeHtml(inq.name)}</td>
                        <td><a href="mailto:${inq.email}" class="admin-link">${escapeHtml(inq.email)}</a></td>
                        <td><a href="tel:${inq.phone}" class="admin-link">${escapeHtml(inq.phone)}</a></td>
                        <td><span class="admin-badge ${badgeClass}">${projectLabel}</span></td>
                        <td class="msg-column">
                            <div class="msg-preview" onclick="this.classList.toggle('expanded')">${escapeHtml(inq.message)}</div>
                        </td>
                        <td>
                            <button class="admin-delete-row-btn" data-id="${inq.id}" aria-label="Delete inquiry">&times;</button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });
                
                // Add Delete Row Listeners
                tbody.querySelectorAll('.admin-delete-row-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const id = btn.getAttribute('data-id');
                        deleteInquiry(id);
                    });
                });
            }
        };
        
        const escapeHtml = (text) => {
            if (text === undefined || text === null) return '';
            const div = document.createElement('div');
            div.innerText = text;
            return div.innerHTML;
        };
        
        const deleteInquiry = (id) => {
            const url = localStorage.getItem('siddharth_apps_script_url');
            if (url) {
                fetch(url, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'delete', id: id })
                }).then(() => {
                    let inquiries = JSON.parse(localStorage.getItem('siddharth_inquiries')) || [];
                    inquiries = inquiries.filter(i => i.id !== id);
                    localStorage.setItem('siddharth_inquiries', JSON.stringify(inquiries));
                    renderDashboard();
                }).catch(err => console.error("Sheets delete failed:", err));
            } else {
                let inquiries = JSON.parse(localStorage.getItem('siddharth_inquiries')) || [];
                inquiries = inquiries.filter(i => i.id !== id);
                localStorage.setItem('siddharth_inquiries', JSON.stringify(inquiries));
                renderDashboard();
            }
        };
        
        // Export to Excel sheet using SheetJS library
        const exportExcelBtn = document.getElementById('exportExcelBtn');
        if (exportExcelBtn) {
            exportExcelBtn.addEventListener('click', () => {
                const inquiries = JSON.parse(localStorage.getItem('siddharth_inquiries')) || [];
                if (inquiries.length === 0) {
                    alert('No inquiries to export!');
                    return;
                }
                
                const sheetData = inquiries.map(i => ({
                    'Date Submitted': i.date || 'N/A',
                    'Name': i.name,
                    'Email': i.email,
                    'Phone': i.phone,
                    'Project Interest': i.project === 'elite' ? 'Siddharth Elite' : (i.project === 'skyline' ? 'Siddharth Skyline' : (i.project === 'heights' ? 'Siddharth Heights' : (i.project === 'vaikunth' ? 'Siddharth Vaikunth' : 'General'))),
                    'Message': i.message
                }));
                
                try {
                    const worksheet = XLSX.utils.json_to_sheet(sheetData);
                    
                    const max_len = sheetData.reduce((acc, row) => {
                        Object.keys(row).forEach((key, colIndex) => {
                            const val = row[key] ? row[key].toString().length : 0;
                            acc[colIndex] = Math.max(acc[colIndex] || 10, val, key.length);
                        });
                        return acc;
                    }, []);
                    worksheet['!cols'] = max_len.map(w => ({ w: w + 2 }));

                    const workbook = XLSX.utils.book_new();
                    XLSX.utils.book_append_sheet(workbook, worksheet, "Property Inquiries");
                    XLSX.writeFile(workbook, "Siddharth_Group_Inquiries.xlsx");
                } catch (error) {
                    console.error("SheetJS export failed:", error);
                    alert("Excel Export failed. Please check internet connection or console logs.");
                }
            });
        }
        
        // Load Demo Data
        const loadDemoDataBtn = document.getElementById('loadDemoDataBtn');
        if (loadDemoDataBtn) {
            loadDemoDataBtn.addEventListener('click', () => {
                const demoInquiries = [
                    {
                        id: 'inq_demo1',
                        name: 'Hardik Patel',
                        email: 'hardik.patel@gmail.com',
                        phone: '+91 94280 12345',
                        project: 'elite',
                        message: 'I am interested in booking a 4 BHK Duplex villa in Siddharth Elite Vavol. Please send me pricing sheets, current construct status, and the flexible schedule payment structure.',
                        date: new Date(Date.now() - 3600000 * 2).toLocaleString('en-IN')
                    },
                    {
                        id: 'inq_demo2',
                        name: 'Priyanka Shah',
                        email: 'priya_shah90@yahoo.com',
                        phone: '+91 98982 76543',
                        project: 'skyline',
                        message: 'Looking for a premium 3 BHK Sky-villa in Siddharth Skyline. I noticed the project status is now completed. Is it ready for possession immediately? Also need details on bank loan tie-ups.',
                        date: new Date(Date.now() - 3600000 * 5).toLocaleString('en-IN')
                    },
                    {
                        id: 'inq_demo3',
                        name: 'Vikram Vyas',
                        email: 'vikram.vyas@reliance.com',
                        phone: '+91 79123 45678',
                        project: 'heights',
                        message: 'We are interested in a completed 2 BHK apartment in Siddharth Heights. Can we schedule a site visit this coming Saturday afternoon?',
                        date: new Date(Date.now() - 3600000 * 24).toLocaleString('en-IN')
                    },
                    {
                        id: 'inq_demo4',
                        name: 'Mehul Mehta',
                        email: 'mehul@mehtaconsulting.co.in',
                        phone: '+91 99090 98765',
                        project: 'general',
                        message: 'Interested in commercial spaces or retail shops in future developments in Vavol, Gandhinagar. Do you have upcoming business complex plans?',
                        date: new Date(Date.now() - 3600000 * 48).toLocaleString('en-IN')
                    },
                    {
                        id: 'inq_demo5',
                        name: 'Rajesh Patel',
                        email: 'rajesh.patel@outlook.com',
                        phone: '+91 95123 98765',
                        project: 'vaikunth',
                        message: 'I am interested in booking an upcoming 5 BHK luxury villa in Siddharth Vaikunth Vavol. Please send me floor plans, booking brochure, and updates about launch timeline.',
                        date: new Date(Date.now() - 3600000 * 12).toLocaleString('en-IN')
                    }
                ];
                
                let current = JSON.parse(localStorage.getItem('siddharth_inquiries')) || [];
                current = [...demoInquiries, ...current];
                localStorage.setItem('siddharth_inquiries', JSON.stringify(current));
                
                // If remote database URL is present, sync each demo row
                const url = localStorage.getItem('siddharth_apps_script_url');
                if (url) {
                    demoInquiries.forEach(inq => {
                        fetch(url, {
                            method: 'POST',
                            mode: 'no-cors',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(inq)
                        }).catch(err => console.error("Sheets demo sync error:", err));
                    });
                }
                renderDashboard();
            });
        }
        
        // Clear All Data
        const clearAllDataBtn = document.getElementById('clearAllDataBtn');
        if (clearAllDataBtn) {
            clearAllDataBtn.addEventListener('click', () => {
                if (confirm('Are you absolutely sure you want to clear the entire inquiry database? This action cannot be undone.')) {
                    const url = localStorage.getItem('siddharth_apps_script_url');
                    if (url) {
                        fetch(url, {
                            method: 'POST',
                            mode: 'no-cors',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ action: 'clear' })
                        }).then(() => {
                            localStorage.removeItem('siddharth_inquiries');
                            renderDashboard();
                        }).catch(err => console.error("Sheets clear failed:", err));
                    } else {
                        localStorage.removeItem('siddharth_inquiries');
                        renderDashboard();
                    }
                }
            });
        }
        
        // Run Status check initially
        checkLoginStatus();
    }
});
