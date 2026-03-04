const products = [
    {
        id: 7,
        title: "CHROME BOOK",
        brand: "ASUS",
        model: "CHROME BOOK",
        price: 13,
        image: "asus_chromebook_pentium_1772492176655.png",
        category: "Lap Tops",
        specs: {
            CPU: "INTEL",
            Generation: "PENTIUM",
            RAM: "4GB",
            SSD: "64GB",
            "Screen Size": "NA",
            Touch: "NA",
            VGA: "NA"
        },
        initialStock: 20
    },
    {
        id: 8,
        title: "TAB 720-12KB",
        brand: "LENOVA",
        model: "TAB 720-12KB",
        price: 49,
        image: "lenovo_tab_720_12kb_1772492218977.png",
        category: "Tablets",
        specs: {
            CPU: "CORE I-5",
            Generation: "7th",
            RAM: "8GB",
            SSD: "256GB",
            "Screen Size": "NA",
            Touch: "Yes",
            VGA: "NA"
        },
        initialStock: 3
    },
    {
        id: 10,
        title: "NEC LAVIE 15″",
        brand: "NEC",
        model: "NEC LAVIE 15″",
        price: 52,
        image: "nec_lavie_15_pentium_1772492204130.png",
        category: "Lap Tops",
        specs: {
            CPU: "INTEL",
            Generation: "PENTIUM",
            RAM: "8GB",
            SSD: "128GB",
            "Screen Size": "15″",
            Touch: "NA",
            VGA: "NA"
        },
        initialStock: 1
    },
    {
        id: 9,
        title: "NEC VKT 12 H",
        brand: "NEC",
        model: "NEC VKT 12 H",
        price: 59,
        image: "nec_vkt_12_h_1772492191001.png",
        category: "Lap Tops",
        specs: {
            CPU: "CORIES",
            Generation: "7th",
            RAM: "8GB",
            SSD: "128GB",
            "Screen Size": "NA",
            Touch: "NA",
            VGA: "NA"
        },
        initialStock: 2
    },
    {
        id: 4,
        title: "Custom Laptop Service",
        brand: "Service",
        price: 14,
        image: "custom_service_others_1772495107081.png",
        badge: "Custom",
        category: "Others"
    },
    {
        id: 3,
        title: "Data Recovery",
        brand: "Service",
        price: 64,
        image: "data_recovery.png",
        badge: "Expert",
        category: "Services"
    },
    {
        id: 1,
        title: "Display Screen Repair Service",
        brand: "Service",
        price: 21,
        image: "display_repair_service_new_1772495237094.png",
        badge: "Service",
        category: "Services"
    },
    {
        id: 6,
        title: "Keyboard Repair",
        brand: "Service",
        price: 11,
        image: "keyboard_repair_service_1772495078579.png",
        badge: "Service",
        category: "Services"
    },
    {
        id: 5,
        title: "Motherboard Service",
        brand: "Service",
        price: 35,
        image: "motherboard_repair_service_1772495092790.png",
        badge: "Service",
        category: "Services"
    },
    {
        id: 2,
        title: "RAM/SSD Upgrade",
        brand: "Service",
        price: 7,
        image: "component_upgrades.png",
        badge: "Service",
        category: "Services"
    },
    {
        id: 20,
        title: "Software Services",
        brand: "Service",
        price: 10,
        image: "software_services_wall_art.png",
        badge: "Popular",
        category: "Services",
        specs: {
            "Windows 7/8/10/11": "✔ Included",
            "Drivers": "✔ All Types",
            "MS Office (Word/Excel)": "✔ Included",
            "AutoCAD": "✔ Included",
            "Adobe Photoshop": "✔ Included",
            "Adobe Illustrator": "✔ Included",
            "Media Players": "✔ Included",
            "Adobe Reader / PDF": "✔ Included",
            "All-in-One Runtime": "✔ Included",
            "CorelDraw": "✔ Included",
            "And Many More": "✔ SOS"
        }
    },
    {
        id: 21,
        title: "Gaming Setup Installation",
        brand: "Service",
        price: 15,
        image: "gaming_setup_wall_art.png",
        badge: "Pro",
        category: "Services",
        specs: {
            "Configuration": "Any as per requirement",
            "Games Supported": "All Titles",
            "RGB Setup": "✔ Supported",
            "Peripherals Setup": "✔ Supported",
            "Driver Installation": "✔ Included",
            "Performance Tuning": "✔ Included"
        }
    },
    {
        id: 18,
        title: "GO-2",
        brand: "SUFACE",
        model: "GO-2",
        price: 132,
        image: "surface_go_2_compact_1772493381313.png",
        category: "Surface Books",
        specs: {
            CPU: "INTEL M3",
            Generation: "8th",
            RAM: "8GB",
            SSD: "256GB",
            "Screen Size": "NA",
            Touch: "Yes",
            VGA: "NA"
        },
        initialStock: 2
    },
    {
        id: 16,
        title: "LAPTOP-1",
        brand: "SUFACE",
        model: "LAPTOP-1",
        price: 93,
        image: "surface_laptop_1_platinum_1772494962246.png",
        category: "Surface Books",
        specs: {
            CPU: "CORE i5",
            Generation: "7th",
            RAM: "8GB",
            SSD: "256GB",
            "Screen Size": "NA",
            Touch: "Yes / Detachable",
            VGA: "NA"
        },
        initialStock: 2
    },
    {
        id: 17,
        title: "LAPTOP-2",
        brand: "SUFACE",
        model: "LAPTOP-2",
        price: 106,
        image: "surface_laptop_2_black_1772494978254.png",
        category: "Surface Books",
        specs: {
            CPU: "CORE i5",
            Generation: "8th",
            RAM: "8GB",
            SSD: "256GB",
            "Screen Size": "NA",
            Touch: "Yes",
            VGA: "NA"
        },
        initialStock: 8
    },
    {
        id: 11,
        title: "LAPTOP-3",
        brand: "SUFACE",
        model: "LAPTOP-3",
        price: 123.16,
        image: "surface_laptop_3_silver_1772493353271.png",
        category: "Surface Books",
        specs: {
            CPU: "CORE i5",
            Generation: "10th",
            RAM: "16GB",
            SSD: "256GB",
            "Screen Size": "14″",
            Touch: "Yes",
            VGA: "NA"
        },
        initialStock: 1
    },
    {
        id: 19,
        title: "PRO-3",
        brand: "SUFACE",
        model: "PRO-3",
        price: 49,
        image: "surface_pro_3_silver_1772494993413.png",
        category: "Surface Books",
        specs: {
            CPU: "INTEL M3",
            Generation: "7th",
            RAM: "4GB",
            SSD: "128GB",
            "Screen Size": "NA",
            Touch: "Yes",
            VGA: "NA"
        },
        initialStock: 1
    },
    {
        id: 12,
        title: "PRO-5 (i5)",
        brand: "SUFACE",
        model: "PRO-5",
        price: 93,
        image: "surface_pro_5_silver_1772495009086.png",
        category: "Surface Books",
        specs: {
            CPU: "CORE i5",
            Generation: "7th",
            RAM: "8GB",
            SSD: "256GB",
            "Screen Size": "NA",
            Touch: "Yes / Detachable",
            VGA: "NA"
        },
        initialStock: 2
    },
    {
        id: 13,
        title: "PRO-5 (i7)",
        brand: "SUFACE",
        model: "PRO-5",
        price: 93,
        image: "surface_pro_5_i7_silver_angle_1772495053644.png",
        category: "Surface Books",
        specs: {
            CPU: "CORE i7",
            Generation: "7th",
            RAM: "16GB",
            SSD: "512GB",
            "Screen Size": "NA",
            Touch: "Yes",
            VGA: "NA"
        },
        initialStock: 0
    },
    {
        id: 14,
        title: "PRO-6",
        brand: "SUFACE",
        model: "PRO-6",
        price: 109,
        image: "surface_pro_6_black_1772495023468.png",
        category: "Surface Books",
        specs: {
            CPU: "CORE i5",
            Generation: "8th",
            RAM: "8GB",
            SSD: "256GB",
            "Screen Size": "NA",
            Touch: "Yes / Detachable",
            VGA: "NA"
        },
        initialStock: 1
    },
    {
        id: 15,
        title: "PRO-7",
        brand: "SUFACE",
        model: "PRO-7",
        price: 78,
        image: "surface_pro_7_platinum_1772493365981.png",
        category: "Surface Books",
        specs: {
            CPU: "CORE i3",
            Generation: "10th",
            RAM: "4GB",
            SSD: "128GB",
            "Screen Size": "NA",
            Touch: "Yes / Detachable",
            VGA: "NA"
        },
        initialStock: 5
    }
];

// ─── Stock / Inventory Management ────────────────────────────────────────────
const STOCK_KEY = 'comppoint_stock';
const DEFAULT_STOCK = 5;

function initStock() {
    // Increment version if products array changes significantly
    const STOCK_VERSION = 'v7';
    const currentVersion = localStorage.getItem('comppoint_stock_version');

    let stock = JSON.parse(localStorage.getItem(STOCK_KEY)) || {};

    // Force reset if version doesn't match to ensure new inventories/quantities are loaded
    if (currentVersion !== STOCK_VERSION) {
        stock = {};
        localStorage.setItem('comppoint_stock_version', STOCK_VERSION);
    }

    let changed = false;
    products.forEach(p => {
        if (!(p.id in stock)) {
            stock[p.id] = p.initialStock !== undefined ? p.initialStock : DEFAULT_STOCK;
            changed = true;
        }
    });
    if (changed) localStorage.setItem(STOCK_KEY, JSON.stringify(stock));
}

function getStock(productId) {
    const stock = JSON.parse(localStorage.getItem(STOCK_KEY)) || {};
    return (productId in stock) ? stock[productId] : DEFAULT_STOCK;
}

function setStock(productId, qty) {
    const stock = JSON.parse(localStorage.getItem(STOCK_KEY)) || {};
    stock[productId] = Math.max(0, qty);
    localStorage.setItem(STOCK_KEY, JSON.stringify(stock));
}

/**
 * Deduct stock for an array of items.
 * items: array of { productId, qty } OR { name, qty }
 * For name-based items (receipt generator), we match by product title.
 */
function deductStock(items) {
    items.forEach(item => {
        if (item.productId) {
            const current = getStock(item.productId);
            setStock(item.productId, current - item.qty);
        } else if (item.name) {
            // Try to match by title (case-insensitive)
            const matched = products.find(p => p.title.toLowerCase() === item.name.toLowerCase());
            if (matched) {
                const current = getStock(matched.id);
                setStock(matched.id, current - (item.qty || 1));
            }
        }
    });
}

// Helper: return a coloured stock badge HTML string
function stockBadgeHTML(productId) {
    const qty = getStock(productId);
    if (qty <= 0) {
        return `<span class="stock-badge out-of-stock">🔴 Out of Stock</span>`;
    } else if (qty <= 2) {
        return `<span class="stock-badge low-stock">🟡 Low Stock (${qty})</span>`;
    } else {
        return `<span class="stock-badge in-stock">🟢 In Stock (${qty})</span>`;
    }
}

// Initialise stock on page load
initStock();
// ─────────────────────────────────────────────────────────────────────────────

// Shopping Cart State — per-user (loaded after login)
let cart = [];

// Load cart for a specific user
function getCartKey(user) {
    return user ? `comppoint_cart_${user.email}` : null;
}
function loadUserCart() {
    if (currentUser) {
        // sessionStorage: cart is window/tab specific, not shared across devices
        cart = JSON.parse(sessionStorage.getItem(getCartKey(currentUser))) || [];
    } else {
        cart = [];
    }
    updateCartUI();
}

// Currency State & Live Exchange Rates (Fallback rates if API fails)
// Forced PKR Reset Logic (One-time)
// Forced reset for Currency & Store Data
const CURRENCY_VERSION = '3.0';
let currentCurrency = localStorage.getItem('comppoint_currency') || 'OMR';
const lastCurrencyVersion = localStorage.getItem('comppoint_currency_version');

if (lastCurrencyVersion !== CURRENCY_VERSION) {
    currentCurrency = 'OMR';
    localStorage.setItem('comppoint_currency', 'OMR');
    localStorage.setItem('comppoint_currency_version', CURRENCY_VERSION);
}
let exchangeRates = {
    OMR: 1,
    PKR: 714.28,
    USD: 2.6,
    EUR: 2.38,
    GBP: 2.02,
    AED: 9.53,
    JPY: 385.7,
    AUD: 3.92,
    CAD: 3.5,
    CHF: 2.28,
    CNY: 18.57,
    INR: 214.28
};

// Fetch Live Exchange Rates
async function fetchExchangeRates() {
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/OMR');
        const data = await response.json();
        if (data && data.rates) {
            exchangeRates = data.rates;
        }
    } catch (error) {
        console.warn('Could not fetch live exchange rates, using local fallbacks.', error);
    }
}

// DOM Elements
const digitalClock = document.getElementById('digitalClock');
const productGrid = document.getElementById('productGrid');
const cartTrigger = document.getElementById('cartTrigger');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartBadge = document.getElementById('cartBadge');
const cartTotalValue = document.getElementById('cartTotalValue');
const btnCheckout = document.getElementById('btnCheckout');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutTotalValue = document.getElementById('checkoutTotalValue');
const paymentOptions = document.querySelectorAll('input[name="payment"]');
const btnConfirmOrder = document.getElementById('btnConfirmOrder');
const successModal = document.getElementById('successModal');
const btnContinueShopping = document.getElementById('btnContinueShopping');

// Checkout Form Elements
const checkoutName = document.getElementById('checkoutName');
const checkoutAuthFields = document.getElementById('checkoutAuthFields');
const checkoutEmail = document.getElementById('checkoutEmail');
const checkoutPassword = document.getElementById('checkoutPassword');
const checkoutPhone = document.getElementById('checkoutPhone');
const checkoutAddress = document.getElementById('checkoutAddress');

// Search Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortProducts = document.getElementById('sortProducts');

// Filter Elements
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const btnApplyFilter = document.getElementById('btnApplyFilter');
const brandCheckboxes = document.querySelectorAll('.brand-checkbox');
const categoryCheckboxes = document.querySelectorAll('.category-checkbox');

// Login Elements
const loginTrigger = document.getElementById('loginTrigger');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const btnLoginSubmit = document.getElementById('btnLoginSubmit');
const loginText = document.getElementById('loginText');
const showSignUpLink = document.getElementById('showSignUpLink');

// Sign Up Elements
const signUpModal = document.getElementById('signUpModal');
const closeSignUp = document.getElementById('closeSignUp');
const signUpName = document.getElementById('signUpName');
const signUpPhone = document.getElementById('signUpPhone');
const signUpAddress = document.getElementById('signUpAddress');
const signUpEmail = document.getElementById('signUpEmail');
const signUpPassword = document.getElementById('signUpPassword');
const btnSignUpSubmit = document.getElementById('btnSignUpSubmit');
const showLoginLink = document.getElementById('showLoginLink');

// User Profile Elements
const profileModal = document.getElementById('profileModal');
const closeProfile = document.getElementById('closeProfile');
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const btnLogout = document.getElementById('btnLogout');
// Navigation Guideline Elements
const navGuidelineTrigger = document.getElementById('navGuidelineTrigger');
const footerNavTrigger = document.getElementById('footerNavTrigger');
const navModal = document.getElementById('navModal');
const closeNavModal = document.getElementById('closeNavModal');
const navFrom = document.getElementById('navFrom');
const navTo = document.getElementById('navTo');
const navFromSuggestions = document.getElementById('navFromSuggestions');
const btnGetDirections = document.getElementById('btnGetDirections');

// Currency Converter Elements
const currencyConverterTrigger = document.getElementById('currencyConverterTrigger');
const currencyModal = document.getElementById('currencyModal');
const closeCurrencyModal = document.getElementById('closeCurrencyModal');
const convAmount = document.getElementById('convAmount');
const convFrom = document.getElementById('convFrom');
const convTo = document.getElementById('convTo');
const convSwap = document.getElementById('convSwap');
const convResult = document.getElementById('convResult');
const btnSetGlobalCurrency = document.getElementById('btnSetGlobalCurrency');

// Track Order Elements
const trackOrderTrigger = document.getElementById('trackOrderTrigger');
const trackOrderModal = document.getElementById('trackOrderModal');
const closeTrackOrder = document.getElementById('closeTrackOrder');
const trackOrderId = document.getElementById('trackOrderId');
const btnTrackSubmit = document.getElementById('btnTrackSubmit');
const trackResultContainer = document.getElementById('trackResultContainer');
const trackResultDetails = document.getElementById('trackResultDetails');

// Admin User List Element
const adminUserListContainer = document.createElement('div');
adminUserListContainer.id = 'adminUserListContainer';
adminUserListContainer.style.marginTop = '20px';
adminUserListContainer.style.borderTop = '1px solid #ddd';
adminUserListContainer.style.paddingTop = '15px';
adminUserListContainer.innerHTML = '<h4>System Users Management</h4><div id="adminUserListItems"></div>';

// Admin Online Orders Elements
const onlineOrdersAdminModal = document.getElementById('onlineOrdersAdminModal');
const closeOnlineOrdersAdmin = document.getElementById('closeOnlineOrdersAdmin');
const adminOnlineOrdersBtn = document.getElementById('adminOnlineOrdersBtn');
const onlineOrdersCount = document.getElementById('onlineOrdersCount');
const onlineOrdersListContainer = document.getElementById('onlineOrdersListContainer');

// Mobile Menu Elements
const mobileMenuTrigger = document.getElementById('mobileMenuTrigger');
const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const mobileNavLinks = document.getElementById('mobileNavLinks');
const mobileTopLinks = document.getElementById('mobileTopLinks');

// Interlinking State
let lastOrderId = null;
let requestedAdminDashboard = false;

// Dedicated Receipt Admin State
let receiptAdmin = JSON.parse(localStorage.getItem('comppoint_receipt_admin')) || {
    email: "computerpoint128@gmail.com",
    password: "123123"
};
// Always ensure the default exists in storage if not already there
if (!localStorage.getItem('comppoint_receipt_admin')) {
    localStorage.setItem('comppoint_receipt_admin', JSON.stringify(receiptAdmin));
}
let receiptStaff = JSON.parse(localStorage.getItem('comppoint_receipt_staff')) || [];
let isReceiptAuthenticated = localStorage.getItem('isReceiptAuthenticated') === 'true';
let currentReceiptUser = JSON.parse(localStorage.getItem('currentReceiptUser')) || null;
let receiptLog = JSON.parse(localStorage.getItem('comppoint_receipt_log')) || [];

// User State (Load registered users from local storage)
let users = JSON.parse(localStorage.getItem('comppoint_users')) || [];
const defaultSiteAdmin = {
    name: "admin",
    email: "admin@computerpoint.com",
    password: "12345",
    role: "admin",
    status: "active",
    orders: []
};

if (users.length === 0) {
    users = [defaultSiteAdmin];
    localStorage.setItem('comppoint_users', JSON.stringify(users));
} else if (!users.find(u => u.email === defaultSiteAdmin.email)) {
    users.push(defaultSiteAdmin);
    localStorage.setItem('comppoint_users', JSON.stringify(users));
}

let currentUser = JSON.parse(sessionStorage.getItem('comppoint_currentUser')) || null;

// Ensure users is an array
if (!Array.isArray(users)) {
    users = [];
}



// Custom Cursor Elements
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

// Initialize Custom Cursor — direct update on every mousemove for zero-delay response
document.addEventListener('mousemove', (e) => {
    const cx = e.clientX;
    const cy = e.clientY;
    // Update both cursor elements immediately — no rAF delay
    cursorDot.style.transform = `translate(${cx - 4}px, ${cy - 4}px)`;
    cursorOutline.style.transform = `translate(${cx - 20}px, ${cy - 20}px)`;
});

