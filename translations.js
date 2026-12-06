/* ==========================================================================
   MISSION FIT INDIA — TRANSLATIONS (English, Hindi, Marathi)
   --------------------------------------------------------------------------
   How to edit website text:
   - Every piece of text on the website has a key (for example: "hero_heading").
   - To change text in English, edit the value inside TRANSLATIONS.en.
   - To change text in Hindi, edit the value inside TRANSLATIONS.hi.
   - To change text in Marathi, edit the value inside TRANSLATIONS.mr.
   ========================================================================== */

const TRANSLATIONS = {
  /* ========================================================================
     1. ENGLISH (Default Language)
     ======================================================================== */
  en: {
    // Brand & Navigation
    brand_name: "Mission Fit India",
    brand_assoc: "Body Fuel Station",
    nav_home: "Home",
    nav_about: "About Us",
    nav_services: "Our Services",
    nav_nutrition: "Nutrition & Fitness",
    nav_benefits: "Health Benefits",
    nav_contact: "Contact Us",
    nav_cta: "Book Consultation",

    // Hero Section
    hero_tagline: "Be Fit & Help Others To Be Fit",
    hero_heading: "Transform Your Health. Transform Your Life.",
    hero_subtext:
      "Your journey towards a healthier, stronger and happier life starts here. Get personalized fitness and nutrition guidance with Mission Fit India.",
    hero_cta_primary: "Start Your Fitness Journey",
    hero_cta_secondary: "Explore Our Services",
    hero_quote: "\"We Provide You Food Which Changes Your Life.\"",
    hero_stat_nutrition: "Nutrition",
    hero_stat_exercise: "Exercise",
    hero_stat_fitness: "Fitness",

    // About Us Section
    about_eyebrow: "About Mission Fit India & Body Fuel Station",
    about_heading: "Building Healthier Lives Through Everyday Nutrition & Discipline",
    about_intro:
      "Mission Fit India is a fitness and wellness consultancy associated with Body Fuel Station. Together, we guide individuals and families toward practical, sustainable daily health habits without extreme crash diets.",
    about_quote:
      "\"Be Fit & Help Others To Be Fit — We Provide You Food Which Changes Your Life.\"",
    about_bfs_title: "About Body Fuel Station",
    about_bfs_desc:
      "Body Fuel Station is our nutrition-focused partner. Grounded in the belief that everyday food is the foundation of vitality, it brings simple meal awareness and supportive daily nutrition habits to individuals and families.",
    about_mission_title: "Our Mission",
    about_mission_desc:
      "Our mission is to replace confusion with clear, personal guidance on food and daily movement so you can stay fit, feel energetic, and inspire the people around you to live healthier.",
    about_vision_title: "Our Vision",
    about_vision_desc:
      "Our vision is a healthier community where every household understands the 80% Nutrition + 20% Exercise = 100% Fitness balance and builds lifelong wellness habits.",
    about_balance_title: "Why Nutrition & Exercise Work Together",
    about_balance_p1:
      "Importance of Nutrition: Every cell, muscle fiber, and daily energy cycle depends on what you eat. Exercise strengthens your body, but it cannot compensate for unbalanced everyday meals. That is why 80% of lasting fitness comes from smart nutrition.",
    about_balance_p2:
      "Importance of Exercise: Regular movement tailored to your age and comfort keeps your heart active, protects joints, builds stamina, and lifts your mood. Pairing 20% consistent activity with 80% balanced nutrition unlocks 100% fitness.",
    about_balance_link: "Explore Our 80/20 Philosophy",
    about_team_title: "Connect With Our Wellness Consultants",
    about_team_sub:
      "Speak directly with our team for practical, one-on-one nutrition and healthy lifestyle guidance.",
    consultant_role: "Fitness & Nutrition Consultant",
    consultant_dhiraj_bio:
      "Available for personalized nutrition guidance, weight management support, and daily lifestyle planning.",
    consultant_himanshu_bio:
      "Available for one-on-one wellness consultations, fitness awareness, and sustainable routine guidance.",
    consultant_book: "Book Consultation",

    // Our Services Section
    services_eyebrow: "Our Services",
    services_heading: "Personalized Fitness & Nutrition Guidance",
    services_subtext:
      "Practical guidance focused on everyday food choices and active habits across every stage of life.",
    service_action: "Inquire Now",

    srv_1_title: "Weight Loss Guidance",
    srv_1_desc:
      "Balanced meal habits and realistic activity routines to help you manage weight sustainably without starving.",
    srv_2_title: "Weight Gain Guidance",
    srv_2_desc:
      "Nutrient-dense food planning and healthy eating schedules to support steady, wholesome weight gain.",
    srv_3_title: "Muscle Gain Guidance",
    srv_3_desc:
      "Protein-focused nutrition guidance and strength-supportive daily habits for lean muscle development.",
    srv_4_title: "Nutrition Guidance",
    srv_4_desc:
      "Everyday balanced food education built around the 80% Nutrition + 20% Exercise philosophy.",
    srv_5_title: "Healthy Skin & Glowing Skin",
    srv_5_desc:
      "Hydration and antioxidant-rich food habits that nourish skin clarity and natural radiance from within.",
    srv_6_title: "Child Growth & Development",
    srv_6_desc:
      "Wholesome daily nutrition guidance to support active growth, focus, and healthy habits in growing children.",
    srv_7_title: "Healthy Ageing",
    srv_7_desc:
      "Age-friendly nutrition and gentle daily movement habits to stay active, mobile, and independent.",
    srv_8_title: "Digestive Health",
    srv_8_desc:
      "Fiber-rich whole foods, hydration, and mindful eating habits that support comfortable daily digestion.",
    srv_9_title: "Energy & Vitality",
    srv_9_desc:
      "Smart meal timing and balanced breakfasts designed to support steady alertness throughout the day.",
    srv_10_title: "Stronger Bones & Joints",
    srv_10_desc:
      "Calcium-, protein-, and movement-focused guidance to support posture and everyday joint comfort.",
    srv_11_title: "Better Immune Support",
    srv_11_desc:
      "Vitamin-rich seasonal foods, adequate water, and restorative sleep habits to support daily resilience.",
    srv_12_title: "General Wellness",
    srv_12_desc:
      "Complete lifestyle guidance covering nutrition, hydration, sleep, and daily consistency for the whole family.",

    // 80/20 Fitness Philosophy Section
    phil_eyebrow: "Our Fitness Philosophy",
    phil_heading: "80% Nutrition + 20% Exercise = 100% Fitness",
    phil_subtext:
      "Lasting wellness starts in your daily meals and is strengthened through consistent movement.",
    phil_ring_label: "Complete Fitness",
    phil_ring_80: "80% Nutrition",
    phil_ring_20: "20% Exercise",
    phil_card1_title: "Nutrition Focus",
    phil_card1_desc:
      "Balanced whole foods, essential proteins, vitamins, fiber, and clean hydration shape your energy and body composition.",
    phil_card2_title: "Regular Exercise",
    phil_card2_desc:
      "30 to 45 minutes of daily walking, stretching, or strength activity keeps your metabolism active and joints strong.",
    phil_card3_title: "Complete Fitness",
    phil_card3_desc:
      "When balanced nutrition meets regular movement, you build sustainable energy, confidence, and lifelong health habits.",
    phil_nut_heading: "Importance of Balanced Nutrition",
    phil_nut_desc:
      "Good nutrition fuels recovery, digestion, focus, and healthy weight management every single day.",
    phil_nut_b1: "Supports steady daily energy without afternoon fatigue",
    phil_nut_b2: "Nourishes digestion, natural skin glow, and daily immunity",
    phil_nut_b3: "Creates practical eating habits for the entire household",
    phil_ex_heading: "Importance of Regular Exercise",
    phil_ex_desc:
      "Consistent movement signals your body to build strength, maintain flexibility, and stay mentally refreshed.",
    phil_ex_b1: "Improves everyday stamina, posture, and flexibility",
    phil_ex_b2: "Supports lean muscle tone and bone strength",
    phil_ex_b3: "Lifts mood and encourages restful nightly sleep",
    habits_heading: "Daily Habits That Make Fitness Last",
    hab_1_title: "Daily Hydration",
    hab_1_desc: "Drink adequate water across the day to support digestion, energy, and skin clarity.",
    hab_2_title: "Mindful Meal Timing",
    hab_2_desc: "Eat balanced meals at steady intervals to keep energy stable and avoid late-night overeating.",
    hab_3_title: "Restorative Sleep",
    hab_3_desc: "Prioritize 7 to 8 hours of quality rest each night for recovery and daily focus.",
    hab_4_title: "Steady Consistency",
    hab_4_desc: "Simple, repeatable habits practiced every day always outperform short-term extremes.",

    // Health Benefits Section
    benefits_eyebrow: "Health Benefits",
    benefits_heading: "Whole-Body Wellness for Every Stage of Life",
    benefits_subtext:
      "Discover how balanced nutrition and active daily routines support key areas of everyday well-being.",
    ben_1_title: "Better Energy",
    ben_1_desc:
      "Replace afternoon tiredness with sustained daily alertness through balanced breakfasts and steady hydration.",
    ben_2_title: "Healthy Digestion",
    ben_2_desc:
      "Support gut comfort and nutrient absorption with fiber-rich meals, adequate water, and mindful eating.",
    ben_3_title: "Strong Bones & Joints",
    ben_3_desc:
      "Care for posture and mobility with calcium- and protein-rich foods paired with regular gentle exercise.",
    ben_4_title: "Healthy Skin",
    ben_4_desc:
      "Nourish natural radiance and clarity from within using clean whole foods, vitamins, and hydration.",
    ben_5_title: "Healthy Ageing",
    ben_5_desc:
      "Maintain daily strength, mobility, and vitality across the years with age-appropriate nutrition and movement.",
    ben_6_title: "General Wellness",
    ben_6_desc:
      "Build a balanced routine that supports weight management, immunity, restful sleep, and mental calm.",

    // Why Choose Us Section
    why_eyebrow: "Why Choose Us",
    why_heading: "Why Choose Mission Fit India?",
    why_subtext:
      "Simple, people-first fitness and nutrition guidance designed around your everyday Indian lifestyle.",
    why_1_title: "Personalized Guidance",
    why_1_desc:
      "Guidance tailored to your personal goals, everyday food habits, and daily schedule.",
    why_2_title: "Nutrition-Focused Approach",
    why_2_desc:
      "Built on our 80% Nutrition + 20% Exercise philosophy for practical, lasting progress.",
    why_3_title: "Fitness Awareness",
    why_3_desc:
      "Understand how daily food and movement choices work together so you stay confident long-term.",
    why_4_title: "Healthy Lifestyle Guidance",
    why_4_desc:
      "Develop sustainable sleep, hydration, meal timing, and active living routines that stick.",
    why_5_title: "Support for All Age Groups",
    why_5_desc:
      "Thoughtful wellness support for growing children, busy adults, and healthy ageing.",
    why_6_title: "Online Consultation Available",
    why_6_desc:
      "Connect conveniently via phone call or WhatsApp from wherever you are.",

    // Call To Action Banner
    cta_heading: "Your Health Is Your Greatest Investment.",
    cta_subtext:
      "Take the first step toward balanced nutrition, daily vitality, and a healthier routine with Mission Fit India & Body Fuel Station.",
    cta_button: "Start Your Journey Today",

    // Contact Section
    contact_eyebrow: "Contact & Consultation",
    contact_heading: "Let's Start Your Fitness Journey Together!",
    contact_subtext:
      "Call us directly, message on WhatsApp, or fill out the consultation form below to prepare your WhatsApp inquiry.",
    contact_direct_title: "Direct Contact Numbers",
    contact_additional: "Additional Contact",
    contact_call_now: "Call Now",
    contact_whatsapp_us: "WhatsApp Us",
    contact_note:
      "Online and phone consultations are available. Reach out at your convenience to discuss your nutrition and fitness goals.",
    contact_form_title: "Request a Consultation via WhatsApp",
    contact_whatsapp_notice:
      "Note: Submitting this form prepares your details into a prefilled WhatsApp message so you can send it directly to Mission Fit India.",
    form_label_name: "Full Name *",
    form_label_phone: "Phone Number *",
    form_label_email: "Email Address (Optional)",
    form_label_service: "Service Interested In *",
    form_label_message: "Message",
    form_ph_name: "Enter your full name",
    form_ph_phone: "10-digit mobile number",
    form_ph_email: "yourname@example.com",
    form_ph_message: "Share your health goals or preferred time for a call...",
    form_select_default: "Select a service...",
    form_submit_btn: "Send via WhatsApp",

    // Form Validation & Confirmation
    err_name_required: "Please enter your full name.",
    err_phone_required: "Please enter your phone number.",
    err_phone_invalid: "Please enter a valid phone number (at least 10 digits).",
    err_email_invalid: "Please enter a valid email address, or leave it blank.",
    err_service_required: "Please select the service you are interested in.",
    confirm_title: "Your WhatsApp consultation message is ready!",
    confirm_desc:
      "Click the button below to open WhatsApp with your details prefilled and send your inquiry.",
    confirm_open_dhiraj: "Open WhatsApp (Dhiraj Neware)",
    confirm_open_himanshu: "Send to Himanshu Neware",
    confirm_edit: "Edit Details",

    // Footer
    footer_intro:
      "Be Fit & Help Others To Be Fit. Associated with Body Fuel Station — guiding individuals and families toward balanced nutrition and active daily living.",
    footer_quick_links: "Quick Links",
    footer_services: "Our Services",
    footer_contact: "Contact Details",
    footer_social_title: "Social Channels",
    footer_social_note: "Official social media pages coming soon.",
    footer_copy: "© 2026 Mission Fit India & Body Fuel Station. All rights reserved."
  },

  /* ========================================================================
     2. HINDI (हिन्दी)
     ======================================================================== */
  hi: {
    // Brand & Navigation
    brand_name: "मिशन फिट इंडिया",
    brand_assoc: "बॉडी फ्यूल स्टेशन",
    nav_home: "होम",
    nav_about: "हमारे बारे में",
    nav_services: "हमारी सेवाएँ",
    nav_nutrition: "पोषण और फिटनेस",
    nav_benefits: "स्वास्थ्य लाभ",
    nav_contact: "संपर्क करें",
    nav_cta: "परामर्श बुक करें",

    // Hero Section
    hero_tagline: "स्वयं फिट रहें और दूसरों को भी फिट बनने में मदद करें",
    hero_heading: "अपना स्वास्थ्य बदलें। अपना जीवन बदलें।",
    hero_subtext:
      "एक स्वस्थ, मजबूत और खुशहाल जीवन की आपकी यात्रा यहाँ से शुरू होती है। मिशन फिट इंडिया के साथ व्यक्तिगत फिटनेस और पोषण मार्गदर्शन प्राप्त करें।",
    hero_cta_primary: "अपनी फिटनेस यात्रा शुरू करें",
    hero_cta_secondary: "हमारी सेवाएँ देखें",
    hero_quote: "\"हम आपको ऐसा भोजन देते हैं जो आपका जीवन बदल देता है।\"",
    hero_stat_nutrition: "पोषण",
    hero_stat_exercise: "व्यायाम",
    hero_stat_fitness: "फिटनेस",

    // About Us Section
    about_eyebrow: "मिशन फिट इंडिया एवं बॉडी फ्यूल स्टेशन",
    about_heading: "दैनिक पोषण और अनुशासन के माध्यम से स्वस्थ जीवन का निर्माण",
    about_intro:
      "मिशन फिट इंडिया, बॉडी फ्यूल स्टेशन के सहयोग से संचालित एक फिटनेस और वेलनेस परामर्श पहल है। हम बिना कठिन क्रैश डाइट के लोगों और परिवारों को व्यावहारिक और स्थायी स्वास्थ्य आदतों की ओर मार्गदर्शन करते हैं।",
    about_quote:
      "\"स्वयं फिट रहें और दूसरों को भी फिट बनने में मदद करें — हम आपको ऐसा भोजन देते हैं जो आपका जीवन बदल देता है।\"",
    about_bfs_title: "बॉडी फ्यूल स्टेशन के बारे में",
    about_bfs_desc:
      "बॉडी फ्यूल स्टेशन हमारा पोषण-केंद्रित सहयोगी है। इस विश्वास के साथ कि दैनिक भोजन ही जीवन शक्ति का आधार है, यह व्यक्तियों और परिवारों को सरल आहार जागरूकता और सही पोषण आदतों से जोड़ता है।",
    about_mission_title: "हमारा मिशन",
    about_mission_desc:
      "हमारा मिशन भोजन और दैनिक गतिविधि के बारे में स्पष्ट एवं व्यक्तिगत मार्गदर्शन देना है, ताकि आप फिट रहें, ऊर्जावान महसूस करें और दूसरों को भी स्वस्थ जीवन के लिए प्रेरित करें।",
    about_vision_title: "हमारा दृष्टिकोण",
    about_vision_desc:
      "हमारा दृष्टिकोण एक ऐसा स्वस्थ समाज है जहाँ हर परिवार 80% पोषण + 20% व्यायाम = 100% फिटनेस के संतुलन को समझे और आजीवन स्वस्थ आदतें अपनाए।",
    about_balance_title: "पोषण और व्यायाम साथ मिलकर क्यों काम करते हैं",
    about_balance_p1:
      "पोषण का महत्व: शरीर की हर कोशिका, मांसपेशी और दैनिक ऊर्जा आपके खान-पान पर निर्भर करती है। व्यायाम शरीर को मजबूत बनाता है, लेकिन असंतुलित भोजन की भरपाई केवल व्यायाम से नहीं हो सकती। इसलिए 80% फिटनेस सही पोषण से आती है।",
    about_balance_p2:
      "व्यायाम का महत्व: आपकी उम्र और सुविधा के अनुसार नियमित गतिविधि दिल को सक्रिय रखती है, जोड़ों की रक्षा करती है और मन को प्रसन्न रखती है। 20% नियमित व्यायाम और 80% संतुलित पोषण मिलकर 100% फिटनेस देते हैं।",
    about_balance_link: "हमारा 80/20 सिद्धांत जानें",
    about_team_title: "हमारे वेलनेस सलाहकारों से जुड़ें",
    about_team_sub:
      "व्यक्तिगत पोषण और स्वस्थ जीवनशैली मार्गदर्शन के लिए हमारी टीम से सीधे बात करें।",
    consultant_role: "फिटनेस एवं पोषण सलाहकार",
    consultant_dhiraj_bio:
      "व्यक्तिगत पोषण मार्गदर्शन, वजन प्रबंधन सहायता और दैनिक जीवनशैली योजना के लिए उपलब्ध।",
    consultant_himanshu_bio:
      "व्यक्तिगत वेलनेस परामर्श, फिटनेस जागरूकता और स्थायी दैनिक दिनचर्या मार्गदर्शन के लिए उपलब्ध।",
    consultant_book: "परामर्श बुक करें",

    // Our Services Section
    services_eyebrow: "हमारी सेवाएँ",
    services_heading: "व्यक्तिगत फिटनेस और पोषण मार्गदर्शन",
    services_subtext:
      "जीवन के हर पड़ाव के लिए दैनिक खान-पान और सक्रिय आदतों पर आधारित व्यावहारिक मार्गदर्शन।",
    service_action: "जानकारी प्राप्त करें",

    srv_1_title: "वजन घटाने का मार्गदर्शन",
    srv_1_desc:
      "बिना भूखे रहे संतुलित भोजन और सहज गतिविधि दिनचर्या के साथ स्वस्थ तरीके से वजन नियंत्रित करें।",
    srv_2_title: "वजन बढ़ाने का मार्गदर्शन",
    srv_2_desc:
      "स्वस्थ और संतुलित वजन बढ़ाने के लिए पोषक तत्वों से भरपूर आहार योजना और सही भोजन समय।",
    srv_3_title: "मांसपेशियों के विकास का मार्गदर्शन",
    srv_3_desc:
      "लीन मसल और शारीरिक ताकत के लिए प्रोटीन-केंद्रित पोषण और शक्ति-सहायक दैनिक आदतें।",
    srv_4_title: "पोषण मार्गदर्शन",
    srv_4_desc:
      "80% पोषण + 20% व्यायाम सिद्धांत पर आधारित दैनिक संतुलित आहार शिक्षा।",
    srv_5_title: "स्वस्थ और चमकदार त्वचा",
    srv_5_desc:
      "भीतर से त्वचा की स्पष्टता और प्राकृतिक चमक के लिए पर्याप्त पानी और एंटीऑक्सीडेंट युक्त आहार।",
    srv_6_title: "बाल विकास और वृद्धि",
    srv_6_desc:
      "बढ़ते बच्चों के सक्रिय विकास, एकाग्रता और स्वस्थ आदतों के लिए पौष्टिक दैनिक आहार मार्गदर्शन।",
    srv_7_title: "स्वस्थ वृद्धावस्था",
    srv_7_desc:
      "बढ़ती उम्र में सक्रिय, गतिशील और आत्मनिर्भर रहने के लिए उम्र के अनुकूल पोषण और सहज गतिविधि।",
    srv_8_title: "पाचन स्वास्थ्य",
    srv_8_desc:
      "आरामदायक दैनिक पाचन के लिए फाइबर युक्त भोजन, पर्याप्त पानी और संतुलित खान-पान की आदतें।",
    srv_9_title: "ऊर्जा और जीवन शक्ति",
    srv_9_desc:
      "दिनभर सक्रिय और तरोताजा रहने के लिए संतुलित नाश्ता और सही समय पर भोजन की योजना।",
    srv_10_title: "मजबूत हड्डियाँ और जोड़",
    srv_10_desc:
      "सही मुद्रा और जोड़ों की दैनिक सहजता के लिए कैल्शियम, प्रोटीन और नियमित गतिविधि मार्गदर्शन।",
    srv_11_title: "बेहतर प्रतिरक्षा सहायता",
    srv_11_desc:
      "दैनिक मजबूती के लिए विटामिन युक्त मौसमी भोजन, पर्याप्त पानी और गहरी नींद की आदतें।",
    srv_12_title: "सामान्य स्वास्थ्य एवं वेलनेस",
    srv_12_desc:
      "पूरे परिवार के लिए पोषण, हाइड्रेशन, नींद और नियमित दिनचर्या का संपूर्ण जीवनशैली मार्गदर्शन।",

    // 80/20 Fitness Philosophy Section
    phil_eyebrow: "हमारा फिटनेस सिद्धांत",
    phil_heading: "80% पोषण + 20% व्यायाम = 100% फिटनेस",
    phil_subtext:
      "स्थायी स्वास्थ्य आपके दैनिक भोजन से शुरू होता है और नियमित शारीरिक गतिविधि से मजबूत बनता है।",
    phil_ring_label: "संपूर्ण फिटनेस",
    phil_ring_80: "80% पोषण",
    phil_ring_20: "20% व्यायाम",
    phil_card1_title: "पोषण पर ध्यान",
    phil_card1_desc:
      "संतुलित संपूर्ण आहार, आवश्यक प्रोटीन, विटामिन, फाइबर और स्वच्छ पानी आपकी ऊर्जा व शरीर को आकार देते हैं।",
    phil_card2_title: "नियमित व्यायाम",
    phil_card2_desc:
      "प्रतिदिन 30 से 45 मिनट की पैदल सैर, स्ट्रेचिंग या स्ट्रेंथ गतिविधि मेटाबॉलिज्म को सक्रिय रखती है।",
    phil_card3_title: "संपूर्ण फिटनेस",
    phil_card3_desc:
      "जब संतुलित पोषण और नियमित व्यायाम साथ आते हैं, तो आप जीवनभर के लिए ऊर्जावान और स्वस्थ बनते हैं।",
    phil_nut_heading: "संतुलित पोषण का महत्व",
    phil_nut_desc:
      "सही पोषण प्रतिदिन शरीर की रिकवरी, पाचन, एकाग्रता और स्वस्थ वजन प्रबंधन को सहारा देता है।",
    phil_nut_b1: "दोपहर की थकान के बिना दिनभर स्थिर ऊर्जा में सहायक",
    phil_nut_b2: "पाचन, त्वचा की प्राकृतिक चमक और प्रतिरक्षा को पोषण देता है",
    phil_nut_b3: "पूरे परिवार के लिए व्यावहारिक खान-पान की आदतें बनाता है",
    phil_ex_heading: "नियमित व्यायाम का महत्व",
    phil_ex_desc:
      "नियमित गतिविधि शरीर को ताकत बढ़ाने, लचीलापन बनाए रखने और मानसिक ताजगी पाने में मदद करती है।",
    phil_ex_b1: "दैनिक सहनशक्ति, मुद्रा और लचीलेपन में सुधार करता है",
    phil_ex_b2: "लीन मसल टोन और हड्डियों की मजबूती का समर्थन करता है",
    phil_ex_b3: "मन को प्रसन्न रखता है और शांत नींद को बढ़ावा देता है",
    habits_heading: "दैनिक आदतें जो फिटनेस को स्थायी बनाती हैं",
    hab_1_title: "दैनिक हाइड्रेशन",
    hab_1_desc: "पाचन, ऊर्जा और त्वचा की चमक के लिए दिनभर पर्याप्त पानी पिएँ।",
    hab_2_title: "सही समय पर भोजन",
    hab_2_desc: "स्थिर ऊर्जा और संतुलित भूख के लिए नियमित समय पर पौष्टिक भोजन करें।",
    hab_3_title: "पर्याप्त नींद",
    hab_3_desc: "शरीर की रिकवरी और एकाग्रता के लिए प्रतिदिन 7 से 8 घंटे की अच्छी नींद लें।",
    hab_4_title: "नियमित निरंतरता",
    hab_4_desc: "रोजाना अपनाई गई छोटी और सरल आदतें किसी भी कठिन अल्पकालिक तरीके से बेहतर होती हैं।",

    // Health Benefits Section
    benefits_eyebrow: "स्वास्थ्य लाभ",
    benefits_heading: "जीवन के हर पड़ाव के लिए संपूर्ण स्वास्थ्य",
    benefits_subtext:
      "जानें कि संतुलित पोषण और सक्रिय दैनिक दिनचर्या आपके स्वास्थ्य के प्रमुख पहलुओं को कैसे सहारा देती है।",
    ben_1_title: "बेहतर ऊर्जा",
    ben_1_desc:
      "संतुलित नाश्ते और पर्याप्त पानी के साथ दोपहर की थकान को दिनभर की ताजगी में बदलें।",
    ben_2_title: "स्वस्थ पाचन",
    ben_2_desc:
      "फाइबर युक्त भोजन, पर्याप्त पानी और संतुलित खान-पान से पाचन को आरामदायक बनाएँ।",
    ben_3_title: "मजबूत हड्डियाँ और जोड़",
    ben_3_desc:
      "कैल्शियम और प्रोटीन युक्त आहार के साथ नियमित सहज व्यायाम से हड्डियों और जोड़ों की देखभाल करें।",
    ben_4_title: "स्वस्थ त्वचा",
    ben_4_desc:
      "स्वच्छ संपूर्ण भोजन, विटामिन और हाइड्रेशन के माध्यम से त्वचा की प्राकृतिक चमक को भीतर से पोषित करें।",
    ben_5_title: "स्वस्थ वृद्धावस्था",
    ben_5_desc:
      "उम्र के अनुसार उचित पोषण और गतिविधि से वर्षों तक ताकत, गतिशीलता और उत्साह बनाए रखें।",
    ben_6_title: "सामान्य स्वास्थ्य",
    ben_6_desc:
      "ऐसी संतुलित दिनचर्या बनाएँ जो वजन प्रबंधन, प्रतिरक्षा, अच्छी नींद और मानसिक शांति को सहारा दे।",

    // Why Choose Us Section
    why_eyebrow: "हमें क्यों चुनें",
    why_heading: "मिशन फिट इंडिया क्यों चुनें?",
    why_subtext:
      "आपकी दैनिक भारतीय जीवनशैली के अनुरूप सरल, व्यावहारिक और भरोसेमंद फिटनेस एवं पोषण मार्गदर्शन।",
    why_1_title: "व्यक्तिगत मार्गदर्शन",
    why_1_desc:
      "आपके स्वास्थ्य लक्ष्य, भोजन की पसंद और दैनिक समय के अनुसार तैयार मार्गदर्शन।",
    why_2_title: "पोषण-केंद्रित दृष्टिकोण",
    why_2_desc:
      "स्थायी प्रगति के लिए हमारे 80% पोषण + 20% व्यायाम सिद्धांत पर आधारित।",
    why_3_title: "फिटनेस जागरूकता",
    why_3_desc:
      "समझें कि दैनिक भोजन और गतिविधि साथ मिलकर कैसे काम करते हैं ताकि आप लंबे समय तक स्वस्थ रहें।",
    why_4_title: "स्वस्थ जीवनशैली मार्गदर्शन",
    why_4_desc:
      "नींद, पानी, भोजन के समय और सक्रिय दिनचर्या की स्थायी आदतें विकसित करें।",
    why_5_title: "हर आयु वर्ग के लिए सहायता",
    why_5_desc:
      "बढ़ते बच्चों, व्यस्त वयस्कों और स्वस्थ वृद्धावस्था के लिए सोच-समझकर बनाया गया मार्गदर्शन।",
    why_6_title: "ऑनलाइन परामर्श उपलब्ध",
    why_6_desc:
      "आप जहाँ भी हों, फोन कॉल या व्हाट्सएप के माध्यम से आसानी से जुड़ें।",

    // Call To Action Banner
    cta_heading: "आपका स्वास्थ्य आपका सबसे बड़ा निवेश है।",
    cta_subtext:
      "मिशन फिट इंडिया और बॉडी फ्यूल स्टेशन के साथ संतुलित पोषण, दैनिक ऊर्जा और स्वस्थ दिनचर्या की ओर पहला कदम बढ़ाएँ।",
    cta_button: "आज ही अपनी यात्रा शुरू करें",

    // Contact Section
    contact_eyebrow: "संपर्क और परामर्श",
    contact_heading: "आइए, साथ मिलकर आपकी फिटनेस यात्रा शुरू करें!",
    contact_subtext:
      "हमें सीधे कॉल करें, व्हाट्सएप पर संदेश भेजें, या नीचे दिए गए फॉर्म से अपना व्हाट्सएप परामर्श संदेश तैयार करें।",
    contact_direct_title: "सीधे संपर्क नंबर",
    contact_additional: "अतिरिक्त संपर्क नंबर",
    contact_call_now: "कॉल करें",
    contact_whatsapp_us: "व्हाट्सएप करें",
    contact_note:
      "ऑनलाइन और फोन परामर्श उपलब्ध है। अपने पोषण और फिटनेस लक्ष्यों पर चर्चा करने के लिए अपनी सुविधा अनुसार संपर्क करें।",
    contact_form_title: "व्हाट्सएप पर परामर्श का अनुरोध करें",
    contact_whatsapp_notice:
      "नोट: इस फॉर्म को सबमिट करने पर आपकी जानकारी पहले से भरे हुए व्हाट्सएप संदेश में तैयार हो जाती है, जिसे आप सीधे मिशन फिट इंडिया को भेज सकते हैं।",
    form_label_name: "पूरा नाम *",
    form_label_phone: "फोन नंबर *",
    form_label_email: "ईमेल पता (वैकल्पिक)",
    form_label_service: "आप किस सेवा में रुचि रखते हैं *",
    form_label_message: "संदेश",
    form_ph_name: "अपना पूरा नाम लिखें",
    form_ph_phone: "10 अंकों का मोबाइल नंबर",
    form_ph_email: "yourname@example.com",
    form_ph_message: "अपने स्वास्थ्य लक्ष्य या कॉल के लिए उपयुक्त समय लिखें...",
    form_select_default: "सेवा चुनें...",
    form_submit_btn: "व्हाट्सएप द्वारा भेजें",

    // Form Validation & Confirmation
    err_name_required: "कृपया अपना पूरा नाम दर्ज करें।",
    err_phone_required: "कृपया अपना फोन नंबर दर्ज करें।",
    err_phone_invalid: "कृपया एक मान्य फोन नंबर दर्ज करें (कम से कम 10 अंक)।",
    err_email_invalid: "कृपया एक मान्य ईमेल पता दर्ज करें, या इसे खाली छोड़ दें।",
    err_service_required: "कृपया वह सेवा चुनें जिसमें आप रुचि रखते हैं।",
    confirm_title: "आपका व्हाट्सएप परामर्श संदेश तैयार है!",
    confirm_desc:
      "अपनी भरी हुई जानकारी के साथ व्हाट्सएप खोलने और संदेश भेजने के लिए नीचे दिए गए बटन पर क्लिक करें।",
    confirm_open_dhiraj: "व्हाट्सएप खोलें (धीरज नेवारे)",
    confirm_open_himanshu: "हिमांशु नेवारे को भेजें",
    confirm_edit: "विवरण बदलें",

    // Footer
    footer_intro:
      "स्वयं फिट रहें और दूसरों को भी फिट बनने में मदद करें। बॉडी फ्यूल स्टेशन के सहयोग से संतुलित पोषण और सक्रिय जीवनशैली का मार्गदर्शन।",
    footer_quick_links: "त्वरित लिंक",
    footer_services: "हमारी सेवाएँ",
    footer_contact: "संपर्क विवरण",
    footer_social_title: "सोशल मीडिया",
    footer_social_note: "आधिकारिक सोशल मीडिया पेज जल्द ही उपलब्ध होंगे।",
    footer_copy: "© 2026 मिशन फिट इंडिया एवं बॉडी फ्यूल स्टेशन। सर्वाधिकार सुरक्षित।"
  },

  /* ========================================================================
     3. MARATHI (मराठी)
     ======================================================================== */
  mr: {
    // Brand & Navigation
    brand_name: "मिशन फिट इंडिया",
    brand_assoc: "बॉडी फ्यूएल स्टेशन",
    nav_home: "मुख्यपृष्ठ",
    nav_about: "आमच्याबद्दल",
    nav_services: "आमच्या सेवा",
    nav_nutrition: "पोषण आणि फिटनेस",
    nav_benefits: "आरोग्य फायदे",
    nav_contact: "संपर्क साधा",
    nav_cta: "सल्लामसलत बुक करा",

    // Hero Section
    hero_tagline: "स्वतः तंदुरुस्त राहा आणि इतरांनाही तंदुरुस्त राहण्यास मदत करा",
    hero_heading: "तुमचे आरोग्य बदला. तुमचे जीवन बदला.",
    hero_subtext:
      "निरोगी, मजबूत आणि आनंदी आयुष्याकडे जाणारा तुमचा प्रवास येथून सुरू होतो. मिशन फिट इंडियासह वैयक्तिक फिटनेस आणि पोषण मार्गदर्शन मिळवा.",
    hero_cta_primary: "तुमचा फिटनेस प्रवास सुरू करा",
    hero_cta_secondary: "आमच्या सेवा पहा",
    hero_quote: "\"आम्ही तुम्हाला असे अन्न देतो जे तुमचे जीवन बदलते.\"",
    hero_stat_nutrition: "पोषण",
    hero_stat_exercise: "व्यायाम",
    hero_stat_fitness: "फिटनेस",

    // About Us Section
    about_eyebrow: "मिशन फिट इंडिया आणि बॉडी फ्यूएल स्टेशन",
    about_heading: "दैनंदिन पोषण आणि शिस्तीतून निरोगी आयुष्याची उभारणी",
    about_intro:
      "मिशन फिट इंडिया ही बॉडी फ्यूएल स्टेशनच्या सहकार्याने चालणारी एक फिटनेस आणि वेलनेस सल्लामसलत पहल आहे. कोणत्याही कठीण क्रॅश डाएटशिवाय आम्ही व्यक्ती आणि कुटुंबांना शाश्वत आरोग्य सवयींसाठी मार्गदर्शन करतो.",
    about_quote:
      "\"स्वतः तंदुरुस्त राहा आणि इतरांनाही तंदुरुस्त राहण्यास मदत करा — आम्ही तुम्हाला असे अन्न देतो जे तुमचे जीवन बदलते.\"",
    about_bfs_title: "बॉडी फ्यूएल स्टेशनबद्दल",
    about_bfs_desc:
      "बॉडी फ्यूएल स्टेशन हे आमचे पोषण-केंद्रित सहयोगी केंद्र आहे. दैनंदिन अन्न हाच ऊर्जेचा मुख्य पाया आहे या विश्वासातून ते कुटुंबांना सोप्या आहार सवयी आणि योग्य पोषण मार्गदर्शन देते.",
    about_mission_title: "आमचे ध्येय",
    about_mission_desc:
      "आहार आणि दैनंदिन व्यायामाबद्दल स्पष्ट व वैयक्तिक मार्गदर्शन देऊन तुम्हाला तंदुरुस्त, उत्साही ठेवणे आणि इतरांनाही निरोगी जीवनासाठी प्रेरित करणे हे आमचे ध्येय आहे.",
    about_vision_title: "आमची दृष्टी",
    about_vision_desc:
      "प्रत्येक कुटुंबाला 80% पोषण + 20% व्यायाम = 100% फिटनेसचे महत्त्व समजावे आणि आयुष्यभराच्या निरोगी सवयी रुजाव्यात ही आमची दृष्टी आहे.",
    about_balance_title: "पोषण आणि व्यायाम एकत्र का महत्त्वाचे आहेत",
    about_balance_p1:
      "पोषणाचे महत्त्व: शरीरातील प्रत्येक पेशी, स्नायू आणि दैनंदिन ऊर्जा तुमच्या आहारावर अवलंबून असते. व्यायाम शरीराला बळकट करतो, परंतु असंतुलित आहाराची भरपाई केवळ व्यायामाने होत नाही. म्हणून 80% फिटनेस योग्य पोषणातून मिळतो.",
    about_balance_p2:
      "व्यायामाचे महत्त्व: तुमच्या वयानुसार आणि सोयीनुसार नियमित हालचाल हृदय सक्रिय ठेवते, सांध्यांचे रक्षण करते आणि मन प्रसन्न ठेवते. 20% नियमित व्यायाम आणि 80% संतुलित पोषण मिळून 100% फिटनेस देतात.",
    about_balance_link: "आमचे 80/20 तत्त्व पहा",
    about_team_title: "आमच्या वेलनेस सल्लागारांशी संपर्क साधा",
    about_team_sub:
      "वैयक्तिक पोषण आणि निरोगी जीवनशैली मार्गदर्शनासाठी आमच्या टीमशी थेट बोला.",
    consultant_role: "फिटनेस व पोषण सल्लागार",
    consultant_dhiraj_bio:
      "वैयक्तिक पोषण मार्गदर्शन, वजन व्यवस्थापन सहाय्य आणि दैनंदिन जीवनशैली नियोजनासाठी उपलब्ध.",
    consultant_himanshu_bio:
      "वैयक्तिक वेलनेस सल्लामसलत, फिटनेस जनजागृती आणि शाश्वत दिनचर्या मार्गदर्शनासाठी उपलब्ध.",
    consultant_book: "सल्लामसलत बुक करा",

    // Our Services Section
    services_eyebrow: "आमच्या सेवा",
    services_heading: "वैयक्तिक फिटनेस आणि पोषण मार्गदर्शन",
    services_subtext:
      "आयुष्याच्या प्रत्येक टप्प्यासाठी दैनंदिन आहार आणि सक्रिय सवयींवर आधारित व्यावहारिक मार्गदर्शन.",
    service_action: "माहिती मिळवा",

    srv_1_title: "वजन कमी करण्याचे मार्गदर्शन",
    srv_1_desc:
      "उपाशी न राहता संतुलित आहार आणि सहज हालचालींद्वारे निरोगी पद्धतीने वजन नियंत्रित करा.",
    srv_2_title: "वजन वाढीचे मार्गदर्शन",
    srv_2_desc:
      "निरोगी आणि संतुलित वजन वाढवण्यासाठी पोषक आहार नियोजन आणि योग्य जेवणाची वेळ.",
    srv_3_title: "स्नायू वाढीचे मार्गदर्शन",
    srv_3_desc:
      "स्नायूंची ताकद आणि तंदुरुस्ती वाढवण्यासाठी प्रथिनयुक्त आहार व योग्य दैनंदिन सवयी.",
    srv_4_title: "पोषण मार्गदर्शन",
    srv_4_desc:
      "80% पोषण + 20% व्यायाम तत्त्वावर आधारित दैनंदिन संतुलित आहार शिक्षण.",
    srv_5_title: "निरोगी आणि चमकदार त्वचा",
    srv_5_desc:
      "त्वचेच्या नैसर्गिक तेजासाठी आणि स्वच्छतेसाठी पुरेसे पाणी आणि अँटिऑक्सिडंटयुक्त आहार सवयी.",
    srv_6_title: "बाल विकास आणि वाढ",
    srv_6_desc:
      "वाढत्या मुलांच्या सक्रिय विकासासाठी, एकाग्रतेसाठी आणि निरोगी सवयींसाठी सकस आहार मार्गदर्शन.",
    srv_7_title: "निरोगी वृद्धत्व",
    srv_7_desc:
      "वाढत्या वयात सक्रिय, गतिशील आणि स्वावलंबी राहण्यासाठी वयानुसार पोषण आणि हलका व्यायाम.",
    srv_8_title: "पचन आरोग्य",
    srv_8_desc:
      "पचनक्रिया आरामदायी राहण्यासाठी फायबरयुक्त अन्न, पुरेसे पाणी आणि शांतपणे जेवणाच्या सवयी.",
    srv_9_title: "ऊर्जा आणि उत्साह",
    srv_9_desc:
      "दिवसभर ताजेतवाने आणि सक्रिय राहण्यासाठी संतुलित नाश्ता आणि वेळेवर जेवणाचे नियोजन.",
    srv_10_title: "मजबूत हाडे आणि सांधे",
    srv_10_desc:
      "योग्य ठेवण आणि सांध्यांच्या आरामासाठी कॅल्शियम, प्रथिने आणि नियमित हालचालींचे मार्गदर्शन.",
    srv_11_title: "उत्तम रोगप्रतिकारशक्ती",
    srv_11_desc:
      "दैनंदिन प्रतिकारशक्ती जपण्यासाठी जीवनसत्त्वयुक्त हंगामी अन्न, पुरेसे पाणी आणि शांत झोप.",
    srv_12_title: "सर्वसाधारण आरोग्य व वेलनेस",
    srv_12_desc:
      "संपूर्ण कुटुंबासाठी पोषण, पाणी, झोप आणि नियमित दिनचर्येचे समग्र जीवनशैली मार्गदर्शन.",

    // 80/20 Fitness Philosophy Section
    phil_eyebrow: "आमचे फिटनेस तत्त्व",
    phil_heading: "80% पोषण + 20% व्यायाम = 100% फिटनेस",
    phil_subtext:
      "दीर्घकालीन तंदुरुस्तीची सुरुवात तुमच्या रोजच्या आहारातून होते आणि नियमित व्यायामाने ती भक्कम होते.",
    phil_ring_label: "संपूर्ण फिटनेस",
    phil_ring_80: "80% पोषण",
    phil_ring_20: "20% व्यायाम",
    phil_card1_title: "पोषणावर भर",
    phil_card1_desc:
      "संतुलित संपूर्ण आहार, आवश्यक प्रथिने, जीवनसत्त्वे, फायबर आणि स्वच्छ पाणी तुमची ऊर्जा व आरोग्य घडवतात.",
    phil_card2_title: "नियमित व्यायाम",
    phil_card2_desc:
      "दररोज 30 ते 45 मिनिटे चालणे, स्ट्रेचिंग किंवा स्ट्रेंथ व्यायाम चयापचय सक्रिय ठेवतो.",
    phil_card3_title: "संपूर्ण फिटनेस",
    phil_card3_desc:
      "योग्य पोषण आणि नियमित व्यायामाची सांगड घातल्यास आयुष्यभराचा उत्साह आणि निरोगी सवयी मिळतात.",
    phil_nut_heading: "संतुलित पोषणाचे महत्त्व",
    phil_nut_desc:
      "योग्य पोषण दररोज शरीराची झीज भरून काढण्यास, पचनास, एकाग्रतेस आणि वजन व्यवस्थापनास मदत करते.",
    phil_nut_b1: "दुपारच्या थकव्याशिवाय दिवसभर स्थिर ऊर्जा टिकवून ठेवते",
    phil_nut_b2: "पचन, त्वचेचा नैसर्गिक तजेला आणि प्रतिकारशक्ती वाढवते",
    phil_nut_b3: "संपूर्ण कुटुंबासाठी व्यावहारिक आहार सवयी निर्माण करते",
    phil_ex_heading: "नियमित व्यायामाचे महत्त्व",
    phil_ex_desc:
      "नियमित हालचालींमुळे शरीर मजबूत राहते, लवचिकता टिकते आणि मन ताजेतवाने राहते.",
    phil_ex_b1: "दैनंदिन स्टॅमिना, शारीरिक ठेवण आणि लवचिकता सुधारते",
    phil_ex_b2: "स्नायूंची ताकद आणि हाडांचे आरोग्य टिकवून ठेवते",
    phil_ex_b3: "मन प्रसन्न ठेवते आणि रात्रीची शांत झोप येण्यास मदत करते",
    habits_heading: "फिटनेस टिकवून ठेवणाऱ्या दैनंदिन सवयी",
    hab_1_title: "दैनंदिन पाणी पिणे",
    hab_1_desc: "पचन, ऊर्जा आणि त्वचेच्या तेजासाठी दिवसभरात पुरेसे पाणी प्या.",
    hab_2_title: "वेळेवर जेवण",
    hab_2_desc: "ऊर्जा स्थिर ठेवण्यासाठी आणि रात्रीचे अतिरिक्त खाणे टाळण्यासाठी नियमित वेळी जेवा.",
    hab_3_title: "पुरेशी झोप",
    hab_3_desc: "शरीराच्या विश्रांतीसाठी आणि एकाग्रतेसाठी दररोज 7 ते 8 तास शांत झोप घ्या.",
    hab_4_title: "नियमित सातत्य",
    hab_4_desc: "दररोज पाळलेल्या सोप्या सवयी कोणत्याही तात्पुरत्या कठीण उपायांपेक्षा नेहमीच श्रेष्ठ ठरतात.",

    // Health Benefits Section
    benefits_eyebrow: "आरोग्य फायदे",
    benefits_heading: "आयुष्याच्या प्रत्येक टप्प्यासाठी संपूर्ण आरोग्य",
    benefits_subtext:
      "संतुलित पोषण आणि सक्रिय दिनचर्या तुमच्या आरोग्याच्या महत्त्वाच्या क्षेत्रांना कशी मदत करते ते पहा.",
    ben_1_title: "उत्तम ऊर्जा",
    ben_1_desc:
      "संतुलित नाश्ता आणि पुरेशा पाण्याद्वारे दुपारचा थकवा दूर करून दिवसभर उत्साही राहा.",
    ben_2_title: "निरोगी पचन",
    ben_2_desc:
      "फायबरयुक्त जेवण, पुरेसे पाणी आणि शांतपणे खाण्याच्या सवयीने पचनक्रिया आरामदायी ठेवा.",
    ben_3_title: "मजबूत हाडे आणि सांधे",
    ben_3_desc:
      "कॅल्शियम व प्रथिनयुक्त आहार आणि नियमित हलक्या व्यायामाने हाडे आणि सांध्यांची काळजी घ्या.",
    ben_4_title: "निरोगी त्वचा",
    ben_4_desc:
      "स्वच्छ सकस अन्न, जीवनसत्त्वे आणि पाण्याद्वारे त्वचेचा नैसर्गिक तजेला आतून जपा.",
    ben_5_title: "निरोगी वृद्धत्व",
    ben_5_desc:
      "वयानुसार योग्य आहार आणि हालचालींद्वारे वर्षानुवर्षे ताकद, हालचाल आणि उत्साह टिकवा.",
    ben_6_title: "सर्वसाधारण आरोग्य",
    ben_6_desc:
      "वजन व्यवस्थापन, प्रतिकारशक्ती, शांत झोप आणि मानसिक संतुलन जपणारी दिनचर्या तयार करा.",

    // Why Choose Us Section
    why_eyebrow: "आम्हाला का निवडावे",
    why_heading: "मिशन फिट इंडिया का निवडावे?",
    why_subtext:
      "तुमच्या दैनंदिन भारतीय जीवनशैलीला साजेसे सोपे, व्यावहारिक आणि विश्वासार्ह फिटनेस व पोषण मार्गदर्शन.",
    why_1_title: "वैयक्तिक मार्गदर्शन",
    why_1_desc:
      "तुमची आरोग्य ध्येये, आहाराच्या आवडी आणि दैनंदिन वेळापत्रकानुसार तयार केलेले मार्गदर्शन.",
    why_2_title: "पोषण-केंद्रित दृष्टिकोन",
    why_2_desc:
      "शाश्वत प्रगतीसाठी आमच्या 80% पोषण + 20% व्यायाम तत्त्वावर आधारित.",
    why_3_title: "फिटनेस जनजागृती",
    why_3_desc:
      "दैनंदिन अन्न आणि हालचाली एकत्र कशा काम करतात हे समजून घ्या आणि दीर्घकाळ तंदुरुस्त राहा.",
    why_4_title: "निरोगी जीवनशैली मार्गदर्शन",
    why_4_desc:
      "झोप, पाणी, जेवणाची वेळ आणि सक्रिय दिनचर्येच्या कायमस्वरूपी सवयी विकसित करा.",
    why_5_title: "सर्व वयोगटांसाठी मदत",
    why_5_desc:
      "वाढती मुले, व्यस्त तरुण-प्रौढ आणि निरोगी वृद्धत्वासाठी विचारपूर्वक मार्गदर्शन.",
    why_6_title: "ऑनलाइन सल्लामसलत उपलब्ध",
    why_6_desc:
      "तुम्ही कुठेही असलात तरी फोन कॉल किंवा व्हॉट्सअॅपद्वारे सहज संपर्क साधा.",

    // Call To Action Banner
    cta_heading: "तुमचे आरोग्य हीच तुमची सर्वात मोठी गुंतवणूक आहे.",
    cta_subtext:
      "मिशन फिट इंडिया आणि बॉडी फ्यूएल स्टेशनसह संतुलित पोषण, दैनंदिन उत्साह आणि निरोगी दिनचर्येकडे पहिले पाऊल टाका.",
    cta_button: "आजच तुमचा प्रवास सुरू करा",

    // Contact Section
    contact_eyebrow: "संपर्क आणि सल्लामसलत",
    contact_heading: "चला, एकत्रितपणे तुमचा फिटनेस प्रवास सुरू करूया!",
    contact_subtext:
      "आम्हाला थेट कॉल करा, व्हॉट्सअॅपवर मेसेज करा किंवा खालील फॉर्म भरून तुमचा व्हॉट्सअॅप सल्लामसलत संदेश तयार करा.",
    contact_direct_title: "थेट संपर्क क्रमांक",
    contact_additional: "अतिरिक्त संपर्क क्रमांक",
    contact_call_now: "कॉल करा",
    contact_whatsapp_us: "व्हॉट्सअॅप करा",
    contact_note:
      "ऑनलाइन आणि फोन सल्लामसलत उपलब्ध आहे. तुमच्या पोषण आणि फिटनेस ध्येयांवर चर्चा करण्यासाठी तुमच्या सोयीनुसार संपर्क साधा.",
    contact_form_title: "व्हॉट्सअॅपद्वारे सल्लामसलतीची विनंती करा",
    contact_whatsapp_notice:
      "टीप: हा फॉर्म सबमिट केल्यावर तुमची माहिती आधीच भरलेल्या व्हॉट्सअॅप संदेशात तयार होते, जी तुम्ही थेट मिशन फिट इंडियाला पाठवू शकता.",
    form_label_name: "पूर्ण नाव *",
    form_label_phone: "फोन नंबर *",
    form_label_email: "ईमेल पत्ता (ऐच्छिक)",
    form_label_service: "तुम्हाला कोणत्या सेवेत स्वारस्य आहे *",
    form_label_message: "संदेश",
    form_ph_name: "तुमचे पूर्ण नाव लिहा",
    form_ph_phone: "10 अंकी मोबाईल नंबर",
    form_ph_email: "yourname@example.com",
    form_ph_message: "तुमचे आरोग्य ध्येय किंवा कॉलसाठी सोयीची वेळ लिहा...",
    form_select_default: "सेवा निवडा...",
    form_submit_btn: "व्हॉट्सअॅपद्वारे पाठवा",

    // Form Validation & Confirmation
    err_name_required: "कृपया तुमचे पूर्ण नाव लिहा.",
    err_phone_required: "कृपया तुमचा फोन नंबर लिहा.",
    err_phone_invalid: "कृपया वैध फोन नंबर लिहा (किमान 10 अंक).",
    err_email_invalid: "कृपया वैध ईमेल पत्ता लिहा, किंवा रिकामा ठेवा.",
    err_service_required: "कृपया तुम्हाला हवी असलेली सेवा निवडा.",
    confirm_title: "तुमचा व्हॉट्सअॅप सल्लामसलत संदेश तयार आहे!",
    confirm_desc:
      "तुमच्या भरलेल्या तपशिलांसह व्हॉट्सअॅप उघडण्यासाठी आणि संदेश पाठवण्यासाठी खालील बटणावर क्लिक करा.",
    confirm_open_dhiraj: "व्हॉट्सअॅप उघडा (धीरज नेवारे)",
    confirm_open_himanshu: "हिमांशु नेवारे यांना पाठवा",
    confirm_edit: "तपशील बदला",

    // Footer
    footer_intro:
      "स्वतः तंदुरुस्त राहा आणि इतरांनाही तंदुरुस्त राहण्यास मदत करा. बॉडी फ्यूएल स्टेशनच्या सहकार्याने संतुलित पोषण आणि सक्रिय जीवनशैलीचे मार्गदर्शन.",
    footer_quick_links: "महत्त्वाच्या लिंक्स",
    footer_services: "आमच्या सेवा",
    footer_contact: "संपर्क तपशील",
    footer_social_title: "सोशल मीडिया",
    footer_social_note: "अधिकृत सोशल मीडिया पेजेस लवकरच येत आहेत.",
    footer_copy: "© 2026 मिशन फिट इंडिया आणि बॉडी फ्यूएल स्टेशन. सर्व हक्क राखीव."
  }
};

/* List of service keys used to build the dropdown in all 3 languages */
const SERVICE_KEYS = [
  "srv_1_title",
  "srv_2_title",
  "srv_3_title",
  "srv_4_title",
  "srv_5_title",
  "srv_6_title",
  "srv_7_title",
  "srv_8_title",
  "srv_9_title",
  "srv_10_title",
  "srv_11_title",
  "srv_12_title"
];

/* Allow automated unit tests in Node.js to inspect translations without affecting browser usage */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { TRANSLATIONS, SERVICE_KEYS };
}
