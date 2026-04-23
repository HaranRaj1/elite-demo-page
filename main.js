import clinicData from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    initContent();
    initHeader();
    initFAQ();
    initTestimonials();
    initAppointmentForm();
    
    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Hide Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 1000);
});

function initContent() {
    // Header & Logo
    document.getElementById('site-logo').textContent = clinicData.header.logoName;
    const navLinks = document.getElementById('nav-links');
    clinicData.header.navLinks.forEach(link => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${link.url}">${link.name}</a>`;
        navLinks.appendChild(li);
    });

    // Hero
    document.getElementById('hero-headline').textContent = clinicData.hero.headline;
    document.getElementById('hero-subheadline').textContent = clinicData.hero.subheadline;
    document.getElementById('hero-primary-cta').textContent = clinicData.hero.primaryCTA;
    document.getElementById('hero-img').src = clinicData.hero.doctorImage;

    // About
    document.getElementById('doctor-name').textContent = clinicData.about.name;
    document.getElementById('doctor-qualifications').textContent = clinicData.about.qualifications;
    document.getElementById('doctor-experience').textContent = clinicData.about.experience;
    document.getElementById('doctor-bio').textContent = clinicData.about.bio;
    
    const certsList = document.getElementById('certifications-list');
    clinicData.about.certifications.forEach(cert => {
        const div = document.createElement('div');
        div.className = 'cert-item';
        div.innerHTML = `<i data-lucide="award"></i> <span>${cert}</span>`;
        certsList.appendChild(div);
    });

    // Services
    const servicesGrid = document.getElementById('services-grid');
    clinicData.services.forEach(service => {
        const div = document.createElement('div');
        div.className = 'service-card';
        div.innerHTML = `
            <div class="service-icon"><i data-lucide="${service.icon}"></i></div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        servicesGrid.appendChild(div);
    });

    // Stats
    const statsGrid = document.getElementById('stats-grid');
    clinicData.stats.forEach(stat => {
        const div = document.createElement('div');
        div.className = 'stat-card';
        div.innerHTML = `
            <span class="value">${stat.value}</span>
            <span class="label">${stat.label}</span>
        `;
        statsGrid.appendChild(div);
    });

    // FAQ
    const faqList = document.getElementById('faq-list');
    clinicData.faq.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'faq-item';
        div.innerHTML = `
            <div class="faq-question">
                <span>${item.question}</span>
                <i data-lucide="chevron-down"></i>
            </div>
            <div class="faq-answer">
                <p>${item.answer}</p>
            </div>
        `;
        faqList.appendChild(div);
    });

    // Contact
    document.getElementById('contact-phone').textContent = clinicData.contact.phone;
    document.getElementById('contact-email').textContent = clinicData.contact.email;
    document.getElementById('whatsapp-link').href = `https://wa.me/${clinicData.contact.whatsapp.replace(/\D/g, '')}`;
    document.getElementById('google-map').src = clinicData.contact.mapsEmbed;

    // Footer
    document.getElementById('footer-desc').textContent = clinicData.footer.description;
    document.getElementById('footer-address').textContent = clinicData.contact.address;
    document.getElementById('footer-phone').textContent = clinicData.contact.phone;

    const footerLinks = document.getElementById('footer-links');
    clinicData.header.navLinks.forEach(link => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${link.url}">${link.name}</a>`;
        footerLinks.appendChild(li);
    });

    const footerServices = document.getElementById('footer-services');
    clinicData.services.slice(0, 4).forEach(service => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="#services">${service.title}</a>`;
        footerServices.appendChild(li);
    });

    const socialLinks = document.getElementById('social-links');
    clinicData.footer.socials.forEach(social => {
        const a = document.createElement('a');
        a.href = '#';
        a.innerHTML = `<i data-lucide="${social}"></i>`;
        socialLinks.appendChild(a);
    });
}

function initHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            header.classList.add('glass');
        } else {
            header.classList.remove('scrolled');
            header.classList.remove('glass');
        }
    });
}

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });
}

function initTestimonials() {
    const track = document.getElementById('testimonial-track');
    clinicData.testimonials.forEach(t => {
        const div = document.createElement('div');
        div.className = 'testimonial-card';
        let stars = '';
        for(let i=0; i<t.rating; i++) stars += '<i data-lucide="star" style="width: 16px; fill: currentColor;"></i>';
        div.innerHTML = `
            <div class="stars">${stars}</div>
            <p>"${t.review}"</p>
            <span class="name">${t.name}</span>
        `;
        track.appendChild(div);
    });

    let current = 0;
    setInterval(() => {
        current = (current + 1) % clinicData.testimonials.length;
        track.style.transform = `translateX(-${current * 100}%)`;
    }, 5000);
}

function initAppointmentForm() {
    const form = document.getElementById('appointment-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Booking...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you! Your appointment request has been sent. We will contact you shortly.');
            form.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    });
}