// Cursor Hover Effects
const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .product-card, .action-item');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        document.body.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering');
    });
});

// Format Currency (Applies Live Exchange Rate)
const formatPrice = (priceInPKR) => {
    const rate = exchangeRates[currentCurrency] || 1;
    const convertedPrice = priceInPKR * rate;

    // Use en-PK for PKR to get Rs. formatting, otherwise use specific locales
    const locales = {
        PKR: 'en-PK',
        USD: 'en-US',
        EUR: 'de-DE',
        GBP: 'en-GB',
        AED: 'ar-AE',
        JPY: 'ja-JP',
        AUD: 'en-AU',
        CAD: 'en-CA',
        CHF: 'de-CH',
        CNY: 'zh-CN',
        INR: 'en-IN',
        OMR: 'en-OM'
    };

    const formatter = new Intl.NumberFormat(locales[currentCurrency] || 'en-PK', {
        style: 'currency',
        currency: currentCurrency,
        maximumFractionDigits: currentCurrency === 'PKR' ? 0 : 2
    });

    let formatted = formatter.format(convertedPrice);

    // Hardcore fix for PKR symbol consistency across different browsers/OS
    if (currentCurrency === 'PKR') {
        // Replace variety of symbols like ₨, PKR, RS. with standard Rs.
        return 'Rs. ' + Math.round(convertedPrice).toLocaleString('en-PK');
    }

    return formatted;
};

// Update entire UI to reflect new currency
function updateAllPrices() {
    const min = minPriceInput && minPriceInput.value ? parseFloat(minPriceInput.value) : null;
    const max = maxPriceInput && maxPriceInput.value ? parseFloat(maxPriceInput.value) : null;
    const selectedBrands = Array.from(brandCheckboxes || []).filter(cb => cb.checked).map(cb => cb.value);
    const selectedCategories = Array.from(categoryCheckboxes || []).filter(cb => cb.checked).map(cb => cb.value);
    renderProducts(searchInput ? searchInput.value : '', sortProducts ? sortProducts.value : 'default', min, max, selectedBrands, selectedCategories);
    updateCartUI();
    renderOrderHistory();
}

// (Old Currency Select Handlers Removed)

// Digital Clock Logic
function updateClock() {
    if (!digitalClock) return;
    const now = new Date();

    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };

    const pkTime = now.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'Asia/Karachi' });
    const omTime = now.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'Asia/Muscat' });
    const ukTime = now.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'Europe/London' });

    digitalClock.innerHTML = `<span style="color: #28a745;">PK: ${pkTime}</span> | <span style="color: #ff9900;">OM: ${omTime}</span> | <span style="color: #007bff;">UK: ${ukTime}</span>`;
}
setInterval(updateClock, 1000); // Update every second
updateClock(); // Initial call

// Pagination State
let currentPage = 1;
const itemsPerPage = 8;

// Render Products Grid
function renderProducts(searchQuery = '', sortOrder = 'default', minPrice = null, maxPrice = null, selectedBrands = [], selectedCategories = [], animatePage = false) {
    // Add transition exit class if animating
    if (animatePage) {
        productGrid.classList.add('page-transition-exit');
        setTimeout(() => {
            productGrid.classList.remove('page-transition-exit');
            executeRender(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, animatePage);
        }, 300); // Wait for exit animation
    } else {
        executeRender(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, animatePage);
    }
}

