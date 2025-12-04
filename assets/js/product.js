const PRODUCTS = [
    // ==================== MONITOR (MÀN HÌNH - 8 SẢN PHẨM) ====================
    {
        id: 1,
        category: "monitor",
        name: "18\" QLED Portable Monitor, 2K 2560×1600, 144Hz Gaming Display, 500 Nits, FreeSync HDR",
        img: "assets/img/monitors/1.jpg",
        imgs: [
            "assets/img/monitors/1.jpg",
            "assets/img/monitors/1.1.jpg",
            "assets/img/monitors/1.2.jpg",
            "assets/img/monitors/1.3.jpg",
            "assets/img/monitors/1.4.jpg"
        ],
        desc: "Experience immersive gaming with this 18-inch QLED portable monitor. Featuring a sharp 2K resolution (2560x1600) and a blazing fast 144Hz refresh rate, it delivers 500 nits of brightness and 100% DCI-P3 color accuracy. Perfect for laptops, consoles, and creative work."
    },
    {
        id: 2,
        category: "monitor",
        name: "Portable Monitor 15.6\" FHD 85% sRGB 60Hz IPS HDR HDMI USB-C Travel Monitor with Speakers",
        img: "assets/img/monitors/2.jpg",
        imgs: [
            "assets/img/monitors/2.jpg",
            "assets/img/monitors/2.1.jpg",
            "assets/img/monitors/2.2.jpg",
            "assets/img/monitors/2.3.jpg",
            "assets/img/monitors/2.4.jpg"
        ],
        desc: "A versatile 15.6-inch FHD portable monitor designed for travel and productivity. With 85% sRGB color gamut, IPS HDR display, and built-in speakers, it connects easily via HDMI or USB-C to laptops, MacBooks, and gaming consoles."
    },
    {
        id: 3,
        category: "monitor",
        name: "Portable Monitor 15.6 Inch 1080P FHD 60Hz 85% sRGB Travel Monitor with Cover Stand",
        img: "assets/img/monitors/3.jpg",
        imgs: [
            "assets/img/monitors/3.jpg",
            "assets/img/monitors/3.1.jpg",
            "assets/img/monitors/3.2.jpg",
            "assets/img/monitors/3.3.jpg"
        ],
        desc: "Enhance your workflow with this 15.6-inch 1080P FHD second screen. It features a protective cover stand, VESA mount compatibility, and excellent connectivity for laptops and consoles, making it an ideal choice for work or play on the go."
    },
    {
        id: 4,
        category: "monitor",
        name: "Trofeo Vision 9.16 LCD White, 9.16-inch Full-Color LCD Magnetic Display Screen (1920x480)",
        img: "assets/img/monitors/4.jpg",
        imgs: [
            "assets/img/monitors/4.jpg",
            "assets/img/monitors/4.1.jpg",
            "assets/img/monitors/4.2.jpg",
            "assets/img/monitors/4.3.jpg"
        ],
        desc: "Customize your PC setup with the Trofeo Vision 9.16-inch LCD. This unique magnetic display fits inside your case to monitor CPU/GPU temperatures or display custom visuals in 1920x480 resolution. Easy installation with a sleek white finish."
    },
    {
        id: 5,
        category: "monitor",
        name: "Portable Monitor 15.6\" 1080P FHD IPS Display, Ultra-Slim USB-C HDMI with Kickstand",
        img: "assets/img/monitors/5.jpg",
        imgs: [
            "assets/img/monitors/5.jpg",
            "assets/img/monitors/5.1.jpg",
            "assets/img/monitors/5.2.jpg",
            "assets/img/monitors/5.3.jpg"
        ],
        desc: "An ultra-slim, zero-bezel 15.6-inch screen extender featuring a built-in kickstand for instant setup. This 1080P IPS display offers crisp visuals and seamless USB-C/HDMI connectivity for Mac, Windows, and gaming devices."
    },
    {
        id: 6,
        category: "monitor",
        name: "Portable Monitor 15.6\" 1080P for Laptop with Protective Sleeve & Built-in 90° Stand",
        img: "assets/img/monitors/6.jpg",
        imgs: [
            "assets/img/monitors/6.jpg",
            "assets/img/monitors/6.1.jpg",
            "assets/img/monitors/6.2.jpg",
            "assets/img/monitors/6.3.jpg"
        ],
        desc: "Designed for durability and convenience, this 15.6-inch monitor comes with a protective sleeve and a unique 90° adjustable stand. Perfect for extending your laptop screen or gaming on the go with support for Switch, Xbox, and PS5."
    },
    {
        id: 7,
        category: "monitor",
        name: "Portable Monitor 18.5” | 120HZ 1ms Gaming Monitor | 125% sRGB | FreeSync, HDR | 350Nits",
        img: "assets/img/monitors/8.jpg",
        imgs: [
            "assets/img/monitors/8.jpg",
            "assets/img/monitors/8.1.jpg",
            "assets/img/monitors/8.2.jpg",
            "assets/img/monitors/8.3.jpg"
        ],
        desc: "Dominate the game anywhere with this large 18.5-inch gaming monitor. Boasting a smooth 120Hz refresh rate, 1ms response time, and 125% sRGB color gamut, it brings desktop-class gaming performance to a portable form factor."
    },
    {
        id: 8,
        category: "monitor",
        name: "23.8'' Portable Monitor, FHD 1080P 100Hz IPS Laptop Screen Extender with Detachable Stand",
        img: "assets/img/monitors/10.jpg",
        imgs: [
            "assets/img/monitors/10.jpg",
            "assets/img/monitors/10.1.jpg",
            "assets/img/monitors/10.2.jpg",
            "assets/img/monitors/10.3.jpg"
        ],
        desc: "Maximize your workspace with this massive 23.8-inch portable monitor. Featuring a 100Hz refresh rate and a detachable stand, it effectively functions as a full-sized desktop monitor that you can take with you."
    },

    // ==================== SMART HOME (12 SẢN PHẨM) ====================
    {
        id: 9,
        category: "smarthome",
        name: "13.2 Gallon Touchless Rectangular Motion Sensor Trash Can, Brushed Stainless Steel Finish",
        img: "assets/images/house/1.jpg",
        imgs: ["assets/images/house/1.jpg", "assets/images/house/1.1.jpg", "assets/images/house/1.2.jpg", "assets/images/house/1.3.jpg"],
        desc: "This touchless trash can features a rectangular design and motion sensor technology for hygienic, hands-free operation. The brushed stainless steel finish adds a modern look to any kitchen or office."
    },
    {
        id: 10,
        category: "smarthome",
        name: "Trash Can, 4 Gallon Self Sealing and Self-Changing Smart Trash Can, Motion Sensor",
        img: "assets/images/house/3.jpg",
        imgs: ["assets/images/house/3.jpg", "assets/images/house/3.1.jpg", "assets/images/house/3.2.jpg", "assets/images/house/3.3.jpg"],
        desc: "This 4-gallon smart trash can features self-sealing and self-changing technology. The motion sensor lid provides touchless convenience for kitchens, bathrooms, or bedrooms."
    },
    {
        id: 11,
        category: "smarthome",
        name: "13 Gallon Odor Neutralizing Smart Trash Can, UV + Ozone Dual Purification",
        img: "assets/images/house/5.jpg",
        imgs: ["assets/images/house/5.jpg", "assets/images/house/5.1.jpg", "assets/images/house/5.2.jpg", "assets/images/house/5.3.jpg"],
        desc: "This 13-gallon smart trash can uses UV and ozone dual purification for advanced odor control. The motion sensor lid and stainless steel design make it a modern, hygienic solution."
    },
    {
        id: 12,
        category: "smarthome",
        name: "Hotel Scent Home Appliances, Scent Machine, 10000 Sq.Ft of Coverage, 200ml Large Capacity",
        img: "assets/images/house/9.jpg",
        imgs: ["assets/images/house/9.jpg", "assets/images/house/9.1.jpg", "assets/images/house/9.2.jpg", "assets/images/house/9.3.jpg"],
        desc: "This hotel-grade scent Home Appliances covers up to 10,000 sq.ft, delivering long-lasting fragrance with a 200ml capacity. The waterless design makes it perfect for large rooms, offices, or homes."
    },
    {
        id: 13,
        category: "smarthome",
        name: "Smart Scent Air Machine for Home, 1500 Sq. Ft Hotel Collection with Cold Air Tech",
        img: "assets/images/house/10.jpg",
        imgs: ["assets/images/house/10.jpg", "assets/images/house/10.1.jpg", "assets/images/house/10.2.jpg", "assets/images/house/10.3.jpg"],
        desc: "This smart scent air machine uses cold air diffusion to cover up to 1,500 sq.ft with low noise operation. Bluetooth connectivity allows easy control for home, hotel, office, or spa environments."
    },
    {
        id: 14,
        category: "smarthome",
        name: "WiFi Wireless Essential Oil Aromatherapy 400ml Ultrasonic Home Appliances & Humidifier with Alexa",
        img: "assets/images/house/11.jpg",
        imgs: ["assets/images/house/11.jpg", "assets/images/house/11.1.jpg", "assets/images/house/11.2.jpg", "assets/images/house/11.3.jpg"],
        desc: "This 400ml ultrasonic Home Appliances and humidifier offers WiFi connectivity, voice control with Alexa and Google Home, and customizable LED and timer settings. Perfect for modern aromatherapy at home."
    },
    {
        id: 15,
        category: "smarthome",
        name: "Smart WiFi Essential Oil Home Appliances, 500ml Aromatherapy Home Appliances Humidifier",
        img: "assets/images/house/12.jpg",
        imgs: ["assets/images/house/12.jpg", "assets/images/house/12.1.jpg", "assets/images/house/12.2.jpg", "assets/images/house/12.3.jpg"],
        desc: "This 500ml smart essential oil Home Appliances features WiFi and app control, voice support, 7 LED colors, and multiple timer options. Designed for large rooms with a stylish dark wood finish."
    },
    {
        id: 16,
        category: "smarthome",
        name: "Wireless Wi-Fi Video Doorbell Camera with Two Way Audio, AI Motion Detection",
        img: "assets/images/house/14.jpg",
        imgs: ["assets/images/house/14.jpg", "assets/images/house/14.1.jpg", "assets/images/house/14.2.jpg", "assets/images/house/14.3.jpg"],
        desc: "This wireless Wi-Fi video doorbell camera offers two-way audio for easy communication with visitors. Featuring AI motion detection, night vision, and cloud storage, it ensures your home is secure day and night."
    },
    {
        id: 17,
        category: "smarthome",
        name: "Air Purifier for Large Rooms (2400 Ft²) with True HEPA, Smart Mode, PM2.5 Display (White)",
        img: "assets/img/smarthome/1.jpg",
        imgs: ["assets/img/smarthome/1.jpg", "assets/img/smarthome/1.1.jpg", "assets/img/smarthome/1.2.jpg", "assets/img/smarthome/1.3.jpg"],
        desc: "Breathe cleaner air with this powerful purifier covering up to 2400 sq ft. Features a True HEPA filter, real-time PM2.5 air quality display, and a whisper-quiet 22dB sleep mode. Includes aromatherapy function."
    },
    {
        id: 18,
        category: "smarthome",
        name: "Smart WiFi Air Purifier for Large Rooms (2400 Ft²), App Control, AQI Display",
        img: "assets/img/smarthome/4.jpg",
        imgs: ["assets/img/smarthome/4.jpg", "assets/img/smarthome/4.1.jpg", "assets/img/smarthome/4.2.jpg", "assets/img/smarthome/4.3.jpg"],
        desc: "Take control of your air quality via WiFi. This smart purifier covers 2400 sq ft and features 2X-Power filtration. Monitor air quality in real-time with the AQI display and enjoy a peaceful sleep mode."
    },
    {
        id: 19,
        category: "smarthome",
        name: "500ML Ultrasonic Essential Oil Diffuser with Remote Control, 14 LED Colors (Brown)",
        img: "assets/img/smarthome/7.jpg",
        imgs: ["assets/img/smarthome/7.jpg", "assets/img/smarthome/7.1.jpg", "assets/img/smarthome/7.2.jpg", "assets/img/smarthome/7.3.jpg"],
        desc: "Create a spa-like atmosphere with this large 500ml diffuser. Comes with a remote control for easy operation, 2 mist modes, and 14 LED color options to match your mood."
    },
    {
        id: 20,
        category: "smarthome",
        name: "Hotel Scent Diffuser Starter Kit - Waterless, 1500 Sq Ft Coverage, Remote Control (Black)",
        img: "assets/img/smarthome/9.jpg",
        imgs: ["assets/img/smarthome/9.jpg", "assets/img/smarthome/9.1.jpg", "assets/img/smarthome/9.2.jpg", "assets/img/smarthome/9.3.jpg"],
        desc: "Bring the luxury hotel experience home. This waterless diffuser covers a massive 1500 sq ft and comes with a starter kit of five essential oils. Sleek black design with remote control."
    },

    // ==================== ACCESSORY (PHỤ KIỆN & AUDIO - 22 SẢN PHẨM) ====================
    {
        id: 21,
        category: "accessory",
        name: "Portable Wireless Bluetooth Speaker IPX5 Waterproof, 20H Playtime, TWS Pair (Black)",
        img: "assets/img/audios/1.jpg",
        imgs: ["assets/img/audios/1.jpg", "assets/img/audios/1.1.jpg", "assets/img/audios/1.2.jpg", "assets/img/audios/1.3.jpg"],
        desc: "A versatile black portable speaker designed for any occasion. With IPX5 water resistance, TWS pairing for stereo sound, and up to 20 hours of playtime, it makes for a perfect gift or daily audio companion."
    },
    {
        id: 22,
        category: "accessory",
        name: "Rock Party 9 1000W Portable Bluetooth Speaker, Dual 8\" Woofers, Karaoke/Guitar Inputs",
        img: "assets/img/audios/4.jpg",
        imgs: ["assets/img/audios/4.jpg", "assets/img/audios/4.1.jpg", "assets/img/audios/4.2.jpg", "assets/img/audios/4.3.jpg"],
        desc: "The ultimate entertainment machine featuring a massive 1000W output and dual 8-inch woofers. Comes with vivid LED lights and inputs for microphones and guitars, ideal for large gatherings."
    },
    {
        id: 23,
        category: "accessory",
        name: "240W Peak Wireless Boombox with Subwoofer, LED Light Show, 15H Battery for Camping",
        img: "assets/img/audios/5.jpg",
        imgs: ["assets/img/audios/5.jpg", "assets/img/audios/5.1.jpg", "assets/img/audios/5.2.jpg", "assets/img/audios/5.3.jpg"],
        desc: "A rugged wireless boombox designed for the outdoors. It boasts a large subwoofer for deep bass, a mesmerizing LED light show, and a durable battery that lasts 15 hours on a single charge."
    },
    {
        id: 24,
        category: "accessory",
        name: "Wireless Bluetooth 5.4 Earbuds with Smart Touchscreen Case, ENC Noise Cancelling",
        img: "assets/img/audios/8.jpg",
        imgs: ["assets/img/audios/8.jpg", "assets/img/audios/8.1.jpg", "assets/img/audios/8.2.jpg", "assets/img/audios/8.3.jpg"],
        desc: "Experience the future with these Bluetooth 5.4 earbuds featuring a smart touchscreen control case. Enjoy calm with ENC noise cancellation and extended listening with 48 hours of total battery life."
    },
    {
        id: 25,
        category: "accessory",
        name: "Bone Conduction Open-Ear Headphones Bluetooth 5.4, IPX6 Waterproof for Sports",
        img: "assets/img/audios/9.jpg",
        imgs: ["assets/img/audios/9.jpg", "assets/img/audios/9.1.jpg", "assets/img/audios/9.2.jpg", "assets/img/audios/9.3.jpg"],
        desc: "Stay aware of your surroundings with these open-ear bone conduction headphones. IPX6 waterproof rated and lightweight, they are the ideal choice for runners, cyclists, and hikers."
    },
    {
        id: 26,
        category: "accessory",
        name: "Wireless Keyboard and Mouse Combo, MARVO 2.4G Ergonomic with Phone Holder (Black)",
        img: "assets/img/mouse and keyboard/1.jpg",
        imgs: ["assets/img/mouse and keyboard/1.jpg", "assets/img/mouse and keyboard/1.1.jpg", "assets/img/mouse and keyboard/1.2.jpg", "assets/img/mouse and keyboard/1.3.jpg"],
        desc: "Maximize productivity with this MARVO 2.4G wireless combo. Featuring an ergonomic keyboard with a built-in phone/tablet holder and a silent 6-button mouse, it ensures a clutter-free and quiet workspace."
    },
    {
        id: 27,
        category: "accessory",
        name: "K84 Wireless TKL Gaming Combo, Rainbow Backlit, Rechargeable, Honeycomb Mouse (Black)",
        img: "assets/img/mouse and keyboard/2.jpg",
        imgs: ["assets/img/mouse and keyboard/2.jpg", "assets/img/mouse and keyboard/2.1.jpg", "assets/img/mouse and keyboard/2.2.jpg", "assets/img/mouse and keyboard/2.3.jpg"],
        desc: "A compact 75% TKL gaming setup featuring a rainbow backlit keyboard and a lightweight honeycomb optical mouse (3200 DPI). Both are rechargeable, offering style and performance without the cables."
    },
    {
        id: 28,
        category: "accessory",
        name: "MX Keys S Combo - Performance Wireless Set with Palm Rest, Fast Scrolling",
        img: "assets/img/mouse and keyboard/4.jpg",
        imgs: ["assets/img/mouse and keyboard/4.jpg", "assets/img/mouse and keyboard/4.1.jpg", "assets/img/mouse and keyboard/4.2.jpg", "assets/img/mouse and keyboard/4.3.jpg"],
        desc: "The ultimate productivity duo. Features smart illumination, hyper-fast scrolling, and a comfortable palm rest. Compatible with multiple OS via Bluetooth or USB-C, designed for high-performance workflows."
    },
    {
        id: 29,
        category: "accessory",
        name: "T102 Metal Panel Gaming Combo, 104 Keys, RGB Backlit, Waterproof, USB Wired",
        img: "assets/img/mouse and keyboard/7.jpg",
        imgs: ["assets/img/mouse and keyboard/7.jpg", "assets/img/mouse and keyboard/7.1.jpg", "assets/img/mouse and keyboard/7.2.jpg", "assets/img/mouse and keyboard/7.3.jpg"],
        desc: "Built for durability, this gaming combo features a rugged all-metal panel keyboard that is waterproof and spill-resistant. The RGB backlighting and responsive keys make it a solid choice for PC gamers."
    },
    {
        id: 30,
        category: "accessory",
        name: "Ergonomic Wave Keys Combo, 4000mAh Rechargeable, Faux Lambskin Palm Rest",
        img: "assets/img/mouse and keyboard/12.jpg",
        imgs: ["assets/img/mouse and keyboard/12.jpg", "assets/img/mouse and keyboard/12.1.jpg", "assets/img/mouse and keyboard/12.2.jpg", "assets/img/mouse and keyboard/12.3.jpg"],
        desc: "The pinnacle of ergonomic comfort. Features a unique wave key design for natural typing and a soft faux lambskin palm rest. Powered by a massive 4000mAh battery for long-lasting performance."
    },
    {
        id: 31,
        category: "accessory",
        name: "High-Back Gaming Chair PC Office Chair Computer Racing Chair PU Desk Task Chair",
        img: "assets/images/computer/1.jpg",
        imgs: ["assets/images/computer/1.jpg", "assets/images/computer/1.1.jpg", "assets/images/computer/1.2.jpg", "assets/images/computer/1.3.jpg"],
        desc: "This high-back gaming chair features ergonomic lumbar support and a comfortable PU leather design, ideal for long hours of work or gaming. The executive swivel and rolling base offer easy mobility and flexibility."
    },
    {
        id: 32,
        category: "accessory",
        name: "Gaming Chair, Ergonomic Computer Office Chair with Footrest and Lumbar Support",
        img: "assets/images/computer/2.jpg",
        imgs: ["assets/images/computer/2.jpg", "assets/images/computer/2.1.jpg", "assets/images/computer/2.2.jpg", "assets/images/computer/2.3.jpg"],
        desc: "This ergonomic gaming chair comes with a retractable footrest, adjustable height, and a 360° swivel seat for complete comfort. The headrest and lumbar support ensure optimal posture during extended gaming or work sessions."
    },
    {
        id: 33,
        category: "accessory",
        name: "HV-F2056 15.6\"-17\" Laptop Cooler Cooling Pad - Slim Portable USB Powered (3 Fans)",
        img: "assets/images/computer/6.jpg",
        imgs: ["assets/images/computer/6.jpg", "assets/images/computer/6.1.jpg", "assets/images/computer/6.2.jpg", "assets/images/computer/6.3.jpg"],
        desc: "Keep your laptop cool with this slim and portable USB-powered cooling pad, designed for 15.6\" to 17\" laptops. Featuring three quiet fans and a stylish black/blue design, it ensures efficient heat dissipation."
    },
    {
        id: 34,
        category: "accessory",
        name: "iPad Cooler, Magnetic Tablet Cooler for iPad/Surface Pro/Samsung Tab, Compatible for Steam Deck",
        img: "assets/images/computer/8.jpg",
        imgs: ["assets/images/computer/8.jpg", "assets/images/computer/8.1.jpg", "assets/images/computer/8.2.jpg", "assets/images/computer/8.3.jpg"],
        desc: "This magnetic tablet cooler is designed for iPad, Surface Pro, Samsung Tab, and Steam Deck, offering universal compatibility. The built-in temperature display helps monitor device heat during gaming or live streaming."
    },
    {
        id: 35,
        category: "accessory",
        name: "1080P HD Webcam with Microphone, Wide-Angle Lens, Auto Light Correction",
        img: "assets/images/computer/11.jpg",
        imgs: ["assets/images/computer/11.jpg", "assets/images/computer/11.1.jpg", "assets/images/computer/11.2.jpg", "assets/images/computer/11.3.jpg"],
        desc: "This 1080P HD webcam features a built-in microphone, wide-angle lens, and automatic light correction for superior video quality. Easy plug-and-play setup makes it ideal for laptops, desktops, and streaming."
    },
    {
        id: 36,
        category: "accessory",
        name: "Magnetic for iPhone 14 Case & iPhone 13 Case (Compatible with MagSafe)",
        img: "assets/images/phone/1.jpg",
        imgs: ["assets/images/phone/1.jpg", "assets/images/phone/1.1.jpg", "assets/images/phone/1.2.jpg", "assets/images/phone/1.3.jpg"],
        desc: "This magnetic phone case is designed for iPhone 14 and iPhone 13, fully compatible with MagSafe accessories. The translucent matte finish offers a modern look while military-grade drop protection keeps your device safe."
    },
    {
        id: 37,
        category: "accessory",
        name: "iPhone 15 Case with Magnetic O-Ring Stand Holder [Military Drop Protection]",
        img: "assets/images/phone/3.jpg",
        imgs: ["assets/images/phone/3.jpg", "assets/images/phone/3.1.jpg", "assets/images/phone/3.2.jpg", "assets/images/phone/3.3.jpg"],
        desc: "This iPhone 15 case features a magnetic O-ring stand holder for convenient hands-free use and is compatible with MagSafe charging. Offering military-grade drop protection and a non-slip grip, it’s ideal for both men and women."
    },
    {
        id: 38,
        category: "accessory",
        name: "iPhone 16 Pro Case Full-Body Phone with Built-in Glass Screen Protector",
        img: "assets/images/phone/5.jpg",
        imgs: ["assets/images/phone/5.jpg", "assets/images/phone/5.1.jpg", "assets/images/phone/5.2.jpg", "assets/images/phone/5.3.jpg"],
        desc: "The iPhone 16 Pro full-body case features a built-in glass screen protector and a durable bumper for complete protection. Compatible with MagSafe, it offers military-grade drop proof performance for your 6.3-inch device."
    },
    {
        id: 39,
        category: "accessory",
        name: "64” Tripod for Cell Phone & Camera, Phone Tripod with Remote and Phone Holder",
        img: "assets/images/phone/6.jpg",
        imgs: ["assets/images/phone/6.jpg", "assets/images/phone/6.1.jpg", "assets/images/phone/6.2.jpg", "assets/images/phone/6.3.jpg"],
        desc: "This 64-inch tripod is designed for both cell phones and cameras, offering a remote and adjustable phone holder. Its sturdy, stable structure allows for height adjustment and multi-angle shots, perfect for selfies and video recording."
    },
    {
        id: 40,
        category: "accessory",
        name: "ChatStand Adjustable Cell Phone Stand for Desk & Video Recording, Rotating",
        img: "assets/images/phone/8.jpg",
        imgs: ["assets/images/phone/8.jpg", "assets/images/phone/8.1.jpg", "assets/images/phone/8.2.jpg", "assets/images/phone/8.3.jpg"],
        desc: "The ChatStand adjustable cell phone stand features a rotating holder and face-level height, ideal for video recording and desk use. Compatible with all iPhones, Samsung, and Android phones from 9 to 14 inches."
    },
    {
        id: 41,
        category: "accessory",
        name: "Dual Folding Cell Phone Stand, Fully Adjustable Foldable Desktop Phone Holder",
        img: "assets/images/phone/9.jpg",
        imgs: ["assets/images/phone/9.jpg", "assets/images/phone/9.1.jpg", "assets/images/phone/9.2.jpg", "assets/images/phone/9.3.jpg"],
        desc: "This dual folding cell phone stand is fully adjustable and foldable for maximum portability. It works with various phone models, including iPhone 16 down to 8, as well as Nintendo Switch. Perfect for hands-free viewing."
    },
    {
        id: 42,
        category: "accessory",
        name: "Cell Phone Stand for Desk - [360° Rotation] Sturdy Adjustable Desktop Phone Holder",
        img: "assets/images/phone/11.jpg",
        imgs: ["assets/images/phone/11.jpg", "assets/images/phone/11.1.jpg", "assets/images/phone/11.2.jpg", "assets/images/phone/11.3.jpg"],
        desc: "Enjoy 360° rotation with this sturdy, adjustable desktop phone holder, suitable for iPhone, Galaxy, and all other phones. The foldable design makes it easy to carry and store, while its stable base ensures your device stays secure."
    }
];