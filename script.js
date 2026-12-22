/* SAFAR (Web Version) — Full Dynamic CMS, Auto-Sliders, 4-BG Cards & Fixed RT KM (v5) */
(function () {
  'use strict';

  var CMS_STORAGE_KEY = 'safar_cms_data_v2';
  var DEFAULT_CMS = {"updatedAt": 0, "brand": {"name": "SAFAR", "badge": "6 YEARS", "subtitle": "Car Rentals & Taxi • AKS Empire", "logo": "", "heroBadge": "AKS Lifestyle & Services • Govindgarh, Rewa (M.P.)", "heroHeadline": "CELEBRATING 6 YEARS OF SAFAR", "heroSubline": "VINDHYA'S PREMIER INTERCITY, LOCAL & AIRPORT CABS", "rating": "4.9", "happyTrips": "2,500+", "aboutBadge": "About Safar • AKS Empire", "aboutTitle": "Vindhya's Premier Intercity and Local Cab Services", "aboutP1": "Safar – Car Rentals & Taxi (operated by AKS Lifestyle & Services, Ward 09, Govindgarh, Rewa) has been serving travelers across Rewa, Satna, Sidhi, Prayagraj, and Varanasi for over 6 years. From quick local drops to long-distance outstation highways, we deliver clean vehicles, courteous chauffeurs, and transparent billing.", "aboutP2": "Whether you are visiting Maihar Devi, Chitrakoot Dham, Prayagraj Sangam, Kashi Vishwanath (Varanasi), or travelling for business to Jabalpur, Bhopal, Indore, or New Delhi, our chauffeur-driven fleet lets you sit back and enjoy every mile in comfort."}, "menu": [{"label": "Book Cab", "href": "#booking-hero", "visible": true}, {"label": "Tours", "href": "#sec-tours", "visible": true}, {"label": "Services", "href": "#sec-services", "visible": true}, {"label": "About", "href": "#sec-about", "visible": true}, {"label": "Reviews", "href": "#sec-reviews", "visible": true}, {"label": "Our Units", "href": "#sec-units", "visible": true}], "contact": {"whatsapp": "919630115035", "phoneDisplay": "+91 7804872610", "upiId": "Q149182012@ybl", "upiName": "AKS LIFESTYLE & SERVICES", "office": "Ward 09, Govindgarh, Rewa, Madhya Pradesh", "driverAllowance": 500, "gstPercent": 5, "prepayDiscount": 220, "extraHourOutstation": 150, "extraHourLocal": 200, "nightAllowance": 300, "footerCopyright": "© 2026 Safar – Car Rentals & Taxi | An AKS Empire Venture"}, "fleet": [{"id": "swift", "name": "Swift", "category": "Hatchback", "isPremium": false, "fuel": "CNG / Diesel", "seats": 4, "bags": 1, "rtRate": 15, "owRate": 18.5, "minFare": 599, "carrier": 149, "rating": "4.6", "tag": "Lowest Price", "exact": "or similar", "image": "./swift.jpg"}, {"id": "verna", "name": "Hyundai Verna", "category": "Sedan", "isPremium": false, "fuel": "Petrol / Diesel", "seats": 4, "bags": 2, "rtRate": 16, "owRate": 20.0, "minFare": 699, "carrier": 149, "rating": "4.8", "tag": "Comfort Sedan", "exact": "exact model", "image": "./verna.jpg"}, {"id": "ertiga", "name": "Maruti Ertiga", "category": "SUV", "isPremium": false, "fuel": "CNG / Diesel", "seats": 6, "bags": 2, "rtRate": 18, "owRate": 27.5, "minFare": 899, "carrier": 199, "rating": "4.8", "tag": "Recommended", "exact": "or similar", "image": "./ertiga.jpg"}, {"id": "bolero", "name": "Mahindra Bolero", "category": "SUV", "isPremium": false, "fuel": "Diesel", "seats": 7, "bags": 2, "rtRate": 18, "owRate": 28.5, "minFare": 899, "carrier": 199, "rating": "4.7", "tag": "Popular", "exact": "exact model", "image": "./bolero.png"}, {"id": "scorpio_classic", "name": "Scorpio Classic", "category": "SUV", "isPremium": false, "fuel": "Diesel", "seats": 7, "bags": 2, "rtRate": 20, "owRate": 31.0, "minFare": 999, "carrier": 199, "rating": "4.8", "tag": "Recommended", "exact": "exact model", "image": "./scorpio-classic.webp"}, {"id": "scorpio_n", "name": "Scorpio N", "category": "SUV", "isPremium": true, "fuel": "Diesel", "seats": 7, "bags": 3, "rtRate": 22, "owRate": 35.0, "minFare": 1199, "carrier": 249, "rating": "4.9", "tag": "Premium", "exact": "exact model", "image": "./scorpio-n.jpg"}, {"id": "innova", "name": "Innova Crysta (6+1)", "category": "SUV", "isPremium": true, "fuel": "Diesel", "seats": 6, "bags": 3, "rtRate": 25, "owRate": 40.0, "minFare": 1399, "carrier": 249, "rating": "4.9", "tag": "Recommended", "exact": "exact model", "image": "./innova.jpg"}], "banners": [{"type": "celebrate", "kicker": "CELEBRATING", "title": "6 YEARS OF SAFAR", "subtitle": "Vindhya's Most Trusted Intercity, Local & Airport Cab Service.", "years": "6", "code": "", "btnText": "Book One-Way"}, {"type": "offer", "kicker": "ZERO ADVANCE", "title": "Book Now at ₹0", "subtitle": "Reserve your ride at zero cost & pay driver directly or save ₹220 on UPI.", "code": "SAFAR10", "btnText": "Apply SAFAR10"}, {"type": "first", "kicker": "FIRST RIDE OFFER", "title": "FLAT ₹100 OFF", "subtitle": "Instant discount on your booking — Use promo code AKS100 at checkout.", "code": "AKS100", "btnText": "Apply AKS100"}, {"type": "trusted", "kicker": "TRUSTED DRIVERS", "title": "100% Verified Chauffeurs", "subtitle": "Free cancellation till 1 hr prior, clean AC cars & 24×7 highway support.", "code": "", "btnText": "Explore Fleet"}], "promos": [{"code": "SAFAR10", "type": "percent", "value": 10, "maxDiscount": 500, "minFare": 1500, "label": "10% OFF (max ₹500)"}, {"code": "AKS100", "type": "flat", "value": 100, "maxDiscount": 100, "minFare": 500, "label": "Flat ₹100 OFF"}], "packages": [{"tag": "DARSHAN", "tagColor": "amber", "title": "Maihar Devi", "from": "Rewa, Madhya Pradesh", "to": "Maihar, Madhya Pradesh", "owKm": 89, "rtKm": 179, "tripMode": "roundtrip", "price": 2685, "bgImages": ["", "", "", ""]}, {"tag": "DARSHAN", "tagColor": "amber", "title": "Chitrakoot Dham", "from": "Rewa, Madhya Pradesh", "to": "Chitrakoot, Madhya Pradesh", "owKm": 129, "rtKm": 259, "tripMode": "roundtrip", "price": 3885, "bgImages": ["", "", "", ""]}, {"tag": "SANGAM", "tagColor": "sky", "title": "Prayagraj Sangam", "from": "Rewa, Madhya Pradesh", "to": "Prayagraj, Uttar Pradesh", "owKm": 149, "rtKm": 299, "tripMode": "roundtrip", "price": 4485, "bgImages": ["", "", "", ""]}, {"tag": "KASHI", "tagColor": "orange", "title": "Kashi Vishwanath", "from": "Rewa, Madhya Pradesh", "to": "Varanasi, Uttar Pradesh", "owKm": 229, "rtKm": 449, "tripMode": "roundtrip", "price": 6735, "bgImages": ["", "", "", ""]}, {"tag": "RAM MANDIR", "tagColor": "rose", "title": "Ayodhya Dham", "from": "Rewa, Madhya Pradesh", "to": "Ayodhya, Uttar Pradesh", "owKm": 299, "rtKm": 599, "tripMode": "roundtrip", "price": 8985, "bgImages": ["", "", "", ""]}], "wedding": {"badge": "💍 WEDDING & VIP FLEET", "title": "Scorpio N • Innova Crysta • Hyundai Verna", "subtitle": "Decorated bridal cars, VIP guest pickups & bulk Baraat convoy bookings across Rewa & Vindhya.", "btnText": "Book Wedding / VIP", "waMessage": "*SAFAR – Wedding & VIP Fleet Inquiry*\n_(AKS Lifestyle & Services | AKS Empire)_\n---------------------------\nNamaste! Mujhe Wedding / Event ke liye VIP car (Scorpio N / Innova Crysta / Verna) book karni hai. Kripya rates aur availability batayein.", "bgImages": ["", "", "", ""]}, "reviews": [{"name": "Rahul Tiwari", "route": "Rewa → Prayagraj", "stars": 5, "quote": "Clean Scorpio Classic, polite driver & exact on-time pickup."}, {"name": "Anjali Singh", "route": "Govindgarh → Maihar", "stars": 5, "quote": "Booked Ertiga for family Darshan. Very transparent rates and clean AC cab!"}, {"name": "Vikash Patel", "route": "Varanasi Airport Drop", "stars": 5, "quote": "Subah 4 baje bhi cab time se pehle gate par khadi thi. Best service in Rewa!"}, {"name": "Prashant Mishra", "route": "Chitrakoot Dham", "stars": 5, "quote": "Innova Crysta bilkul clean thi aur driver ka behavior bahut achha tha."}, {"name": "Sandeep Gupta", "route": "Rewa → Jabalpur", "stars": 5, "quote": "Zero hidden charges, jo fare website par calculate hua wahi pay kiya."}], "units": [{"name": "AKS ENTERPRISES", "link": "https://aksempires.github.io/Solvia/"}, {"name": "AKS TECHNOLOGY", "link": "https://aksempires.github.io/Kreon/"}, {"name": "AKS FINANCIAL SERVICES", "link": "https://aksempires.github.io/Artham/"}, {"name": "AKS HOME CONNECT", "link": "https://aksempires.github.io/Roomzy/"}], "routes": [{"from": "Govindgarh, Madhya Pradesh", "to": "Rewa, Madhya Pradesh", "ow": 19, "rt": 39}, {"from": "Rewa, Madhya Pradesh", "to": "Satna, Madhya Pradesh", "ow": 59, "rt": 119}, {"from": "Rewa, Madhya Pradesh", "to": "Sidhi, Madhya Pradesh", "ow": 89, "rt": 179}, {"from": "Rewa, Madhya Pradesh", "to": "Maihar, Madhya Pradesh", "ow": 89, "rt": 179}, {"from": "Rewa, Madhya Pradesh", "to": "Chitrakoot, Madhya Pradesh", "ow": 129, "rt": 259}, {"from": "Rewa, Madhya Pradesh", "to": "Prayagraj, Uttar Pradesh", "ow": 149, "rt": 299}, {"from": "Rewa, Madhya Pradesh", "to": "Katni, Madhya Pradesh", "ow": 149, "rt": 299}, {"from": "Rewa, Madhya Pradesh", "to": "Mirzapur, Uttar Pradesh", "ow": 159, "rt": 319}, {"from": "Rewa, Madhya Pradesh", "to": "Shahdol, Madhya Pradesh", "ow": 169, "rt": 339}, {"from": "Rewa, Madhya Pradesh", "to": "Khajuraho, Madhya Pradesh", "ow": 189, "rt": 379}, {"from": "Rewa, Madhya Pradesh", "to": "Singrauli (Waidhan), Madhya Pradesh", "ow": 199, "rt": 399}, {"from": "Rewa, Madhya Pradesh", "to": "Varanasi, Uttar Pradesh", "ow": 229, "rt": 449}, {"from": "Rewa, Madhya Pradesh", "to": "Jabalpur, Madhya Pradesh", "ow": 239, "rt": 479}, {"from": "Rewa, Madhya Pradesh", "to": "Ayodhya, Uttar Pradesh", "ow": 299, "rt": 599}, {"from": "Rewa, Madhya Pradesh", "to": "Kanpur, Uttar Pradesh", "ow": 339, "rt": 679}, {"from": "Rewa, Madhya Pradesh", "to": "Lucknow, Uttar Pradesh", "ow": 339, "rt": 679}, {"from": "Rewa, Madhya Pradesh", "to": "Gwalior, Madhya Pradesh", "ow": 459, "rt": 919}, {"from": "Rewa, Madhya Pradesh", "to": "Raipur, Chhattisgarh", "ow": 479, "rt": 959}, {"from": "Rewa, Madhya Pradesh", "to": "Nagpur, Maharashtra", "ow": 509, "rt": 1019}, {"from": "Rewa, Madhya Pradesh", "to": "Bhopal, Madhya Pradesh", "ow": 519, "rt": 1039}, {"from": "Rewa, Madhya Pradesh", "to": "Ujjain, Madhya Pradesh", "ow": 699, "rt": 1399}, {"from": "Rewa, Madhya Pradesh", "to": "Indore, Madhya Pradesh", "ow": 709, "rt": 1419}, {"from": "Rewa, Madhya Pradesh", "to": "New Delhi, Delhi", "ow": 789, "rt": 1579}, {"from": "Rewa, Madhya Pradesh", "to": "Kolkata, West Bengal", "ow": 879, "rt": 1759}, {"from": "Rewa, Madhya Pradesh", "to": "Hyderabad, Telangana", "ow": 1009, "rt": 2019}, {"from": "Rewa, Madhya Pradesh", "to": "Ahmedabad, Gujarat", "ow": 1079, "rt": 2159}, {"from": "Rewa, Madhya Pradesh", "to": "Pune, Maharashtra", "ow": 1239, "rt": 2479}, {"from": "Rewa, Madhya Pradesh", "to": "Mumbai, Maharashtra", "ow": 1279, "rt": 2559}, {"from": "Rewa, Madhya Pradesh", "to": "Chennai, Tamil Nadu", "ow": 1559, "rt": 3119}, {"from": "Rewa, Madhya Pradesh", "to": "Bengaluru, Karnataka", "ow": 1579, "rt": 3159}], "localPackages": [{"id": "2hr_20km", "label": "2 hrs | 20 kms", "hours": 2, "kms": 20, "baseAddon": 550}, {"id": "4hr_40km", "label": "4 hrs | 40 kms", "hours": 4, "kms": 40, "baseAddon": 950}, {"id": "6hr_60km", "label": "6 hrs | 60 kms", "hours": 6, "kms": 60, "baseAddon": 1250}, {"id": "8hr_80km", "label": "8 hrs | 80 kms", "hours": 8, "kms": 80, "baseAddon": 1450}, {"id": "10hr_100km", "label": "10 hrs | 100 kms", "hours": 10, "kms": 100, "baseAddon": 1650}, {"id": "12hr_120km", "label": "12 hrs | 120 kms", "hours": 12, "kms": 120, "baseAddon": 1850}], "airports": [{"id": "rew", "name": "Rewa Airport (REW)", "defaultDist": 19, "distances": {"govindgarh": 29, "rewa": 19, "satna": 59, "sidhi": 99, "maihar": 99, "prayagraj": 149, "varanasi": 239, "jabalpur": 249}}, {"id": "ixd", "name": "Prayagraj Airport (IXD)", "defaultDist": 149, "distances": {"govindgarh": 169, "rewa": 149, "prayagraj": 19, "satna": 189, "varanasi": 139}}, {"id": "vns", "name": "Varanasi Airport (VNS)", "defaultDist": 229, "distances": {"govindgarh": 249, "rewa": 229, "varanasi": 29, "prayagraj": 139, "mirzapur": 79}}, {"id": "jlr", "name": "Jabalpur Airport (JLR)", "defaultDist": 239, "distances": {"govindgarh": 259, "rewa": 239, "jabalpur": 19, "katni": 99, "satna": 199}}, {"id": "bho", "name": "Bhopal Airport (BHO)", "defaultDist": 519, "distances": {"govindgarh": 539, "rewa": 519, "bhopal": 19, "ujjain": 189, "indore": 199}}]};

  var SAFAR_LOGO_SVG = '<svg viewBox="0 0 64 64" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Safar Logo">'
    + '<path d="M18 56 C46 54 52 38 32 32 C12 26 16 14 40 12" stroke="#0b2545" stroke-width="11" stroke-linecap="round"/>'
    + '<path d="M18 56 C46 54 52 38 32 32 C12 26 16 14 40 12" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/>'
    + '<path d="M26 30 L31 25 H41 L46 30 H48 V34 H24 V30 Z" fill="#0b2545" stroke="#ffffff" stroke-width="1.2"/>'
    + '<circle cx="29" cy="34" r="2.3" fill="#ffffff" stroke="#0b2545" stroke-width="1.2"/>'
    + '<circle cx="43" cy="34" r="2.3" fill="#ffffff" stroke="#0b2545" stroke-width="1.2"/>'
    + '<path d="M47 4 C42.6 4 39 7.6 39 12 C39 17.5 47 25 47 25 C47 25 55 17.5 55 12 C55 7.6 51.4 4 47 4 Z" fill="#0b2545"/>'
    + '<circle cx="47" cy="12" r="3" fill="#ffffff"/>'
    + '</svg>';

  var memStore = {};
  function getStore(k, fb) {
    try {
      var v = window.localStorage.getItem(k);
      if (v !== null) return JSON.parse(v);
    } catch (e) {}
    return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : fb;
  }
  function setStore(k, v) {
    memStore[k] = v;
    try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s) return '#';
    if (/^(https?:\/\/|mailto:|tel:|upi:|phonepe:|tez:|paytmmp:|#|\/|\.|assets\/|data:image\/)/i.test(s)) return s;
    return '#';
  }
  function hasFirebase() {
    var cfg = window.SAFAR_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && typeof firebase !== 'undefined');
  }
  function mergeCms(inc) {
    var base = JSON.parse(JSON.stringify(DEFAULT_CMS));
    if (!inc || typeof inc !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (inc[k] !== undefined) {
        if (Array.isArray(base[k])) base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        else if (base[k] && typeof base[k] === 'object') base[k] = Object.assign({}, base[k], inc[k]);
        else base[k] = inc[k];
      }
    });
    return base;
  }

  var cms = JSON.parse(JSON.stringify(DEFAULT_CMS));

  var I18N = {
    en: {
      toggleBtn: 'हिंदी',
      explore: 'EXPLORE CABS',
      bookings: 'My Bookings',
      apart: 'WHAT SETS SAFAR APART?',
      services: 'OUR SERVICES',
      tours: '🛕 DARSHAN & TOUR PACKAGES',
      tabs: { oneway: 'ONE WAY', roundtrip: 'ROUND TRIP', local: 'LOCAL', airport: 'AIRPORT' }
    },
    hi: {
      toggleBtn: 'EN',
      explore: 'कैब देखें (EXPLORE CABS)',
      bookings: 'मेरी बुकिंग्स',
      apart: 'सफर सबसे खास क्यों है?',
      services: 'हमारी सेवाएं',
      tours: '🛕 दर्शन एवं टूर पैकेज',
      tabs: { oneway: 'वन वे', roundtrip: 'राउंड ट्रिप', local: 'लोकल', airport: 'एयरपोर्ट' }
    }
  };

  function getDefaultDate(offset) {
    var d = new Date();
    d.setDate(d.getDate() + offset);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  var state = {
    view: 'home',
    lang: getStore('safar_web_lang', 'en'),
    activeTab: 'oneway',
    airportMode: 'pickup',
    fromCity: 'Rewa, Madhya Pradesh',
    toCity: 'Prayagraj, Uttar Pradesh',
    stops: [],
    distanceKm: 149,
    customKmOverride: null,
    localCity: 'Rewa, Madhya Pradesh',
    localPackageId: '8hr_80km',
    airportName: 'Rewa Airport (REW)',
    airportAddress: 'Govindgarh, Rewa, MP',
    startDate: getDefaultDate(1),
    startTime: '09:00',
    returnDate: getDefaultDate(2),
    filterCategory: 'All',
    carrierSelected: {},
    selectedCarId: null,
    paymentOption: 'partial',
    promoCode: '',
    bookings: getStore('safar_web_bookings', []),
    user: getStore('safar_web_user', { name: 'Safar Traveler', phone: '' }),
    lastBooking: null,
    lastPayNow: 0,
    lastWaMsg: '',
    lastUpiUri: ''
  };

  var activeHorizontalSliders = [];
  var activeBgIntervals = [];

  /* =========================================================================
     HELPERS, CAR IMAGES & LOGO
     ========================================================================= */
  var toastT = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.add('hidden'); }, 2600);
  }

  function copyTextSafe(text, msg) {
    var ta = document.createElement('textarea');
    ta.value = String(text);
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(msg || ('Copied: ' + text)); }
    catch (e) { showToast(String(text)); }
    document.body.removeChild(ta);
  }

  window.__safarImgError = function (img) {
    var file = img.getAttribute('data-file') || '';
    var step = Number(img.getAttribute('data-step') || '0');
    var clean = file.replace(/^\.\//, '').replace(/^assets\//, '');
    var fallbacks = [
      './assets/' + clean,
      './' + clean,
      'https://aksempires.github.io/Safar/' + clean,
      'https://aksempires.github.io/' + clean,
      'https://raw.githubusercontent.com/aksempires/Safar/main/' + clean,
      'https://raw.githubusercontent.com/aksempires/Safar/main/Images/' + clean,
      'https://raw.githubusercontent.com/aksempires/aksempires.github.io/main/' + clean
    ];
    if (clean && step < fallbacks.length) {
      img.setAttribute('data-step', String(step + 1));
      img.src = fallbacks[step];
    } else {
      img.onerror = null;
      img.parentElement.innerHTML = '<svg viewBox="0 0 120 60" class="w-full h-full"><path d="M12 42 L20 22 Q26 14 44 14 L78 14 Q90 14 98 24 L110 29 Q114 32 114 39 L114 44 L12 44 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/><circle cx="32" cy="44" r="8" fill="#1e293b"/><circle cx="92" cy="44" r="8" fill="#1e293b"/></svg>';
    }
  };

  window.__safarLogoErr = function (img) {
    if (img && img.parentElement) img.parentElement.innerHTML = SAFAR_LOGO_SVG;
  };

  function renderBrandLogoHTML() {
    var logo = (cms.brand && cms.brand.logo || '').trim();
    if (logo) {
      return '<img src="' + esc(safeUrl(logo)) + '" alt="Safar Logo" class="w-full h-full object-contain" onerror="window.__safarLogoErr(this)" />';
    }
    return SAFAR_LOGO_SVG;
  }

  function getCarVisual(car) {
    var src = (car.image || '').trim();
    if (!src) {
      return '<div class="w-24 h-16 rounded-xl border border-slate-200 bg-white p-1 flex items-center justify-center overflow-hidden shadow-sm shrink-0">'
        + '<svg viewBox="0 0 120 60" class="w-full h-full"><path d="M12 42 L20 22 Q26 14 44 14 L78 14 Q90 14 98 24 L110 29 Q114 32 114 39 L114 44 L12 44 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/><circle cx="32" cy="44" r="8" fill="#1e293b"/><circle cx="92" cy="44" r="8" fill="#1e293b"/></svg></div>';
    }
    var isRawUrl = /^(data:image\/|https?:\/\/)/i.test(src);
    return '<div class="w-24 h-16 rounded-xl border border-slate-200 bg-white p-1 flex items-center justify-center overflow-hidden shadow-sm shrink-0">'
      + '<img src="' + esc(safeUrl(src)) + '" data-file="' + (isRawUrl ? '' : esc(src)) + '" data-step="0" alt="' + esc(car.name) + '" class="w-full h-full object-contain" onerror="window.__safarImgError(this)" />'
      + '</div>';
  }

  /* =========================================================================
     DISTANCE ENGINE (FIXED ROUND-TRIP AUTO-UPDATE + EDITABLE KM)
     ========================================================================= */
  function normalizeCity(s) {
    return String(s || '').toLowerCase().split(',')[0].split('(')[0].trim();
  }

  function toNineEnding(km) {
    var n = Math.max(9, Math.round(Number(km) || 19));
    return Math.floor((n - 1) / 10) * 10 + 9;
  }

  function lookupRoutePair(fromStr, toStr) {
    var a = normalizeCity(fromStr);
    var b = normalizeCity(toStr);
    if (!a || !b || a === b) return null;
    var aliasA = a === 'allahabad' ? 'prayagraj' : (a === 'delhi' ? 'new delhi' : (a === 'bangalore' ? 'bengaluru' : (a === 'waidhan' ? 'singrauli' : a)));
    var aliasB = b === 'allahabad' ? 'prayagraj' : (b === 'delhi' ? 'new delhi' : (b === 'bangalore' ? 'bengaluru' : (b === 'waidhan' ? 'singrauli' : b)));

    var routes = cms.routes || [];
    for (var i = 0; i < routes.length; i++) {
      var rf = normalizeCity(routes[i].from);
      var rt = normalizeCity(routes[i].to);
      if ((rf === aliasA && rt === aliasB) || (rf === aliasB && rt === aliasA)) {
        return { ow: Number(routes[i].ow) || 149, rt: Number(routes[i].rt) || toNineEnding((Number(routes[i].ow) || 149) * 2) };
      }
    }
    if (aliasA === 'govindgarh' || aliasB === 'govindgarh') {
      var other = aliasA === 'govindgarh' ? aliasB : aliasA;
      var rr = lookupRoutePair('rewa', other);
      if (rr) return { ow: toNineEnding(rr.ow + 20), rt: toNineEnding(rr.rt + 40) };
    }
    return null;
  }

  function getRoundTripInfo() {
    var d1 = new Date(state.startDate + 'T' + (state.startTime || '09:00'));
    var d2 = new Date(state.returnDate + 'T21:00');
    var hrs = (d2 - d1) / 3600000;
    if (isNaN(hrs) || hrs <= 0) return { days: 1, hours: 6 };
    return { days: Math.max(1, Math.ceil(hrs / 24)), hours: Math.max(6, hrs) };
  }

  function computeAutoOutstationKm(isRT) {
    var pair = lookupRoutePair(state.fromCity, state.toCity);
    var stopsCount = state.stops.filter(function (s) { return s && s.trim(); }).length;
    var stopExtra = stopsCount * (isRT ? 30 : 20);
    if (pair) {
      var baseKm = isRT ? pair.rt : pair.ow;
      if (isRT) {
        var rtInfo = getRoundTripInfo();
        var minDayKm = rtInfo.days > 1 ? toNineEnding(Math.max(baseKm, rtInfo.days * 250)) : baseKm;
        return toNineEnding(minDayKm + stopExtra);
      }
      return toNineEnding(baseKm + stopExtra);
    }
    return toNineEnding((isRT ? 299 : 149) + stopExtra);
  }

  function getEffectiveOutstationKm() {
    var isRT = state.activeTab === 'roundtrip';
    if (state.customKmOverride && Number(state.customKmOverride) >= 10) {
      return Math.round(Number(state.customKmOverride));
    }
    return computeAutoOutstationKm(isRT);
  }

  function syncOutstationDistanceUI() {
    if (state.activeTab !== 'oneway' && state.activeTab !== 'roundtrip') return;
    var km = getEffectiveOutstationKm();
    state.distanceKm = km;
    var inp = document.getElementById('in-est-km');
    if (inp && document.activeElement !== inp) inp.value = km;
  }

  function calcAirportDist(airportName, addr) {
    var list = cms.airports || [];
    var ap = list[0];
    for (var i = 0; i < list.length; i++) if (list[i].name === airportName) { ap = list[i]; break; }
    if (!ap) return 29;
    var low = String(addr || '').toLowerCase();
    var dists = ap.distances || {};
    if (low.indexOf('govindgarh') !== -1 && dists.govindgarh) return toNineEnding(dists.govindgarh);
    var keys = Object.keys(dists);
    for (var j = 0; j < keys.length; j++) {
      if (keys[j] !== 'govindgarh' && low.indexOf(keys[j]) !== -1) return toNineEnding(dists[keys[j]]);
    }
    return toNineEnding(ap.defaultDist || 29);
  }

  function fmtDate(d, t) {
    if (!d) return '';
    var p = d.split('-');
    if (p.length !== 3) return d;
    var tf = t || '09:00';
    if (tf.indexOf(':') !== -1) {
      var tp = tf.split(':');
      var hh = parseInt(tp[0], 10);
      var mm = tp[1] || '00';
      var ap = hh >= 12 ? 'PM' : 'AM';
      hh = hh % 12 || 12;
      tf = (hh < 10 ? '0' + hh : hh) + ':' + mm + ' ' + ap;
    }
    return p[2] + '-' + p[1] + '-' + p[0] + ' | ' + tf;
  }

  /* =========================================================================
     PRICING ENGINE (Exact One-Way & Round-Trip Math)
     ========================================================================= */
  function calculateFare(car) {
    var c = cms.contact || {};
    var allowUnit = Number(c.driverAllowance) || 500;
    var gstPct = Number(c.gstPercent) || 5;
    var includedKms = 149, baseFare = 0, tripHours = 6;
    var isOneWayLike = state.activeTab === 'oneway' || state.activeTab === 'airport';

    if (state.activeTab === 'roundtrip') {
      var rtInfo = getRoundTripInfo();
      tripHours = rtInfo.hours;
      includedKms = getEffectiveOutstationKm();
      baseFare = Math.max(Number(car.minFare) || 599, Math.round(includedKms * Number(car.rtRate)));
    } else if (state.activeTab === 'oneway') {
      includedKms = getEffectiveOutstationKm();
      baseFare = Math.max(Number(car.minFare) || 599, Math.round(includedKms * Number(car.owRate)));
      tripHours = Math.max(6, Math.ceil(includedKms / 45));
    } else if (state.activeTab === 'airport') {
      includedKms = calcAirportDist(state.airportName, state.airportAddress);
      baseFare = Math.max(Number(car.minFare) || 599, Math.round(includedKms * Number(car.owRate)));
      tripHours = Math.max(6, Math.ceil(includedKms / 45));
    } else {
      var lpkgs = cms.localPackages || [];
      var pkg = lpkgs[3] || lpkgs[0] || { hours: 8, kms: 80, baseAddon: 1450 };
      for (var i = 0; i < lpkgs.length; i++) if (lpkgs[i].id === state.localPackageId) { pkg = lpkgs[i]; break; }
      includedKms = Number(pkg.kms) || 80;
      baseFare = Math.round(includedKms * Number(car.rtRate) + (Number(pkg.baseAddon) || 1450));
      tripHours = Number(pkg.hours) || 8;
    }

    var driverAllowance = state.activeTab === 'roundtrip'
      ? Math.max(1, Math.ceil(tripHours / 12)) * allowUnit
      : Math.max(1, Math.ceil(tripHours / 24)) * allowUnit;
    var gst = Math.round((baseFare + driverAllowance) * (gstPct / 100));
    var taxesAndCharges = driverAllowance + gst;
    var strikeFare = Math.round(baseFare / 0.88);
    var offPercent = Math.round(((strikeFare - baseFare) / strikeFare) * 100);
    return { includedKms: includedKms, baseFare: baseFare, strikeFare: strikeFare, offPercent: offPercent, driverAllowance: driverAllowance, gst: gst, gstPct: gstPct, taxesAndCharges: taxesAndCharges, isOneWayLike: isOneWayLike };
  }

  function getPromoDiscount(baseFare) {
    var code = String(state.promoCode || '').trim().toUpperCase();
    if (!code) return { amount: 0, label: '' };
    var list = cms.promos || [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if ((p.code || '').toUpperCase() === code) {
        if (baseFare < (Number(p.minFare) || 0)) return { amount: 0, label: p.code + ' (Min ₹' + p.minFare + ')' };
        var amt = p.type === 'percent'
          ? Math.min(Number(p.maxDiscount) || 500, Math.round(baseFare * (Number(p.value) / 100)))
          : Math.min(baseFare, Number(p.value) || 0);
        return { amount: amt, label: 'Promo (' + p.code + ')' };
      }
    }
    return { amount: 0, label: '' };
  }

  function computeTotals(car) {
    var c = cms.contact || {};
    var prepayDisc = Number(c.prepayDiscount) || 220;
    var fare = calculateFare(car);
    var hasCarrier = !!state.carrierSelected[car.id];
    var carrierFee = hasCarrier ? (Number(car.carrier) || 149) : 0;
    var promo = getPromoDiscount(fare.baseFare);
    var instantDiscount = (state.paymentOption === 'partial' || state.paymentOption === 'full') ? prepayDisc : 0;
    var totalSavings = instantDiscount + promo.amount;
    var grandTotal = Math.max(0, fare.baseFare + fare.taxesAndCharges + carrierFee - totalSavings);
    var partialAmt = Math.round(grandTotal * 0.25);
    var prepayTotal = Math.max(0, fare.baseFare + fare.taxesAndCharges + carrierFee - prepayDisc - promo.amount);
    var prepay25 = Math.round(prepayTotal * 0.25);
    return { fare: fare, hasCarrier: hasCarrier, carrierFee: carrierFee, promoAmt: promo.amount, promoLabel: promo.label, instantDiscount: instantDiscount, prepayDisc: prepayDisc, totalSavings: totalSavings, grandTotal: grandTotal, partialAmt: partialAmt, remainingAmt: grandTotal - partialAmt, prepayTotal: prepayTotal, prepay25: prepay25 };
  }

  function getMeta() {
    var stops = state.stops.filter(function (s) { return s && s.trim(); });
    var via = stops.length ? (' (via ' + stops.join(', ') + ')') : '';
    if (state.activeTab === 'oneway') return { type: 'One Way', route: state.fromCity + ' → ' + state.toCity + via, dt: fmtDate(state.startDate, state.startTime) };
    if (state.activeTab === 'roundtrip') return { type: 'Round Trip', route: state.fromCity + ' ↔ ' + state.toCity + via, dt: fmtDate(state.startDate, state.startTime) + ' | Return: ' + state.returnDate };
    if (state.activeTab === 'local') {
      var lpkgs = cms.localPackages || [];
      var pkg = lpkgs[3] || lpkgs[0] || { label: '8 hrs | 80 kms' };
      for (var i = 0; i < lpkgs.length; i++) if (lpkgs[i].id === state.localPackageId) { pkg = lpkgs[i]; break; }
      return { type: 'Local (' + pkg.label + ')', route: state.localCity, dt: fmtDate(state.startDate, state.startTime) };
    }
    var isP = state.airportMode === 'pickup';
    return { type: isP ? 'Airport Pickup' : 'Airport Drop', route: isP ? (state.airportName + ' → ' + state.airportAddress) : (state.airportAddress + ' → ' + state.airportName), dt: fmtDate(state.startDate, state.startTime) };
  }

  /* =========================================================================
     PERFECT AUTO-SLIDERS + 4-IMAGE CARD BACKGROUND CROSSFADE
     ========================================================================= */
  function stopAllSliders() {
    activeHorizontalSliders.forEach(function (s) { if (s.raf) cancelAnimationFrame(s.raf); });
    activeHorizontalSliders = [];
    activeBgIntervals.forEach(function (iv) { clearInterval(iv); });
    activeBgIntervals = [];
  }

  function initHorizontalAutoSlider(sliderId, speed) {
    var box = document.getElementById(sliderId);
    if (!box) return;
    var track = box.firstElementChild;
    if (!track || track.children.length < 2) return;

    var orig = track.innerHTML;
    track.innerHTML = orig + orig;

    var st = { paused: false, timer: null, raf: null, pos: 0 };
    var spd = speed || 0.52;

    function pause() { st.paused = true; clearTimeout(st.timer); }
    function resumeLater() {
      clearTimeout(st.timer);
      st.timer = setTimeout(function () { st.pos = box.scrollLeft; st.paused = false; }, 2200);
    }

    box.addEventListener('touchstart', pause, { passive: true });
    box.addEventListener('touchend', resumeLater, { passive: true });
    box.addEventListener('pointerdown', pause);
    box.addEventListener('pointerup', resumeLater);
    box.addEventListener('mouseenter', pause);
    box.addEventListener('mouseleave', resumeLater);

    function tick() {
      if (!st.paused && state.view === 'home') {
        var half = track.scrollWidth / 2;
        if (half > 0) {
          st.pos += spd;
          if (st.pos >= half) st.pos = 0;
          box.scrollLeft = st.pos;
        }
      }
      st.raf = requestAnimationFrame(tick);
    }
    st.raf = requestAnimationFrame(tick);
    activeHorizontalSliders.push(st);
  }

  function startAllCardBgAutoSliders() {
    document.querySelectorAll('[data-bg-slider]').forEach(function (wrap, gIdx) {
      var imgs = wrap.querySelectorAll('.bg-slide-img');
      if (imgs.length < 2) return;
      var card = wrap.parentElement;
      var dots = card ? card.querySelectorAll('.bg-slide-dot') : [];
      var cur = 0;
      var iv = setInterval(function () {
        if (state.view !== 'home') return;
        imgs[cur].classList.remove('is-active');
        if (dots[cur]) dots[cur].classList.remove('is-active');
        cur = (cur + 1) % imgs.length;
        imgs[cur].classList.add('is-active');
        if (dots[cur]) dots[cur].classList.add('is-active');
      }, 3000 + (gIdx % 3) * 450);
      activeBgIntervals.push(iv);
    });
  }

  function buildBgSliderMarkup(bgImages, isWedding) {
    var valid = (Array.isArray(bgImages) ? bgImages : []).map(function (x) { return String(x || '').trim(); }).filter(Boolean).slice(0, 4);
    if (!valid.length) return { hasBg: false, bgHtml: '', dotsHtml: '' };
    var imgsHtml = valid.map(function (src, idx) {
      return '<img class="bg-slide-img' + (idx === 0 ? ' is-active' : '') + '" src="' + esc(safeUrl(src)) + '" alt="" loading="lazy" />';
    }).join('');
    var scrimClass = isWedding ? 'bg-slide-scrim-wedding' : 'bg-slide-scrim';
    var dotsHtml = valid.length > 1
      ? valid.map(function (_, idx) { return '<span class="bg-slide-dot' + (idx === 0 ? ' is-active' : '') + '"></span>'; }).join('')
      : '';
    return {
      hasBg: true,
      bgHtml: '<div class="bg-slide-wrap" data-bg-slider="1">' + imgsHtml + '<div class="' + scrimClass + '"></div></div>',
      dotsHtml: dotsHtml
    };
  }

  /* =========================================================================
     DYNAMIC RENDERING (HEADER, MENU, SLIDERS, TOURS, WEDDING, REVIEWS, FOOTER)
     ========================================================================= */
  function renderDynamicWebContent() {
    stopAllSliders();
    var b = cms.brand || {};
    var c = cms.contact || {};
    var cleanTel = String(c.phoneDisplay || '+91 7804872610').replace(/[^\d+]/g, '');

    document.getElementById('nav-logo-wrap').innerHTML = renderBrandLogoHTML();
    document.getElementById('nav-brand-name').textContent = b.name || 'SAFAR';
    document.getElementById('nav-brand-badge').textContent = b.badge || '6 YEARS';
    document.getElementById('nav-brand-sub').textContent = b.subtitle || 'Car Rentals & Taxi • AKS Empire';
    document.getElementById('nav-call-link').href = 'tel:' + cleanTel;
    document.getElementById('nav-call-text').textContent = c.phoneDisplay || '+91 7804872610';
    document.getElementById('mob-call-link').href = 'tel:' + cleanTel;
    document.getElementById('mob-call-link').textContent = '24×7 Call: ' + (c.phoneDisplay || '+91 7804872610');
    document.getElementById('account-support-call').href = 'tel:' + cleanTel;
    document.getElementById('footer-call-btn').href = 'tel:' + cleanTel;
    document.getElementById('footer-phone-text').textContent = c.phoneDisplay || '+91 7804872610';
    document.getElementById('footer-office').textContent = c.office || 'Ward 09, Govindgarh, Rewa, Madhya Pradesh';
    document.getElementById('footer-copyright').textContent = c.footerCopyright || '© 2026 Safar – Car Rentals & Taxi | An AKS Empire Venture';

    /* Dynamic Navigation Menu (Desktop + Mobile) */
    var visMenu = (cms.menu || []).filter(function (m) { return m.visible !== false && m.label; });
    document.getElementById('desktop-menu-links').innerHTML = visMenu.map(function (m) {
      var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="hover:text-ocean-light transition">' + esc(m.label) + '</a>';
    }).join('');
    document.getElementById('mobile-menu-links').innerHTML = visMenu.map(function (m) {
      var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800">' + esc(m.label) + '</a>';
    }).join('');

    /* Hero & Trust Bar & About */
    document.getElementById('hero-badge').textContent = b.heroBadge || 'AKS Lifestyle & Services • Govindgarh, Rewa (M.P.)';
    document.getElementById('hero-headline').textContent = state.lang === 'hi' ? 'सफर के 6 गौरवशाली वर्ष' : (b.heroHeadline || 'CELEBRATING 6 YEARS OF SAFAR');
    document.getElementById('hero-subline').textContent = state.lang === 'hi' ? 'विंध्य की प्रीमियर इंटरसिटी, लोकल व एयरपोर्ट कैब सेवा' : (b.heroSubline || "VINDHYA'S PREMIER INTERCITY, LOCAL & AIRPORT CABS");
    document.getElementById('trust-rating-val').textContent = 'Google ' + (b.rating || '4.9') + '★';
    document.getElementById('trust-trips-val').textContent = (b.happyTrips || '2,500+') + ' Vindhya Reviews';
    document.getElementById('sec-reviews-title').textContent = '⭐ ' + (b.rating || '4.9') + '★ RATED IN VINDHYA';
    document.getElementById('sec-reviews-sub').textContent = (b.happyTrips || '2,500+') + ' Happy Trips';

    document.getElementById('about-badge').textContent = b.aboutBadge || 'About Safar • AKS Empire';
    document.getElementById('about-title').textContent = b.aboutTitle || "Vindhya's Premier Intercity and Local Cab Services";
    document.getElementById('about-p1').textContent = b.aboutP1 || '';
    document.getElementById('about-p2').textContent = b.aboutP2 || '';

    /* City Datalist */
    var cityMap = {};
    (cms.routes || []).forEach(function (r) { if (r.from) cityMap[r.from] = true; if (r.to) cityMap[r.to] = true; });
    document.getElementById('city-suggestions').innerHTML = Object.keys(cityMap).map(function (ct) {
      return '<option value="' + esc(ct) + '"></option>';
    }).join('');

    /* Carousel 1: Top Promos, Offers & Trusted Drivers */
    document.getElementById('promo-track').innerHTML = (cms.banners || []).map(function (bn) {
      if (bn.type === 'celebrate') {
        return '<div class="web-promo-slide rounded-2xl bg-gradient-to-br from-[#005b8f] via-[#0d8abc] to-[#1ca2d8] p-5 text-white shadow-lg flex flex-col justify-between">'
          + '<div><span class="inline-block bg-amber-300 text-slate-900 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">' + esc(bn.kicker || 'CELEBRATING') + '</span>'
          + '<h3 class="text-xl font-black mt-2 leading-tight">' + esc(bn.title) + '</h3>'
          + '<p class="text-xs text-sky-100 mt-1">' + esc(bn.subtitle) + '</p></div>'
          + '<div class="mt-3"><button type="button" data-service-tab="oneway" class="bg-white text-ocean-primary text-xs font-extrabold px-3.5 py-1.5 rounded-lg shadow-sm">' + esc(bn.btnText || 'Explore One-Way') + '</button></div>'
          + '</div>';
      }
      if (bn.type === 'offer') {
        return '<div class="web-promo-slide rounded-2xl bg-gradient-to-br from-[#0f4c75] via-[#1b6ca8] to-[#3282b8] p-5 text-white shadow-lg flex flex-col justify-between">'
          + '<div><span class="inline-block bg-white/20 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">' + esc(bn.kicker || 'ZERO ADVANCE') + '</span>'
          + '<h3 class="text-xl font-black mt-2 leading-tight">' + esc(bn.title) + '</h3>'
          + '<p class="text-xs text-sky-100 mt-1">' + esc(bn.subtitle) + '</p></div>'
          + '<div class="mt-3 flex items-center justify-between">'
          + (bn.code ? '<button type="button" data-apply-promo="' + esc(bn.code) + '" class="bg-amber-300 text-slate-900 text-xs font-extrabold px-3.5 py-1.5 rounded-lg shadow-sm">' + esc(bn.btnText || ('Apply ' + bn.code)) + '</button>' : '')
          + '</div></div>';
      }
      if (bn.type === 'first') {
        return '<div class="web-promo-slide rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-cta-orange p-5 text-white shadow-lg flex flex-col justify-between">'
          + '<div><span class="inline-block bg-slate-900/25 text-amber-100 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">' + esc(bn.kicker || 'FIRST RIDE') + '</span>'
          + '<h3 class="text-xl font-black mt-2 leading-tight">' + esc(bn.title) + '</h3>'
          + '<p class="text-xs text-amber-50 mt-1">' + esc(bn.subtitle) + '</p></div>'
          + '<div class="mt-3"><button type="button" data-apply-promo="' + esc(bn.code || 'AKS100') + '" class="bg-white text-cta-orange text-xs font-extrabold px-3.5 py-1.5 rounded-lg shadow-sm">' + esc(bn.btnText || 'Apply AKS100') + '</button></div>'
          + '</div>';
      }
      return '<div class="web-promo-slide rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-5 text-white shadow-lg flex flex-col justify-between">'
        + '<div><span class="inline-block bg-white/20 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">' + esc(bn.kicker || 'TRUSTED DRIVERS') + '</span>'
        + '<h3 class="text-xl font-black mt-2 leading-tight">' + esc(bn.title) + '</h3>'
        + '<p class="text-xs text-emerald-50 mt-1">' + esc(bn.subtitle) + '</p></div>'
        + '<div class="mt-3"><button type="button" data-service-tab="roundtrip" class="bg-white text-emerald-800 text-xs font-extrabold px-3.5 py-1.5 rounded-lg shadow-sm">' + esc(bn.btnText || 'Explore Fleet') + '</button></div>'
        + '</div>';
    }).join('');

    /* Carousel 2: Darshan & Tour Packages (4 Auto-Sliding BG Photos Each) */
    var tagColors = { amber: 'bg-amber-100 text-amber-800', sky: 'bg-sky-100 text-ocean-primary', orange: 'bg-orange-100 text-orange-800', rose: 'bg-rose-100 text-rose-800' };
    document.getElementById('packages-track').innerHTML = (cms.packages || []).map(function (pkg, idx) {
      var bgObj = buildBgSliderMarkup(pkg.bgImages, false);
      var hasBg = bgObj.hasBg;
      var cardCls = hasBg ? 'bg-slate-900 border border-white/25 text-white' : 'bg-white border border-slate-200 text-slate-900';
      var tagCls = hasBg ? 'bg-amber-400 text-slate-900' : (tagColors[pkg.tagColor] || 'bg-amber-100 text-amber-800');
      var kmCls = hasBg ? 'text-sky-100' : 'text-slate-500';
      var priceCls = hasBg ? 'text-amber-300' : 'text-ocean-primary';
      var km = (pkg.tripMode === 'oneway' ? pkg.owKm : pkg.rtKm) || 179;
      var mTxt = pkg.tripMode === 'oneway' ? 'One Way' : 'Round Trip';
      return '<button type="button" data-pkg-idx="' + idx + '" class="web-tour-slide ' + cardCls + '">'
        + bgObj.bgHtml
        + '<div class="relative z-10 flex items-center justify-between gap-1 w-full">'
        + '<span class="inline-block ' + tagCls + ' text-[10px] font-extrabold px-2.5 py-0.5 rounded-md">' + esc(pkg.tag || 'TOUR') + '</span>'
        + (bgObj.dotsHtml ? '<div class="bg-slide-dots">' + bgObj.dotsHtml + '</div>' : '')
        + '</div>'
        + '<div class="relative z-10 mt-3">'
        + '<div class="text-base font-black leading-tight">' + esc(pkg.title) + '</div>'
        + '<div class="text-xs ' + kmCls + ' mt-1">' + esc(km) + ' km ' + mTxt + '</div>'
        + '<div class="text-sm font-black ' + priceCls + ' mt-2">From ₹' + Number(pkg.price || 0).toLocaleString('en-IN') + '</div>'
        + '</div></button>';
    }).join('');

    /* Darshan Modal Grid */
    document.getElementById('darshan-modal-grid').innerHTML = (cms.packages || []).map(function (pkg, idx) {
      var km = (pkg.tripMode === 'oneway' ? pkg.owKm : pkg.rtKm) || 179;
      return '<button type="button" data-pkg-idx="' + idx + '" class="text-left p-3.5 rounded-2xl border border-slate-200 hover:border-cta-orange hover:bg-amber-50/50 transition">'
        + '<div class="text-sm font-black text-slate-900">' + esc(pkg.title) + '</div>'
        + '<div class="text-xs text-slate-500">' + esc(km) + ' km ' + (pkg.tripMode === 'oneway' ? 'One Way' : 'Round Trip') + ' • From ₹' + Number(pkg.price || 0).toLocaleString('en-IN') + '</div>'
        + '</button>';
    }).join('');

    /* Wedding Banner (4 Auto-Sliding BG Photos) */
    var w = cms.wedding || {};
    document.getElementById('wedding-badge').textContent = w.badge || '💍 WEDDING & VIP FLEET';
    document.getElementById('wedding-card-title').textContent = w.title || 'Scorpio N • Innova Crysta • Hyundai Verna';
    document.getElementById('wedding-card-sub').textContent = w.subtitle || '';
    document.getElementById('btn-wedding-cta').textContent = w.btnText || 'Book Wedding / VIP';
    var wBg = buildBgSliderMarkup(w.bgImages, true);
    var wHost = document.getElementById('wedding-bg-slider');
    if (wBg.hasBg) {
      wHost.outerHTML = wBg.bgHtml.replace('class="bg-slide-wrap"', 'id="wedding-bg-slider" class="bg-slide-wrap"');
      document.getElementById('wedding-bg-dots').innerHTML = wBg.dotsHtml;
    } else {
      wHost.innerHTML = '';
      wHost.removeAttribute('data-bg-slider');
      document.getElementById('wedding-bg-dots').innerHTML = '';
    }

    /* Carousel 3: Customer Reviews */
    document.getElementById('reviews-track').innerHTML = (cms.reviews || []).map(function (rv) {
      var st = '';
      for (var i = 0; i < (Number(rv.stars) || 5); i++) st += '★';
      return '<div class="web-review-slide bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">'
        + '<div class="flex items-center justify-between gap-2"><span class="text-sm font-extrabold text-slate-900">' + esc(rv.name) + '</span><span class="text-xs text-amber-500">' + st + '</span></div>'
        + '<p class="text-[11px] font-bold text-ocean-primary mt-0.5">' + esc(rv.route) + '</p>'
        + '<p class="text-xs text-slate-600 mt-1.5 leading-relaxed">"' + esc(rv.quote) + '"</p>'
        + '</div>';
    }).join('');

    /* Directory Routes, Airports, Fleet Chips (NO /km rates!), Our Units */
    document.getElementById('directory-routes').innerHTML = (cms.routes || []).slice(0, 10).map(function (r) {
      return '<button type="button" data-quick-route="' + esc(r.from) + '|' + esc(r.to) + '|oneway" class="text-left hover:underline">'
        + esc(r.from.split(',')[0]) + ' to ' + esc(r.to.split(',')[0]) + ' (' + esc(r.ow) + ' km)</button>';
    }).join('');

    document.getElementById('directory-airports').innerHTML = (cms.airports || []).map(function (a) {
      return '<button type="button" data-quick-airport="' + esc(a.name) + '" class="text-left hover:underline">' + esc(a.name) + '</button>';
    }).join('');

    document.getElementById('directory-fleet').innerHTML = (cms.fleet || []).map(function (car) {
      var cat = car.isPremium ? 'Premium' : car.category;
      return '<button type="button" data-quick-fleet="' + esc(cat) + '" class="bg-white border border-slate-200 hover:border-ocean-light text-slate-700 hover:text-ocean-primary text-xs font-bold px-3.5 py-1.5 rounded-full transition">'
        + esc(car.name) + ' (' + esc(car.category) + ')</button>';
    }).join('');

    document.getElementById('units-grid').innerHTML = (cms.units || []).map(function (u) {
      return '<a href="' + esc(safeUrl(u.link)) + '" target="_blank" rel="noopener noreferrer" class="bg-white border border-slate-200 hover:border-ocean-light hover:shadow-sm rounded-2xl p-3.5 flex items-center justify-center text-center min-h-[54px] transition">'
        + '<span class="text-xs font-extrabold text-slate-900 tracking-tight">' + esc(u.name) + '</span></a>';
    }).join('');

    /* Start Perfect Auto-Sliders + 4-BG Crossfades */
    initHorizontalAutoSlider('promo-slider', 0.55);
    initHorizontalAutoSlider('packages-slider', 0.48);
    initHorizontalAutoSlider('reviews-slider', 0.44);
    startAllCardBgAutoSliders();
  }

  /* =========================================================================
     VIEWS, BOOKING FORM, RESULTS & CHECKOUT
     ========================================================================= */
  function setView(v) {
    state.view = v;
    ['home', 'results', 'checkout'].forEach(function (id) {
      document.getElementById('view-' + id).classList.toggle('hidden', id !== v);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function applyLanguage() {
    var d = I18N[state.lang] || I18N.en;
    document.getElementById('btn-lang-toggle').textContent = d.toggleBtn;
    document.getElementById('btn-explore-cabs').textContent = d.explore;
    document.getElementById('nav-bookings-text').textContent = d.bookings;
    document.getElementById('sec-apart-title').textContent = d.apart;
    document.getElementById('sec-services-title').textContent = d.services;
    document.getElementById('sec-tours-title').textContent = d.tours;
    ['oneway', 'roundtrip', 'local', 'airport'].forEach(function (t) {
      document.getElementById('tab-' + t).textContent = d.tabs[t];
    });
    document.getElementById('hero-headline').textContent = state.lang === 'hi' ? 'सफर के 6 गौरवशाली वर्ष' : ((cms.brand && cms.brand.heroHeadline) || 'CELEBRATING 6 YEARS OF SAFAR');
    document.getElementById('hero-subline').textContent = state.lang === 'hi' ? 'विंध्य की प्रीमियर इंटरसिटी, लोकल व एयरपोर्ट कैब सेवा' : ((cms.brand && cms.brand.heroSubline) || "VINDHYA'S PREMIER INTERCITY, LOCAL & AIRPORT CABS");
  }

  function renderTabs() {
    ['oneway', 'roundtrip', 'local', 'airport'].forEach(function (t) {
      var el = document.getElementById('tab-' + t);
      el.className = t === state.activeTab
        ? 'py-3.5 sm:py-4 px-2 text-xs sm:text-sm font-extrabold tracking-wide uppercase transition border-b-2 border-ocean-light bg-ocean-light text-white'
        : 'py-3.5 sm:py-4 px-2 text-xs sm:text-sm font-extrabold tracking-wide uppercase transition border-b-2 border-transparent text-slate-600 hover:bg-slate-100';
    });
  }

  function renderBookingForm() {
    var c = document.getElementById('booking-form-fields');
    if (state.activeTab === 'oneway' || state.activeTab === 'roundtrip') {
      var isRT = state.activeTab === 'roundtrip';
      var est = getEffectiveOutstationKm();
      state.distanceKm = est;

      var stopsHTML = state.stops.map(function (s, i) {
        return '<div class="flex items-center gap-2 bg-ocean-tint border border-sky-200 rounded-xl px-3 py-2">'
          + '<span class="text-xs font-bold text-ocean-primary">Stop ' + (i + 1) + ':</span>'
          + '<input data-stop-idx="' + i + '" list="city-suggestions" value="' + esc(s) + '" placeholder="Enter stop city" class="flex-1 bg-transparent text-xs font-bold focus:outline-none"/>'
          + '<button type="button" data-del-stop="' + i + '" class="text-rose-500 font-bold text-xs px-1">✕</button></div>';
      }).join('');

      c.innerHTML =
        '<div class="grid grid-cols-1 sm:grid-cols-2 ' + (isRT ? 'lg:grid-cols-5' : 'lg:grid-cols-4') + ' gap-3 items-end">'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">'
        + '<label class="block text-[10px] font-extrabold uppercase text-slate-500">FROM</label>'
        + '<input id="in-from" list="city-suggestions" value="' + esc(state.fromCity) + '" placeholder="Pickup City" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'

        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 relative">'
        + '<button type="button" id="btn-swap" title="Swap Cities" aria-label="Swap Cities" class="absolute right-4 -top-4 sm:right-auto sm:-left-4 sm:top-1/2 sm:-translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-ocean-light hover:bg-ocean-soft active:scale-90 transition">'
        + '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/></svg></button>'
        + '<label class="block text-[10px] font-extrabold uppercase text-slate-500">TO</label>'
        + '<input id="in-to" list="city-suggestions" value="' + esc(state.toCity) + '" placeholder="Drop City" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'

        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">PICK UP DATE</label>'
        + '<input id="in-date" type="date" value="' + esc(state.startDate) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'

        + (isRT ? '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">RETURN DATE</label><input id="in-ret-date" type="date" value="' + esc(state.returnDate) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>' : '')

        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">PICK UP AT</label>'
        + '<input id="in-time" type="time" value="' + esc(state.startTime) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'
        + '</div>'

        + (stopsHTML ? '<div class="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">' + stopsHTML + '</div>' : '')

        + '<div class="mt-3.5 flex flex-wrap items-center justify-between gap-2">'
        + '<button type="button" id="btn-add-stop" class="border border-ocean-light text-ocean-light hover:bg-ocean-soft text-xs font-bold px-3 py-1.5 rounded-lg transition">+ Add Stop</button>'
        + '<div class="inline-flex items-center gap-1.5 bg-ocean-soft border border-sky-200 text-ocean-primary text-xs font-extrabold px-3 py-1 rounded-full">'
        + '<span>' + (isRT ? 'Round Trip Distance:' : 'Estimated Distance:') + '</span>'
        + '<input id="in-est-km" type="number" min="10" max="5000" value="' + est + '" class="dist-edit-input" aria-label="Distance in km" />'
        + '<span>km</span></div></div>';
    } else if (state.activeTab === 'local') {
      var lpkgs = cms.localPackages || [];
      c.innerHTML =
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">CITY</label><input id="in-local-city" list="city-suggestions" value="' + esc(state.localCity) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">PICK UP DATE</label><input id="in-date" type="date" value="' + esc(state.startDate) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">PICK UP AT</label><input id="in-time" type="time" value="' + esc(state.startTime) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">SELECT PACKAGE</label>'
        + '<select id="in-local-pkg" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5">'
        + lpkgs.map(function (p) { return '<option value="' + esc(p.id) + '" ' + (p.id === state.localPackageId ? 'selected' : '') + '>' + esc(p.label) + '</option>'; }).join('')
        + '</select></div></div>';
    } else {
      var isP = state.airportMode === 'pickup';
      var airports = cms.airports || [];
      var dist = calcAirportDist(state.airportName, state.airportAddress);
      c.innerHTML =
        '<div class="flex items-center gap-2 mb-3">'
        + '<button type="button" data-air-mode="pickup" class="px-4 py-1.5 rounded-full text-xs font-extrabold transition ' + (isP ? 'bg-ocean-light text-white' : 'bg-slate-100 text-slate-600') + '">PICKUP FROM AIRPORT</button>'
        + '<button type="button" data-air-mode="drop" class="px-4 py-1.5 rounded-full text-xs font-extrabold transition ' + (!isP ? 'bg-ocean-light text-white' : 'bg-slate-100 text-slate-600') + '">DROP TO AIRPORT</button>'
        + '</div>'
        + '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">AIRPORT</label>'
        + '<select id="in-airport" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5">'
        + airports.map(function (a) { return '<option value="' + esc(a.name) + '" ' + (a.name === state.airportName ? 'selected' : '') + '>' + esc(a.name) + '</option>'; }).join('')
        + '</select></div>'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">' + (isP ? 'DROP ADDRESS' : 'PICKUP ADDRESS') + '</label><input id="in-air-addr" list="city-suggestions" value="' + esc(state.airportAddress) + '" placeholder="City / Address" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">PICK UP DATE</label><input id="in-date" type="date" value="' + esc(state.startDate) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'
        + '<div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"><label class="block text-[10px] font-extrabold uppercase text-slate-500">PICK UP AT</label><input id="in-time" type="time" value="' + esc(state.startTime) + '" class="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none mt-0.5"/></div>'
        + '</div>'
        + '<div class="mt-3 flex justify-end"><span id="est-air-badge" class="bg-ocean-soft border border-sky-200 text-ocean-primary text-xs font-extrabold px-3 py-1 rounded-full">Estimated Airport Distance: ' + dist + ' km</span></div>';
    }
  }

  function openResults() {
    var meta = getMeta();
    document.getElementById('res-trip-type').textContent = meta.type;
    document.getElementById('res-route-title').textContent = meta.route;
    document.getElementById('res-datetime-sub').textContent = meta.dt;
    document.getElementById('oneway-info-banner').classList.toggle('hidden', !(state.activeTab === 'oneway' || state.activeTab === 'airport'));
    renderFilters();
    renderFleet();
    setView('results');
  }

  function renderFilters() {
    var cats = ['All', 'Hatchback', 'Sedan', 'SUV', 'Premium'];
    document.getElementById('filter-pills').innerHTML = cats.map(function (c) {
      return '<button type="button" data-filter="' + c + '" class="px-4 py-1.5 rounded-full text-xs font-bold border transition shrink-0 '
        + (state.filterCategory === c ? 'bg-ocean-light border-ocean-light text-white' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50')
        + '">' + c + '</button>';
    }).join('');
  }

  /* PUBLIC RESULTS CAB CARDS — ZERO /km RATE SHOWN! */
  function renderFleet() {
    var list = (cms.fleet || [])
      .filter(function (c) { return state.filterCategory === 'All' || (state.filterCategory === 'Premium' ? !!c.isPremium : c.category === state.filterCategory); })
      .map(function (car) { return { car: car, fare: calculateFare(car) }; })
      .sort(function (a, b) { return a.fare.baseFare - b.fare.baseFare; });

    document.getElementById('fleet-list').innerHTML = list.map(function (entry) {
      var car = entry.car, fare = entry.fare;
      var hasC = !!state.carrierSelected[car.id];
      var carrierAmt = Number(car.carrier) || 149;
      var disp = fare.baseFare + (hasC ? carrierAmt : 0);
      var strike = fare.strikeFare + (hasC ? carrierAmt : 0);
      return '<div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition">'
        + '<div class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">'
        + '<div class="flex items-center gap-4">'
        + getCarVisual(car)
        + '<div><div class="flex items-center gap-2 flex-wrap">'
        + '<h3 class="text-base sm:text-lg font-black text-slate-900">' + esc(car.name) + '</h3>'
        + '<span class="text-[10px] font-bold bg-ocean-soft text-ocean-primary px-2 py-0.5 rounded-full">' + esc(car.tag || car.category) + '</span>'
        + '<span class="text-[10px] font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">★ ' + esc(car.rating || '4.8') + '</span>'
        + '</div>'
        + '<p class="text-xs text-slate-500 mt-0.5">' + esc(car.category) + ' • ' + esc(car.fuel) + ' • 👤 ' + esc(car.seats) + ' Seats • 🧳 ' + esc(car.bags) + ' Bags • ❄️ AC</p>'
        + '<p class="text-xs font-extrabold text-ocean-primary mt-1">' + fare.includedKms + ' kms included • All-inclusive base fare</p>'
        + '</div></div>'

        + '<div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">'
        + '<div class="text-left sm:text-right">'
        + '<div class="flex items-center sm:justify-end gap-2"><span class="text-xs text-slate-400 line-through">₹' + strike.toLocaleString('en-IN') + '</span>'
        + '<span class="text-[10px] font-extrabold bg-emerald-600 text-white px-1.5 py-0.5 rounded">' + fare.offPercent + '% OFF</span></div>'
        + '<div class="text-2xl font-black text-ocean-light leading-tight">₹' + disp.toLocaleString('en-IN') + '</div>'
        + '<div class="text-[11px] text-slate-500">+ ₹' + fare.taxesAndCharges.toLocaleString('en-IN') + ' (Taxes &amp; Charges)</div>'
        + '</div>'
        + '<button type="button" data-select-car="' + esc(car.id) + '" class="bg-cta-orange hover:bg-cta-hover active:scale-95 text-white text-xs font-black uppercase tracking-wide px-5 py-3 rounded-xl shadow-md transition">SELECT CAB</button>'
        + '</div></div>'
        + '<label class="bg-slate-50 border-t border-slate-100 px-5 py-2 flex items-center justify-between cursor-pointer text-xs font-semibold text-slate-700">'
        + '<span>✨ Add Luggage Carrier @ ₹' + carrierAmt + '</span>'
        + '<input type="checkbox" data-carrier="' + esc(car.id) + '" ' + (hasC ? 'checked' : '') + ' class="w-4 h-4 accent-ocean-primary cursor-pointer"/></label></div>';
    }).join('');
  }

  function findCar(id) {
    var fl = cms.fleet || [];
    for (var i = 0; i < fl.length; i++) if (fl[i].id === id) return fl[i];
    return fl[0];
  }

  function openCheckout(carId) {
    var car = findCar(carId);
    if (!car) return;
    state.selectedCarId = car.id;
    state.paymentOption = 'partial';
    document.getElementById('cust-name').value = state.user.name === 'Safar Traveler' ? '' : (state.user.name || '');
    document.getElementById('cust-phone').value = state.user.phone || '';
    document.getElementById('promo-input').value = state.promoCode || '';

    if (state.activeTab === 'local') {
      document.getElementById('cust-pickup').value = state.localCity;
      document.getElementById('cust-drop').value = state.localCity;
    } else if (state.activeTab === 'airport') {
      var isP = state.airportMode === 'pickup';
      document.getElementById('cust-pickup').value = isP ? state.airportName : state.airportAddress;
      document.getElementById('cust-drop').value = isP ? state.airportAddress : state.airportName;
    } else {
      document.getElementById('cust-pickup').value = state.fromCity;
      document.getElementById('cust-drop').value = state.toCity;
    }
    updateCheckoutUI();
    setView('checkout');
  }

  function updateCheckoutUI() {
    var car = findCar(state.selectedCarId);
    if (!car) return;
    var ct = cms.contact || {};
    var meta = getMeta();
    var t = computeTotals(car);

    document.getElementById('chk-header-route').textContent = meta.route;
    document.getElementById('chk-header-sub').textContent = meta.dt + ' • ' + meta.type;
    document.getElementById('chk-car-visual').innerHTML = getCarVisual(car);
    document.getElementById('chk-car-name').textContent = car.name;
    document.getElementById('chk-car-sub').textContent = car.category + ' • ' + car.fuel + ' • AC';
    document.getElementById('chk-kms-pill').textContent = t.fare.includedKms + ' kms included';
    document.getElementById('chk-base-fare').textContent = '₹' + (t.fare.baseFare + t.carrierFee).toLocaleString('en-IN');
    document.getElementById('chk-taxes-line').textContent = '+ ₹' + t.fare.taxesAndCharges.toLocaleString('en-IN') + ' (Taxes)';

    document.getElementById('checkout-promo-chips').innerHTML = (cms.promos || []).map(function (p) {
      var act = state.promoCode === (p.code || '').toUpperCase();
      return '<button type="button" data-chk-promo="' + esc(p.code) + '" class="text-[11px] font-extrabold px-2.5 py-1 rounded-lg border transition '
        + (act ? 'bg-ocean-primary text-white border-ocean-primary' : 'bg-ocean-soft text-ocean-primary border-sky-200') + '">'
        + esc(p.code) + ' • ' + esc(p.label || '') + '</button>';
    }).join('');

    document.getElementById('pay-badge-partial').textContent = 'Save ₹' + t.prepayDisc;
    document.getElementById('pay-badge-full').textContent = 'Save ₹' + t.prepayDisc;
    document.getElementById('pay-val-partial').textContent = '₹' + t.prepay25.toLocaleString('en-IN');
    document.getElementById('pay-val-full').textContent = '₹' + t.prepayTotal.toLocaleString('en-IN');

    ['zero', 'partial', 'full'].forEach(function (opt) {
      document.getElementById('pay-opt-' + opt).className = opt === state.paymentOption
        ? 'rounded-xl border-2 border-ocean-light bg-ocean-soft p-2.5 text-center relative transition'
        : 'rounded-xl border border-slate-200 bg-white p-2.5 text-center relative transition';
    });

    var sb = document.getElementById('chk-savings-banner');
    if (t.totalSavings > 0) { sb.classList.remove('hidden'); sb.textContent = '🎉 You saved ₹' + t.totalSavings.toLocaleString('en-IN') + ' on this booking!'; }
    else sb.classList.add('hidden');

    document.getElementById('chk-reserve-note').textContent = state.paymentOption === 'zero'
      ? ('Book at ₹0 now, pay ₹' + t.grandTotal.toLocaleString('en-IN') + ' to driver')
      : (state.paymentOption === 'partial'
        ? ('Pay ₹' + t.partialAmt.toLocaleString('en-IN') + ' now via UPI, balance ₹' + t.remainingAmt.toLocaleString('en-IN') + ' to driver')
        : ('Pay full ₹' + t.grandTotal.toLocaleString('en-IN') + ' now — zero balance to driver'));

    /* Fare Breakup Sync */
    document.getElementById('fb-kms-label').textContent = t.fare.includedKms + ' kms';
    document.getElementById('fb-base-fare').textContent = '₹' + t.fare.baseFare.toLocaleString('en-IN');
    document.getElementById('fb-tax-toll').textContent = t.fare.isOneWayLike ? 'Included' : 'Extra as actual';
    document.getElementById('fb-carrier-row').classList.toggle('hidden', !t.hasCarrier);
    document.getElementById('fb-carrier-val').textContent = '₹' + t.carrierFee;
    document.getElementById('fb-driver-allow').textContent = '₹' + t.fare.driverAllowance.toLocaleString('en-IN');
    document.getElementById('fb-gst-label').textContent = 'GST (' + t.fare.gstPct + '%)';
    document.getElementById('fb-gst').textContent = '₹' + t.fare.gst.toLocaleString('en-IN');
    document.getElementById('fb-instant-row').classList.toggle('hidden', t.instantDiscount === 0);
    document.getElementById('fb-instant-val').textContent = '- ₹' + t.instantDiscount;
    document.getElementById('fb-promo-row').classList.toggle('hidden', t.promoAmt === 0);
    document.getElementById('fb-promo-label').textContent = t.promoLabel;
    document.getElementById('fb-promo-val').textContent = '- ₹' + t.promoAmt;
    document.getElementById('fb-grand-total').textContent = '₹' + t.grandTotal.toLocaleString('en-IN');
    document.getElementById('fb-extra-km').textContent = '₹' + car.rtRate + '/km';
    document.getElementById('fb-extra-hr').textContent = '₹' + (state.activeTab === 'local' ? (ct.extraHourLocal || 200) : (ct.extraHourOutstation || 150)) + '/hr';
    document.getElementById('fb-night-allow').textContent = '₹' + (ct.nightAllowance || 300) + '/night';
  }

  function renderUpiQR(upiUri) {
    var box = document.getElementById('conf-upi-qr-box');
    if (!box) return;
    box.innerHTML = '';
    try {
      if (typeof window.QRCode === 'function') {
        new window.QRCode(box, { text: upiUri, width: 156, height: 156, colorDark: '#0f172a', colorLight: '#ffffff', correctLevel: window.QRCode.CorrectLevel.M });
        return;
      }
    } catch (e) {}
    var img = document.createElement('img');
    img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=6&data=' + encodeURIComponent(upiUri);
    img.alt = 'UPI QR'; img.className = 'w-full h-full object-contain';
    box.appendChild(img);
  }

  function downloadUpiQR() {
    var ct = cms.contact || {};
    var box = document.getElementById('conf-upi-qr-box');
    var qrCanvas = box ? box.querySelector('canvas') : null;
    var qrImg = box ? box.querySelector('img') : null;
    var out = document.createElement('canvas');
    out.width = 420; out.height = 540;
    var ctx = out.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 420, 540);
    ctx.fillStyle = '#5f259f'; ctx.font = '900 28px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('PhonePe', 210, 52);
    ctx.fillStyle = '#f37021'; ctx.fillRect(45, 70, 330, 44);
    ctx.fillStyle = '#ffffff'; ctx.font = '800 17px Inter, sans-serif'; ctx.fillText(ct.upiName || 'AKS LIFESTYLE & SERVICES', 210, 98);
    if (qrCanvas) ctx.drawImage(qrCanvas, 85, 134, 250, 250);
    else if (qrImg && qrImg.complete) { try { ctx.drawImage(qrImg, 85, 134, 250, 250); } catch (e) {} }
    ctx.fillStyle = '#0f172a'; ctx.font = '900 24px Inter, sans-serif'; ctx.fillText('Pay ₹' + Number(state.lastPayNow || 0).toLocaleString('en-IN'), 210, 428);
    ctx.fillStyle = '#334155'; ctx.font = '700 15px Inter, sans-serif'; ctx.fillText('UPI ID: ' + (ct.upiId || 'Q149182012@ybl'), 210, 460);
    var a = document.createElement('a');
    a.download = 'Safar-UPI-QR-' + (state.lastPayNow || 'Pay') + '.png';
    a.href = out.toDataURL('image/png');
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    showToast('QR saved to Gallery!');
  }

  function refreshWaLink() {
    var waNum = String((cms.contact && cms.contact.whatsapp) || '919630115035').replace(/\D/g, '');
    var utr = (document.getElementById('conf-utr-input').value || '').trim();
    var msg = utr ? (state.lastWaMsg + '\n*UPI UTR / Ref No.:* ' + utr) : state.lastWaMsg;
    document.getElementById('btn-whatsapp-link').href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(msg);
  }

  function handleConfirm() {
    var name = (document.getElementById('cust-name').value || '').trim();
    var phone = (document.getElementById('cust-phone').value || '').replace(/\D/g, '');
    var pickup = (document.getElementById('cust-pickup').value || '').trim();
    var drop = (document.getElementById('cust-drop').value || '').trim();
    if (!name) { showToast('Please enter your Full Name.'); return; }
    if (phone.length !== 10) { showToast('Please enter a valid 10-digit Mobile Number.'); return; }

    var car = findCar(state.selectedCarId);
    var ct = cms.contact || {};
    var meta = getMeta();
    var t = computeTotals(car);
    var id = 'SFR' + Date.now().toString().slice(-6);
    var payLabel = state.paymentOption === 'zero'
      ? ('Book at ₹0 (Pay ₹' + t.grandTotal + ' to Driver)')
      : (state.paymentOption === 'partial'
        ? ('Pay 25% UPI (₹' + t.partialAmt + ') | Balance ₹' + t.remainingAmt)
        : ('Pay 100% Full UPI (₹' + t.grandTotal + ')'));

    state.bookings.unshift({ id: id, car: car.name, type: meta.type, route: pickup + ' → ' + drop, dt: meta.dt, total: t.grandTotal });
    setStore('safar_web_bookings', state.bookings);
    state.user = { name: name, phone: phone };
    setStore('safar_web_user', state.user);

    state.lastBooking = { id: id, name: name, phone: phone, car: car.name, kms: t.fare.includedKms, type: meta.type, pickup: pickup, drop: drop, dt: meta.dt, total: t.grandTotal, payLabel: payLabel };
    state.lastWaMsg = [
      '*SAFAR – Car Rentals & Taxi (Web)*',
      '_(AKS Lifestyle & Services | AKS Empire)_',
      '---------------------------',
      '*Booking ID:* ' + id,
      '*Name:* ' + name,
      '*Mobile:* +91 ' + phone,
      '*Trip:* ' + meta.type,
      '*Pickup:* ' + pickup,
      '*Drop:* ' + drop,
      '*Date & Time:* ' + meta.dt,
      '*Vehicle:* ' + car.name + ' (' + t.fare.includedKms + ' kms)',
      '*Total Fare:* ₹' + t.grandTotal,
      '*Payment:* ' + payLabel
    ].join('\n');

    document.getElementById('conf-booking-id').textContent = 'Booking ID: ' + id;
    document.getElementById('conf-car').textContent = car.name;
    document.getElementById('conf-route').textContent = pickup + ' → ' + drop;
    document.getElementById('conf-datetime').textContent = meta.dt;
    document.getElementById('conf-total').textContent = '₹' + t.grandTotal.toLocaleString('en-IN');
    document.getElementById('conf-utr-input').value = '';

    var upiBox = document.getElementById('conf-upi-box');
    var balRow = document.getElementById('conf-balance-row');
    var upiId = (ct.upiId || 'Q149182012@ybl').trim();
    var upiName = (ct.upiName || 'AKS LIFESTYLE & SERVICES').trim();

    if ((state.paymentOption === 'partial' || state.paymentOption === 'full') && upiId) {
      var payNow = state.paymentOption === 'partial' ? t.partialAmt : t.grandTotal;
      var bal = state.paymentOption === 'partial' ? t.remainingAmt : 0;
      state.lastPayNow = payNow;
      var qp = 'pa=' + encodeURIComponent(upiId) + '&pn=' + encodeURIComponent(upiName) + '&am=' + payNow + '&cu=INR&tn=' + encodeURIComponent('Safar ' + id);
      state.lastUpiUri = 'upi://pay?' + qp;

      document.getElementById('conf-merchant-name').textContent = upiName;
      document.getElementById('conf-upi-id-txt').textContent = upiId;
      document.getElementById('conf-upi-amount').textContent = '₹' + payNow.toLocaleString('en-IN');
      renderUpiQR(state.lastUpiUri);
      document.getElementById('btn-upi-phonepe').href = 'phonepe://pay?' + qp;
      document.getElementById('btn-upi-gpay').href = 'tez://upi/pay?' + qp;
      document.getElementById('btn-upi-paytm').href = 'paytmmp://pay?' + qp;

      balRow.classList.toggle('hidden', bal === 0);
      document.getElementById('conf-balance-amt').textContent = '₹' + bal.toLocaleString('en-IN');
      upiBox.classList.remove('hidden');
    } else {
      state.lastPayNow = 0;
      upiBox.classList.add('hidden');
      balRow.classList.remove('hidden');
      document.getElementById('conf-balance-amt').textContent = '₹' + t.grandTotal.toLocaleString('en-IN');
    }

    refreshWaLink();
    document.getElementById('confirm-modal').classList.remove('hidden');
  }

  function downloadSlip() {
    var b = state.lastBooking;
    if (!b) return;
    var ct = cms.contact || {};
    var c = document.createElement('canvas');
    c.width = 720; c.height = 860;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, 720, 860);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(30, 30, 660, 800);
    ctx.fillStyle = '#005b8f'; ctx.fillRect(30, 30, 660, 145);
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 15px Inter, sans-serif'; ctx.fillText('OFFICIAL E-TICKET • SAFAR WEB', 60, 72);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 32px Inter, sans-serif'; ctx.fillText('SAFAR – Car Rentals & Taxi', 60, 114);
    ctx.fillStyle = '#e0f2fe'; ctx.font = '600 15px Inter, sans-serif'; ctx.fillText('AKS Lifestyle & Services • AKS Empire', 60, 145);

    var rows = [
      ['Booking ID', b.id], ['Passenger', b.name], ['Mobile', '+91 ' + b.phone],
      ['Trip Type', b.type], ['Pickup', b.pickup], ['Drop', b.drop],
      ['Date & Time', b.dt], ['Vehicle', b.car + ' (' + b.kms + ' kms)'], ['Payment', b.payLabel]
    ];
    var y = 230;
    rows.forEach(function (pair) {
      ctx.fillStyle = '#64748b'; ctx.font = '600 15px Inter, sans-serif'; ctx.fillText(pair[0], 60, y);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 17px Inter, sans-serif'; ctx.fillText(String(pair[1]).slice(0, 38), 230, y);
      y += 48;
    });
    ctx.fillStyle = '#f0f8fd'; ctx.fillRect(60, y + 10, 600, 66);
    ctx.fillStyle = '#003e63'; ctx.font = 'bold 19px Inter, sans-serif'; ctx.fillText('TOTAL FARE', 80, y + 50);
    ctx.fillStyle = '#f37021'; ctx.font = '900 28px Inter, sans-serif'; ctx.fillText('₹' + Number(b.total).toLocaleString('en-IN'), 490, y + 52);
    ctx.fillStyle = '#475569'; ctx.font = '600 14px Inter, sans-serif';
    ctx.fillText('24×7 Helpline: ' + (ct.phoneDisplay || '+91 7804872610') + ' | ' + (ct.office || 'Govindgarh, Rewa (M.P.)'), 60, 795);

    var a = document.createElement('a');
    a.download = 'Safar-Ticket-' + b.id + '.png';
    a.href = c.toDataURL('image/png');
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    showToast('Booking Slip downloaded!');
  }

  function renderBookingsModal() {
    var el = document.getElementById('bookings-list');
    el.innerHTML = state.bookings.length
      ? state.bookings.map(function (b) {
        return '<div class="bg-white border border-slate-200 rounded-2xl p-3 text-xs"><div class="flex justify-between font-extrabold text-slate-900"><span>' + esc(b.car) + ' • ' + esc(b.type) + '</span><span class="text-ocean-primary">₹' + Number(b.total).toLocaleString('en-IN') + '</span></div><p class="text-slate-600 mt-0.5">' + esc(b.route) + '</p><p class="text-[10px] text-slate-400 mt-0.5">' + esc(b.dt) + ' • ID: ' + esc(b.id) + '</p></div>';
      }).join('')
      : '<p class="text-xs text-slate-500 text-center py-6">No bookings yet. Explore cabs to book your first Safar ride!</p>';
  }

  function renderAccountModal() {
    document.getElementById('acc-display-name').textContent = state.user.name || 'Safar Traveler';
    document.getElementById('acc-display-phone').textContent = state.user.phone ? ('+91 ' + state.user.phone) : 'Your Mobile Number';
    document.getElementById('edit-user-name').value = state.user.name === 'Safar Traveler' ? '' : (state.user.name || '');
    document.getElementById('edit-user-phone').value = state.user.phone || '';
    document.getElementById('acc-section-bookings').innerHTML = state.bookings.length
      ? state.bookings.map(function (b) {
        return '<div class="bg-white border border-slate-200 rounded-xl p-2.5 text-xs"><div class="flex justify-between font-extrabold text-slate-900"><span>' + esc(b.car) + ' • ' + esc(b.type) + '</span><span class="text-ocean-primary">₹' + Number(b.total).toLocaleString('en-IN') + '</span></div><p class="text-slate-600 mt-0.5">' + esc(b.route) + '</p></div>';
      }).join('')
      : '<p class="text-xs text-slate-500 text-center py-2">No bookings yet.</p>';
  }

  function openWhatsApp(text) {
    var waNum = String((cms.contact && cms.contact.whatsapp) || '919630115035').replace(/\D/g, '');
    window.open('https://wa.me/' + waNum + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  }

  /* =========================================================================
     CMS LOADER (localStorage -> safar-data.json -> Firebase live cloud)
     ========================================================================= */
  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) { localObj = mergeCms(JSON.parse(raw)); cms = localObj; }
    } catch (e) {}

    applyLanguage();
    renderTabs();
    renderBookingForm();
    renderDynamicWebContent();

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.SAFAR_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('safar').get().then(function (doc) {
          if (doc.exists) {
            cms = mergeCms(doc.data());
            try { localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms)); } catch (e) {}
            applyLanguage(); renderBookingForm(); renderDynamicWebContent();
          }
        }).catch(function () {});
      } catch (e) {}
    } else if (typeof fetch === 'function') {
      fetch('safar-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) {
            cms = mergeCms(j);
            applyLanguage(); renderBookingForm(); renderDynamicWebContent();
          }
        }).catch(function () {});
    }
  }

  /* =========================================================================
     EVENTS
     ========================================================================= */
  function bindEvents() {
    document.getElementById('nav-brand-home').addEventListener('click', function () { setView('home'); });

    var mobDrawer = document.getElementById('mobile-nav-drawer');
    document.getElementById('btn-mobile-menu').addEventListener('click', function () { mobDrawer.classList.toggle('open'); });
    mobDrawer.addEventListener('click', function (e) { if (e.target.closest('a, button')) mobDrawer.classList.remove('open'); });

    document.getElementById('btn-lang-toggle').addEventListener('click', function () {
      state.lang = state.lang === 'en' ? 'hi' : 'en';
      setStore('safar_web_lang', state.lang);
      applyLanguage();
      showToast(state.lang === 'hi' ? 'भाषा हिंदी में बदल गई है' : 'Switched to English');
    });

    function openWeddingWa() {
      openWhatsApp((cms.wedding && cms.wedding.waMessage) || 'Namaste! Mujhe Wedding / VIP car book karni hai.');
    }
    document.getElementById('btn-wedding-cta').addEventListener('click', openWeddingWa);
    document.getElementById('btn-wedding-mob').addEventListener('click', openWeddingWa);
    document.getElementById('btn-footer-wedding').addEventListener('click', openWeddingWa);

    function openSupportWa() { openWhatsApp('Namaste Safar Help & Support! Mujhe cab booking se judi sahayata chahiye.'); }
    document.getElementById('btn-footer-support-wa').addEventListener('click', openSupportWa);
    document.getElementById('btn-floating-wa').addEventListener('click', openSupportWa);
    document.getElementById('btn-footer-terms').addEventListener('click', function () { showToast('Free cancellation till 1 hr before pickup. Toll/Parking extra as actual.'); });

    var bm = document.getElementById('bookings-modal');
    document.getElementById('btn-open-bookings').addEventListener('click', function () { renderBookingsModal(); bm.classList.remove('hidden'); });
    document.getElementById('btn-close-bookings').addEventListener('click', function () { bm.classList.add('hidden'); });
    bm.addEventListener('click', function (e) { if (e.target === bm) bm.classList.add('hidden'); });

    var am = document.getElementById('account-modal');
    document.getElementById('btn-open-account').addEventListener('click', function () { renderAccountModal(); am.classList.remove('hidden'); });
    document.getElementById('btn-close-account').addEventListener('click', function () { am.classList.add('hidden'); });
    am.addEventListener('click', function (e) {
      if (e.target === am) { am.classList.add('hidden'); return; }
      var tBtn = e.target.closest('[data-acc-toggle]');
      if (tBtn) {
        var sec = document.getElementById('acc-section-' + tBtn.dataset.accToggle);
        if (sec) sec.classList.toggle('hidden');
      }
    });
    document.getElementById('btn-save-profile').addEventListener('click', function () {
      state.user = { name: document.getElementById('edit-user-name').value.trim() || 'Safar Traveler', phone: document.getElementById('edit-user-phone').value.replace(/\D/g, '') };
      setStore('safar_web_user', state.user);
      renderAccountModal();
      showToast('Account details updated!');
    });

    var dm = document.getElementById('darshan-modal');
    document.getElementById('btn-open-darshan').addEventListener('click', function () { dm.classList.remove('hidden'); });
    document.getElementById('btn-close-darshan').addEventListener('click', function () { dm.classList.add('hidden'); });
    dm.addEventListener('click', function (e) { if (e.target === dm) dm.classList.add('hidden'); });

    document.getElementById('booking-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-tab]');
      if (btn) {
        state.activeTab = btn.dataset.tab;
        state.customKmOverride = null;
        renderTabs();
        renderBookingForm();
      }
    });

    var bf = document.getElementById('booking-form-fields');
    bf.addEventListener('click', function (e) {
      if (e.target.closest('#btn-swap')) {
        var tmp = state.fromCity; state.fromCity = state.toCity; state.toCity = tmp;
        state.customKmOverride = null;
        renderBookingForm();
      } else if (e.target.closest('#btn-add-stop')) {
        if (state.stops.length < 3) { state.stops.push(''); state.customKmOverride = null; renderBookingForm(); }
        else showToast('Maximum 3 stops allowed.');
      } else if (e.target.closest('[data-del-stop]')) {
        state.stops.splice(Number(e.target.closest('[data-del-stop]').dataset.delStop), 1);
        state.customKmOverride = null;
        renderBookingForm();
      } else if (e.target.closest('[data-air-mode]')) {
        state.airportMode = e.target.closest('[data-air-mode]').dataset.airMode;
        renderBookingForm();
      }
    });

    /* Handle BOTH input & change so Round-Trip KM ALWAYS updates! */
    function handleFormUpdate(e) {
      var id = e.target.id, v = e.target.value;
      if (id === 'in-from' || id === 'in-to') {
        if (id === 'in-from') state.fromCity = v; else state.toCity = v;
        state.customKmOverride = null;
        syncOutstationDistanceUI();
      } else if (id === 'in-est-km') {
        var num = Number(v);
        if (num >= 10) { state.customKmOverride = num; state.distanceKm = num; }
      } else if (e.target.hasAttribute('data-stop-idx')) {
        state.stops[Number(e.target.dataset.stopIdx)] = v;
        state.customKmOverride = null;
        syncOutstationDistanceUI();
      } else if (id === 'in-date') {
        state.startDate = v;
        if (state.activeTab === 'roundtrip') { state.customKmOverride = null; syncOutstationDistanceUI(); }
      } else if (id === 'in-ret-date') {
        state.returnDate = v;
        if (state.activeTab === 'roundtrip') { state.customKmOverride = null; syncOutstationDistanceUI(); }
      } else if (id === 'in-time') {
        state.startTime = v;
      } else if (id === 'in-local-city') {
        state.localCity = v;
      } else if (id === 'in-local-pkg') {
        state.localPackageId = v;
      } else if (id === 'in-airport' || id === 'in-air-addr') {
        if (id === 'in-airport') state.airportName = v; else state.airportAddress = v;
        var ab = document.getElementById('est-air-badge');
        if (ab) ab.textContent = 'Estimated Airport Distance: ' + calcAirportDist(state.airportName, state.airportAddress) + ' km';
      }
    }
    bf.addEventListener('input', handleFormUpdate);
    bf.addEventListener('change', handleFormUpdate);

    document.getElementById('btn-explore-cabs').addEventListener('click', function () {
      state.filterCategory = 'All';
      openResults();
    });

    document.body.addEventListener('click', function (e) {
      var srv = e.target.closest('[data-service-tab]');
      if (srv) {
        state.activeTab = srv.dataset.serviceTab;
        state.customKmOverride = null;
        renderTabs(); renderBookingForm(); setView('home');
        return;
      }
      var pr = e.target.closest('[data-apply-promo]');
      if (pr) {
        state.promoCode = pr.dataset.applyPromo;
        showToast('Promo code ' + state.promoCode + ' saved for checkout!');
        return;
      }
      var pkgCard = e.target.closest('[data-pkg-idx]');
      if (pkgCard) {
        var pkg = (cms.packages || [])[Number(pkgCard.dataset.pkgIdx)];
        if (!pkg) return;
        state.activeTab = pkg.tripMode || 'roundtrip';
        state.fromCity = pkg.from || 'Rewa, Madhya Pradesh';
        state.toCity = pkg.to || pkg.title;
        state.customKmOverride = pkg.tripMode === 'oneway' ? (Number(pkg.owKm) || 89) : (Number(pkg.rtKm) || 179);
        state.filterCategory = 'All';
        dm.classList.add('hidden');
        renderTabs(); renderBookingForm(); openResults();
        return;
      }
      var qr = e.target.closest('[data-quick-route]');
      if (qr) {
        var parts = qr.dataset.quickRoute.split('|');
        state.activeTab = parts[2] || 'oneway';
        state.fromCity = parts[0]; state.toCity = parts[1];
        state.customKmOverride = null;
        state.filterCategory = 'All';
        dm.classList.add('hidden'); am.classList.add('hidden');
        renderTabs(); renderBookingForm(); openResults();
        return;
      }
      var ql = e.target.closest('[data-quick-local]');
      if (ql) {
        state.activeTab = 'local'; state.localCity = ql.dataset.quickLocal;
        state.filterCategory = 'All';
        renderTabs(); renderBookingForm(); openResults();
        return;
      }
      var qa = e.target.closest('[data-quick-airport]');
      if (qa) {
        state.activeTab = 'airport'; state.airportName = qa.dataset.quickAirport;
        state.filterCategory = 'All';
        renderTabs(); renderBookingForm(); openResults();
        return;
      }
      var qf = e.target.closest('[data-quick-fleet]');
      if (qf) { state.filterCategory = qf.dataset.quickFleet; openResults(); }
    });

    /* Results */
    document.getElementById('btn-results-back').addEventListener('click', function () { setView('home'); });
    document.getElementById('btn-modify-booking').addEventListener('click', function () { setView('home'); });
    document.getElementById('filter-pills').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (b) { state.filterCategory = b.dataset.filter; renderFilters(); renderFleet(); }
    });
    document.getElementById('fleet-list').addEventListener('click', function (e) {
      var b = e.target.closest('[data-select-car]');
      if (b) openCheckout(b.dataset.selectCar);
    });
    document.getElementById('fleet-list').addEventListener('change', function (e) {
      var cb = e.target.closest('[data-carrier]');
      if (cb) { state.carrierSelected[cb.dataset.carrier] = cb.checked; renderFleet(); }
    });

    /* Checkout */
    document.getElementById('btn-checkout-back').addEventListener('click', function () { setView('results'); });
    document.getElementById('btn-apply-promo').addEventListener('click', function () {
      var code = (document.getElementById('promo-input').value || '').trim().toUpperCase();
      var ok = (cms.promos || []).some(function (p) { return (p.code || '').toUpperCase() === code; });
      if (ok) { state.promoCode = code; updateCheckoutUI(); showToast('Code ' + code + ' applied!'); }
      else { state.promoCode = ''; updateCheckoutUI(); showToast('Invalid promo code.'); }
    });
    document.getElementById('view-checkout').addEventListener('click', function (e) {
      var chip = e.target.closest('[data-chk-promo]');
      if (chip) {
        state.promoCode = chip.dataset.chkPromo.toUpperCase();
        document.getElementById('promo-input').value = state.promoCode;
        updateCheckoutUI(); showToast('Code ' + state.promoCode + ' applied!');
        return;
      }
      var po = e.target.closest('[data-pay-opt]');
      if (po) { state.paymentOption = po.dataset.payOpt; updateCheckoutUI(); }
    });

    var fbm = document.getElementById('fare-breakup-modal');
    document.getElementById('btn-open-breakup').addEventListener('click', function () { updateCheckoutUI(); fbm.classList.remove('hidden'); });
    document.getElementById('btn-close-breakup').addEventListener('click', function () { fbm.classList.add('hidden'); });
    fbm.addEventListener('click', function (e) { if (e.target === fbm) fbm.classList.add('hidden'); });

    document.getElementById('btn-confirm-booking').addEventListener('click', handleConfirm);
    document.getElementById('btn-save-qr').addEventListener('click', downloadUpiQR);
    document.getElementById('btn-copy-upi').addEventListener('click', function () {
      var id = (cms.contact && cms.contact.upiId) || 'Q149182012@ybl';
      copyTextSafe(id, 'UPI ID copied: ' + id);
    });
    document.getElementById('btn-copy-amt').addEventListener('click', function () {
      copyTextSafe(String(state.lastPayNow), 'Amount copied: ₹' + state.lastPayNow);
    });
    document.getElementById('conf-utr-input').addEventListener('input', refreshWaLink);
    document.getElementById('btn-download-slip').addEventListener('click', downloadSlip);
    document.getElementById('btn-close-confirm').addEventListener('click', function () {
      document.getElementById('confirm-modal').classList.add('hidden');
      setView('home');
    });
  }

  function init() {
    bindEvents();
    loadCmsData();
    setView('home');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