function executeRender(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, animatePage) {
    productGrid.innerHTML = '';

    // Add transition enter class if animating
    if (animatePage) {
        productGrid.classList.add('page-transition-enter');
        setTimeout(() => {
            productGrid.classList.remove('page-transition-enter');
        }, 400); // Remove after enter animation
    }

    // Filter by search query, price range, and selected brands
    let filteredProducts = products.filter(product => {
        let matchesSearch = true;
        let matchesPrice = true;
        let matchesBrand = true;

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const searchableText = `${product.title} ${product.category || ''} ${product.brand || ''} ${product.price}`.toLowerCase();
            matchesSearch = searchableText.includes(query);
        }

        if (minPrice !== null && product.price < minPrice) {
            matchesPrice = false;
        }

        if (maxPrice !== null && product.price > maxPrice) {
            matchesPrice = false;
        }

        if (selectedBrands.length > 0) {
            matchesBrand = selectedBrands.includes(product.brand);
        }

        let matchesCategory = true;
        if (selectedCategories.length > 0) {
            matchesCategory = selectedCategories.includes(product.category);
        }

        return matchesSearch && matchesPrice && matchesBrand && matchesCategory;
    });

    // Sort products
    if (sortOrder === 'price-asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'alpha') {
        filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else {
        // Default: Priority sort — Laptops/Tablets/Surface Books first (pages 1-2),
        // then Mobiles, then Services/Components/Others
        const categoryPriority = (cat) => {
            if (['Lap Tops', 'Tablets', 'Surface Books'].includes(cat)) return 0;
            if (cat === 'Mobiles') return 1;
            return 2;
        };
        filteredProducts.sort((a, b) => {
            const pa = categoryPriority(a.category);
            const pb = categoryPriority(b.category);
            if (pa !== pb) return pa - pb;
            return a.id - b.id; // within same priority, keep original order
        });
    }

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 50px 0; color: #888;">
                <h3>No products found matching "${searchQuery}"</h3>
            </div>
        `;
        document.getElementById('paginationContainer').style.display = 'none';
        return;
    }

    // Pagination Logic
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    paginatedProducts.forEach(product => {
        const stockQty = getStock(product.id);
        const isOutOfStock = stockQty <= 0;
        const card = document.createElement('div');
        card.className = 'product-card';

        // Build Specs HTML if available
        let specsHtml = '';
        if (product.specs) {
            specsHtml = `<div class="product-specs-toggle-area" id="specs-${product.id}" style="display:none;">`;
            for (const [key, value] of Object.entries(product.specs)) {
                if (value !== "NA" && value !== "") {
                    specsHtml += `<div><strong>${key}:</strong> <span>${value}</span></div>`;
                }
            }
            specsHtml += `</div>`;
        }

        card.innerHTML = `
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.title}" class="product-img">
                <div class="product-card-actions">
                    <button class="btn-action-round quick-view-btn" onclick="openQuickView(${product.id})" title="Quick View">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                    <button class="btn-action-round" onclick="addToCart(${product.id})" title="Add to Cart" ${isOutOfStock ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>
                        <i class="fa-solid fa-cart-shopping"></i>
                    </button>
                </div>
            </div>
            <div class="product-meta-top">${product.brand || 'Premium'}</div>
            <div class="product-title" title="${product.title}">${product.title}</div>
            <div class="product-price">${formatPrice(product.price)}</div>
            ${stockBadgeHTML(product.id)}
            
            ${product.specs ? `<button class="btn-show-specs" onclick="toggleSpecs(event, ${product.id})">
                <i class="fa-solid fa-list-ul"></i> Show Specifications
            </button>` : ''}
            ${specsHtml}
            
            <button class="btn-add-cart" onclick="addToCart(${product.id})" ${isOutOfStock ? 'disabled style="opacity:0.5;cursor:not-allowed;background:#ccc;"' : ''}>${isOutOfStock ? '🔴 Out of Stock' : 'Add To Cart'}</button>
        `;
        productGrid.appendChild(card);
    });

    renderPaginationControls(totalPages, searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories);
}

// Render Pagination UI
function renderPaginationControls(totalPages, searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories) {
    const paginationContainer = document.getElementById('paginationContainer');
    const pageNumbersContainer = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');

    if (totalPages <= 1) {
        paginationContainer.style.display = 'none';
        return;
    }

    paginationContainer.style.display = 'flex';
    pageNumbersContainer.innerHTML = '';

    // Handle Prev Button
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            currentPage--;
            renderProducts(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, true);
        }
    };

    // Handle Next Button
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, true);
        }
    };

    // Render Page Numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageNum = document.createElement('div');
        pageNum.className = `page-num ${i === currentPage ? 'active' : ''}`;
        pageNum.textContent = i;
        pageNum.onclick = () => {
            if (currentPage !== i) {
                currentPage = i;
                renderProducts(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, true);
            }
        };
        pageNumbersContainer.appendChild(pageNum);
    }
}

// Helper to get active filters
function getActiveFilters() {
    const min = minPriceInput.value ? parseFloat(minPriceInput.value) : null;
    const max = maxPriceInput.value ? parseFloat(maxPriceInput.value) : null;
    const selectedBrands = Array.from(brandCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    return { min, max, selectedBrands, selectedCategories };
}

// Sorting logic
sortProducts.addEventListener('change', (e) => {
    const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
    renderProducts(searchInput.value, e.target.value, min, max, selectedBrands, selectedCategories);
});

// Automatic Horizontal Scrolling
let autoScrollInterval;

function startAutoScroll() {
    stopAutoScroll(); // Clear any existing interval
    autoScrollInterval = setInterval(() => {
        const nextBtn = document.getElementById('nextPage');
        if (nextBtn && nextBtn.offsetParent !== null) { // if next button is visible
            if (!nextBtn.disabled) {
                nextBtn.click();
            } else {
                // We reached the end, loop back to the first page
                const firstPageNum = document.querySelector('.page-num');
                if (firstPageNum) {
                    firstPageNum.click();
                }
            }
        }
    }, 10000); // Exactly 10 seconds as requested
}

function stopAutoScroll() {
    if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
    }
}

// Pause auto-scroll when cursor is directly over a product card, resume when it leaves
// NOTE: listener is attached in DOMContentLoaded after products are rendered
function attachProductHoverPause() {
    const productGridEl = document.querySelector('.product-grid');
    if (productGridEl) {
        productGridEl.addEventListener('mouseover', (e) => {
            if (e.target.closest('.product-card')) stopAutoScroll();
        });
        productGridEl.addEventListener('mouseout', (e) => {
            const fromCard = e.target.closest('.product-card');
            const toCard = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('.product-card') : null;
            if (fromCard && !toCard) startAutoScroll();
        });
    }
}


// Search Listeners
searchBtn.addEventListener('click', () => {
    const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
    renderProducts(searchInput.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
});

searchInput.addEventListener('keyup', (e) => {
    // Real-time filtering
    const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
    renderProducts(e.target.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
});

// Price Filter Logic
btnApplyFilter.addEventListener('click', () => {
    const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
    renderProducts(searchInput.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
});

// Brand Filter Logic
brandCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
        const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
        renderProducts(searchInput.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
    });
});

// Category Filter Logic
if (typeof categoryCheckboxes !== 'undefined') {
    categoryCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
            renderProducts(searchInput.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
        });
    });
}

// Authentication Handlers
loginTrigger.addEventListener('click', () => {
    if (currentUser) {
        // Open Profile Modal if logged in
        profileName.textContent = currentUser.name;
        profileEmail.textContent = currentUser.email;

        const adminControlsArea = document.getElementById('adminControlsArea');
        const profileContentInner = profileModal.querySelector('.checkout-body');

        if (adminControlsArea) {
            if (currentUser.role === 'admin') {
                adminControlsArea.style.display = 'block';
                // Inject the user list container if it's not there
                if (!document.getElementById('adminUserListContainer')) {
                    profileContentInner.appendChild(adminUserListContainer);
                }
                renderAdminUserList();
            } else {
                adminControlsArea.style.display = 'none';
                const list = document.getElementById('adminUserListContainer');
                if (list) list.remove();
            }
        }

        renderOrderHistory();
        profileModal.classList.add('active');
    } else {
        // Open Login Modal if logged out
        loginModal.classList.add('active');
    }
});

// Minimize / Restore Customer Login Modal
(function setupLoginMinimize() {
    const loginMinimizedPill = document.getElementById('loginMinimizedPill');
    const btnMinimizeLogin = document.getElementById('btnMinimizeLogin');
    const btnRestoreLogin = document.getElementById('btnRestoreLogin');

    if (btnMinimizeLogin) {
        btnMinimizeLogin.addEventListener('click', () => {
            loginModal.classList.remove('active');
            if (loginMinimizedPill) loginMinimizedPill.style.display = 'flex';
        });
    }
    if (btnRestoreLogin) {
        btnRestoreLogin.addEventListener('click', () => {
            if (loginMinimizedPill) loginMinimizedPill.style.display = 'none';
            loginModal.classList.add('active');
        });
    }
})();


closeProfile.addEventListener('click', () => {
    profileModal.classList.remove('active');
});

btnLogout.addEventListener('click', () => {
    if (confirm(`Logged in as ${currentUser.name}\nDo you want to logout?`)) {
        currentUser = null;
        sessionStorage.removeItem('comppoint_currentUser');
        cart = []; // Clear cart from memory on logout
        updateCartUI();
        updateUserUI();
        profileModal.classList.remove('active');
        showToast('Logout', 'You have been logged out successfully.', 'info');
    }
});

const btnUniversalChangePassword = document.getElementById('btnUniversalChangePassword');
const btnAdminCreateStaff = document.getElementById('btnAdminCreateStaff');

if (btnUniversalChangePassword) {
    btnUniversalChangePassword.addEventListener('click', () => {
        const newPassword = prompt(`Enter new password for ${currentUser.name}:`, "");
        if (newPassword && newPassword.trim() !== "") {
            currentUser.password = newPassword.trim();
            const userIndex = users.findIndex(u => u.email === currentUser.email);
            if (userIndex !== -1) {
                users[userIndex].password = newPassword.trim();
                localStorage.setItem('comppoint_users', JSON.stringify(users));
                sessionStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));
                showToast('Security', 'Password updated successfully!', 'success');
            }
        }
    });
}

if (btnAdminCreateStaff) {
    btnAdminCreateStaff.addEventListener('click', () => {
        signUpModal.classList.add('active');
        // We can pre-fill some info or just let it be blank
        // Also change the title of the modal if desired, but general signup is fine
        const modalTitle = signUpModal.querySelector('h2');
        if (modalTitle) modalTitle.textContent = "Create New Account";
    });
}

btnContactSupport.addEventListener('click', () => {
    if (currentUser) {
        const adminEmail = "admin@computerpoint.com";
        const subject = encodeURIComponent(`Support Request from ${currentUser.name}`);
        const body = encodeURIComponent(`Hi Computer Point Management,\n\nI need some assistance.\n\nMy Account Email: ${currentUser.email}\nName: ${currentUser.name}\n\n[Please type your message here...]`);

        window.location.href = `mailto:${adminEmail}?subject=${subject}&body=${body}`;
    }
});

closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

showSignUpLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    signUpModal.classList.add('active');
});

closeSignUp.addEventListener('click', () => {
    signUpModal.classList.remove('active');
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    signUpModal.classList.remove('active');
    loginModal.classList.add('active');
});

// Sign Up Logic
btnSignUpSubmit.addEventListener('click', () => {
    const name = signUpName.value.trim();
    const phone = signUpPhone.value.trim();
    const address = signUpAddress.value.trim();
    const email = signUpEmail.value.trim();
    const password = signUpPassword.value.trim();

    if (!name || !phone || !address || !email || !password) {
        showToast('Registration Error', 'Please fill in all fields to register.', 'error');
        return;
    }

    // Check if user already exists
    if (users.some(u => u.email === email)) {
        showToast('Registration Error', 'An account with this email already exists!', 'error');
        return;
    }

    // Register user
    const newUser = { name, phone, address, email, password, role: 'staff', status: 'active', orders: [] };
    users.push(newUser);
    localStorage.setItem('comppoint_users', JSON.stringify(users));

    // If NO user is logged in, auto-login the new user.
    // If an ADMIN is logged in, DO NOT log them out.
    if (!currentUser) {
        currentUser = newUser;
        localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));
        updateUserUI();
        showToast('Welcome', 'Account created successfully! You are now logged in.', 'success');
    } else {
        showToast('Admin Action', `New account for "${name}" created successfully.`, 'success');
        // If current user is admin, refresh the list
        if (currentUser.role === 'admin') {
            renderAdminUserList();
        }
    }

    signUpModal.classList.remove('active');

    // Clear form
    signUpName.value = '';
    signUpPhone.value = '';
    signUpAddress.value = '';
    signUpEmail.value = '';
    signUpPassword.value = '';
});

// Sign In Logic
btnLoginSubmit.addEventListener('click', () => {
    const email = loginEmail.value.trim();
    const password = loginPassword.value.trim();

    if (!email || !password) {
        showToast('Login Error', 'Please enter both email and password.', 'error');
        return;
    }

    // Validate credentials
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        if (user.status === 'blocked') {
            showToast('Account Blocked', 'This account has been blocked. Please contact support.', 'error');
            return;
        }

        currentUser = user;
        localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));

        loginModal.classList.remove('active');
        updateUserUI();

        // Clear form
        loginEmail.value = '';
        loginPassword.value = '';

        showToast('Login Success', `Welcome back, ${user.name}!`, 'success');
    } else {
        showToast('Login Failed', 'Invalid email or password. Please try again.', 'error');
    }
});

function updateUserUI() {
    if (currentUser) {
        const firstName = currentUser.name.split(' ')[0];
        loginText.textContent = `Hi, ${firstName}`;
    } else {
        loginText.textContent = "Customer Login";
    }
    loadUserCart(); // Load this user's own cart
}

function renderOrderHistory() {
    if (!orderHistoryContainer) return;
    orderHistoryContainer.innerHTML = '';

    if (!currentUser) {
        orderHistoryContainer.innerHTML = '<p class="text-muted text-center" style="padding: 20px 0;">Please login to view order history.</p>';
        return;
    }

    // Always re-read fresh from localStorage (cross-window support)
    users = JSON.parse(localStorage.getItem('comppoint_users')) || users;
    receiptLog = JSON.parse(localStorage.getItem('comppoint_receipt_log')) || [];

    // Sync currentUser.orders from the latest localStorage copy
    const freshUser = users.find(u => u.email === currentUser.email);
    if (freshUser) {
        currentUser.orders = freshUser.orders || [];
    }

    // 1. Get Site Orders (Checkouts)
    const siteOrders = (currentUser.orders || []).map(order => ({
        id: order.id,
        date: order.date,
        total: order.total, // Usually a string like "Rs. 1,000"
        address: order.address,
        items: order.items.map(i => ({ name: i.title, qty: i.quantity, price: i.price })),
        source: 'Online Order'
    }));

    // 2. Get In-Store Receipts (Admin Generated)
    const storeOrders = (receiptLog || []).filter(r => r.customerData && r.customerData.email === currentUser.email).map(r => ({
        id: r.receiptNo,
        date: r.date,
        total: formatPrice(r.finalNetTotal), // Convert number to formatted string
        address: r.customerData.address || 'In-Store Pickup',
        items: r.items, // Already has name, qty, price
        source: 'Store Receipt'
    }));

    // 3. Combine and Sort
    const allOrders = [...siteOrders, ...storeOrders].sort((a, b) => new Date(b.date) - new Date(a.date));

    if (allOrders.length === 0) {
        orderHistoryContainer.innerHTML = '<p class="text-muted text-center" style="padding: 20px 0;">No past orders or receipts found.</p>';
        return;
    }

    allOrders.forEach(order => {
        const orderDiv = document.createElement('div');
        orderDiv.style.border = '1px solid var(--color-border)';
        orderDiv.style.borderRadius = 'var(--border-radius)';
        orderDiv.style.padding = '15px';
        orderDiv.style.marginBottom = '15px';
        orderDiv.style.backgroundColor = order.source === 'Store Receipt' ? '#f0faff' : '#f9f9f9';
        orderDiv.style.position = 'relative';

        const dateString = new Date(order.date).toLocaleDateString(undefined, {
            year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        let itemsHtml = '<ul style="padding-left: 20px; font-size: 0.9rem; margin: 10px 0;">';
        order.items.forEach(item => {
            itemsHtml += `<li>${item.qty}x ${item.name} <span class="text-muted">(${formatPrice(item.price)})</span></li>`;
        });
        itemsHtml += '</ul>';

        orderDiv.innerHTML = `
            <div style="position: absolute; top: 10px; right: 15px; font-size: 0.7rem; text-transform: uppercase; font-weight: 800; color: ${order.source === 'Store Receipt' ? '#007bff' : '#666'}; background: white; padding: 2px 8px; border-radius: 10px; border: 1px solid #ddd;">
                ${order.source}
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: bold; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 5px; padding-right: 80px;">
                <span>#${order.id.replace('#', '')}</span>
                <span style="color: #d90000;">${order.total}</span>
            </div>
            <div class="text-muted text-small">${dateString}</div>
            ${itemsHtml}
            <div class="text-small"><strong>Location:</strong> ${order.address}</div>
        `;

        orderHistoryContainer.appendChild(orderDiv);
    });
}

function renderAdminUserList() {
    const adminUserListItems = document.getElementById('adminUserListItems');
    if (!adminUserListItems) return;

    adminUserListItems.innerHTML = '';

    users.forEach((user, index) => {
        // Don't manage self if it's the admin
        if (user.email === currentUser.email) return;

        const userRow = document.createElement('div');
        userRow.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #eee; font-size: 0.9rem;";

        const isBlocked = user.status === 'blocked';

        userRow.innerHTML = `
            <div style="flex: 1;">
                <strong>${user.name}</strong><br>
                <span class="text-muted" style="font-size: 0.8rem;">${user.email} (${user.role})</span>
            </div>
            <div style="display: flex; gap: 5px;">
                <button class="btn-toggle-status" data-index="${index}" style="padding: 5px 10px; border: none; border-radius: 4px; cursor: pointer; background: ${isBlocked ? '#28a745' : '#dc3545'}; color: white; min-width: 80px;">
                    ${isBlocked ? 'Activate' : 'Block'}
                </button>
            </div>
        `;

        const statusBtn = userRow.querySelector('.btn-toggle-status');
        statusBtn.addEventListener('click', () => {
            const idx = parseInt(statusBtn.getAttribute('data-index'));
            const targetUser = users[idx];

            if (targetUser.status === 'blocked') {
                targetUser.status = 'active';
            } else {
                targetUser.status = 'blocked';
                // If the target user is currently logged in (not possible in this context but for completeness), 
                // we'd handle it here. In this app, we just check at login.
            }

            localStorage.setItem('comppoint_users', JSON.stringify(users));
            renderAdminUserList();
            alert(`User ${targetUser.name} is now ${targetUser.status}.`);
        });

        adminUserListItems.appendChild(userRow);
    });

    if (adminUserListItems.children.length === 0) {
        adminUserListItems.innerHTML = '<p class="text-muted" style="padding: 10px 0;">No other users found.</p>';
    }
}

// Add to Cart (no login required)
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const stockQty = getStock(productId);
    const existingItem = cart.find(item => item.product.id === productId);
    const currentQtyInCart = existingItem ? existingItem.quantity : 0;

    if (currentQtyInCart >= stockQty) {
        showToast('Stock Limit', `Sorry, only ${stockQty} units of ${product.title} are available.`, 'error');
        return;
    }

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product: product, quantity: 1 });
    }

    saveCart();
    updateCartUI();

    // Auto open cart on add
    cartModal.classList.add('active');
    showToast('Cart Updated', `${product.title} added to your cart.`, 'success');
};

// Change Quantity
window.changeQuantity = (index, delta) => {
    const item = cart[index];
    if (delta > 0) {
        const stockQty = getStock(item.product.id);
        if (item.quantity >= stockQty) {
            showToast('Stock Limit', `Cannot add more. Only ${stockQty} available.`, 'error');
            return;
        }
    }

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
};

// Save Cart to sessionStorage (window-confined, per-user) and record activity timestamp
function saveCart() {
    if (currentUser) {
        sessionStorage.setItem(getCartKey(currentUser), JSON.stringify(cart));
        sessionStorage.setItem(getCartKey(currentUser) + '_ts', Date.now().toString());
    }
}

// Auto-expire cart after 30 minutes of inactivity
function checkCartExpiry() {
    if (!currentUser || cart.length === 0) return;
    const ts = parseInt(sessionStorage.getItem(getCartKey(currentUser) + '_ts') || '0');
    const THIRTY_MIN = 30 * 60 * 1000;
    if (ts && (Date.now() - ts) > THIRTY_MIN) {
        cart = [];
        saveCart();
        updateCartUI();
        showToast('Cart Cleared', 'Your cart was emptied after 30 minutes of inactivity.', 'info');
    }
}

// Run expiry check on load and every minute
checkCartExpiry();
setInterval(checkCartExpiry, 60 * 1000);


// Remove from Cart
window.removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
};

// Update Cart UI
function updateCartUI() {
    // Update Badge
    cartBadge.textContent = cart.length;

    // Update Items List
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center text-muted" style="margin-top: 50px;">Your cart is empty.</p>';
        btnCheckout.disabled = true;
    } else {
        btnCheckout.disabled = false;
        cartItemsContainer.innerHTML = '';
        cart.forEach((item, index) => {
            const stockQty = getStock(item.product.id);
            const isLowStock = stockQty <= 2;
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.product.image}" alt="${item.product.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.product.title}</div>
                    <div class="cart-item-stock ${isLowStock ? 'cart-item-stock-warning' : ''}">
                        ${stockQty <= 0 ? 'Out of Stock' : `Available: ${stockQty}`}
                    </div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                    <div class="cart-item-price">${formatPrice(item.product.price * item.quantity)}</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    cartTotalValue.textContent = formatPrice(total);
}

// Event Listeners for Modals
cartTrigger.addEventListener('click', () => {
    // Only registered/logged-in customers can view their own cart
    if (!currentUser) {
        showToast('Login Required', 'Please log in to view your cart. Your account is created automatically during checkout.', 'info');
        loginModal.classList.add('active');
        return;
    }
    cartModal.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

// Open Checkout from Cart
btnCheckout.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Pre-fill checkout form if user is logged in
    if (currentUser) {
        checkoutName.value = currentUser.name || '';
        checkoutPhone.value = currentUser.phone || '';
        checkoutAddress.value = currentUser.address || '';
        if (checkoutAuthFields) checkoutAuthFields.style.display = 'none';
    } else {
        if (checkoutAuthFields) checkoutAuthFields.style.display = 'block';
    }

    cartModal.classList.remove('active');

    // Update Checkout Total
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    checkoutTotalValue.textContent = formatPrice(total);

    checkoutModal.classList.add('active');
});

closeCheckout.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

// Handle Payment Method Switching
paymentOptions.forEach(option => {
    option.addEventListener('change', (e) => {
        // Hide all details
        document.querySelectorAll('.payment-details').forEach(el => el.classList.remove('active'));
        // Show selected
        const val = e.target.value;
        const targetId = 'details-' + val;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            targetEl.classList.add('active');
        }

        // Update Button Text
        if (val === 'cod') {
            btnConfirmOrder.innerHTML = '<i class="fa-solid fa-truck"></i> Confirm Order (Cash on Delivery)';
        } else {
            btnConfirmOrder.innerHTML = '<i class="fa-solid fa-file-invoice-dollar"></i> I Have Paid - Confirm Order';
        }
    });
});

// Handle Order Confirmation
btnConfirmOrder.addEventListener('click', () => {
    // Form Validation
    const name = checkoutName.value.trim();
    const phone = checkoutPhone.value.trim();
    const address = checkoutAddress.value.trim();

    if (!name || !phone || !address) {
        showToast('Checkout Error', 'Please fill in complete delivery details.', 'error');
        return;
    }

    // Integrated Authentication Logic
    let orderEmail = "";
    if (!currentUser) {
        const email = checkoutEmail.value.trim();
        const password = checkoutPassword.value.trim();

        if (!email || !password) {
            showToast('Account Required', 'Please provide an email and password to secure your order and create an account.', 'error');
            return;
        }

        let existingUser = users.find(u => u.email === email);
        if (existingUser) {
            if (existingUser.password !== password) {
                showToast('Login Error', 'An account already exists with this email. Please enter the correct password.', 'error');
                return;
            }
            currentUser = existingUser;
            showToast('Welcome Back', `Logged in as ${currentUser.name}`, 'success');
        } else {
            // Register new user on the fly
            const newUser = {
                name: name,
                email: email,
                password: password,
                phone: phone,
                address: address,
                role: 'customer',
                status: 'active',
                orders: []
            };
            users.push(newUser);
            currentUser = newUser;
            localStorage.setItem('comppoint_users', JSON.stringify(users));
            showToast('Account Created', 'Your account has been created successfully!', 'success');
        }
        localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));
        updateUserUI();
        orderEmail = email;
    } else {
        orderEmail = currentUser.email;
    }

    checkoutModal.classList.remove('active');

    // Generate random order ID
    const orderId = '#CP' + Math.floor(10000 + Math.random() * 90000);
    lastOrderId = orderId;
    document.getElementById('orderIdDisplay').textContent = orderId;

    successModal.classList.add('active');

    // --- Save Order History and Log for Admin ---
    const fileInput = document.getElementById('paymentReceiptUpload');

    const processOrder = (proof) => {
        const orderRecord = {
            id: orderId,
            date: new Date().toISOString(),
            total: cartTotalValue.textContent,
            address: address,
            items: cart.map(item => ({
                title: item.product.title,
                quantity: item.quantity,
                price: item.product.price
            })),
            paymentProof: proof,
            status: 'Unpaid'
        };

        // If member, save to their history
        if (currentUser) {
            if (!currentUser.orders) currentUser.orders = [];
            currentUser.orders.push(orderRecord);
            const userIndex = users.findIndex(u => u.email === currentUser.email);
            if (userIndex !== -1) users[userIndex] = currentUser;
            localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));
            localStorage.setItem('comppoint_users', JSON.stringify(users));
        }

        // Add to global receipt log for Admin Dashboard (Crucial for Detection)
        const normalizedReceipt = {
            receiptNo: orderId,
            date: orderRecord.date,
            customerData: {
                name: name,
                phone: phone,
                email: currentUser ? currentUser.email : (checkoutEmail ? checkoutEmail.value : 'Guest'),
                address: address
            },
            items: orderRecord.items.map(i => ({ name: i.title, qty: i.quantity, price: i.product.price })),
            subtotal: 0,
            discountAmt: 0,
            finalNetTotal: cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
            paymentProof: proof,
            status: 'Unpaid' // Admin must verify payment
        };

        receiptLog.push(normalizedReceipt);
        localStorage.setItem('comppoint_receipt_log', JSON.stringify(receiptLog));

        finalizeCheckout(orderId, name, phone, address, cartTotalValue.textContent, cart, currentUser ? currentUser.email : null);
    };

    if (fileInput && fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => processOrder(e.target.result);
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        processOrder(null);
    }
});

function finalizeCheckout(orderId, name, phone, address, orderTotal, currentCart, customerEmail) {
    document.getElementById('orderIdDisplay').textContent = orderId;
    successModal.classList.add('active');

    let itemsText = '';
    currentCart.forEach(item => {
        itemsText += `- ${item.quantity}x ${item.product.title}\n`;
    });

    const messageBody = `*New Order ${orderId}*\n\n` +
        `*Customer Details*\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Address: ${address}\n\n` +
        `*Order Summary*\n${itemsText}\n` +
        `*Total Amount*: ${orderTotal}\n\n` +
        `Thank you for shopping with Computer Point!`;

    // 1. Admin Email
    console.log("--- DISPATCHING ADMIN EMAIL ALERT ---");
    console.log("To: admin@computerpoint.com");
    console.log("Subject: " + orderId + " Received");
    console.log(messageBody);

    // 2. Automated Customer Email Confirmation
    if (customerEmail) {
        console.log("--- DISPATCHING CUSTOMER CONFIRMATION EMAIL ---");
        console.log(`To: ${customerEmail}`);
        console.log(`Subject: Order Confirmation - ${orderId}`);
        console.log(`Hi ${name},\n\nYour order ${orderId} has been successfully placed!\n\n${messageBody}\n\nYou can track your order using this link or our website tracking tool.\n\nRegards,\nComputer Point Team`);
        showToast('Confirmation Sent', `Email confirmation sent to ${customerEmail}.`, 'success');
    }

    showToast('Order Received', `Order ${orderId} has been placed successfully.`, 'success');
    updateOnlineOrdersCounter();

    setTimeout(() => {
        if (confirm("Do you want to send your order details to us via WhatsApp now to speed up processing?")) {
            const encodedMessage = encodeURIComponent(messageBody);
            const waNumber = "96893879843";
            window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, '_blank');
        }
    }, 1500);

    // Clear cart
    // ── Deduct Stock for purchased items ────────────────────────────
    currentCart.forEach(item => {
        deductStock([{ productId: item.product.id, qty: item.quantity }]);
    });
    updateAllPrices(); // Re-render product grid so badges update
    // ────────────────────────────────────────────────────────────────
    cart = [];
    saveCart();
    updateCartUI();

    // Clear form
    checkoutName.value = '';
    checkoutPhone.value = '';
    checkoutAddress.value = '';
}

// Navigation Guideline Modal Logic
if (navGuidelineTrigger) {
    navGuidelineTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        navModal.classList.add('active');
    });
}

if (footerNavTrigger) {
    footerNavTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        navModal.classList.add('active');
    });
}

if (closeNavModal) {
    closeNavModal.addEventListener('click', () => {
        navModal.classList.remove('active');
    });
}

// Track Order Modal Logic
const cartTrackOrder = document.getElementById('cartTrackOrder');
const cartTrackModal = document.getElementById('cartTrackModal');
const closeCartTrackModal = document.getElementById('closeCartTrackModal');
const cartTrackModalBody = document.getElementById('cartTrackModalBody');

if (closeCartTrackModal) {
    closeCartTrackModal.addEventListener('click', () => {
        cartTrackModal.classList.remove('active');
    });
}

function openCartTrackModal() {
    const isPrimaryAdmin = isReceiptAuthenticated && currentReceiptUser && currentReceiptUser.email === 'computerpoint128@gmail.com';

    // --- Section 1: Admin (Receipt Generator) ---
    let receiptSection = '';
    if (isReceiptAuthenticated) {
        const adminEmail = currentReceiptUser ? currentReceiptUser.email : 'Admin';
        const statusColor = { 'Unpaid': '#007bff', 'Paid': '#e41e26', 'Despatched': '#17a2b8', 'Delivered': '#28a745' };

        // Build order rows (all orders, filterable)
        const buildOrderList = (filter = '') => {
            const freshLog = JSON.parse(localStorage.getItem('comppoint_receipt_log')) || [];
            const filtered = filter
                ? freshLog.filter(o => o.receiptNo.toLowerCase().includes(filter.toLowerCase()))
                : freshLog;

            if (filtered.length === 0) {
                return `<p style="text-align:center;color:#999;padding:20px 0;">${filter ? 'No orders match that tracking number.' : 'No online orders yet.'}</p>`;
            }

            return filtered.map(order => {
                const st = order.status || 'Unpaid';
                const col = statusColor[st] || '#007bff';
                let actionBtn = '';
                if (isPrimaryAdmin) {
                    if (st === 'Unpaid') actionBtn = `<button onclick="adminUpdateStatus('${order.receiptNo}','Paid')" style="background:#007bff;color:#fff;border:none;border-radius:4px;padding:4px 10px;font-size:0.78rem;cursor:pointer;"><i class='fa-solid fa-check-circle'></i> Verify & Pay</button>`;
                    else if (st === 'Paid') actionBtn = `<button onclick="adminUpdateStatus('${order.receiptNo}','Despatched')" style="background:#17a2b8;color:#fff;border:none;border-radius:4px;padding:4px 10px;font-size:0.78rem;cursor:pointer;"><i class='fa-solid fa-truck'></i> Despatch</button>`;
                    else if (st === 'Despatched') actionBtn = `<button onclick="adminUpdateStatus('${order.receiptNo}','Delivered')" style="background:#28a745;color:#fff;border:none;border-radius:4px;padding:4px 10px;font-size:0.78rem;cursor:pointer;"><i class='fa-solid fa-circle-check'></i> Deliver</button>`;
                    else actionBtn = `<span style="font-size:0.78rem;color:#28a745;font-weight:bold;">✔ Complete</span>`;
                }
                return `
                <div style="border:1px solid #ddd;border-radius:6px;padding:10px 12px;margin-bottom:8px;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                    <div>
                        <div style="font-weight:700;color:#333;font-size:0.9rem;">${order.receiptNo}</div>
                        <div style="font-size:0.8rem;color:#666;">${order.customerData ? order.customerData.name : 'N/A'}</div>
                        <div style="font-size:0.78rem;color:#999;">${order.items ? order.items.length : 0} item(s) · ${formatPrice(order.finalNetTotal)}</div>
                    </div>
                    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                        <span style="background:${col};color:#fff;font-size:0.75rem;font-weight:700;padding:2px 8px;border-radius:12px;">${st}</span>
                        ${actionBtn}
                    </div>
                </div>`;
            }).join('');
        };

        receiptSection = `
            <div style="border:1px solid #28a745;border-radius:8px;padding:14px;background:#f0fff4;margin-bottom:16px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <div style="display:flex;align-items:center;gap:7px;">
                        <i class="fa-solid fa-circle-check" style="color:#28a745;"></i>
                        <span style="color:#155724;font-weight:700;font-size:0.88rem;">Admin: Logged In</span>
                        <span style="font-size:0.75rem;color:#666;">(${adminEmail})</span>
                    </div>
                    <div style="display:flex;gap:6px;">
                        <button id="cartTrackAdminBack" style="background:#6c757d;color:#fff;border:none;border-radius:4px;padding:4px 9px;font-size:0.78rem;cursor:pointer;"><i class="fa-solid fa-arrow-left"></i> Back</button>
                        <button id="cartTrackAdminLogout" style="background:#dc3545;color:#fff;border:none;border-radius:4px;padding:4px 9px;font-size:0.78rem;cursor:pointer;"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
                    </div>
                </div>
                <input type="text" id="cartTrackAdminFilter" placeholder="🔍 Search by tracking number..." 
                    style="width:100%;padding:9px;border:1px solid #ccc;border-radius:4px;font-size:0.88rem;box-sizing:border-box;margin-bottom:10px;">
                <div id="adminOrderListContainer" style="max-height:340px;overflow-y:auto;">
                    ${buildOrderList()}
                </div>
            </div>`;

        // Store buildOrderList for filter use
        window._buildAdminOrderList = buildOrderList;
    } else {
        receiptSection = `
            <div style="border:1px solid #ddd;border-radius:8px;padding:16px;background:#fff8f8;margin-bottom:16px;">
                <h4 style="margin:0 0 8px;color:#e41e26;font-size:0.95rem;">
                    <i class="fa-solid fa-user-shield"></i> Admin Login
                </h4>
                <p style="font-size:0.82rem;color:#666;margin:0 0 12px;">Log in as an Admin to view and manage all orders.</p>
                <button id="cartTrackReceiptLoginBtn" class="btn-confirm-order" style="width:100%;background:#e41e26;padding:10px;">
                    <i class="fa-solid fa-right-to-bracket"></i> Admin Login
                </button>
            </div>`;
    }

    cartTrackModalBody.innerHTML = receiptSection;

    // Attach button handlers
    const receiptLoginBtn = document.getElementById('cartTrackReceiptLoginBtn');
    if (receiptLoginBtn) {
        receiptLoginBtn.addEventListener('click', () => {
            cartTrackModal.classList.remove('active');
            cartTrackModal.dataset.fromCart = 'true';
            document.getElementById('receiptAdminLoginModal').classList.add('active');
        });
    }

    // Admin: Search filter for order list
    const cartTrackAdminFilter = document.getElementById('cartTrackAdminFilter');
    if (cartTrackAdminFilter && window._buildAdminOrderList) {
        cartTrackAdminFilter.addEventListener('input', () => {
            const container = document.getElementById('adminOrderListContainer');
            if (container) container.innerHTML = window._buildAdminOrderList(cartTrackAdminFilter.value);
        });
    }

    // Admin: Logout button
    const cartTrackAdminLogout = document.getElementById('cartTrackAdminLogout');
    if (cartTrackAdminLogout) {
        cartTrackAdminLogout.addEventListener('click', () => {
            if (confirm('Log out from admin session?')) {
                isReceiptAuthenticated = false;
                currentReceiptUser = null;
                localStorage.removeItem('isReceiptAuthenticated');
                localStorage.removeItem('currentReceiptUser');
                showToast('Logged Out', 'Admin session ended.', 'info');
                openCartTrackModal(); // refresh to show login button again
            }
        });
    }

    // Admin: Back button
    const cartTrackAdminBack = document.getElementById('cartTrackAdminBack');
    if (cartTrackAdminBack) {
        cartTrackAdminBack.addEventListener('click', () => {
            cartTrackModal.classList.remove('active');
        });
    }
}

// Global function: update order status from inline buttons in the admin order list
// Unified status update function
window.adminUpdateStatus = (receiptNo, newStatus) => {
    window.updateReceiptStatus(receiptNo, newStatus);
};




if (cartTrackOrder) {
    cartTrackOrder.addEventListener('click', (e) => {
        e.preventDefault();
        openCartTrackModal();
    });
}


if (trackOrderTrigger) {
    trackOrderTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        trackResultContainer.style.display = 'none'; // hide previous results
        trackOrderModal.classList.add('active');
        renderTrackOrdersPanel();
    });
}

// --- Mobile Menu Initialization ---
if (mobileMenuTrigger) {
    mobileMenuTrigger.addEventListener('click', () => {
        mobileMenuDrawer.classList.add('active');
        mobileMenuOverlay.style.display = 'block';
    });
}

if (closeMobileMenu) {
    closeMobileMenu.addEventListener('click', () => {
        mobileMenuDrawer.classList.remove('active');
        mobileMenuOverlay.style.display = 'none';
    });
}

if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', () => {
        mobileMenuDrawer.classList.remove('active');
        mobileMenuOverlay.style.display = 'none';
    });
}

// Clone links for mobile menu
initMobileMenuLinks();

if (closeTrackOrder) {
    closeTrackOrder.addEventListener('click', () => {
        trackOrderModal.classList.remove('active');
    });
}

if (btnTrackSubmit) {
    btnTrackSubmit.addEventListener('click', () => {
        const orderId = trackOrderId.value.trim();

        if (!orderId) {
            alert('Please enter your Order ID or Receipt # to track your order.');
            return;
        }

        // Simulate fetching order status
        btnTrackSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Tracking...';
        btnTrackSubmit.disabled = true;

        setTimeout(() => {
            btnTrackSubmit.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Track Status';
            btnTrackSubmit.disabled = false;

            const order = receiptLog.find(r => r.receiptNo.toLowerCase() === orderId.toLowerCase());

            if (!order) {
                trackResultDetails.innerHTML = `< p style = "text-align:center;color:#d90000;font-weight:bold;" > Order not found.Please check your Tracking Number.</p > `;
                trackResultContainer.style.display = 'block';
                return;
            }

            // --- DATA PRIVACY CHECK ---
            // Logged-in customers can ONLY track orders linked to their own email.
            // Admin/staff users and standalone receipt-gen users can see all orders.
            const isAdminOrStaff = currentUser && (currentUser.role === 'admin' || currentUser.role === 'staff');
            if (currentUser && !isAdminOrStaff) {
                const orderEmail = order.customerData ? order.customerData.email : '';
                if (orderEmail.toLowerCase() !== currentUser.email.toLowerCase()) {
                    trackResultDetails.innerHTML = `< p style = "text-align:center;color:#d90000;font-weight:bold;" > Access Denied: You can only track orders linked to your own account.</p > `;
                    trackResultContainer.style.display = 'block';
                    return;
                }
            }
            // --- END PRIVACY CHECK ---

            const status = order.status || 'Paid';
            const isPaid = status === 'Paid' || status === 'Despatched' || status === 'Delivered';
            const isDespatched = status === 'Despatched' || status === 'Delivered';
            const isDelivered = status === 'Delivered';

            trackResultContainer.style.display = 'block';
            trackResultDetails.innerHTML = `
                < div style = "text-align: center; margin-bottom: 20px;" >
                    <span style="font-size: 0.8rem; color: #999; text-transform: uppercase; font-weight: 700;">Tracking Status for</span>
                    <h3 style="color: #007bff; margin: 5px 0;">${order.receiptNo}</h3>
                </div >

                <div class="tracking-status-container">
                    <div class="status-step ${isPaid ? 'completed active' : ''}">
                        <div class="dot"></div>
                        <span>Paid</span>
                    </div>
                    <div class="status-step ${isDespatched ? 'completed active' : ''}">
                        <div class="dot"></div>
                        <span>Despatched</span>
                    </div>
                    <div class="status-step ${isDelivered ? 'completed active' : ''}">
                        <div class="dot"></div>
                        <span>Delivered</span>
                    </div>
                </div>

                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid ${isDelivered ? '#28a745' : '#007bff'}; margin-bottom: 20px;">
                    <p style="margin: 0; font-weight: bold;">Current Stage: <span style="color: ${isDelivered ? '#28a745' : '#007bff'};">${status}</span></p>
                    <p style="margin: 5px 0 0; font-size: 0.85rem; color: #666;">
                        ${status === 'Paid' ? 'We have received your payment and are preparing your order.' : ''}
                        ${status === 'Despatched' ? 'Your order has been despatched and is on its way to you.' : ''}
                        ${status === 'Delivered' ? 'Success! Your order has been delivered.' : ''}
                    </p>
                </div>

                <div style="padding: 15px; border: 1px solid #eee; border-radius: 8px;">
                    <h4 style="margin-top: 0; font-size: 0.9rem; border-bottom: 1px solid #eee; padding-bottom: 8px;">Order Summary</h4>
                    <div style="font-size: 0.85rem;">
                        <ul style="padding-left: 20px; color: #555;">
                            ${order.items.map(i => `<li>${i.qty}x ${i.name}</li>`).join('')}
                        </ul>
                        <div style="display: flex; justify-content: space-between; margin-top: 10px; font-weight: bold;">
                            <span>Total Amount:</span>
                            <span style="color: #d90000;">${formatPrice(order.finalNetTotal)}</span>
                        </div>
                        ${isReceiptAuthenticated ? `
                        <div style="margin-top: 15px; padding-top: 10px; border-top: 1px dashed #ddd; text-align: center;">
                            <button onclick="onlineOrdersAdminModal.classList.add('active'); renderOnlineOrdersAdmin(); trackOrderModal.classList.remove('active');" 
                                    style="background: #e41e26; color: white; border: none; padding: 5px 15px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                                <i class="fa-solid fa-users-viewfinder"></i> View Administrative Details
                            </button>
                        </div>` : ''}
                        <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #eee; font-size: 0.8rem; color: #777;">
                            <i class="fa-solid fa-location-dot"></i> Delivery Address:<br>
                            ${order.customerData.address}
                        </div>
                    </div>
                </div>
            `;
        }, 1200);
    });
}

if (btnGetDirections) {
    btnGetDirections.addEventListener('click', () => {
        const fromAddress = navFrom.value.trim();
        const toAddress = navTo.value.trim();

        if (!fromAddress) {
            alert('Please enter your starting location.');
            return;
        }
        if (!toAddress) {
            alert('Please enter your destination.');
            return;
        }

        // Use Google Maps driving directions API
        const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(fromAddress)}&destination=${encodeURIComponent(toAddress)}`;
        window.open(url, '_blank');

        // Hide modal
        navModal.classList.remove('active');
    });
}

