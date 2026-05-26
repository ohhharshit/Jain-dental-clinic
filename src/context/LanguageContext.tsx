"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "hi";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

const TRANSLATIONS: Record<Language, Record<string, any>> = {
  en: {
    // Navbar
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Treatments",
    nav_testimonials: "Reviews",
    nav_results: "Results",
    nav_gallery: "Gallery",
    nav_contact: "Contact Us",
    nav_process: "Our Process",
    nav_team: "Our Team",
    nav_book: "Schedule Appointment",
    nav_follow_us: "Follow us",
    skip_to_main: "Skip to main content",

    // Hero
    hero_title: "Crafting Smiles with Precision and Care",
    hero_subtitle: "Experience painless dental treatments at Meerut's most advanced multi-specialty clinic.",
    hero_cta: "Schedule Appointment",
    hero_call: "Call Us Now",
    hero_badge: "Leading Multi-Specialty Dental Clinic",
    hero_overlay0_title: "Welcome to Precision Dentistry",
    hero_overlay0_subtitle: "V SMILE DENTAL CARE",
    hero_overlay1_title: "Excellence in Every Smile",
    hero_overlay1_subtitle: "Your smile, our priority",
    hero_overlay2_title: "State-of-the-Art Facilities & Expert Care",
    hero_scroll: "Scroll",

    // About
    about_subtitle: "ABOUT V SMILE",
    about_title: "Meerut's Trusted Dental Care Clinic",
    about_p1: "At V Smile Dental Care, we combine advanced digital dentistry with personalized care to deliver lasting, confident smiles. Led by Dr. Yash Singh, our clinic is equipped with state-of-the-art diagnostic and treatment technology.",
    about_p2: "We specialize in painless root canals, premium dental implants, aesthetic clear aligners, and comprehensive pediatric care. Our focus is to make every dental visit as comfortable and stress-free as possible.",
    about_feature_implants: "Advanced Implants",
    about_feature_painless: "Painless Root Canal",
    about_feature_cosmetic: "Smile Makeovers",
    about_feature_comfort: "Patient Comfort First",
    about_reach_us: "Reach Us!",
    about_reach_desc: "You can call for any of your queries related to dental issues.",
    about_emergency: "Call For Emergency",
    about_feature_1: "Complete smile makeovers & cosmetic treatments",
    about_feature_2: "Advanced painless root canal & implant therapies",
    about_feature_3: "Expert team of MDS specialists on board",

    // Stats
    stats_patients: "Happy Patients",
    stats_patients_val: "5000+",
    stats_years: "Years of Excellence",
    stats_years_val: "15+",
    stats_treatments: "Specialist Treatments",
    stats_treatments_val: "10+",
    stats_rating: "Google Rating",

    // Services
    services_subtitle: "OUR TREATMENTS",
    services_title: "Our Services",
    services_desc: "Comprehensive dental care tailored to your needs — from routine checkups to advanced cosmetic procedures.",
    service_cosmetic_title: "Cosmetic Dentistry",
    service_cosmetic_desc: "Enhance your smile with our premium veneers, professional whitening, and comprehensive smile makeovers.",
    service_general_title: "General Dentistry",
    service_general_desc: "Complete oral health preservation including regular checkups, precise cleanings, and advanced cavity treatments.",
    service_implants_title: "Dental Implants",
    service_implants_desc: "Permanent, natural-looking tooth replacements to restore functionality and aesthetic confidence seamlessly.",
    service_pediatric_title: "Pediatric Care",
    service_pediatric_desc: "Specialized, gentle dental care designed to build a foundation of lifelong oral health for your little ones.",
    service_ortho_title: "Orthodontics & Aligners",
    service_ortho_desc: "State-of-the-art clear aligners and traditional braces to achieve perfectly aligned, beautiful smiles.",
    service_emergency_title: "Emergency Care",
    service_emergency_desc: "Prompt, expert intervention for dental emergencies when you need immediate relief and professional treatment.",
    services_cta_btn: "Book a Free Consultation",
    services_learn_more: "Learn More",
    services_rct_title: "Painless Root Canal",
    services_rct_desc: "Laser-assisted, single-sitting root canal treatments with maximum precision and zero pain.",
    services_implants_title: "Dental Implants",
    services_implants_desc: "Permanent and natural-looking tooth replacements with high-grade titanium implants.",
    services_ortho_title: "Orthodontics & Aligners",
    services_ortho_desc: "Modern metal braces, ceramic braces, and invisible clear aligners for perfect alignment.",
    services_cosmetic_title: "Cosmetic Smile Makeover",
    services_cosmetic_desc: "Veneers, laminates, and teeth whitening to design the beautiful smile of your dreams.",
    services_peds_title: "Pediatric Care",
    services_peds_desc: "Gentle and friendly dental treatments specialized for infants, kids, and teens.",
    services_surgery_title: "Oral & Maxillofacial Surgery",
    services_surgery_desc: "Expert wisdom tooth extractions, jaw reconstructions, and surgical treatments.",

    // Doctors
    docs_subtitle: "OUR SPECIALISTS",
    docs_title: "Meet Our Doctors",
    docs_desc: "Our team of MDS specialists brings decades of combined experience across every dental specialty.",
    doc_yash_role: "Dental Surgeon & Cosmetologist",
    doc_yash_desc: "Renowned Dental Surgeon and Cosmetologist leading V Smile Dental Care with over 15 years of experience.",
    doc_prajesh_role: "MDS Oral & Maxillofacial Surgeon",
    doc_prajesh_desc: "Specialist in oral surgery, wisdom tooth extractions, and complex maxillofacial procedures.",
    doc_preeti_role: "MDS Endodontist",
    doc_preeti_desc: "Expert in root canal treatments and endodontic microsurgery with precision techniques.",
    doc_vaibhav_role: "MDS Orthodontist",
    doc_vaibhav_desc: "Specialist in braces, clear aligners, and smile correction for all age groups.",

    // Testimonials
    test_title: "What Our Patients Say",
    test_google_label: "Reviews sourced from Google · V Smile Dental Care, Meerut",

    // Results
    results_subtitle: "TREATMENT RESULTS",
    results_title: "Real Patient Transformations",
    results_desc: "Drag the slider to reveal the transformation. Real results from our patients.",
    results_disclaimer: "* Individual results may vary. Consult our specialists for a personalised treatment plan.",
    results_before: "Before",
    results_after: "After",
    results_case1_title: "Teeth Whitening",
    results_case1_subtitle: "Professional In-Clinic Bleaching",
    results_case2_title: "Cavity Restoration",
    results_case2_subtitle: "Tooth-Colored Composite Filling",

    // Gallery
    gallery_subtitle: "OUR CLINIC",
    gallery_title: "Clinic Gallery",
    gallery_desc: "A visual tour of our state-of-the-art facilities, treatment rooms, and the care environment at V Smile Dental Care, Meerut.",
    gallery_view_all: "View All Photos",
    gallery_show_less: "Show Less",

    // FAQ
    faq_subtitle: "HAVE QUESTIONS?",
    faq_title: "Frequently Asked Questions",
    faq_left_title: "Got Questions About Our Dental Services?",
    faq_left_desc: "Find answers to common questions. Still have questions? Call us!",
    faq_q1: "Is the root canal treatment really painless?",
    faq_a1: "Yes! We use advanced computerized local anesthesia and modern micro-endodontic techniques to ensure that your root canal treatment is completely painless and highly comfortable.",
    faq_q2: "How long does a dental implant procedure take?",
    faq_a2: "Typically, the implant placement takes about 30–60 minutes. After a healing period of 2-3 months for the implant to bond with the bone, the custom permanent crown is placed.",
    faq_q3: "What are the benefits of clear aligners over traditional braces?",
    faq_a3: "Clear aligners are virtually invisible, completely removable for eating and cleaning, and generally much more comfortable with fewer clinic visits required than traditional metal braces.",
    faq_q4: "How often should I visit the dentist for a checkup?",
    faq_a4: "We recommend visiting V Smile Dental Care every 6 months for a routine checkup and professional cleaning to maintain optimal oral hygiene and catch any issues early.",
    faq_q5: "How do I book an appointment with Dr. Yash?",
    faq_a5: "You can easily book an appointment by using the \"Schedule Appointment\" form below, calling us directly, or sending us an email at yashsingh@vsmiledental.co.in.",

    // Contact
    contact_title: "Book Your Appointment for a Better Smile",
    contact_desc: "Through our expert care, we spread confidence and support to patients seeking healthy, beautiful smiles.",
    contact_label_name: "Full Name",
    contact_label_phone: "Phone Number",
    contact_label_service: "Select Service",
    contact_label_date: "Preferred Date",
    contact_label_time: "Preferred Time",
    contact_btn_submit: "Book Appointment via WhatsApp",
    contact_placeholder_name: "Enter your name",
    contact_placeholder_phone: "Enter 10-digit mobile number",
    contact_placeholder_service: "-- Select Service --",
    contact_err_name: "Name must be at least 3 letters.",
    contact_err_phone: "Please enter a valid 10-digit Indian phone number.",
    contact_err_service: "Please select a dental service.",
    contact_err_date: "Please choose a future date (Sundays closed).",
    contact_err_time: "Please choose an appointment time between 10 AM and 8 PM.",
    contact_notes: "Any specific notes or pain point...",
    contact_emergency_label: "This is an emergency (severe pain, swelling, trauma)",
    contact_btn_loading: "Opening WhatsApp… 💬",
    contact_btn_sent: "✅ WhatsApp Opened!",
    contact_toast_title: "WhatsApp Opened!",
    contact_toast_desc: "Your appointment request has been pre-filled. Just hit Send — we'll confirm your slot shortly!",
    contact_toast_sub: "Or call us:",
    contact_mon_sat: "Mon-Sat: 10AM–8PM",

    // Footer
    footer_hours_heading: "Working Hours",
    footer_hours_days: "Monday – Saturday",
    footer_hours_morning: "10:00 AM – 2:00 PM",
    footer_hours_evening: "05:00 PM – 8:00 PM",
    footer_address_heading: "Clinic Address",
    footer_call_heading: "Call Us",
    footer_connect: "Stay Connected With Us",
    footer_connect_sub: "Follow us for dental health tips, special offers, and clinic updates.",
    footer_tagline: "Your Smile, Our Priority",
    footer_about_text: "Meerut's trusted multi-specialty dental clinic. Delivering painless treatments and lasting confident smiles since 2010.",
    footer_quick_links: "Quick Links",
    footer_our_services: "Our Services",
    footer_directions: "Get Directions →",
    footer_call_now: "Call Now →",
    footer_copyright: "© 2026 V Smile Dental Care. All Rights Reserved.",

    // Sticky & FAB
    whatsapp_fab_label: "Chat with us",
    whatsapp_msg: "Hi, I would like to book an appointment at V Smile Dental Care.",
    whatsapp_title: "Chat with us on WhatsApp",
    sticky_call: "Call Now",
    sticky_book: "Book Appointment"
  },
  hi: {
    // Navbar
    nav_home: "मुख्य पृष्ठ",
    nav_about: "हमारे बारे में",
    nav_services: "उपचार",
    nav_testimonials: "समीक्षाएं",
    nav_results: "परिणाम",
    nav_gallery: "गैलरी",
    nav_contact: "संपर्क करें",
    nav_process: "हमारी प्रक्रिया",
    nav_team: "हमारी टीम",
    nav_book: "अपॉइंटमेंट बुक करें",
    nav_follow_us: "हमारा अनुसरण करें",
    skip_to_main: "मुख्य सामग्री पर जाएं",

    // Hero
    hero_title: "सटीकता और देखभाल के साथ मुस्कान सजाना",
    hero_subtitle: "मेरठ के सबसे उन्नत मल्टी-स्पेशियलिटी क्लिनिक में दर्द रहित दंत चिकित्सा का अनुभव करें।",
    hero_cta: "अपॉइंटमेंट बुक करें",
    hero_call: "अभी कॉल करें",
    hero_badge: "अग्रणी मल्टी-स्पेशियलिटी डेंटल क्लिनिक",
    hero_overlay0_title: "सटीक दंत चिकित्सा में आपका स्वागत है",
    hero_overlay0_subtitle: "वी स्माइल डेंटल केयर",
    hero_overlay1_title: "हर मुस्कान में उत्कृष्टता",
    hero_overlay1_subtitle: "आपकी मुस्कान, हमारी प्राथमिकता",
    hero_overlay2_title: "अत्याधुनिक सुविधाएं और विशेषज्ञ देखभाल",
    hero_scroll: "स्क्रॉल",

    // About
    about_subtitle: "वी स्माइल के बारे में",
    about_title: "मेरठ का विश्वसनीय डेंटल केयर क्लिनिक",
    about_p1: "वी स्माइल डेंटल केयर में, हम स्थायी, आत्मविश्वास से भरी मुस्कान देने के लिए व्यक्तिगत देखभाल के साथ उन्नत डिजिटल दंत चिकित्सा को जोड़ते हैं। डॉ. यश सिंह के नेतृत्व में, हमारा क्लिनिक अत्याधुनिक नैदानिक और उपचार तकनीकों से लैस है।",
    about_p2: "हम दर्द रहित रूट कैनाल, प्रीमियम डेंटल इम्प्लांट, कॉस्मेटिक इनविजिबल अलाइनर और व्यापक बच्चों की देखभाल के विशेषज्ञ हैं। हमारा ध्यान दंत चिकित्सा के प्रत्येक दौरे को यथासंभव आरामदायक और तनाव मुक्त बनाना है।",
    about_feature_implants: "उन्नत इम्प्लांट्स",
    about_feature_painless: "दर्द रहित रूट कैनाल",
    about_feature_cosmetic: "स्माइल मेकओवर",
    about_feature_comfort: "मरीज की सुविधा सर्वोपरि",
    about_reach_us: "हमसे संपर्क करें!",
    about_reach_desc: "दांतों से जुड़ी किसी भी समस्या के लिए आप कॉल कर सकते हैं।",
    about_emergency: "आपातकालीन कॉल करें",
    about_feature_1: "कंप्लीट स्माइल मेकओवर और कॉस्मेटिक उपचार",
    about_feature_2: "उन्नत दर्द रहित रूट कैनाल और इम्प्लांट थेरेपी",
    about_feature_3: "विशेषज्ञ MDS डॉक्टरों की टीम उपलब्ध",

    // Stats
    stats_patients: "संतुष्ट मरीज",
    stats_patients_val: "5000+",
    stats_years: "उत्कृष्टता के वर्ष",
    stats_years_val: "15+",
    stats_treatments: "विशेषज्ञ उपचार",
    stats_treatments_val: "10+",
    stats_rating: "गूगल रेटिंग",

    // Services
    services_subtitle: "हमारे उपचार",
    services_title: "हमारी सेवाएं",
    services_desc: "आपकी आवश्यकताओं के अनुरूप व्यापक दंत चिकित्सा देखभाल - नियमित जांच से लेकर उन्नत कॉस्मेटिक प्रक्रियाओं तक।",
    service_cosmetic_title: "कॉस्मेटिक दंत चिकित्सा",
    service_cosmetic_desc: "हमारे प्रीमियम विनियर, व्यावसायिक वाइटनिंग और व्यापक स्माइल मेकओवर के साथ अपनी मुस्कान को निखारें।",
    service_general_title: "सामान्य दंत चिकित्सा",
    service_general_desc: "नियमित जांच, सटीक सफाई और उन्नत कैविटी उपचार सहित पूर्ण मौखिक स्वास्थ्य संरक्षण।",
    service_implants_title: "डेंटल इम्प्लांट्स",
    service_implants_desc: "कार्यक्षमता और सौंदर्य के आत्मविश्वास को सहजता से बहाल करने के लिए स्थायी, प्राकृतिक दिखने वाले दांतों का प्रतिस्थापन।",
    service_pediatric_title: "बच्चों की दंत चिकित्सा",
    service_pediatric_desc: "आपके बच्चों के लिए आजीवन बेहतर मौखिक स्वास्थ्य की नींव बनाने के लिए डिज़ाइन की गई विशेष, कोमल दंत चिकित्सा देखभाल।",
    service_ortho_title: "ऑर्थोडॉन्टिक्स और अलाइनर्स",
    service_ortho_desc: "परफेक्ट अलाइनमेंट के साथ खूबसूरत मुस्कान पाने के लिए अत्याधुनिक क्लियर अलाइनर और पारंपरिक ब्रेसिज़।",
    service_emergency_title: "आपातकालीन देखभाल",
    service_emergency_desc: "जब आपको तत्काल राहत और पेशेवर उपचार की आवश्यकता हो, तो आपातकालीन दंत समस्याओं के लिए त्वरित हस्तक्षेप।",
    services_cta_btn: "मुफ़्त परामर्श बुक करें",
    services_learn_more: "अधिक जानें",
    services_rct_title: "दर्द रहित रूट कैनाल",
    services_rct_desc: "अधिकतम सटीकता और शून्य दर्द के साथ लेज़र-सहायता प्राप्त, सिंगल-सिटिंग रूट कैनाल उपचार।",
    services_implants_title: "डेंटल इम्प्लांट्स",
    services_implants_desc: "उच्च श्रेणी के टाइटेनियम इम्प्लांट के साथ स्थायी और प्राकृतिक दिखने वाले दांतों का प्रतिस्थापन।",
    services_ortho_title: "ऑर्थोडॉन्टिक्स और अलाइनर्स",
    services_ortho_desc: "परफेक्ट अलाइनमेंट के लिए आधुनिक धातु के ब्रेसिज़, सिरेमिक ब्रेसिज़ और अदृश्य क्लियर अलाइनर।",
    services_cosmetic_title: "कॉस्मेटिक स्माइल मेकओवर",
    services_cosmetic_desc: "आपके सपनों की खूबसूरत मुस्कान को डिजाइन करने के लिए विनियर, लैमिनेट्स और टीथ व्हाइटनिंग।",
    services_peds_title: "बच्चों की दंत चिकित्सा",
    services_peds_desc: "शिशुओं, बच्चों और किशोरों के लिए विशेष रूप से सौम्य और अनुकूल दंत उपचार।",
    services_surgery_title: "ओरल और मैक्सिलोफेशियल सर्जरी",
    services_surgery_desc: "विशेषज्ञ ज्ञान दांत निकालना, जबड़े का पुनर्निर्माण और अन्य शल्य चिकित्सा उपचार।",

    // Doctors
    docs_subtitle: "हमारे विशेषज्ञ",
    docs_title: "हमारे डॉक्टरों से मिलें",
    docs_desc: "हमारी MDS विशेषज्ञों की टीम हर दंत विशेषता में दशकों का संयुक्त अनुभव लाती है।",
    doc_yash_role: "डेंटल सर्जन और कॉस्मेटोलॉजिस्ट",
    doc_yash_desc: "15 से अधिक वर्षों के अनुभव के साथ वी स्माइल डेंटल केयर का नेतृत्व करने वाले प्रसिद्ध डेंटल सर्जन और कॉस्मेटोलॉजिस्ट।",
    doc_prajesh_role: "MDS ओरल और मैक्सिलोफेशियल सर्जन",
    doc_prajesh_desc: "ओरल सर्जरी, ज्ञान दांत निकालने और जटिल मैक्सिलोफेशियल प्रक्रियाओं के विशेषज्ञ।",
    doc_preeti_role: "MDS एंडोडॉन्टिस्ट",
    doc_preeti_desc: "सटीक तकनीकों के साथ रूट कैनाल उपचार और एंडोडॉन्टिक माइक्रोसर्जरी के विशेषज्ञ।",
    doc_vaibhav_role: "MDS ऑर्थोडॉन्टिस्ट",
    doc_vaibhav_desc: "सभी आयु समूहों के लिए ब्रेसिज़, क्लियर अलाइनर और मुस्कान सुधार के विशेषज्ञ।",

    // Testimonials
    test_title: "हमारे मरीज क्या कहते हैं",
    test_google_label: "गूगल से प्राप्त समीक्षाएं · वी स्माइल डेंटल केयर, मेरठ",

    // Results
    results_subtitle: "उपचार के परिणाम",
    results_title: "मरीजों में आए वास्तविक बदलाव",
    results_desc: "बदलाव देखने के लिए स्लाइडर को खींचें। हमारे मरीजों के वास्तविक परिणाम।",
    results_disclaimer: "* व्यक्तिगत परिणाम भिन्न हो सकते हैं। एक व्यक्तिगत उपचार योजना के लिए हमारे विशेषज्ञों से परामर्श करें।",
    results_before: "पहले",
    results_after: "बाद में",
    results_case1_title: "दांत चमकाना (टीथ व्हाइटनिंग)",
    results_case1_subtitle: "क्लीनिक में व्यावसायिक ब्लीचिंग",
    results_case2_title: "कैविटी का उपचार",
    results_case2_subtitle: "दांत के रंग की कम्पोजिट फिलिंग",

    // Gallery
    gallery_subtitle: "हमारा क्लिनिक",
    gallery_title: "क्लिनिक गैलरी",
    gallery_desc: "हमारे अत्याधुनिक सुविधाओं, उपचार कक्षों और वी स्माइल डेंटल केयर, मेरठ में देखभाल के वातावरण का एक दृश्य दौरा।",
    gallery_view_all: "सभी तस्वीरें देखें",
    gallery_show_less: "कम दिखाएं",

    // FAQ
    faq_subtitle: "कोई प्रश्न है?",
    faq_title: "अक्सर पूछे जाने वाले प्रश्न",
    faq_left_title: "दंत चिकित्सा सेवाओं के बारे में प्रश्न हैं?",
    faq_left_desc: "सामान्य प्रश्नों के उत्तर खोजें। फिर भी कोई प्रश्न है? हमें कॉल करें!",
    faq_q1: "क्या रूट कैनाल उपचार वास्तव में दर्द रहित है?",
    faq_a1: "हाँ! हम यह सुनिश्चित करने के लिए उन्नत कंप्यूटरीकृत स्थानीय संज्ञाहरण (एनेस्थीसिया) और आधुनिक माइक्रो-एंडोडॉन्टिक तकनीकों का उपयोग करते हैं कि आपका रूट कैनाल उपचार पूरी तरह से दर्द रहित और आरामदायक हो।",
    faq_q2: "डेंटल इम्प्लांट प्रक्रिया में कितना समय लगता है?",
    faq_a2: "आमतौर पर, इम्प्लांट लगाने में लगभग 30-60 मिनट लगते हैं। इम्प्लांट को हड्डी से जुड़ने के लिए 2-3 महीने के ठीक होने की अवधि के बाद, स्थायी मुकुट (क्राउन) लगाया जाता है।",
    faq_q3: "पारंपरिक ब्रेसिज़ की तुलना में क्लियर अलाइनर के क्या लाभ हैं?",
    faq_a3: "क्लियर अलाइनर वस्तुतः अदृश्य होते हैं, खाने और सफाई के लिए पूरी तरह से हटाए जा सकते हैं, और सामान्य रूप से पारंपरिक ब्रेसिज़ की तुलना में बहुत अधिक आरामदायक होते हैं।",
    faq_q4: "चेकअप के लिए मुझे कितनी बार डेंटिस्ट के पास जाना चाहिए?",
    faq_a4: "हम इष्टतम मौखिक स्वच्छता बनाए रखने और किसी भी समस्या का जल्द पता लगाने के लिए नियमित चेकअप और सफाई के लिए हर 6 महीने में वी स्माइल डेंटल केयर जाने की सलाह देते हैं।",
    faq_q5: "मैं डॉ. यश के साथ अपॉइंटमेंट कैसे बुक करूं?",
    faq_a5: "आप नीचे दिए गए फॉर्म का उपयोग करके, हमें सीधे कॉल करके या हमें yashsingh@vsmiledental.co.in पर ईमेल भेजकर आसानी से अपॉइंटमेंट बुक कर सकते हैं।",

    // Contact
    contact_title: "एक बेहतर मुस्कान के लिए अपना अपॉइंटमेंट बुक करें",
    contact_desc: "हमारी विशेषज्ञ देखभाल के माध्यम से, हम स्वस्थ, सुंदर मुस्कान चाहने वाले मरीजों को आत्मविश्वास प्रदान करते हैं।",
    contact_label_name: "पूरा नाम",
    contact_label_phone: "फ़ोन नंबर",
    contact_label_service: "उपचार चुनें",
    contact_label_date: "पसंदीदा तारीख",
    contact_label_time: "पसंदीदा समय",
    contact_btn_submit: "व्हाट्सएप के माध्यम से अपॉइंटमेंट बुक करें",
    contact_placeholder_name: "अपना नाम दर्ज करें",
    contact_placeholder_phone: "10-अंकीय मोबाइल नंबर दर्ज करें",
    contact_placeholder_service: "-- उपचार का चयन करें --",
    contact_err_name: "नाम कम से कम 3 अक्षरों का होना चाहिए।",
    contact_err_phone: "कृपया एक वैध 10-अंकीय भारतीय फ़ोन नंबर दर्ज करें।",
    contact_err_service: "कृपया एक दंत चिकित्सा सेवा चुनें।",
    contact_err_date: "कृपया भविष्य की तारीख चुनें (रविवार को क्लिनिक बंद रहता है)।",
    contact_err_time: "कृपया सुबह 10 बजे से रात 8 बजे के बीच अपॉइंटमेंट का समय चुनें।",
    contact_notes: "कोई विशेष टिप्पणी या परेशानी...",
    contact_emergency_label: "यह एक आपातकालीन स्थिति है (गंभीर दर्द, सूजन, चोट)",
    contact_btn_loading: "व्हाट्सएप खोल रहे हैं… 💬",
    contact_btn_sent: "✅ व्हाट्सएप खुल गया!",
    contact_toast_title: "व्हाट्सएप खुल गया!",
    contact_toast_desc: "आपके अपॉइंटमेंट का विवरण पहले से भरा हुआ है। जमा करने के लिए बस भेजें (Send) पर क्लिक करें!",
    contact_toast_sub: "या हमें कॉल करें:",
    contact_mon_sat: "सोम-शनि: सुबह 10 बजे - रात 8 बजे",

    // Footer
    footer_hours_heading: "कार्य समय",
    footer_hours_days: "सोमवार - शनिवार",
    footer_hours_morning: "सुबह 10:00 - दोपहर 02:00 बजे",
    footer_hours_evening: "शाम 05:00 - रात 08:00 बजे",
    footer_address_heading: "क्लिनिक का पता",
    footer_call_heading: "हमें कॉल करें",
    footer_connect: "हमारे साथ जुड़े रहें",
    footer_connect_sub: "दांतों के स्वास्थ्य के सुझावों, विशेष प्रस्तावों और क्लिनिक अपडेट के लिए हमें फ़ॉलो करें।",
    footer_tagline: "आपकी मुस्कान, हमारी प्राथमिकता",
    footer_about_text: "मेरठ का विश्वसनीय मल्टी-स्पेशियलिटी डेंटल क्लिनिक। 2010 से दर्द रहित उपचार और स्थायी मुस्कान प्रदान कर रहा है।",
    footer_quick_links: "त्वरित लिंक",
    footer_our_services: "हमारी सेवाएं",
    footer_directions: "दिशा-निर्देश प्राप्त करें →",
    footer_call_now: "अभी कॉल करें →",
    footer_copyright: "© 2026 वी स्माइल डेंटल केयर। सर्वाधिकार सुरक्षित।",

    // Sticky & FAB
    whatsapp_fab_label: "हमसे चैट करें",
    whatsapp_msg: "नमस्ते, मैं वी स्माइल डेंटल केयर में अपॉइंटमेंट बुक करना चाहता हूँ।",
    whatsapp_title: "व्हाट्सएप पर हमसे चैट करें",
    sticky_call: "अभी कॉल करें",
    sticky_book: "अपॉइंटमेंट बुक करें"
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language;
    if (saved && (saved === "en" || saved === "hi")) {
      setLanguageState(saved);
    }
    setMounted(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    const currentLang = mounted ? language : "en";
    return TRANSLATIONS[currentLang][key] || TRANSLATIONS["en"][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language: mounted ? language : "en", setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
