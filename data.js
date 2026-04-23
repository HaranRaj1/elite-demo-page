const clinicData = {
    header: {
        logoName: "EliteCare Clinic",
        navLinks: [
            { name: "About", url: "#about" },
            { name: "Services", url: "#services" },
            { name: "Why Us", url: "#why-us" },
            { name: "Testimonials", url: "#testimonials" },
            { name: "FAQ", url: "#faq" }
        ],
        ctaText: "Book Now"
    },
    hero: {
        headline: "Trusted Care for Your Health & Family",
        subheadline: "Expert doctors, advanced treatment, and compassionate care. Experience healthcare excellence with a personal touch.",
        primaryCTA: "Book Appointment",
        doctorImage: "./doctor_hero.png"
    },
    about: {
        name: "Dr. Alexander Thorne",
        qualifications: "MBBS, MD (Cardiology)",
        experience: "15+ Years of Experience",
        bio: "Dr. Thorne is a world-renowned cardiologist dedicated to providing the highest quality cardiac care. With a focus on preventative medicine and state-of-the-art treatments, he has helped thousands of patients achieve optimal heart health.",
        certifications: ["Board Certified Cardiologist", "Fellow of the American College of Cardiology", "Top Surgeon Award 2024"]
    },
    services: [
        {
            icon: "heart",
            title: "Cardiology",
            description: "Advanced heart screenings, diagnostics, and personalized treatment plans for all cardiovascular conditions."
        },
        {
            icon: "stethoscope",
            title: "General Checkup",
            description: "Comprehensive health evaluations and preventative care to keep you and your family in peak condition."
        },
        {
            icon: "activity",
            title: "Diabetes Care",
            description: "Expert management of Type 1 and Type 2 diabetes with modern technology and lifestyle coaching."
        },
        {
            icon: "user",
            title: "Skin Care",
            description: "Advanced dermatological treatments for healthy, glowing skin and effective management of skin conditions."
        },
        {
            icon: "alert-circle",
            title: "Emergency Care",
            description: "Rapid response and priority treatment for urgent medical needs, available 24/7."
        }
    ],
    stats: [
        { value: "10,000+", label: "Happy Patients", icon: "smile" },
        { value: "15+", label: "Years Experience", icon: "award" },
        { value: "Modern", label: "Equipment", icon: "cpu" },
        { value: "24/7", label: "Support", icon: "clock" }
    ],
    testimonials: [
        {
            name: "Sarah Johnson",
            rating: 5,
            review: "The level of care at EliteCare is unparalleled. Dr. Thorne took the time to explain everything clearly, and the staff made me feel right at home."
        },
        {
            name: "Michael Chen",
            rating: 5,
            review: "Stunning facility and very professional staff. I've never felt more comfortable in a clinic. Highly recommended for anyone seeking top-tier care."
        },
        {
            name: "Emma Williams",
            rating: 5,
            review: "Efficient, clean, and compassionate. They truly care about their patients. The appointment booking was seamless!"
        }
    ],
    faq: [
        {
            question: "How do I book an appointment?",
            answer: "You can book an appointment through our website's booking form, via WhatsApp, or by visiting our clinic directly."
        },
        {
            question: "What insurance plans do you accept?",
            answer: "We accept most major insurance providers. Please contact our front desk to verify your specific plan."
        },
        {
            question: "Is emergency care available 24/7?",
            answer: "Yes, our emergency care department is equipped to handle urgent medical situations at any time of the day or night."
        },
        {
            question: "Do you offer online consultations?",
            answer: "Yes, we offer telehealth services for follow-up appointments and general consultations. Contact us to schedule one."
        }
    ],
    contact: {
        address: "123 Luxury Medical Way, Suite 500, Wellness City",
        phone: "+1 (555) 000-1234",
        email: "contact@elitecareclinic.com",
        whatsapp: "+15550001234",
        mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093747!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa0!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1713850000000!5m2!1sen!2sus"
    },
    footer: {
        description: "Leading the way in medical excellence and compassionate patient care. Your health is our priority.",
        socials: ["facebook", "twitter", "instagram", "linkedin"]
    }
};

export default clinicData;