// Currency Converter Modal Logic
if (currencyConverterTrigger) {
    currencyConverterTrigger.addEventListener('click', (e) => {
        e.preventDefault();

        // Defaults
        convFrom.value = currentCurrency;
        convTo.value = 'USD';

        currencyModal.classList.add('active');
        calculateConversion();
    });
}

if (closeCurrencyModal) {
    closeCurrencyModal.addEventListener('click', () => {
        currencyModal.classList.remove('active');
    });
}

function calculateConversion() {
    if (!convAmount || !convFrom || !convTo || !convResult) return;

    const amount = parseFloat(convAmount.value) || 0;
    const fromCurr = convFrom.value;
    const toCurr = convTo.value;

    // Using our exchangeRates object relative to PKR
    const rateFrom = exchangeRates[fromCurr] || 1;
    const rateTo = exchangeRates[toCurr] || 1;

    // Formula: (Amount / RateFrom) * RateTo
    // Since rates are 1 PKR = Rate[Currency]
    // Value in PKR = Amount / RateFrom
    // Value in Target = (Amount / RateFrom) * RateTo
    const converted = (amount / rateFrom) * rateTo;

    // Format the result
    const locales = {
        PKR: 'en-PK', USD: 'en-US', EUR: 'de-DE', GBP: 'en-GB', AED: 'ar-AE',
        JPY: 'ja-JP', AUD: 'en-AU', CAD: 'en-CA', CHF: 'de-CH', CNY: 'zh-CN', INR: 'en-IN', OMR: 'ar-OM'
    };

    convResult.textContent = new Intl.NumberFormat(locales[toCurr] || 'en-PK', {
        style: 'currency',
        currency: toCurr,
        maximumFractionDigits: 2
    }).format(converted);
}

[convAmount, convFrom, convTo].forEach(el => {
    if (el) el.addEventListener('input', calculateConversion);
    if (el) el.addEventListener('change', calculateConversion);
});

if (convSwap) {
    convSwap.addEventListener('click', () => {
        const temp = convFrom.value;
        convFrom.value = convTo.value;
        convTo.value = temp;
        calculateConversion();
    });
}

// Ensure global currency update triggers when they click "Set as store currency"
if (btnSetGlobalCurrency) {
    btnSetGlobalCurrency.addEventListener('click', () => {
        currentCurrency = convTo.value;
        localStorage.setItem('comppoint_currency', currentCurrency);
        updateAllPrices();
        currencyModal.classList.remove('active');
        showToast('Currency Updated', `Store prices successfully converted to ${currentCurrency}!`, 'success');
    });
}

// Custom OpenStreetMap (Nominatim) Autocomplete Logic
function setupAutocomplete(inputElement, suggestionsElement) {
    if (!inputElement || !suggestionsElement) return;

    let timeoutId = null;

    inputElement.addEventListener('input', () => {
        clearTimeout(timeoutId);
        const query = inputElement.value.trim();

        if (query.length < 3) {
            suggestionsElement.classList.remove('active');
            return;
        }

        timeoutId = setTimeout(async () => {
            try {
                // Fetch from Nominatim (Free, no API key required)
                const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`);
                const data = await res.json();

                suggestionsElement.innerHTML = '';
                if (data && data.length > 0) {
                    data.forEach(place => {
                        const li = document.createElement('li');
                        li.className = 'autocomplete-item';
                        li.innerHTML = `<strong>${place.display_name.split(',')[0]}</strong> <br> <span class="text-small text-muted">${place.display_name}</span>`;

                        li.addEventListener('click', () => {
                            inputElement.value = place.display_name;
                            suggestionsElement.classList.remove('active');
                        });

                        suggestionsElement.appendChild(li);
                    });
                    suggestionsElement.classList.add('active');
                } else {
                    suggestionsElement.classList.remove('active');
                }
            } catch (err) {
                console.error('Autocomplete fetch error:', err);
            }
        }, 500); // 500ms debounce
    });

    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target !== inputElement && e.target !== suggestionsElement && !suggestionsElement.contains(e.target)) {
            suggestionsElement.classList.remove('active');
        }
    });

    // Show suggestions on focus if there's text
    inputElement.addEventListener('focus', () => {
        if (inputElement.value.length >= 3 && suggestionsElement.children.length > 0) {
            suggestionsElement.classList.add('active');
        }
    });
}

setupAutocomplete(navFrom, navFromSuggestions);

btnContinueShopping.addEventListener('click', () => {
    successModal.classList.remove('active');
});

// Floating Bubble Effect (light/colorful theme)
function createDewDrop() {
    const container = document.getElementById('dew-drops-container');
    if (!container) return;

    const drop = document.createElement('div');
    drop.classList.add('dew-drop');

    // Pastel color palette for a premium light feel
    const colors = [
        'rgba(255, 182, 193, 0.55)',   // pink
        'rgba(135, 206, 250, 0.55)',   // sky blue
        'rgba(152, 251, 152, 0.50)',   // mint green
        'rgba(255, 218, 185, 0.55)',   // peach
        'rgba(216, 191, 216, 0.55)',   // lavender
        'rgba(255, 255, 153, 0.50)',   // soft yellow
        'rgba(173, 216, 230, 0.55)',   // light blue
        'rgba(255, 204, 229, 0.50)',   // blush
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];

    const size = Math.random() * 28 + 8;          // 8–36px
    const left = Math.random() * 100;             // 0–100vw
    const duration = Math.random() * 6 + 6;       // 6–12s slow float
    const delay = Math.random() * 4;              // 0–4s stagger
    const swayPx = (Math.random() - 0.5) * 80;   // –40 to +40px sway

    drop.style.width = `${size}px`;
    drop.style.height = `${size}px`;
    drop.style.left = `${left}vw`;
    drop.style.animationDuration = `${duration}s`;
    drop.style.animationDelay = `${delay}s`;
    drop.style.background = `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.7), ${color})`;
    drop.style.border = `1px solid rgba(255,255,255,0.5)`;
    drop.style.setProperty('--sway', `${swayPx}px`);

    setTimeout(() => { drop.remove(); }, (duration + delay) * 1000);

    container.appendChild(drop);
}

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    // Fire up the currency fetch
    await fetchExchangeRates();

    // Pre-fill a demo cart item if cart is empty on initialization
    if (cart.length === 0 && products.length > 0) {
        cart.push({ product: products[0], quantity: 1 });
        saveCart();
    }

    renderProducts('', 'alpha');
    attachProductHoverPause(); // Attach hover pause on product cards (after grid is populated)
    updateCartUI();
    updateUserUI(); // Restore user login state if it exists

    // Start Floating Bubbles (light theme)
    setInterval(createDewDrop, 700); // Slower interval for gentle floating bubbles

    // ── Sophisticated Background Theme Cycler ────────────────────────
    // 6 themes, each visible for 12s, smooth 2.5s CSS crossfade transition
    const bgThemes = ['bg-theme-1', 'bg-theme-2', 'bg-theme-3', 'bg-theme-4', 'bg-theme-5', 'bg-theme-6'];
    let bgIndex = 0;

    // Apply initial theme immediately
    document.body.classList.add(bgThemes[bgIndex]);

    setInterval(() => {
        document.body.classList.remove(bgThemes[bgIndex]);
        bgIndex = (bgIndex + 1) % bgThemes.length;
        document.body.classList.add(bgThemes[bgIndex]);
    }, 12000); // Change every 12 seconds
    // ─────────────────────────────────────────────────────────────────

    // Start Auto Scroll
    startAutoScroll();

    // Init Hero Slider
    initHeroSlider();
});

// ------------------------------------------------------------------
// Receipt Generator Logic
// ------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const receiptGeneratorTrigger = document.getElementById('receiptGeneratorTrigger');
    const receiptModal = document.getElementById('receiptModal');
    const closeReceiptModal = document.getElementById('closeReceiptModal');
    const receiptFormArea = document.getElementById('receiptFormArea');
    const receiptPreviewArea = document.getElementById('receiptPreviewArea');

    const btnAddReceiptItem = document.getElementById('btnAddReceiptItem');
    const receiptItemSearch = document.getElementById('receiptItemSearch');
    const receiptItemSuggestions = document.getElementById('receiptItemSuggestions');
    const receiptItemsContainer = document.getElementById('receiptItemsContainer');
    const receiptDiscount = document.getElementById('receiptDiscount');
    const receiptTotalAmount = document.getElementById('receiptTotalAmount');

    const btnGenerateReceiptPreview = document.getElementById('btnGenerateReceiptPreview');
    const btnBackToReceiptForm = document.getElementById('btnBackToReceiptForm');
    const printReceiptArea = document.getElementById('printReceiptArea');

    const btnPrintReceipt = document.getElementById('btnPrintReceipt');
    const btnWhatsappReceipt = document.getElementById('btnWhatsappReceipt');
    const btnEmailReceipt = document.getElementById('btnEmailReceipt');
    const btnNewReceipt = document.getElementById('btnNewReceipt');

    const btnToggleReceiptHistory = document.getElementById('btnToggleReceiptHistory');
    const btnBackToNewReceipt = document.getElementById('btnBackToNewReceipt');
    const receiptHistoryArea = document.getElementById('receiptHistoryArea');
    const receiptHistoryContainer = document.getElementById('receiptHistoryContainer');
    const salesFromDate = document.getElementById('salesFromDate');
    const salesToDate = document.getElementById('salesToDate');
    const btnGenerateSalesSheet = document.getElementById('btnGenerateSalesSheet');

    const btnReceiptLogout = document.getElementById('btnReceiptLogout');
    const btnOpenChangePassword = document.getElementById('btnOpenChangePassword');
    const btnManageReceiptStaff = document.getElementById('btnManageReceiptStaff');
    const receiptStaffArea = document.getElementById('receiptStaffArea');
    const receiptStaffListContainer = document.getElementById('receiptStaffListContainer');
    const btnAddStaff = document.getElementById('btnAddStaff');
    const btnBackFromStaff = document.getElementById('btnBackFromStaff');
    const newStaffEmail = document.getElementById('newStaffEmail');
    const newStaffPassword = document.getElementById('newStaffPassword');

    const btnReceiptBackToHistory = document.getElementById('btnReceiptBackToHistory');
    const btnReceiptNewStep1 = document.getElementById('btnReceiptNewStep1');
    const btnReceiptNewStep2 = document.getElementById('btnReceiptNewStep2');

    // Change Password Elements
    const changePasswordModal = document.getElementById('changePasswordModal');
    const closeChangePassword = document.getElementById('closeChangePassword');
    const btnSubmitChangePassword = document.getElementById('btnSubmitChangePassword');
    const oldPasswordInput = document.getElementById('oldPassword');
    const newPasswordInput = document.getElementById('newPassword');
    const confirmNewPasswordInput = document.getElementById('confirmNewPassword');
    const passwordChangeError = document.getElementById('passwordChangeError');

    // State for receipt items
    let receiptItems = [];
    receiptLog = JSON.parse(localStorage.getItem('comppoint_receipt_log')) || [];

    // Add Change Password button for receipt admin
    const btnChangeReceiptPassword = document.createElement('button');
    btnChangeReceiptPassword.innerHTML = '<i class="fa-solid fa-key"></i> Pass Management';
    btnChangeReceiptPassword.style.cssText = "padding: 8px 15px; background: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer; margin-right: 10px; font-size: 0.9rem;";


    if (btnToggleReceiptHistory && btnToggleReceiptHistory.parentNode) {
        btnToggleReceiptHistory.parentNode.insertBefore(btnChangeReceiptPassword, btnToggleReceiptHistory);

        btnChangeReceiptPassword.addEventListener('click', () => {
            changePasswordModal.classList.add('active');
            passwordChangeError.style.display = 'none';
            oldPasswordInput.value = '';
            newPasswordInput.value = '';
            confirmNewPasswordInput.value = '';
        });

        // ── Stock Levels button ──────────────────────────────────────
        const btnStockPanel = document.createElement('button');
        btnStockPanel.innerHTML = '<i class="fa-solid fa-boxes-stacked"></i> Stock Levels';
        btnStockPanel.style.cssText = 'padding: 8px 15px; background: #17a2b8; color: white; border: none; border-radius: 4px; cursor: pointer; margin-right: 10px; font-size: 0.9rem;';
        btnToggleReceiptHistory.parentNode.insertBefore(btnStockPanel, btnToggleReceiptHistory);

        const stockPanelArea = document.createElement('div');
        stockPanelArea.id = 'stockPanelArea';
        stockPanelArea.style.display = 'none';

        // Inject stockPanelArea as sibling section of receiptFormArea
        if (receiptFormArea && receiptFormArea.parentNode) {
            receiptFormArea.parentNode.insertBefore(stockPanelArea, receiptFormArea.nextSibling);
        }

        function renderStockPanel() {
            const freshStock = JSON.parse(localStorage.getItem(STOCK_KEY)) || {};
            let rows = products.map(p => {
                const qty = (p.id in freshStock) ? freshStock[p.id] : DEFAULT_STOCK;
                let badgeStyle = 'background:#e8f5e9;color:#2e7d32;';
                let label = `✅ ${qty}`;
                if (qty <= 0) { badgeStyle = 'background:#ffebee;color:#b71c1c;'; label = '🔴 Out'; }
                else if (qty <= 2) { badgeStyle = 'background:#fff8e1;color:#f57f17;'; label = `🟡 ${qty}`; }
                return `<tr>
                    <td>${p.id}</td>
                    <td title="${p.title}">${p.title.length > 45 ? p.title.substring(0, 45) + '…' : p.title}</td>
                    <td style="text-align:center;"><span style="padding:3px 10px;border-radius:20px;font-weight:700;font-size:0.82rem;${badgeStyle}">${label}</span></td>
                </tr>`;
            }).join('');

            stockPanelArea.innerHTML = `
                <h3 style="border-bottom:2px solid #17a2b8;padding-bottom:8px;margin-bottom:12px;color:#17a2b8;">
                    <i class="fa-solid fa-boxes-stacked"></i> Current Stock Levels
                </h3>
                <div style="max-height:480px;overflow-y:auto;border:1px solid #ddd;border-radius:6px;">
                    <table class="stock-panel-table">
                        <thead>
                            <tr><th>#</th><th>Product</th><th style="text-align:center;">Stock</th></tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
                <button id="btnBackFromStockPanel" style="margin-top:14px;padding:8px 18px;background:var(--color-primary);color:white;border:none;border-radius:4px;cursor:pointer;">
                    <i class="fa-solid fa-arrow-left"></i> Back to Receipt Form
                </button>
            `;
            document.getElementById('btnBackFromStockPanel').addEventListener('click', () => {
                stockPanelArea.style.display = 'none';
                receiptFormArea.style.display = 'block';
            });
        }

        btnStockPanel.addEventListener('click', () => {
            receiptFormArea.style.display = 'none';
            receiptPreviewArea.style.display = 'none';
            receiptHistoryArea.style.display = 'none';
            receiptStaffArea.style.display = 'none';
            stockPanelArea.style.display = 'block';
            renderStockPanel();
        });
        // ────────────────────────────────────────────────────────────
    }

    if (salesFromDate) {
        salesFromDate.addEventListener('change', renderReceiptHistory);
    }
    if (salesToDate) {
        salesToDate.addEventListener('change', renderReceiptHistory);
    }
    if (btnGenerateSalesSheet) {
        btnGenerateSalesSheet.addEventListener('click', generateAndPrintSalesSheet);
    }

    const btnSalesToday = document.getElementById('btnSalesToday');
    const btnSalesMonth = document.getElementById('btnSalesMonth');

    if (btnSalesToday) {
        btnSalesToday.addEventListener('click', () => {
            const now = new Date();
            const today = now.toISOString().split('T')[0];
            salesFromDate.value = today;
            salesToDate.value = today;
            renderReceiptHistory();
        });
    }

    if (btnSalesMonth) {
        btnSalesMonth.addEventListener('click', () => {
            const now = new Date();
            const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
            const today = now.toISOString().split('T')[0];
            salesFromDate.value = firstDay;
            salesToDate.value = today;
            renderReceiptHistory();
        });
    }


    const receiptAdminLoginModal = document.getElementById('receiptAdminLoginModal');
    const closeReceiptAdminLogin = document.getElementById('closeReceiptAdminLogin');
    const btnReceiptAdminLoginSubmit = document.getElementById('btnReceiptAdminLoginSubmit');
    const receiptAdminEmail = document.getElementById('receiptAdminEmail');
    const receiptAdminPassword = document.getElementById('receiptAdminPassword');
    const btnReceiptLoginNext = document.getElementById('btnReceiptLoginNext');
    const btnReceiptLoginBack = document.getElementById('btnReceiptLoginBack');
    const receiptLoginStep1 = document.getElementById('receiptLoginStep1');
    const receiptLoginStep2 = document.getElementById('receiptLoginStep2');

    const btnReceiptNextStep = document.getElementById('btnReceiptNextStep');
    const btnReceiptBackStep = document.getElementById('btnReceiptBackStep');
    const receiptStep1 = document.getElementById('receiptStep1');
    const receiptStep2 = document.getElementById('receiptStep2');

    if (receiptGeneratorTrigger) {
        receiptGeneratorTrigger.addEventListener('click', (e) => {
            e.preventDefault();

            // Check if receipt admin is authenticated
            if (!isReceiptAuthenticated) {
                // Clear any stale fromCart flag so login proceeds to Receipt Generator
                if (cartTrackModal) cartTrackModal.dataset.fromCart = '';
                receiptAdminLoginModal.classList.add('active');
                return;
            }

            openReceiptGenerator();
        });
    }

    if (closeReceiptAdminLogin) {
        closeReceiptAdminLogin.addEventListener('click', () => {
            receiptAdminLoginModal.classList.remove('active');
            // Clear fromCart flag so next login goes to Receipt Generator by default
            if (cartTrackModal) cartTrackModal.dataset.fromCart = '';
            // Reset to step 1
            if (receiptLoginStep1) receiptLoginStep1.style.display = 'block';
            if (receiptLoginStep2) receiptLoginStep2.style.display = 'none';
        });
    }

    if (btnReceiptLoginNext) {
        btnReceiptLoginNext.addEventListener('click', () => {
            const email = receiptAdminEmail.value.trim();
            if (!email) {
                showToast('Email Required', 'Please enter your email to proceed.', 'info');
                return;
            }
            receiptLoginStep1.style.display = 'none';
            receiptLoginStep2.style.display = 'block';
            receiptAdminPassword.focus();
        });
    }

    if (btnReceiptLoginBack) {
        btnReceiptLoginBack.addEventListener('click', () => {
            receiptLoginStep1.style.display = 'block';
            receiptLoginStep2.style.display = 'none';
        });
    }

    // Minimize / Restore Receipt Login Modal
    const receiptLoginMinimizedPill = document.getElementById('receiptLoginMinimizedPill');
    const btnMinimizeReceiptLogin = document.getElementById('btnMinimizeReceiptLogin');
    const btnRestoreReceiptLogin = document.getElementById('btnRestoreReceiptLogin');

    if (btnMinimizeReceiptLogin) {
        btnMinimizeReceiptLogin.addEventListener('click', () => {
            receiptAdminLoginModal.classList.remove('active');
            if (receiptLoginMinimizedPill) receiptLoginMinimizedPill.style.display = 'flex';
        });
    }
    if (btnRestoreReceiptLogin) {
        btnRestoreReceiptLogin.addEventListener('click', () => {
            if (receiptLoginMinimizedPill) receiptLoginMinimizedPill.style.display = 'none';
            receiptAdminLoginModal.classList.add('active');
        });
    }

    if (btnReceiptAdminLoginSubmit) {
        btnReceiptAdminLoginSubmit.addEventListener('click', () => {
            const email = receiptAdminEmail.value.trim();
            const password = receiptAdminPassword.value.trim();

            // Always re-read from localStorage to support cross-window logins
            receiptAdmin = JSON.parse(localStorage.getItem('comppoint_receipt_admin')) || receiptAdmin;
            receiptStaff = JSON.parse(localStorage.getItem('comppoint_receipt_staff')) || [];

            // Check Admin
            if (email === receiptAdmin.email && password === receiptAdmin.password) {
                isReceiptAuthenticated = true;
                currentReceiptUser = { email: email, role: 'admin' };
                localStorage.setItem('isReceiptAuthenticated', 'true');
                localStorage.setItem('currentReceiptUser', JSON.stringify(currentReceiptUser));
                receiptAdminLoginModal.classList.remove('active');
                if (requestedAdminDashboard) {
                    renderOnlineOrdersAdmin();
                    onlineOrdersAdminModal.classList.add('active');
                    requestedAdminDashboard = false;
                } else if (cartTrackModal && cartTrackModal.dataset.fromCart === 'true') {
                    cartTrackModal.dataset.fromCart = '';
                    openCartTrackModal(); // Re-open cart track modal showing Admin: Logged In
                } else {
                    openReceiptGenerator();
                }
                showToast('Authenticated', 'Admin Authenticated Successfully!', 'success');
                return;
            }

            // Check Staff
            const staffMember = receiptStaff.find(s => s.email === email && s.password === password);
            if (staffMember) {
                if (staffMember.status === 'deactivated') {
                    showToast('Account Locked', 'This account has been deactivated by the admin.', 'error');
                    return;
                }
                isReceiptAuthenticated = true;
                currentReceiptUser = { email: email, role: 'staff' };
                localStorage.setItem('isReceiptAuthenticated', 'true');
                localStorage.setItem('currentReceiptUser', JSON.stringify(currentReceiptUser));
                receiptAdminLoginModal.classList.remove('active');
                if (requestedAdminDashboard) {
                    renderOnlineOrdersAdmin();
                    onlineOrdersAdminModal.classList.add('active');
                    requestedAdminDashboard = false;
                } else if (cartTrackModal && cartTrackModal.dataset.fromCart === 'true') {
                    cartTrackModal.dataset.fromCart = '';
                    openCartTrackModal(); // Re-open cart track modal showing Admin: Logged In
                } else {
                    openReceiptGenerator();
                }
                showToast('Authenticated', `User ${email} Authenticated!`, 'success');
                return;
            }

            showToast('Auth Failed', 'Invalid Receipt credentials.', 'error');
        });
    }

    function openReceiptGenerator() {
        if (!receiptModal) return;

        // Always re-read all receipt data fresh from localStorage (cross-window support)
        receiptAdmin = JSON.parse(localStorage.getItem('comppoint_receipt_admin')) || receiptAdmin;
        receiptStaff = JSON.parse(localStorage.getItem('comppoint_receipt_staff')) || [];
        receiptLog = JSON.parse(localStorage.getItem('comppoint_receipt_log')) || [];

        receiptModal.classList.add('active');

        // Reset visibility of all areas
        if (receiptFormArea) receiptFormArea.style.display = 'block';
        if (receiptPreviewArea) receiptPreviewArea.style.display = 'none';
        if (receiptHistoryArea) receiptHistoryArea.style.display = 'none';
        if (receiptStaffArea) receiptStaffArea.style.display = 'none';

        // Ensure step 1 is shown
        if (receiptStep1) receiptStep1.style.display = 'block';
        if (receiptStep2) receiptStep2.style.display = 'none';

        if (receiptItems && receiptItems.length === 0 && receiptItemsContainer && receiptItemsContainer.children.length === 0) {
            addReceiptItemRow('', 1, '');
        }

        // Show/Hide Manage Staff button based on role
        if (btnManageReceiptStaff) {
            if (currentReceiptUser && currentReceiptUser.role === 'admin') {
                btnManageReceiptStaff.style.display = 'block';
            } else {
                btnManageReceiptStaff.style.display = 'none';
            }
        }
    }


    if (closeReceiptModal) {
        closeReceiptModal.addEventListener('click', () => {
            receiptModal.classList.remove('active');

            // Reset views back to default state when closing
            if (receiptFormArea) receiptFormArea.style.display = 'block';
            if (receiptPreviewArea) receiptPreviewArea.style.display = 'none';
            if (receiptHistoryArea) receiptHistoryArea.style.display = 'none';
            if (receiptStaffArea) receiptStaffArea.style.display = 'none';

            // Reset generator steps
            if (receiptStep1) receiptStep1.style.display = 'block';
            if (receiptStep2) receiptStep2.style.display = 'none';
        });
    }

    if (btnReceiptNextStep) {
        btnReceiptNextStep.addEventListener('click', () => {
            const name = document.getElementById('receiptCustomerName').value.trim();
            const phone = document.getElementById('receiptCustomerPhone').value.trim();

            if (!name || !phone) {
                showToast('Info Required', 'Please enter Customer Name and Phone Number.', 'error');
                return;
            }

            receiptStep1.style.display = 'none';
            receiptStep2.style.display = 'block';
        });
    }

    // --- Enter Key Navigation for Step 1 ---
    const step1Inputs = ['receiptCustomerName', 'receiptCustomerPhone', 'receiptCustomerEmail', 'receiptCustomerAddress'];
    step1Inputs.forEach((id, index) => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    if (id === 'receiptCustomerAddress' && e.shiftKey) return; // Allow new line with Shift+Enter in textarea
                    e.preventDefault();
                    if (index < step1Inputs.length - 1) {
                        const next = document.getElementById(step1Inputs[index + 1]);
                        if (next) next.focus();
                    } else {
                        if (btnReceiptNextStep) btnReceiptNextStep.click();
                    }
                }
            });
        }
    });

    if (btnReceiptBackStep) {
        btnReceiptBackStep.addEventListener('click', () => {
            receiptStep1.style.display = 'block';
            receiptStep2.style.display = 'none';
        });
    }

    if (btnReceiptBackToHistory) {
        btnReceiptBackToHistory.addEventListener('click', () => {
            receiptFormArea.style.display = 'none';
            receiptPreviewArea.style.display = 'none';
            receiptHistoryArea.style.display = 'block';
            renderReceiptHistory();
        });
    }

    if (btnReceiptNewStep1) {
        btnReceiptNewStep1.addEventListener('click', resetReceiptForm);
    }

    if (btnReceiptNewStep2) {
        btnReceiptNewStep2.addEventListener('click', resetReceiptForm);
    }

    if (btnToggleReceiptHistory) {
        btnToggleReceiptHistory.addEventListener('click', () => {
            receiptFormArea.style.display = 'none';
            receiptPreviewArea.style.display = 'none';
            receiptHistoryArea.style.display = 'block';
            receiptStaffArea.style.display = 'none';
            if (trackOrdersArea) trackOrdersArea.style.display = 'none';
            renderReceiptHistory();
        });
    }

    // Track Orders button — shows order list panel inside Receipt Generator
    const btnTrackOrders = document.getElementById('btnTrackOrders');
    const trackOrdersArea = document.getElementById('trackOrdersArea');
    if (btnTrackOrders) {
        btnTrackOrders.addEventListener('click', () => {
            receiptFormArea.style.display = 'none';
            receiptPreviewArea.style.display = 'none';
            receiptHistoryArea.style.display = 'none';
            receiptStaffArea.style.display = 'none';
            if (trackOrdersArea) {
                trackOrdersArea.style.display = 'block';
                renderTrackOrdersPanel();
            }
        });
    }

    function renderTrackOrdersPanel() {
        if (!trackOrdersArea) return;
        const isPrimaryAdmin = currentReceiptUser && currentReceiptUser.email === 'computerpoint128@gmail.com';
        const statusColor = { 'Paid': '#007bff', 'Despatched': '#17a2b8', 'Delivered': '#28a745' };

        const buildList = (filter = '') => {
            const freshLog = JSON.parse(localStorage.getItem('comppoint_receipt_log')) || [];
            const filtered = filter
                ? freshLog.filter(o => o.receiptNo.toLowerCase().includes(filter.toLowerCase()))
                : freshLog;
            if (filtered.length === 0) {
                return `<p style="text-align:center;color:#999;padding:20px 0;">${filter ? 'No orders match that tracking number.' : 'No online orders yet.'}</p>`;
            }
            return filtered.map(order => {
                const st = order.status || 'Paid';
                const col = statusColor[st] || '#007bff';
                let actionBtn = '';
                if (isPrimaryAdmin) {
                    if (st === 'Paid') actionBtn = `<button onclick="adminUpdateStatus('${order.receiptNo}','Despatched')" style="background:#17a2b8;color:#fff;border:none;border-radius:4px;padding:4px 10px;font-size:0.78rem;cursor:pointer;"><i class='fa-solid fa-truck'></i> Despatch</button>`;
                    else if (st === 'Despatched') actionBtn = `<button onclick="adminUpdateStatus('${order.receiptNo}','Delivered')" style="background:#28a745;color:#fff;border:none;border-radius:4px;padding:4px 10px;font-size:0.78rem;cursor:pointer;"><i class='fa-solid fa-circle-check'></i> Deliver</button>`;
                    else actionBtn = `<span style="font-size:0.78rem;color:#28a745;font-weight:bold;">✔ Complete</span>`;
                }
                return `
                <div style="border:1px solid #ddd;border-radius:6px;padding:10px 12px;margin-bottom:8px;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                    <div>
                        <div style="font-weight:700;color:#333;font-size:0.9rem;">${order.receiptNo}</div>
                        <div style="font-size:0.8rem;color:#666;">${order.customerData ? order.customerData.name : 'N/A'}</div>
                        <div style="font-size:0.78rem;color:#999;">${order.items ? order.items.length : 0} item(s) · ${formatPrice(order.finalNetTotal)}</div>
                    </div>
                    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                        <span style="background:${col};color:#fff;font-size:0.75rem;font-weight:700;padding:2px 8px;border-radius:12px;">${st}</span>
                        ${actionBtn}
                    </div>
                </div>`;
            }).join('');
        };

        window._buildAdminOrderList = buildList;

        trackOrdersArea.innerHTML = `
            <h4 style="margin-bottom:12px;border-bottom:1px solid #ddd;padding-bottom:6px;">
                <i class="fa-solid fa-truck-fast"></i> Track Online Orders
                ${isPrimaryAdmin ? '<span style="font-size:0.75rem;color:#28a745;margin-left:8px;">(Admin — can change status)</span>' : ''}
            </h4>
            <input type="text" id="trackOrdersFilter" placeholder="🔍 Search by tracking number..."
                style="width:100%;padding:9px;border:1px solid #ccc;border-radius:4px;font-size:0.88rem;box-sizing:border-box;margin-bottom:10px;">
            <div id="trackOrdersListContainer" style="max-height:420px;overflow-y:auto;">
                ${buildList()}
            </div>
            <button id="btnBackFromTrackOrders" class="btn-back" style="margin-top:12px;">
                <i class="fa-solid fa-arrow-left"></i> Back to Receipt Form
            </button>`;

        document.getElementById('trackOrdersFilter').addEventListener('input', (e) => {
            document.getElementById('trackOrdersListContainer').innerHTML = buildList(e.target.value);
        });

        document.getElementById('btnBackFromTrackOrders').addEventListener('click', () => {
            trackOrdersArea.style.display = 'none';
            receiptFormArea.style.display = 'block';
        });
    }


    if (btnNewReceipt) {
        btnNewReceipt.addEventListener('click', () => {
            resetReceiptForm();
            receiptPreviewArea.style.display = 'none';
            receiptFormArea.style.display = 'block';
            if (receiptStep1) receiptStep1.style.display = 'block';
            if (receiptStep2) receiptStep2.style.display = 'none';
        });
    }

    if (btnManageReceiptStaff) {
        btnManageReceiptStaff.addEventListener('click', () => {
            receiptFormArea.style.display = 'none';
            receiptPreviewArea.style.display = 'none';
            receiptHistoryArea.style.display = 'none';
            receiptStaffArea.style.display = 'block';
            renderReceiptStaff();
        });
    }

    if (btnBackFromStaff) {
        btnBackFromStaff.addEventListener('click', () => {
            receiptStaffArea.style.display = 'none';
            receiptFormArea.style.display = 'block';
        });
    }

    function renderReceiptStaff() {
        if (!receiptStaffListContainer) return;
        receiptStaffListContainer.innerHTML = '';

        if (receiptStaff.length === 0) {
            receiptStaffListContainer.innerHTML = '<p class="text-muted text-center" style="padding: 20px 0;">No staff users added yet.</p>';
            return;
        }

        receiptStaff.forEach(staff => {
            const item = document.createElement('div');
            item.style.cssText = "display: flex; flex-direction: column; gap: 10px; padding: 15px; border: 1px solid #ddd; border-radius: 6px; margin-bottom: 12px; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.05);";

            const isDeactivated = staff.status === 'deactivated';

            item.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong style="font-size: 1.1em;">${staff.email}</strong>
                        <span style="margin-left: 10px; padding: 2px 8px; border-radius: 12px; font-size: 0.8em; font-weight: bold; background: ${isDeactivated ? '#ffebee' : '#e8f5e9'}; color: ${isDeactivated ? '#c62828' : '#2e7d32'};">
                            ${isDeactivated ? 'Deactivated' : 'Active'}
                        </span>
                    </div>
                </div>
                <div style="display: flex; gap: 8px; margin-top: 5px;">
                    <button class="btn-toggle-status" style="flex: 1; border: none; border-radius: 4px; padding: 8px; cursor: pointer; background: ${isDeactivated ? '#28a745' : '#ffc107'}; color: ${isDeactivated ? 'white' : 'black'}; font-weight: bold;">
                        ${isDeactivated ? '<i class="fa-solid fa-check"></i> Activate' : '<i class="fa-solid fa-ban"></i> Deactivate'}
                    </button>
                    <button class="btn-reset-staff-pass" style="flex: 1; background: #17a2b8; color: white; border: none; border-radius: 4px; padding: 8px; cursor: pointer; font-weight: bold;">
                        <i class="fa-solid fa-key"></i> Reset Pass
                    </button>
                    <button class="btn-delete-staff" style="background: #dc3545; color: white; border: none; border-radius: 4px; padding: 8px 12px; cursor: pointer;">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;

            // Toggle Status
            item.querySelector('.btn-toggle-status').addEventListener('click', () => {
                const newStatus = isDeactivated ? 'active' : 'deactivated';
                staff.status = newStatus;
                localStorage.setItem('comppoint_receipt_staff', JSON.stringify(receiptStaff));
                renderReceiptStaff();
                showToast('Status Updated', `${staff.email} is now ${newStatus}.`, 'info');
            });

            // Reset Password
            item.querySelector('.btn-reset-staff-pass').addEventListener('click', () => {
                const newP = prompt(`Enter new password for ${staff.email}:`);
                if (newP && newP.trim()) {
                    staff.password = newP.trim();
                    localStorage.setItem('comppoint_receipt_staff', JSON.stringify(receiptStaff));
                    showToast('Success', 'Password reset successfully.', 'success');
                }
            });

            item.querySelector('.btn-delete-staff').addEventListener('click', () => {
                if (confirm(`Are you sure you want to delete staff user ${staff.email}?`)) {
                    receiptStaff = receiptStaff.filter(s => s.email !== staff.email);
                    localStorage.setItem('comppoint_receipt_staff', JSON.stringify(receiptStaff));
                    renderReceiptStaff();
                    showToast('Deleted', 'Staff user removed successfully.', 'info');
                }
            });

            receiptStaffListContainer.appendChild(item);
        });
    }

    if (btnAddStaff) {
        btnAddStaff.addEventListener('click', () => {
            const email = newStaffEmail.value.trim();
            const pass = newStaffPassword.value.trim();

            if (!email || !pass) {
                showToast('Fields Required', 'Email and Password are required.', 'error');
                return;
            }

            if (receiptStaff.find(s => s.email === email) || email === receiptAdmin.email) {
                showToast('Already Exists', 'A user with this email already exists.', 'error');
                return;
            }

            receiptStaff.push({ email, password: pass, status: 'active' });
            localStorage.setItem('comppoint_receipt_staff', JSON.stringify(receiptStaff));
            newStaffEmail.value = '';
            newStaffPassword.value = '';
            renderReceiptStaff();
            showToast('Success', 'Staff user added successfully!', 'success');
        });
    }

    if (btnReceiptLogout) {
        btnReceiptLogout.addEventListener('click', () => {
            isReceiptAuthenticated = false;
            currentReceiptUser = null;
            localStorage.removeItem('isReceiptAuthenticated');
            localStorage.removeItem('currentReceiptUser');
            receiptModal.classList.remove('active');
            showToast('Logged Out', 'You have been logged out of the Generator.', 'info');
        });
    }

    // Change Password Handlers
    if (btnOpenChangePassword) {
        btnOpenChangePassword.addEventListener('click', () => {
            changePasswordModal.classList.add('active');
            passwordChangeError.style.display = 'none';
            oldPasswordInput.value = '';
            newPasswordInput.value = '';
            confirmNewPasswordInput.value = '';
        });
    }

    if (closeChangePassword) {
        closeChangePassword.addEventListener('click', () => {
            changePasswordModal.classList.remove('active');
        });
    }

    if (btnSubmitChangePassword) {
        btnSubmitChangePassword.addEventListener('click', () => {
            const oldP = oldPasswordInput.value;
            const newP = newPasswordInput.value;
            const confP = confirmNewPasswordInput.value;

            if (!oldP || !newP || !confP) {
                passwordChangeError.innerText = "All fields are required.";
                passwordChangeError.style.display = 'block';
                return;
            }

            if (newP !== confP) {
                passwordChangeError.innerText = "New passwords do not match.";
                passwordChangeError.style.display = 'block';
                return;
            }

            // Verify current password
            if (currentReceiptUser.role === 'admin') {
                if (oldP !== receiptAdmin.password) {
                    passwordChangeError.innerText = "Incorrect current password.";
                    passwordChangeError.style.display = 'block';
                    return;
                }
                receiptAdmin.password = newP;
                localStorage.setItem('comppoint_receipt_admin', JSON.stringify(receiptAdmin));
            } else {
                const staff = receiptStaff.find(s => s.email === currentReceiptUser.email);
                if (staff.password !== oldP) {
                    passwordChangeError.innerText = "Incorrect current password.";
                    passwordChangeError.style.display = 'block';
                    return;
                }
                staff.password = newP;
                localStorage.setItem('comppoint_receipt_staff', JSON.stringify(receiptStaff));
            }

            changePasswordModal.classList.remove('active');
            showToast('Success', 'Password updated successfully!', 'success');
        });
    }

    function renderReceiptHistory() {
        if (!receiptHistoryContainer) return;

        // Default range to today if empty
        const now = new Date();
        const todayStr = now.toISOString().split('T')[0];

        if (!salesFromDate.value) salesFromDate.value = todayStr;
        if (!salesToDate.value) salesToDate.value = todayStr;

        const fromDateStr = salesFromDate.value;
        const toDateStr = salesToDate.value;

        const fromDate = new Date(fromDateStr);
        fromDate.setHours(0, 0, 0, 0);
        const toDate = new Date(toDateStr);
        toDate.setHours(23, 59, 59, 999);

        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        let rangeTotal = 0;
        let monthlyTotal = 0;

        receiptLog.forEach(r => {
            // Robust parsing: try ISO first, fallback to native parsing
            let rd = new Date(r.date);
            if (isNaN(rd.getTime())) {
                // Try parsing localized string format manually or just skip if truly broken
                // But usually browsers handle it.
            }

            if (rd >= fromDate && rd <= toDate) rangeTotal += r.finalNetTotal;
            if (rd.getMonth() === currentMonth && rd.getFullYear() === currentYear) monthlyTotal += r.finalNetTotal;
        });

        const rangeSalesVal = document.getElementById('rangeSalesVal');
        const monthlySalesVal = document.getElementById('monthlySalesVal');
        if (rangeSalesVal) rangeSalesVal.textContent = formatPrice(rangeTotal);
        if (monthlySalesVal) monthlySalesVal.textContent = formatPrice(monthlyTotal);

        receiptHistoryContainer.innerHTML = '';
        if (receiptLog.length === 0) {
            receiptHistoryContainer.innerHTML = '<p class="text-muted text-center" style="padding: 20px 0;">No past receipts found.</p>';
            return;
        }

        // Filter receiptLog for the container view too? 
        // User said "sale option should be from date to date", usually implies filtering the list too.
        const filteredLogs = receiptLog.filter(r => {
            const rd = new Date(r.date);
            return rd >= fromDate && rd <= toDate;
        }).slice().reverse();

        if (filteredLogs.length === 0) {
            receiptHistoryContainer.innerHTML = '<p class="text-muted text-center" style="padding: 20px 0;">No receipts in this range.</p>';
            return;
        }

        filteredLogs.forEach(receipt => {
            const card = document.createElement('div');
            card.style.cssText = "border: 1px solid #ddd; padding: 15px; border-radius: 6px; margin-bottom: 10px; background: #f8f9fa;";
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <div>
                        <strong style="color: var(--color-primary);">${receipt.receiptNo}</strong><br>
                        <span style="font-size: 0.85em; color: #666;">${receipt.date}</span>
                    </div>
                    <div style="text-align: right;">
                        <span style="font-weight: bold; color: #007bff;">${formatPrice(receipt.finalNetTotal)}</span>
                    </div>
                </div>
                <div style="font-size: 0.9em; margin-bottom: 10px;">
                    <strong>Customer:</strong> ${receipt.customerData.name} <br>
                    <strong>Items:</strong> ${receipt.items.length}
                </div>
                
                ${(currentReceiptUser && currentReceiptUser.email === 'computerpoint128@gmail.com') ? `
                <div class="admin-status-box">
                    <button class="status-toggle-btn ${receipt.status === 'Unpaid' || !receipt.status ? 'completed' : ''}" onclick="updateReceiptStatus('${receipt.receiptNo}', 'Unpaid')" style="background: ${receipt.status === 'Unpaid' || !receipt.status ? '#007bff' : '#eee'}; color: ${receipt.status === 'Unpaid' || !receipt.status ? '#fff' : '#333'};">
                        <i class="fa-solid fa-circle-xmark"></i> Unpaid
                    </button>
                    <button class="status-toggle-btn ${receipt.status === 'Paid' ? 'completed' : ''}" onclick="updateReceiptStatus('${receipt.receiptNo}', 'Paid')">
                        <i class="fa-solid fa-money-bill-check"></i> Paid
                    </button>
                    <button class="status-toggle-btn ${receipt.status === 'Despatched' ? 'completed' : ''}" onclick="updateReceiptStatus('${receipt.receiptNo}', 'Despatched')">
                        <i class="fa-solid fa-truck-ramp-box"></i> Despatched
                    </button>
                    <button class="status-toggle-btn ${receipt.status === 'Delivered' ? 'completed' : ''}" onclick="updateReceiptStatus('${receipt.receiptNo}', 'Delivered')">
                        <i class="fa-solid fa-house-circle-check"></i> Delivered
                    </button>
                </div>
                ` : `<p style="font-size: 0.8rem; color: #888; border-top: 1px solid #eee; padding-top: 5px;">Status: <strong>${receipt.status || 'Paid'}</strong></p>`}

                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    <button class="btn-primary btn-view-receipt" style="padding: 5px 10px; font-size: 0.8em; border: none; border-radius: 4px; background: #007bff; color: white; cursor: pointer;"><i class="fa-solid fa-eye"></i> View Bill</button>
                    ${receipt.paymentProof ? `<button class="btn-primary" onclick="showProofModal('${receipt.paymentProof}')" style="padding: 5px 10px; font-size: 0.8em; border: none; border-radius: 4px; background: #17a2b8; color: white; cursor: pointer;"><i class="fa-solid fa-image"></i> Show Proof</button>` : ''}
                </div>
            `;

            // View previous receipt
            const viewBtn = card.querySelector('.btn-view-receipt');
            viewBtn.addEventListener('click', () => {
                const receiptHTML = generateReceiptHTML(receipt.customerData, receipt.items, receipt.subtotal, receipt.discountAmt, receipt.finalNetTotal, receipt.receiptNo, receipt.date, receipt.status);
                printReceiptArea.innerHTML = receiptHTML;
                printReceiptArea.dataset.textData = getReceiptTextData(receipt.customerData, receipt.items, receipt.subtotal, receipt.discountAmt, receipt.finalNetTotal);

                receiptHistoryArea.style.display = 'none';
                receiptFormArea.style.display = 'none';
                receiptPreviewArea.style.display = 'block';
            });

            receiptHistoryContainer.appendChild(card);
        });
    }

    function generateAndPrintSalesSheet() {
        const fromDateStr = salesFromDate.value;
        const toDateStr = salesToDate.value;

        const fromDate = new Date(fromDateStr);
        fromDate.setHours(0, 0, 0, 0);
        const toDate = new Date(toDateStr);
        toDate.setHours(23, 59, 59, 999);

        const filtered = receiptLog.filter(r => {
            let rd = new Date(r.date);
            return rd >= fromDate && rd <= toDate;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));

        if (filtered.length === 0) {
            showToast('Empty Range', 'No receipts found in this date range.', 'info');
            return;
        }

        let totalAmount = 0;
        let tableRows = filtered.map(r => {
            totalAmount += r.finalNetTotal;
            return `
                <tr>
                    <td style="border: 1px solid #ddd; padding: 8px;">${r.date}</td>
                    <td style="border: 1px solid #ddd; padding: 8px;">${r.receiptNo}</td>
                    <td style="border: 1px solid #ddd; padding: 8px;">${r.customerData.name}</td>
                    <td style="border: 1px solid #ddd; padding: 8px;">${r.customerData.phone}${r.customerData.email ? '<br>' + r.customerData.email : ''}</td>
                    <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${formatPrice(r.finalNetTotal)}</td>
                </tr>
            `;
        }).join('');

        const sheetHTML = `
            <div class="sheet-container">
                <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #007bff; padding-bottom: 20px;">
                    <h1 style="margin: 0; color: #007bff; font-size: 2.5rem; text-transform: uppercase; letter-spacing: 2px;">Computer Point</h1>
                    <p style="margin: 5px 0; font-size: 1.2rem; font-weight: bold; color: #555;">Official Sales Summary Sheet</p>
                    <div style="display: flex; justify-content: center; gap: 20px; margin-top: 15px; font-size: 0.9rem; color: #777;">
                        <span><strong>From:</strong> ${fromDateStr}</span>
                        <span><strong>To:</strong> ${toDateStr}</span>
                    </div>
                </div>
                
                <table>
                    <thead>
                        <tr>
                            <th>Date / Time</th>
                            <th>Receipt Number</th>
                            <th>Customer Name</th>
                            <th>Contact Info</th>
                            <th class="text-right">Net Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRows}
                    </tbody>
                    <tfoot>
                        <tr class="total-row">
                            <td colspan="3" class="text-right" style="font-size: 1.1rem;">Grand Total Sales:</td>
                            <td class="text-right" style="font-size: 1.1rem; color: #007bff;">${formatPrice(totalAmount)}</td>
                        </tr>
                    </tfoot>
                </table>
                
                <div class="footer-note">
                    <p>This document is a system-generated sales summary sheet.</p>
                    <p>Generated on: ${new Date().toLocaleString()}</p>
                </div>
            </div>
        `;

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
            <head>
                <title>Sales Sheet_${fromDateStr}_to_${toDateStr}</title>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
                    body { font-family: 'Inter', sans-serif; padding: 40px; color: #333; background: #fdfdfd; }
                    .sheet-container { max-width: 900px; margin: 0 auto; border: 1px solid #ddd; padding: 50px; background: white; border-radius: 4px; box-shadow: 0 0 20px rgba(0,0,0,0.05); }
                    h1 { margin: 0; }
                    table { width: 100%; border-collapse: collapse; margin-top: 30px; }
                    th { background-color: #f8f9fa; color: #444; font-weight: 700; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 1px; }
                    th, td { border: 1px solid #eee; padding: 14px 10px; text-align: left; }
                    td { font-size: 0.9rem; }
                    .text-right { text-align: right; }
                    .total-row { background-color: #f8f9fa !important; font-weight: 800; border-top: 2px solid #007bff; }
                    .footer-note { text-align: right; margin-top: 60px; font-size: 0.8rem; color: #999; border-top: 1px solid #eee; padding-top: 20px; }
                    @media print {
                        body { padding: 0; background: white; }
                        .sheet-container { border: none; box-shadow: none; padding: 0; width: 100%; max-width: none; }
                        th { background-color: #f8f9fa !important; -webkit-print-color-adjust: exact; }
                        .total-row { -webkit-print-color-adjust: exact; }
                    }
                </style>
            </head>
            <body>
                ${sheetHTML}
            </body>
            </html>
        `);
        printWindow.document.close();

        setTimeout(() => {
            printWindow.print();
        }, 800);
    }

    function resetReceiptForm() {
        document.getElementById('receiptCustomerName').value = '';
        document.getElementById('receiptCustomerPhone').value = '';
        document.getElementById('receiptCustomerEmail').value = '';
        document.getElementById('receiptCustomerAddress').value = '';
        receiptItems = []; // Clear state
        receiptItemsContainer.innerHTML = '';
        addReceiptItemRow('', 1, '');
        receiptDiscount.value = 0;
        calculateReceiptTotal();
        receiptPreviewArea.style.display = 'none';
        receiptFormArea.style.display = 'block';
        if (receiptStep1) receiptStep1.style.display = 'block';
        if (receiptStep2) receiptStep2.style.display = 'none';
    }

    if (btnNewReceipt) {
        btnNewReceipt.addEventListener('click', () => {
            resetReceiptForm();
            receiptPreviewArea.style.display = 'none';
            receiptFormArea.style.display = 'block';
            if (receiptStep1) receiptStep1.style.display = 'block';
            if (receiptStep2) receiptStep2.style.display = 'none';
        });
    }

    function calculateReceiptTotal() {
        let total = 0;
        const rows = receiptItemsContainer.querySelectorAll('.receipt-item-row');
        rows.forEach(row => {
            const qty = parseFloat(row.querySelector('.item-qty').value) || 0;
            const price = parseFloat(row.querySelector('.item-price').value) || 0;
            total += (qty * price);
        });

        const discount = parseFloat(receiptDiscount.value) || 0;
        const finalTotal = Math.max(0, total - discount);

        receiptTotalAmount.textContent = formatPrice(finalTotal);
        return { subtotal: total, discount, finalTotal };
    }

    function addReceiptItemRow(name = '', qty = 1, price = '') {
        const row = document.createElement('div');
        row.className = 'receipt-item-row';
        row.style.display = 'flex';
        row.style.gap = '5px';
        row.style.marginBottom = '5px';
        row.style.alignItems = 'center';

        row.innerHTML = `
        <div style="flex: 2; position: relative; display: flex; align-items: center; gap: 5px;">
            <input type="text" class="item-name" placeholder="Item Description" value="${name}" style="flex: 1; padding: 4px; border: 1px solid var(--color-border); border-radius: 4px;" required>
            <span class="item-stock-indicator" style="font-size: 0.7rem; white-space: nowrap;"></span>
        </div>
        <input type="number" class="item-qty" placeholder="Qty" value="${qty}" min="1" step="0.01" style="flex: 0.5; padding: 4px; border: 1px solid var(--color-border); border-radius: 4px;" required>
        <input type="number" class="item-price" placeholder="Price" value="${price}" min="0" step="0.01" style="flex: 1; padding: 4px; border: 1px solid var(--color-border); border-radius: 4px;" required>
        <button type="button" class="btn-remove-receipt-item" style="background: #dc3545; color: white; border: none; border-radius: 4px; padding: 8px 12px; cursor: pointer;" title="Remove Item"><i class="fa-solid fa-trash"></i></button>
    `;

        const nameInput = row.querySelector('.item-name');
        const stockIndicator = row.querySelector('.item-stock-indicator');

        // Function to update stock indicator if name matches
        const updateIndicator = () => {
            const val = nameInput.value.trim().toLowerCase();
            const product = products.find(p => p.title.toLowerCase() === val);
            if (product) {
                const stock = getStock(product.id);
                let color = '#2e7d32'; // green
                if (stock <= 0) color = '#c62828'; // red
                else if (stock <= 2) color = '#f57f17'; // yellow
                stockIndicator.innerHTML = `<i class="fa-solid fa-boxes-stacked"></i> ${stock}`;
                stockIndicator.style.color = color;
                stockIndicator.title = `In-store stock: ${stock}`;
            } else {
                stockIndicator.innerHTML = '';
            }
        };

        nameInput.addEventListener('input', updateIndicator);
        updateIndicator(); // Initial check
        const qtyInput = row.querySelector('.item-qty');
        const priceInput = row.querySelector('.item-price');
        const removeBtn = row.querySelector('.btn-remove-receipt-item');

        qtyInput.addEventListener('input', calculateReceiptTotal);
        priceInput.addEventListener('input', calculateReceiptTotal);

        // --- Enter Key Navigation for Item Rows ---
        nameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                qtyInput.focus();
            }
        });

        qtyInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                priceInput.focus();
            }
        });

        priceInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const nextRow = row.nextElementSibling;
                if (nextRow && nextRow.classList.contains('receipt-item-row')) {
                    nextRow.querySelector('.item-name').focus();
                } else {
                    // Last row - add new
                    if (btnAddReceiptItem) btnAddReceiptItem.click();
                    setTimeout(() => {
                        const newRow = receiptItemsContainer.lastElementChild;
                        if (newRow) newRow.querySelector('.item-name').focus();
                    }, 10);
                }
            }
        });

        removeBtn.addEventListener('click', () => {
            if (receiptItemsContainer.children.length > 1) {
                row.remove();
                calculateReceiptTotal();
            } else {
                showToast('Action Required', 'Receipt must have at least one item.', 'info');
            }
        });

        receiptItemsContainer.appendChild(row);
    }

    if (btnAddReceiptItem) {
        btnAddReceiptItem.addEventListener('click', () => addReceiptItemRow('', 1, ''));
    }

    // Unified search addition logic is already handled by btnConfirmSearchItem

    if (receiptDiscount) {
        receiptDiscount.addEventListener('input', calculateReceiptTotal);
    }

    // Receipt Product Autocomplete
    let selectedReceiptProduct = null;
    const btnConfirmSearchItem = document.getElementById('btnConfirmSearchItem');

    if (receiptItemSearch && receiptItemSuggestions) {
        let timeoutId = null;

        receiptItemSearch.addEventListener('input', () => {
            clearTimeout(timeoutId);
            const query = receiptItemSearch.value.trim().toLowerCase();
            selectedReceiptProduct = null; // Clear if they start typing again

            if (query.length < 2) {
                receiptItemSuggestions.classList.remove('active');
                return;
            }

            timeoutId = setTimeout(() => {
                const filteredProducts = products.filter(p =>
                    p.title.toLowerCase().includes(query) ||
                    (p.brand && p.brand.toLowerCase().includes(query)) ||
                    (p.category && p.category.toLowerCase().includes(query))
                ).slice(0, 8); // top 8 results

                receiptItemSuggestions.innerHTML = '';
                if (filteredProducts.length > 0) {
                    filteredProducts.forEach(product => {
                        const stock = getStock(product.id);
                        const li = document.createElement('li');
                        li.className = 'autocomplete-item';

                        let stockLabel = `<span class="stock-indicator in-stock">Stock: ${stock}</span>`;
                        if (stock <= 0) stockLabel = `<span class="stock-indicator out-of-stock">Out of Stock</span>`;
                        else if (stock <= 2) stockLabel = `<span class="stock-indicator low-stock">Low Stock: ${stock}</span>`;

                        li.innerHTML = `
                            <strong>${product.title}</strong> ${stockLabel}<br>
                            <span class="text-small" style="color: var(--color-primary);">${formatPrice(product.price)}</span>
                        `;

                        li.addEventListener('click', () => {
                            receiptItemSearch.value = product.title;
                            selectedReceiptProduct = product;
                            receiptItemSuggestions.classList.remove('active');
                        });

                        receiptItemSuggestions.appendChild(li);
                    });
                    receiptItemSuggestions.classList.add('active');
                } else {
                    receiptItemSuggestions.classList.remove('active');
                }
            }, 150); // Small debounce
        });

        document.addEventListener('click', (e) => {
            if (e.target !== receiptItemSearch && e.target !== receiptItemSuggestions && !receiptItemSuggestions.contains(e.target)) {
                receiptItemSuggestions.classList.remove('active');
            }
        });

        receiptItemSearch.addEventListener('focus', () => {
            if (receiptItemSearch.value.length >= 2 && receiptItemSuggestions.children.length > 0) {
                receiptItemSuggestions.classList.add('active');
            }
        });
    }

    if (btnConfirmSearchItem) {
        btnConfirmSearchItem.addEventListener('click', () => {
            if (selectedReceiptProduct && receiptItemSearch.value === selectedReceiptProduct.title) {
                addReceiptItemRow(selectedReceiptProduct.title, 1, selectedReceiptProduct.price);
                calculateReceiptTotal();
                receiptItemSearch.value = '';
                selectedReceiptProduct = null;
            } else {
                const customVal = receiptItemSearch.value.trim();
                if (customVal) {
                    addReceiptItemRow(customVal, 1, '');
                    calculateReceiptTotal();
                    receiptItemSearch.value = '';
                    selectedReceiptProduct = null;
                } else {
                    showToast('Input Required', 'Please search for a product or type a name.', 'info');
                }
            }
        });

        receiptItemSearch.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                btnConfirmSearchItem.click();
            }
        });
    }

    if (receiptDiscount) {
        receiptDiscount.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                if (btnGenerateReceiptPreview) btnGenerateReceiptPreview.click();
            }
        });
    }

    // Removed legacy btnAddStoreItem logic

    function generateReceiptHTML(customerData, items, subtotal, discount, finalTotal, overrideNo, overrideDate, status = 'Unpaid') {
        const date = overrideDate || new Date().toLocaleString();
        const receiptNo = overrideNo || ('RCPT-' + Math.floor(100000 + Math.random() * 900000));
        const isPaid = status === 'Paid';
        const stampColor = isPaid ? '#e41e26' : '#007bff';
        const stampText = isPaid ? 'PAID' : 'UNPAID';

        let itemsHTML = `
        <table style="width: 100%; border-collapse: collapse; margin-top: 25px;">
            <thead>
                <tr style="background: #f4f4f4;">
                    <th style="padding: 12px 8px; text-align: left; border-bottom: 2px solid #007bff; color: #333; font-size: 0.85rem; text-transform: uppercase;">Description</th>
                    <th style="padding: 12px 8px; text-align: center; border-bottom: 2px solid #007bff; color: #333; font-size: 0.85rem; text-transform: uppercase;">Qty</th>
                    <th style="padding: 12px 8px; text-align: right; border-bottom: 2px solid #007bff; color: #333; font-size: 0.85rem; text-transform: uppercase;">Price</th>
                    <th style="padding: 12px 8px; text-align: right; border-bottom: 2px solid #007bff; color: #333; font-size: 0.85rem; text-transform: uppercase;">Total</th>
                </tr>
            </thead>
            <tbody>
    `;

        items.forEach(item => {
            const itemTotal = item.qty * item.price;
            itemsHTML += `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 12px 8px; font-weight: 600; color: #444;">${item.name}</td>
                <td style="padding: 12px 8px; text-align: center; color: #666;">${item.qty}</td>
                <td style="padding: 12px 8px; text-align: right; color: #666;">${formatPrice(item.price)}</td>
                <td style="padding: 12px 8px; text-align: right; font-weight: 700; color: #333;">${formatPrice(itemTotal)}</td>
            </tr>
        `;
        });

        itemsHTML += `
            </tbody>
            <tfoot>
                <tr>
                    <td colspan="3" style="padding: 15px 8px 5px; text-align: right; color: #777; font-size: 0.9rem;">Subtotal:</td>
                    <td style="padding: 15px 8px 5px; text-align: right; color: #333; font-weight: 600;">${formatPrice(subtotal)}</td>
                </tr>
                ${discount > 0 ? `
                <tr>
                    <td colspan="3" style="padding: 5px 8px; text-align: right; color: #d90000; font-size: 0.9rem;">Discount:</td>
                    <td style="padding: 5px 8px; text-align: right; color: #d90000; font-weight: 600;">-${formatPrice(discount)}</td>
                </tr>
                ` : ''}
                <tr>
                    <td colspan="3" style="padding: 5px 8px; text-align: right; color: #28a745; font-size: 0.9rem; font-weight: 600;">🚚 Free Delivery:</td>
                    <td style="padding: 5px 8px; text-align: right; color: #28a745; font-weight: 700;">FREE</td>
                </tr>
                <tr>
                    <td colspan="3" style="padding: 10px 8px; text-align: right; font-weight: 800; font-size: 1.2rem; color: #000;">Net Amount:</td>
                    <td style="padding: 10px 8px; text-align: right; font-weight: 800; font-size: 1.2rem; color: #d90000; border-top: 2px solid #000;">
                        ${formatPrice(finalTotal)}
                        <div style="display: inline-flex; align-items: center; justify-content: center; width: 1in; height: 1in; margin-left: 15px; vertical-align: middle; position: relative; opacity: 0.85; filter: contrast(1.2);">
                            <svg width="96" height="96" viewBox="0 0 100 100" style="transform: rotate(-15deg);">
                                <circle cx="50" cy="50" r="46" fill="none" stroke="${stampColor}" stroke-width="2.5" />
                                <circle cx="50" cy="50" r="38" fill="none" stroke="${stampColor}" stroke-width="1" />
                                <defs>
                                    <path id="pathTop" d="M 20,50 A 30,30 0 0,1 80,50" />
                                </defs>
                                <text fill="${stampColor}" font-family="Arial, sans-serif" font-size="7" font-weight="bold" letter-spacing="0.5">
                                    <textPath xlink:href="#pathTop" startOffset="50%" text-anchor="middle">COMPUTER POINT</textPath>
                                </text>
                                <text x="50" y="58" text-anchor="middle" fill="${stampColor}" font-family="Arial, sans-serif" font-size="${isPaid ? '18' : '14'}" font-weight="900">${stampText}</text>
                            </svg>
                        </div>
                    </td>
                </tr>
            </tfoot>
        </table>
    `;


        return `
        <div style="background: white; border: 1px solid #eee; padding: 40px; color: #333; font-family: 'Inter', system-ui, sans-serif; position: relative; max-width: 800px; margin: 0 auto; box-shadow: 0 0 15px rgba(0,0,0,0.05);">
            <div style="text-align: center; margin-bottom: 30px;">
                <div style="font-size: 2.2rem; font-weight: 900; color: #007bff; letter-spacing: -1px; margin-bottom: 5px;">COMPUTER POINT</div>
                <div style="width: 60px; height: 3px; background: #007bff; margin: 10px auto;"></div>
                <p style="margin: 5px 0; color: #555; font-size: 0.95rem; font-weight: 500;">HGR+FPH Near K.M Trading, Ruwi, Muscat 112, Oman</p>
                <div style="display: flex; justify-content: center; gap: 15px; margin-top: 8px; font-size: 0.85rem; color: #777;">
                    <span><i class="fa-brands fa-whatsapp"></i> +968 9387 9843</span> 
                    <span>|</span>
                    <span><i class="fa-solid fa-envelope"></i> computerpoint128@gmail.com</span>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: flex-end; padding: 20px 0; border-top: 1px solid #eee; border-bottom: 1px solid #eee; margin-bottom: 25px;">
                <div style="line-height: 1.6;">
                    <span style="display: block; font-size: 0.75rem; color: #999; text-transform: uppercase; font-weight: 700;">Billed To</span>
                    <strong style="font-size: 1.1rem; color: #000;">${customerData.name}</strong><br>
                    <span style="color: #666;"><strong>Phone:</strong> ${customerData.phone}</span><br>
                    ${customerData.email ? `<span style="color: #666;"><strong>Email:</strong> ${customerData.email}</span>` : ''}
                </div>
                <div style="text-align: right; line-height: 1.6;">
                    <div style="margin-bottom: 5px;">
                        <span style="font-size: 0.75rem; color: #999; text-transform: uppercase; font-weight: 700;">Receipt No:</span>
                        <strong style="color: #007bff;">${receiptNo}</strong>
                    </div>
                    <div>
                        <span style="font-size: 0.75rem; color: #999; text-transform: uppercase; font-weight: 700;">Date:</span>
                        <span style="color: #666;">${date}</span>
                    </div>
                </div>
            </div>

            ${customerData.address ? `
            <div style="margin-bottom: 25px; padding: 12px; background: #fdfdfd; border-radius: 4px; border-left: 4px solid #007bff;">
                <span style="display: block; font-size: 0.75rem; color: #999; text-transform: uppercase; font-weight: 700; margin-bottom: 4px;">Delivery Address</span>
                <p style="margin: 0; color: #444; font-size: 0.95rem;">${customerData.address}</p>
            </div>
            ` : ''}

            ${itemsHTML}

            <div style="margin-top: 50px; text-align: center; border-top: 1px solid #eee; padding-top: 30px;">
                <p style="margin: 0; color: #888; font-style: italic; font-size: 0.9rem;">Thank you for choosing Computer Point!</p>
                <div style="margin-top: 15px; font-size: 0.75rem; color: #bbb;">Valid without stamp & signature. Items sold are subject to terms & conditions.</div>
            </div>
        </div>
    `;
    }

    function getReceiptTextData(customerData, items, subtotal, discount, finalTotal) {
        let text = `*COMPUTER POINT - RECEIPT*\n`;
        text += `Date: ${new Date().toLocaleString()}\n`;
        text += `Customer: ${customerData.name}\n`;
        text += `Phone: ${customerData.phone}\n`;
        if (customerData.email) text += `Email: ${customerData.email}\n`;
        if (customerData.address) text += `Address: ${customerData.address}\n`;
        text += `\n*Items Purchased:*\n`;

        items.forEach((item, index) => {
            text += `${index + 1}. ${item.name} x${item.qty} - ${formatPrice(item.qty * item.price)}\n`;
        });

        if (discount > 0) {
            text += `\nSubtotal: ${formatPrice(subtotal)}`;
            text += `\nDiscount: -${formatPrice(discount)}`;
        }
        text += `\n*Net Total:* ${formatPrice(finalTotal)}\n`;
        text += `\nThank you for your business!`;
        return text;
    }

    if (btnGenerateReceiptPreview) {
        btnGenerateReceiptPreview.addEventListener('click', () => {
            const name = document.getElementById('receiptCustomerName').value.trim();
            const phone = document.getElementById('receiptCustomerPhone').value.trim();
            const email = document.getElementById('receiptCustomerEmail').value.trim();
            const address = document.getElementById('receiptCustomerAddress').value.trim();

            if (!name || !phone) {
                showToast('Missing Info', 'Customer Name and Phone are required.', 'error');
                return;
            }

            const rows = receiptItemsContainer.querySelectorAll('.receipt-item-row');
            const items = [];
            let total = 0;

            rows.forEach(row => {
                const itemName = row.querySelector('.item-name').value.trim();
                const qty = parseFloat(row.querySelector('.item-qty').value) || 0;
                const price = parseFloat(row.querySelector('.item-price').value) || 0;

                if (itemName && qty > 0) {
                    items.push({ name: itemName, qty, price });
                    total += (qty * price);
                }
            });

            if (items.length === 0) {
                showToast('Missing Items', 'Please add at least one item to the receipt.', 'error');
                return;
            }

            const discountAmt = parseFloat(receiptDiscount.value) || 0;
            const finalNetTotal = Math.max(0, total - discountAmt);

            const customerData = { name, phone, email, address };

            // Build the specific override date & number to ensure logic saves correctly
            const now = new Date();
            const recordDateISO = now.toISOString();
            const recordDateDisplay = now.toLocaleString();
            const recordNo = 'RCPT-' + Math.floor(100000 + Math.random() * 900000);

            const receiptHTML = generateReceiptHTML(customerData, items, total, discountAmt, finalNetTotal, recordNo, recordDateDisplay, 'Unpaid');

            // Log it
            receiptLog.push({
                receiptNo: recordNo,
                date: recordDateISO, // Use ISO for reliable filtering
                customerData: customerData,
                items: items,
                subtotal: total,
                discountAmt: discountAmt,
                finalNetTotal: finalNetTotal,
                status: 'Unpaid' // New receipts are UNPAID until verified by admin
            });
            localStorage.setItem('comppoint_receipt_log', JSON.stringify(receiptLog));

            // ── Deduct Stock for sold items (matching by title) ──────
            deductStock(items.map(i => ({ name: i.name, qty: i.qty })));
            updateAllPrices(); // Re-render product grid so badges update
            // ────────────────────────────────────────────────────────

            printReceiptArea.innerHTML = receiptHTML;

            // Save text format for WhatsApp / Email
            printReceiptArea.dataset.textData = getReceiptTextData(customerData, items, total, discountAmt, finalNetTotal);

            receiptFormArea.style.display = 'none';
            receiptPreviewArea.style.display = 'block';
        });
    }

    if (btnBackToReceiptForm) {
        btnBackToReceiptForm.addEventListener('click', () => {
            receiptPreviewArea.style.display = 'none';
            receiptFormArea.style.display = 'block';
        });
    }

    if (btnPrintReceipt) {
        btnPrintReceipt.addEventListener('click', () => {
            const printWindow = window.open('', '_blank', 'height=600,width=800');
            printWindow.document.write('<html><head><title>Receipt - Computer Point</title>');
            printWindow.document.write('<style>body{font-family: monospace; padding: 20px;} table{width: 100%; border-collapse: collapse;} th, td{border-bottom: 1px solid #ddd;}</style>');
            printWindow.document.write('</head><body>');
            printWindow.document.write(printReceiptArea.innerHTML);
            printWindow.document.write('</body></html>');
            printWindow.document.close();
            printWindow.focus();
            setTimeout(() => {
                printWindow.print();
            }, 200);
        });
    }

    if (btnWhatsappReceipt) {
        btnWhatsappReceipt.addEventListener('click', () => {
            const textData = printReceiptArea.dataset.textData;
            const phone = document.getElementById('receiptCustomerPhone').value.trim().replace(/[^0-9]/g, '');
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(textData)}`;
            window.open(url, '_blank');
        });
    }

    if (btnEmailReceipt) {
        btnEmailReceipt.addEventListener('click', () => {
            const email = document.getElementById('receiptCustomerEmail').value.trim();
            const textData = printReceiptArea.dataset.textData;
            const subject = "Receipt from Computer Point";
            const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(textData)}`;
            window.location.href = url;
        });
    }

});

// --- NEW FEATURES LOGIC ---

// 1. Toast Notification System
function showToast(title, message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';

    toast.innerHTML = `
        <i class="fa-solid ${icon}"></i>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;

    container.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.style.animation = 'toastSlideOut 0.5s forwards';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// 2. Hero Slider Logic
let heroCurrentSlide = 0;
let heroSlideInterval;

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');

    if (slides.length === 0) return;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        heroCurrentSlide = index;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetHeroInterval();
        });
    });

    function nextHeroSlide() {
        let next = (heroCurrentSlide + 1) % slides.length;
        showSlide(next);
    }

    function resetHeroInterval() {
        clearInterval(heroSlideInterval);
        heroSlideInterval = setInterval(nextHeroSlide, 5000);
    }

    resetHeroInterval();
}

// 3. Product Quick View Logic
const quickViewModal = document.getElementById('quickViewModal');
const closeQuickView = document.getElementById('closeQuickView');
const qvImage = document.getElementById('qvImage');
const qvTitle = document.getElementById('qvTitle');
const qvPrice = document.getElementById('qvPrice');
const qvBadge = document.getElementById('qvBadge');
const qvBrand = document.getElementById('qvBrand');
const qvCategory = document.getElementById('qvCategory');
const qvQty = document.getElementById('qvQty');
const qvAddToCartBtn = document.getElementById('qvAddToCartBtn');
let currentQvProductId = null;

window.openQuickView = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentQvProductId = productId;
    qvImage.src = product.image;
    qvTitle.textContent = product.title;
    qvPrice.textContent = formatPrice(product.price);
    qvBadge.textContent = product.badge || 'Featured';
    qvBadge.style.display = product.badge ? 'inline-block' : 'none';
    qvBrand.textContent = product.brand || 'Premium';
    qvCategory.textContent = product.category || 'General';
    qvQty.value = 1;

    // ── Show Specs if available ─────────────────────────────────────
    const qvDescription = document.getElementById('qvDescription');
    if (qvDescription) {
        if (product.specs) {
            let specsHtml = '<div style="margin-top:10px; border-top:1px solid #eee; padding-top:10px;">';
            for (const [key, value] of Object.entries(product.specs)) {
                if (value !== "NA" && value !== "") {
                    specsHtml += `<div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                        <span style="font-weight:bold; color:#777;">${key}:</span>
                        <span style="color:#333;">${value}</span>
                    </div>`;
                }
            }
            specsHtml += '</div>';
            qvDescription.innerHTML = specsHtml;
        } else {
            qvDescription.textContent = "Precision engineered hardware curated for top-tier performance. Part of our professional hardware collection.";
        }
    }
    // ────────────────────────────────────────────────────────────────

    // ── Stock Info ──────────────────────────────────────────────────
    const stockQty = getStock(product.id);
    const isOutOfStock = stockQty <= 0;

    // Inject or update stock line below price
    let qvStockEl = document.getElementById('qvStockInfo');
    if (!qvStockEl) {
        qvStockEl = document.createElement('div');
        qvStockEl.id = 'qvStockInfo';
        qvStockEl.className = 'qv-stock-info';
        // Insert after qvPrice element
        qvPrice.insertAdjacentElement('afterend', qvStockEl);
    }
    qvStockEl.innerHTML = stockBadgeHTML(product.id);

    // Disable add button if out of stock
    if (qvAddToCartBtn) {
        qvAddToCartBtn.disabled = isOutOfStock;
        qvAddToCartBtn.style.opacity = isOutOfStock ? '0.5' : '1';
        qvAddToCartBtn.style.cursor = isOutOfStock ? 'not-allowed' : 'pointer';
        qvAddToCartBtn.textContent = isOutOfStock ? '🔴 Out of Stock' : 'Add to Cart';
    }
    // ───────────────────────────────────────────────────────────────

    quickViewModal.classList.add('active');
};

if (closeQuickView) {
    closeQuickView.addEventListener('click', () => {
        quickViewModal.classList.remove('active');
    });
}

const qvDec = document.getElementById('qvDec');
const qvInc = document.getElementById('qvInc');

if (qvDec) qvDec.addEventListener('click', () => { if (qvQty.value > 1) qvQty.value--; });
if (qvInc) qvInc.addEventListener('click', () => { qvQty.value++; });

if (qvAddToCartBtn) {
    qvAddToCartBtn.addEventListener('click', () => {
        const qty = parseInt(qvQty.value);
        for (let i = 0; i < qty; i++) {
            addToCart(currentQvProductId);
        }
        quickViewModal.classList.remove('active');
    });
}

// Global toggle for specs in card
window.toggleSpecs = (event, productId) => {
    event.stopPropagation();
    const specsArea = document.getElementById(`specs-${productId}`);
    const btn = event.currentTarget;
    if (specsArea) {
        const isHidden = specsArea.style.display === 'none';
        specsArea.style.display = isHidden ? 'block' : 'none';
        btn.innerHTML = isHidden ?
            '<i class="fa-solid fa-chevron-up"></i> Hide Specifications' :
            '<i class="fa-solid fa-list-ul"></i> Show Specifications';

        if (isHidden) {
            btn.style.background = '#007bff';
            btn.style.color = 'white';
        } else {
            btn.style.background = 'white';
            btn.style.color = '#007bff';
        }
    }
};
// 4. Auto-Logout (Inactivity Timer) Logic
let inactivityTimer;
const AUTO_LOGOUT_TIME = 15 * 60 * 1000; // 15 minutes (900,000ms)

function resetInactivityTimer() {
    // Only run if someone is logged in (either site user or receipt user)
    const siteLoggedIn = sessionStorage.getItem('comppoint_currentUser');
    const receiptLoggedIn = localStorage.getItem('isReceiptAuthenticated') === 'true';

    if (!siteLoggedIn && !receiptLoggedIn) {
        clearTimeout(inactivityTimer);
        return;
    }

    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(triggerAutoLogout, AUTO_LOGOUT_TIME);
}

function triggerAutoLogout() {
    // Double check login status before triggering
    const siteLoggedIn = sessionStorage.getItem('comppoint_currentUser');
    const receiptLoggedIn = localStorage.getItem('isReceiptAuthenticated') === 'true';

    if (!siteLoggedIn && !receiptLoggedIn) return;

    console.warn("Auto-logout triggered due to 15 minutes of inactivity.");

    // Clear site session
    sessionStorage.removeItem('comppoint_currentUser');

    // Clear receipt session
    localStorage.removeItem('isReceiptAuthenticated');
    localStorage.removeItem('currentReceiptUser');

    // Show toast and reload
    showToast("Session Expired", "You have been logged out due to 15 minutes of inactivity.", "info");

    setTimeout(() => {
        window.location.reload();
    }, 2000);
}

// Events that reset the timer
['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(evt => {
    window.addEventListener(evt, resetInactivityTimer, { passive: true, capture: true });
});

// Initialize timer strictly
resetInactivityTimer();
console.log("Auto-logout monitoring initialized (15 minutes).");

// --- Mobile Menu population ---
function initMobileMenuLinks() {
    const mobileNavLinksContainer = document.getElementById('mobileNavLinks');
    const mobileTopLinksContainer = document.getElementById('mobileTopLinks');
    if (!mobileNavLinksContainer || !mobileTopLinksContainer) return;

    // Clone Main Nav Links
    const mainNavLinks = document.querySelectorAll('.main-nav .nav-inner a');
    mainNavLinks.forEach(link => {
        const clone = link.cloneNode(true);
        clone.addEventListener('click', () => {
            // Close menu on click
            document.getElementById('mobileMenuDrawer').classList.remove('active');
            document.getElementById('mobileMenuOverlay').style.display = 'none';

            // Handle category filtering if the link text matches
            const category = link.textContent.trim();
            filterByCategory(category);
        });
        mobileNavLinksContainer.appendChild(clone);
    });

    // Clone Top Bar Links
    const topBarLinks = document.querySelectorAll('.top-bar-right > a, .top-bar-right .dropdown > a');
    topBarLinks.forEach(link => {
        const clone = link.cloneNode(true);
        clone.addEventListener('click', (e) => {
            if (link.id === 'receiptGeneratorTrigger' || link.id === 'currencyConverterTrigger' || link.id === 'trackOrderTrigger') {
                e.preventDefault();
                link.click();
            }
            document.getElementById('mobileMenuDrawer').classList.remove('active');
            document.getElementById('mobileMenuOverlay').style.display = 'none';
        });
        mobileTopLinksContainer.appendChild(clone);
    });
}

function filterByCategory(categoryName) {
    const checkboxes = document.querySelectorAll('.category-checkbox');
    checkboxes.forEach(cb => {
        if (cb.value.toLowerCase().includes(categoryName.toLowerCase().split(' ')[0].toLowerCase())) {
            cb.checked = true;
        } else {
            cb.checked = false;
        }
    });
    if (typeof applyFilters === 'function') applyFilters();
}

// Initialize all components
document.addEventListener('DOMContentLoaded', () => {
    if (typeof initHeroSlider === 'function') initHeroSlider();
});
window.updateReceiptStatus = (receiptNo, newStatus) => {
    // SECURITY: Only primary admin can change status
    if (!currentReceiptUser || currentReceiptUser.email !== 'computerpoint128@gmail.com') {
        showToast('Unauthorized', 'Only the primary administrator can update order status.', 'error');
        return;
    }

    const idx = receiptLog.findIndex(r => r.receiptNo === receiptNo);
    if (idx === -1) return;

    receiptLog[idx].status = newStatus;
    localStorage.setItem('comppoint_receipt_log', JSON.stringify(receiptLog));

    // Also update in the user's order history if they are logged in and it's their order
    if (currentUser) {
        const userOrderIndex = (currentUser.orders || []).findIndex(o => o.id === receiptNo);
        if (userOrderIndex !== -1) {
            currentUser.orders[userOrderIndex].status = newStatus;
            localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));

            // Re-sync with the global users array
            const uIdx = users.findIndex(u => u.email === currentUser.email);
            if (uIdx !== -1) {
                users[uIdx] = currentUser;
                localStorage.setItem('comppoint_users', JSON.stringify(users));
            }
        }
    }

    renderReceiptHistory();
    updateOnlineOrdersCounter();

    // Refresh Admin Tracking List in Cart Track Modal if active
    if (cartTrackModal.classList.contains('active') && window._buildAdminOrderList) {
        const container = document.getElementById('adminOrderListContainer');
        const filterInput = document.getElementById('cartTrackAdminFilter');
        if (container) {
            container.innerHTML = window._buildAdminOrderList(filterInput ? filterInput.value : '');
        }
    }

    if (typeof renderOnlineOrdersAdmin === 'function') {
        renderOnlineOrdersAdmin();
    }
    // Refresh Internal Tracker if visible
    const trackOrdersArea = document.getElementById('trackOrdersArea');
    if (trackOrdersArea && trackOrdersArea.style.display === 'block') {
        const f = document.getElementById('trackOrdersFilter');
        const container = document.getElementById('trackOrdersListContainer');
        if (container && window._buildAdminOrderList) {
            container.innerHTML = window._buildAdminOrderList(f ? f.value : '');
        }
    }
    showToast('Status Updated', `Order #${receiptNo} is now ${newStatus}.`, 'success');
};

// Admin Online Orders View Logic
if (adminOnlineOrdersBtn) {
    adminOnlineOrdersBtn.addEventListener('click', () => {
        // Security Check: Must be logged in via Receipt Generator
        if (!isReceiptAuthenticated) {
            showToast('Access Denied', 'Please login to Receipt Generator to view online shopper details.', 'error');
            requestedAdminDashboard = true; // Set redirection flag
            const receiptAdminLoginModal = document.getElementById('receiptAdminLoginModal');
            if (receiptAdminLoginModal) receiptAdminLoginModal.classList.add('active');
            return;
        }
        // SECURITY: Only primary admin can view online orders
        if (!currentReceiptUser || currentReceiptUser.email !== 'computerpoint128@gmail.com') {
            showToast('Unauthorized', 'Only the primary administrator can view online orders.', 'error');
            return;
        }

        renderOnlineOrdersAdmin();
        onlineOrdersAdminModal.classList.add('active');
    });
}

// Track Now from Success Modal
const btnTrackNow = document.getElementById('btnTrackNow');
if (btnTrackNow) {
    btnTrackNow.addEventListener('click', () => {
        if (lastOrderId) {
            successModal.classList.remove('active');
            trackOrderId.value = lastOrderId;
            trackOrderModal.classList.add('active');
            btnTrackSubmit.click(); // Trigger search immediately
        }
    });
}

window.quickTrack = (orderId) => {
    onlineOrdersAdminModal.classList.remove('active');
    trackOrderId.value = orderId;
    trackOrderModal.classList.add('active');
    btnTrackSubmit.click();
};

// Re-implementing missing function
window.updateOnlineOrdersCounter = () => {
    if (!onlineOrdersCount) return;
    const count = receiptLog.filter(r => r.receiptNo && r.receiptNo.startsWith('#CP')).length;
    onlineOrdersCount.textContent = count;

    // Show button for any authenticated receipt user (Admin or Staff)
    const adminBtn = document.getElementById('adminOnlineOrdersBtn');
    if (adminBtn) {
        adminBtn.style.display = (isReceiptAuthenticated && currentReceiptUser) ? 'inline-block' : 'none';
    }

    // Show count for any authenticated receipt user
    if (count > 0 && isReceiptAuthenticated && currentReceiptUser) {
        onlineOrdersCount.style.display = 'inline-block';
    } else {
        onlineOrdersCount.style.display = 'none';
    }
};

// Admin Online Orders Logout
const btnOnlineOrdersLogout = document.getElementById('btnOnlineOrdersLogout');
if (btnOnlineOrdersLogout) {
    btnOnlineOrdersLogout.addEventListener('click', () => {
        if (confirm("Are you sure you want to logout from Admin View?")) {
            isReceiptAuthenticated = false;
            currentReceiptUser = null;
            localStorage.removeItem('isReceiptAuthenticated');
            localStorage.removeItem('currentReceiptUser');
            onlineOrdersAdminModal.classList.remove('active');
            showToast('Logged Out', 'Administrative session ended.', 'info');
        }
    });
}

if (closeOnlineOrdersAdmin) {
    closeOnlineOrdersAdmin.addEventListener('click', () => {
        onlineOrdersAdminModal.classList.remove('active');
    });
}

// Refresh logic
const btnRefreshOnlineOrders = document.getElementById('btnRefreshOnlineOrders');
if (btnRefreshOnlineOrders) {
    btnRefreshOnlineOrders.addEventListener('click', () => {
        renderOnlineOrdersAdmin();
        showToast('Refreshed', 'Online orders list updated.', 'success');
    });
}

window.renderOnlineOrdersAdmin = () => {
    // Re-fetch to ensure we have latest from other potential updates
    receiptLog = JSON.parse(localStorage.getItem('comppoint_receipt_log')) || [];

    console.log("Rendering Online Orders Admin. Total receipts in storage:", receiptLog.length);
    const onlineOrders = receiptLog.filter(r => r.receiptNo && r.receiptNo.startsWith('#CP'));
    console.log("Filtered Online Orders (#CP):", onlineOrders.length);

    if (onlineOrders.length === 0) {
        onlineOrdersListContainer.innerHTML = '<p style="text-align:center; padding: 20px;">No online orders found.</p>';
        return;
    }

    onlineOrdersListContainer.innerHTML = onlineOrders.map(order => `
        <div class="receipt-card" style="border-left: 5px solid #e41e26;">
            <div class="receipt-card-header">
                <div>
                    <span class="receipt-id">${order.receiptNo}</span>
                    <span class="receipt-date">${new Date(order.date).toLocaleDateString()}</span>
                </div>
                <div class="status-badge status-${(order.status || 'Paid').toLowerCase()}">${order.status || 'Paid'}</div>
            </div>
            <div class="receipt-card-body">
                <p><strong>Customer:</strong> ${order.customerData.name}</p>
                <p><strong>Contact:</strong> ${order.customerData.phone} | ${order.customerData.email || 'N/A'}</p>
                <p><strong>Address:</strong> ${order.customerData.address}</p>
                <div style="margin-top: 10px; padding-top: 10px; border-top: 1px dashed #ddd;">
                    <strong>Items:</strong>
                    <ul style="margin: 5px 0; padding-left: 20px; font-size: 0.85rem;">
                        ${order.items.map(i => `<li>${i.qty}x ${i.name} - ${formatPrice(i.price)}</li>`).join('')}
                    </ul>
                </div>
                <p style="margin-top:10px;"><strong>Total Paid:</strong> <span style="color: #d90000; font-weight:bold;">${formatPrice(order.finalNetTotal)}</span></p>
            </div>
            <div class="receipt-card-actions" style="display: flex; gap: 10px; flex-wrap: wrap;">
                <button class="btn-action-view" onclick="quickTrack('${order.receiptNo}')" style="background: #007bff; color: white;">
                    <i class="fa-solid fa-gauge-high"></i> Track Progress
                </button>
                ${(currentReceiptUser && currentReceiptUser.email === 'computerpoint128@gmail.com') ? `
                    <div class="admin-status-controls" style="display: flex; gap: 5px;">
                        <button onclick="updateReceiptStatus('${order.receiptNo}', 'Paid')" style="background: #28a745; color: white; padding: 5px 10px; font-size: 0.8rem; border: none; border-radius: 4px; cursor: pointer;">Paid</button>
                        <button onclick="updateReceiptStatus('${order.receiptNo}', 'Despatched')" style="background: #ffc107; color: #333; padding: 5px 10px; font-size: 0.8rem; border: none; border-radius: 4px; cursor: pointer;">Despatch</button>
                        <button onclick="updateReceiptStatus('${order.receiptNo}', 'Delivered')" style="background: #17a2b8; color: white; padding: 5px 10px; font-size: 0.8rem; border: none; border-radius: 4px; cursor: pointer;">Deliver</button>
                    </div>
                ` : '<p style="font-size: 0.8rem; color: #888; font-style: italic;">Status updates restricted to Primary Admin</p>'}
            </div>
        </div>
    `).join('');
};

// Initial call
updateOnlineOrdersCounter();

// Load the current user's own cart on page start
if (currentUser) {
    loadUserCart();
}

window.showProofModal = (base64) => {
    // Check if a proof modal exists, if not create one
    let proofModal = document.getElementById('proofModal');
    if (!proofModal) {
        proofModal = document.createElement('div');
        proofModal.id = 'proofModal';
        proofModal.className = 'modal-overlay';
        proofModal.innerHTML = `
            <div class="modal-content center-modal" style="max-width: 90%; width: 500px; padding: 10px;">
                <div class="modal-header">
                    <h3>Payment Proof</h3>
                    <button class="close-btn" onclick="document.getElementById('proofModal').classList.remove('active')">&times;</button>
                </div>
                <div style="text-align: center; padding: 10px;">
                    <img id="proofFullImg" src="" style="max-width: 100%; max-height: 70vh; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                </div>
                <div style="text-align: center; margin-top: 15px;">
                   <a id="proofDownloadLink" href="" download="payment_proof.png" class="btn-primary" style="display: inline-block; padding: 8px 20px; text-decoration: none; border-radius: 4px; background: #28a745; color: white;">
                        <i class="fa-solid fa-download"></i> Download Proof
                   </a>
                </div>
            </div>
        `;
        document.body.appendChild(proofModal);
    }

    document.getElementById('proofFullImg').src = base64;
    document.getElementById('proofDownloadLink').href = base64;
    proofModal.classList.add('active');
};
