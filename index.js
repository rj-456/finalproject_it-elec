// --- DATA: The Parts Database ---
// COMPLETE: Includes Case, Cooler, Peripherals, AND Operating System
const partsDatabase = {
    cpu: {
        label: "Processors (CPU)",
        icon: "cpu",
        items: [
            { id: "cpu1", name: "AMD Ryzen 5 5600X", price: 11000, img: "https://m.media-amazon.com/images/I/51ld6RR8IrL._AC_SL1500_.jpg", desc: "6 Cores. Socket AM4.", socket: "AM4", wattage: 65, type: "cpu" },
            { id: "cpu2", name: "AMD Ryzen 7 7800X3D", price: 24500, img: "https://ecommerce.datablitz.com.ph/cdn/shop/files/zvbsdfgns_1600x.jpg?v=1760513820", desc: "Gaming Beast. Socket AM5.", socket: "AM5", wattage: 120, type: "cpu" },
            { id: "cpu3", name: "AMD Ryzen 9 9950X3D", price: 43395, img: "https://www.amd.com/content/dam/amd/en/images/products/processors/ryzen/3021650-ryzen-9-9900x3d-product.jpg", desc: "Powerful 16-core processor. Socket AM5.", socket: "AM5", wattage: 170, type: "cpu" },
            { id: "cpu4", name: "Intel Core i5-13600K", price: 18000, img: "https://ecommerce.datablitz.com.ph/cdn/shop/files/srfgmndthmd_1600x.jpg?v=1760516084", desc: "14 Cores. Socket LGA1700.", socket: "LGA1700", wattage: 125, type: "cpu" },
            { id: "cpu5", name: "Intel Core i7-14700K", price: 23250, img: "https://www.bhphotovideo.com/images/images2000x2000/intel_bx8071514700k_core_i7_14700k_20_core_lga_1781467.jpg", desc: "20 Cores. Socket LGA1700.", socket: "LGA1700", wattage: 125, type: "cpu" },
            { id: "cpu6", name: "Intel Core i9-14900K", price: 36000, img: "https://ecommerce.datablitz.com.ph/cdn/shop/files/xsfgnsfhms_1600x.jpg?v=1760516372", desc: "Extreme Performance. Socket LGA1700.", socket: "LGA1700", wattage: 253, type: "cpu" }
        ]
    },
    cooler: {
        label: "CPU Coolers",
        icon: "fan",
        items: [
            { id: "cool1", name: "Air Cooler Basic", price: 1500, img: "https://m.media-amazon.com/images/I/71yaJKTZ7IL._SL1500_.jpg", desc: "Good for Ryzen 5 / i5.", wattage: 5, type: "cooler" },
            { id: "cool2", name: "240mm AIO Liquid", price: 4500, img: "https://ecommerce.datablitz.com.ph/cdn/shop/files/viber_image_2025-08-05_16-03-57-864_1600x.jpg?v=1754382153", desc: "Great for Ryzen 7 / i7.", wattage: 10, type: "cooler" },
            { id: "cool3", name: "360mm AIO Liquid", price: 8000, img: "https://ecommerce.datablitz.com.ph/cdn/shop/files/1681508261-cooling_kraken-rgb_360_w_rgb-core_hero-1_rgb_1600x.jpg?v=1682737711", desc: "Required for i9 / High-end.", wattage: 15, type: "cooler" },
            { id: "cool4", name: "Premium Cpu Cooler", price: 5295, img: "https://computerorbit.com/cdn/shop/files/01_0f720c7c-d98e-485d-b2c7-0c80140b6e77_1600x1600.png?v=1689159620", desc: "Best for Ryzen 9 / i9.", wattage: 15, type: "cooler" }
        ]
    },
    mobo: {
        label: "Motherboards",
        icon: "circuit-board",
        items: [
            { id: "mb1", name: "B550 ATX (AMD)", price: 8000, img: "https://asset.msi.com/resize/image/global/product/product_1_20200604133037_5ed886fdc6a43.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png", desc: "Socket AM4. Supports DDR4.", socket: "AM4", memoryType: "DDR4", type: "mobo" },
            { id: "mb2", name: "X670E Gaming (AMD)", price: 18000, img: "https://dlcdnwebimgs.asus.com/files/media/B51D103D-2941-412E-8479-AF994957093B/v1/img/kv/ROG-Strix-X670E-E-Gaming.png", desc: "Socket AM5. Supports DDR5.", socket: "AM5", memoryType: "DDR5", type: "mobo" },
            { id: "mb3", name: "Z790 WiFi (Intel)", price: 15000, img: "https://dlcdnwebimgs.asus.com/files/media/5a6617d7-c52e-4289-881b-7574a08b7e88/img/new_product_imgs/02_Cooling/Cooler_by_design/cooler.png", desc: "Socket LGA1700. Supports DDR5.", socket: "LGA1700", memoryType: "DDR5", type: "mobo" },
            { id: "mb3", name: "Gigabyte B850M", price: 12195, img: "https://www.gigabyte.com/FileUpload/Global/KeyFeature/3883/innergigabyte/images/product/hero.png", desc: "Socket AM5. Supports DDR5.", socket: "AM5", memoryType: "DDR5", type: "mobo" }
        ]
    },
    ram: {
        label: "Memory (RAM)",
        icon: "memory-stick",
        items: [
            { id: "ram1", name: "16GB DDR4 3200MHz", price: 2500, img: "https://easypc.com.ph/cdn/shop/files/Kingston_Fury_Beast_16gb_KF432C16BB2A_16_1x16_3200MT_s_Ddr4_Memory_RGB_Black-a_2048x.png?v=1705029840", desc: "Standard DDR4 memory.", memoryType: "DDR4", wattage: 5, type: "ram" },
            { id: "ram2", name: "32GB DDR5 6000MHz", price: 7500, img: "https://images.teamgroupinc.com/products/memory/u-dimm/ddr5/delta-rgb/black/03.jpg", desc: "Fast DDR5 memory.", memoryType: "DDR5", wattage: 10, type: "ram" },
            { id: "ram3", name: "64GB DDR5 RGB kit", price: 14000, img: "https://plecom.imgix.net/iit-416217-670871.png?fit=fillmax&fill=solid&fill-color=ffffff&auto=format&w=1000&h=1000", desc: "High capacity DDR5.", memoryType: "DDR5", wattage: 15, type: "ram" }
        ]
    },
    gpu: {
        label: "Graphics Cards (GPU)",
        icon: "monitor-play",
        items: [
            { id: "gpu1", name: "Nvidia RTX 3060", price: 16317, img: "https://www.gigabyte.com/FileUpload/global/News/1875/o202101121711161557.png", desc: "Mid-range graphics card.", wattage: 170, type: "gpu" },
            { id: "gpu2", name: "Nvidia RTX 3060 Ti", price: 21550, img: "https://asset.msi.com/resize/image/global/product/product_16104445412fa6136b4e2f8002be6482dcb4ba4c2a.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png", desc: "High-end graphics card.", wattage: 200, type: "gpu" },
            { id: "gpu3", name: "Nvidia RTX 4060", price: 18500, img: "https://static.gigabyte.com/StaticFile/Image/Global/c66bdb6c3de577de5a5dba9fae2f9f8f/Product/35389/Png", desc: "1080p Gaming.", wattage: 115, type: "gpu" },
            { id: "gpu4", name: "Nvidia RTX 4070", price: 35000, img: "https://asset.msi.com/resize/image/global/product/product_16727345767975bf4a98d038d3ea1d65ad87044542.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png", desc: "1440p Gaming.", wattage: 200, type: "gpu" },
            { id: "gpu5", name: "Nvidia RTX 4090", price: 110000, img: "https://asset.msi.com/resize/image/global/product/product_1665552671c76199be0956de9b63d7e35b33b91acb.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png", desc: "Ultimate 4K Gaming.", wattage: 450, type: "gpu" },
            { id: "gpu6", name: "Nvidia RTX 5060", price: 22750, img: "https://static.gigabyte.com/StaticFile/Image/Global/7990b7192969200fcf15ccd6608517f2/Product/44940/Png", desc: "Suitable for 1080p and 1440p gaming.", wattage: 145, type: "gpu" },
            { id: "gpu7", name: "Nvidia RTX 5070", price: 44700, img: "https://static.gigabyte.com/StaticFile/Image/Global/4f39fab120fd590e18b1a7f7bd879a99/Product/43929", desc: "AI-enhanced performance, and full ray tracing.", wattage: 250, type: "gpu" },
            { id: "gpu8", name: "Nvidia RTX 5090", price: 187050, img: "https://static.gigabyte.com/StaticFile/Image/Global/348caf711e8983639057ae8f70bf73e9/Product/43842/Png", desc: "Most powerful GPU.", wattage: 575, type: "gpu" }
        ]
    },
    storage: {
        label: "Storage",
        icon: "hard-drive",
        items: [
            { id: "sto1", name: "Samsung 970 EVO Plus 1TB NVMe SSD", price: 7330, img: "https://images.samsung.com/is/image/samsung/in-970-evoplus-nvme-m2-ssd-mz-v7s1t0bw-frontblack-thumb-142279033", desc: "High-performance PCIe 3.0 NVMe SSD — 3,500/3,300 MB/s.", wattage: 3, type: "storage" },

            { id: "sto2", name: "WD Black SN850 1TB NVMe SSD", price: 8695, img: "https://bermorzone.com.ph/wp-content/uploads/2017/07/wd-black-sn850-nvme-ssd-heatsink-front.png.wdthumb.1280.1280-600x600.webp", desc: "PCIe 4.0 NVMe SSD with blazing speeds (~7000/5300 MB/s).", wattage: 5, type: "storage" },

            { id: "sto3", name: "WD Black SN850 500GB NVMe SSD", price: 3740, img: "https://laz-img-sg.alicdn.com/p/f4397c7fbff0d2e150016bf1042b3933.png", desc: "Smaller but super fast Gen 4 NVMe SSD — perfect for OS + games.", wattage: 4, type: "storage" },

            { id: "sto4", name: "Samsung 980 Pro 1TB NVMe SSD", price: 12994, img: "https://bermorzone.com.ph/wp-content/uploads/2021/11/MZ-V8P500BW_001_Front_Black.webp", desc: "Top-tier PCIe 4.0 Gen 4 NVMe SSD — excellent for gaming and content creation.", wattage: 4, type: "storage" },

            { id: "sto5", name: "Lexar NM610 1TB NVMe SSD", price: 2900, img: "https://www.sense.lk/images/uploads/product/51087_1773_LEXAR-NM610-1TB-M.2-2280-NVMe-.png", desc: "Budget-friendly Gen 3 NVMe SSD — reliable for everyday use.", wattage: 3, type: "storage" },

            { id: "sto7", name: "Seagate Barracuda 2TB 7200RPM HDD", price: 3600, img: "https://omega-africa.com/wp-content/uploads/2021/09/2tb.png", desc: "Reliable 2TB 3.5\" SATA HDD for bulk storage and backups.", wattage: 8, type: "storage" },

            { id: "sto8", name: "WD Blue 2TB 5400RPM HDD", price: 3200, img: "https://www.thevaluestore.in/image/cache/catalog/2021/Hard-Disk/wd-blue-2tb-hdd-desktop-1-1000x1000.jpg", wattage: 6, type: "storage" }
        ]
    }
    ,
    case: {
        label: "PC Case",
        icon: "box",
        items: [
            { id: "case3", name: "Compact Mesh Air", price: 3500, img: "https://www.formulav-line.com/wp-content/uploads/2025/04/Air-Mesh-G1-White-4.png", desc: "Compact ATX case with full mesh front for maximum airflow.", type: "case" },

            { id: "case4", name: "RGB Tower Elite", price: 5200, img: "https://a.storyblok.com/f/281110/2400x2400/46f9e820d8/elite-600-tc-s2-b-01.png/m/1920x0/smart", desc: "Tempered glass case with 3 pre-installed RGB fans.", type: "case" },

            { id: "case5", name: "Silent Pro Black", price: 6500, img: "https://xoticpc.com/cdn/shop/files/POPSILENTCUSTOM.png?v=1759780126", desc: "Noise-dampened case ideal for quiet builds.", type: "case" },

            { id: "case6", name: "Mini ITX Cube", price: 4200, img: "https://img.overclockers.co.uk/images/CA-027-JB/82eede8934630d84a4bf842503a6a790.jpg", desc: "Small and compact mini-ITX case with vertical layout.", type: "case" },

            { id: "case7", name: "Full Tower Beast", price: 11000, img: "https://hubecomputer.com/cdn/shop/products/tmp_2019060417051585_809x.png?v=1626750939", desc: "Full tower with massive radiator support for extreme builds.", type: "case" },

            { id: "case8", name: "Mesh Performance XL", price: 7500, img: "https://www.darkflash.com/cdn/product/meta/001088/202507230075538.png", desc: "Large mesh front with dual 200mm fans for unbeatable airflow.", type: "case" }

        ]
    },
    psu: {
        label: "Power Supply",
        icon: "zap",
        items: [
            { id: "psu1", name: "EVGA 650 BQ 80+ Bronze 650W", price: 3000, img: "https://images.evga.com/products/gallery/png/110-BQ-0650-V1_XL_1.png", desc: "Reliable 650W bronze semi-modular PSU with 5‑year warranty.", wattageCapacity: 650, type: "psu" },

            { id: "psu2", name: "Corsair RM850 850W 80+ Gold", price: 7000, img: "https://shop.villman.com/cdn/shop/files/2000.webp", desc: "Efficient 850W gold-rated, fully modular.", wattageCapacity: 850, type: "psu" },

            { id: "psu3", name: "Seasonic Focus GX‑1000 1000W 80+ Gold", price: 11562, img: "https://img.overclockers.co.uk/images/CA-08L-SS/c0d247b790dba2572ed31c8194ea84aa.jpg", desc: "High quality 1000W power supply with 10‑yr warranty.", wattageCapacity: 1000, type: "psu" },

            { id: "psu4", name: "MSI MAG A650BN 650W Bronze", price: 3024, img: "https://cdn.pcworth.com/products/psu/ecomm/290/images/msi-mag-a650bn-650-watts-80-bronze-17471160736822E029445B4.png", desc: "Budget bronze PSU for mid‑range builds.", wattageCapacity: 650, type: "psu" },

            { id: "psu5", name: "Corsair HX1000i V2 1000W Platinum", price: 15299, img: "https://assets.corsair.com/image/upload/f_auto,q_auto/content/CP-9020074-NA-HX1000i-three-quarter-DC-side.png", desc: "Premium 1000W Platinum PSU with high stability.", wattageCapacity: 1000, type: "psu" },

            { id: "psu6", name: "Antec Signature 1000W Platinum", price: 11495, img: "https://www.antec.com/product/power/images/signature-platinum-pdt13.png", desc: "Efficient and reliable 1000W platinum-rated power supply.", wattageCapacity: 1000, type: "psu" }
        ]
    },
    monitor: {
        label: "Monitors",
        icon: "monitor",
        items: [
            { id: "mon1", name: "Asus VP249QGR 24 144Hz IPS Gaming Monitor", price: 9350, img: "https://www.asus.com/media/global/gallery/vsltpsbjltwzkumd_setting_xxx_0_90_end_2000.png", desc: "1080p Gaming.", wattage: 30, type: "monitor" },
            { id: "mon2", name: "Dell S2721DGF 27\" 165Hz IPS", price: 18000, img: "https://amso.eu/hpeciai/a7a78a3fc1aff8a1d3f4dbd377b9f5a1/eng_pl_Dell-S2721DGF-27-LED-nanoIPS-2560x1440-HDR-1ms-HDMI-Class-A-monitor-173266_1.png", desc: "27\" 1440p IPS gaming monitor with 165Hz refresh rate.", wattage: 48, type: "monitor" },
            { id: "mon3", name: "AOC 24G2 24\" 144Hz IPS Gaming Monitor", price: 8990, img: "https://mmd-aoc2.oss-cn-hongkong.aliyuncs.com/Products/Monitors/G%20Line/G2/24G2/24G2_F.png", desc: "Popular budget 144Hz IPS gaming monitor.", wattage: 32, type: "monitor" },

            { id: "mon4", name: "Samsung Odyssey G5 27\" 1440p 144Hz", price: 16500, img: "https://images.samsung.com/is/image/samsung/p6pim/ph/lc27g55tqwexxp/gallery/ph-odyssey-g5-g55t-lc27g55tqwexxp-534660949?$Q90_1248_936_F_PNG$", desc: "Curved 1440p display for immersive gaming.", wattage: 48, type: "monitor" },
            { id: "mon5", name: "LG 24MP60G 24\" 75Hz IPS", price: 6990, img: "https://www.lg.com/content/dam/channel/wcms/ph/images/monitors/24mp60g-b_aph_eacm_ph_c/gallery/Z1.jpg", desc: "Affordable IPS display for work and casual gaming.", wattage: 25, type: "monitor" },

            { id: "mon6", name: "MSI G271CQR 27\" 165Hz Curved", price: 17000, img: "https://asset.msi.com/resize/image/global/product/product_164186472998a400622499ed7fcfaaac56090e937f.png62405b38c58fe0f07fcef2367d8a9ba1/600.png", desc: "165Hz curved gaming monitor with vivid visuals.", wattage: 50, type: "monitor" }


        ]
    },
    periph: {
        label: "Peripherals",
        icon: "keyboard",
        items: [
            { id: "peri1", name: "Mech Keyboard & Mouse", price: 3000, img: "https://png.pngtree.com/png-clipart/20250207/original/pngtree-gaming-mouse-and-keyboard-with-rgb-lighting-isolated-on-transparent-background-png-image_20375099.png", desc: "RGB Mechanical keyboard and gaming mouse.", type: "peripheral" },
            { id: "peri2", name: "Pro Wireless Mouse", price: 5000, img: "https://resource.logitech.com/content/dam/gaming/en/products/pro-wireless-gaming-mouse/pro-wireless-carbon-gallery-1.png", desc: "Lightweight esports mouse.", type: "peripheral" },
            { id: "peri3", name: "Logitech G213 RGB Keyboard", price: 2200, img: "https://resource.logitech.com/content/dam/gaming/en/products/g213/g213-gallery-1.png", desc: "Spill-resistant RGB gaming keyboard.", type: "peripheral" },

            { id: "peri4", name: "Razer BlackShark V2 X", price: 3500, img: "https://assets.razerzone.com/eeimages/support/products/1699/1699-blacksharkv2x.png", desc: "Lightweight esports gaming headset.", type: "peripheral" },

            { id: "peri5", name: "Redragon K552 Kumara", price: 1800, img: "https://www.redragonzone.com/cdn/shop/products/K552-1_1a94b87f-50e9-4374-9bd8-486b9db549ec_1024x1024@2x.png?v=1541404110", desc: "Compact mechanical keyboard with RGB lighting.", type: "peripheral" },

            { id: "peri6", name: "HyperX Cloud Stinger", price: 2500, img: "https://id-media.apjonlinecdn.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/5/1/519T1AA-2_T1687134944.png", desc: "Comfortable lightweight gaming headset.", type: "peripheral" },

            { id: "peri7", name: "A4Tech Bloody V8 Mouse", price: 1200, img: "https://img.bloody.com/en/uploadfile/image/20251110/20251110110741_24578.png", desc: "Budget gaming mouse with fast response time.", type: "peripheral" },

            { id: "peri8", name: "Rakk Ilis RGB Mousepad", price: 850, img: "https://rakk.ph/wp-content/uploads/2023/06/5821-01-600x600.png", desc: "Large RGB mousepad with soft texture.", type: "peripheral" }

        ]
    },
    os: {
        label: "Operating System",
        icon: "disc",
        items: [
            { id: "os1", name: "Windows 11 Home", price: 7000, img: "https://licentiepromo.be/wp-content/uploads/2023/10/Windows-11-home-Licentiepromo.png.webp", desc: "Standard OS for gamers and home users.", type: "os" },
            { id: "os2", name: "Windows 11 Pro", price: 9000, img: "https://lh5.googleusercontent.com/proxy/Cd2Ax7sWLOch6pUUovHm2H5Rm7iYGAK8wa9m9Ehgw0R1zrcXPoeuzGUgv9DLKCezBF-Sufcnze01FEMM97CsXO30j-_Id0IrdL01Kzvq2KiWUVBcDrFsVOEzIopSQnL6_ov0Jao", desc: "Advanced features for power users.", type: "os" },
            { id: "os3", name: "Windows 10 Home", price: 5500, img: "https://bermorzone.com.ph/wp-content/uploads/2021/10/windows10home@800x858-600x644.png", desc: "Stable OS for home users with essential features.", type: "os" },

            { id: "os4", name: "Windows 10 Pro", price: 7500, img: "https://secuhost.my/wp-content/uploads/2020/10/0222.png", desc: "Professional OS with advanced management and security features.", type: "os" },

            { id: "os5", name: "Ubuntu 24.04 LTS", price: 0, img: "https://assets.ubuntu.com/v1/29985a98-ubuntu-logo32.png", desc: "Free and open-source Linux OS, great for developers and lightweight builds.", type: "os" }
        ]
    }
};

// --- STATE ---
let buildItems = []; // Array of full part objects
let userBudget = 0;

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    loadFromLocalStorage();
    document.getElementById('budget-btn').addEventListener('click', setBudget);
    lucide.createIcons();
});

// --- CORE LOGIC: Compatibility & Adding ---
function checkCompatibility(newItem) {
    // 1. Check CPU <-> Motherboard Socket
    if (newItem.type === 'cpu') {
        const mobo = buildItems.find(i => i.type === 'mobo');
        if (mobo && mobo.socket !== newItem.socket) {
            return { valid: false, msg: `Incompatible! CPU is ${newItem.socket} but Motherboard is ${mobo.socket}.` };
        }
    }
    if (newItem.type === 'mobo') {
        const cpu = buildItems.find(i => i.type === 'cpu');
        if (cpu && cpu.socket !== newItem.socket) {
            return { valid: false, msg: `Incompatible! Motherboard is ${newItem.socket} but CPU is ${cpu.socket}.` };
        }
    }

    // 2. Check RAM <-> Motherboard Memory Type
    if (newItem.type === 'ram') {
        const mobo = buildItems.find(i => i.type === 'mobo');
        if (mobo && mobo.memoryType !== newItem.memoryType) {
            return { valid: false, msg: `Incompatible! RAM is ${newItem.memoryType} but Motherboard only supports ${mobo.memoryType}.` };
        }
    }
    if (newItem.type === 'mobo') {
        const rams = buildItems.filter(i => i.type === 'ram');
        for (let ram of rams) {
            if (ram.memoryType !== newItem.memoryType) {
                return { valid: false, msg: `Incompatible! Motherboard is ${newItem.memoryType} but you have ${ram.memoryType} RAM selected.` };
            }
        }
    }

    // 3. Check Duplicate Parts (Only 1 CPU, 1 Mobo, 1 PSU, 1 Case, 1 Cooler, 1 OS allowed)
    const singleParts = ['cpu', 'mobo', 'psu', 'gpu', 'case', 'cooler', 'os'];
    if (singleParts.includes(newItem.type)) {
        const existing = buildItems.find(i => i.type === newItem.type);
        if (existing) {
            return { valid: false, msg: `You already have a ${newItem.type.toUpperCase()}. Remove it first.` };
        }
    }

    return { valid: true };
}

function addToBuild(categoryKey, itemIndex) {
    const newItem = partsDatabase[categoryKey].items[itemIndex];

    const check = checkCompatibility(newItem);
    if (!check.valid) {
        showToast(check.msg, true);
        return;
    }

    buildItems.push(newItem);
    saveToLocalStorage();
    showToast(`Added: ${newItem.name}`);
    updateSummary();
}

function removeItem(index) {
    buildItems.splice(index, 1);
    saveToLocalStorage();
    updateSummary();
}

function clearBuild() {
    if (confirm("Are you sure you want to clear your entire build?")) {
        buildItems = [];
        userBudget = 0;
        saveToLocalStorage();
        updateSummary();
        showToast("Build cleared.");
    }
}

// --- VIEW LOGIC ---
function renderCategories() {
    const grid = document.getElementById('category-grid');
    grid.innerHTML = '';

    Object.keys(partsDatabase).forEach(key => {
        const category = partsDatabase[key];
        const card = document.createElement('div');
        card.className = 'category-card';
        card.onclick = () => showParts(key);
        card.innerHTML = `
            <i data-lucide="${category.icon}" width="40" height="40"></i>
            <span>${category.label}</span>
        `;
        grid.appendChild(card);
    });
    lucide.createIcons();
}

function showParts(categoryKey) {
    const categoryData = partsDatabase[categoryKey];
    const partsContainer = document.getElementById('parts-container');
    const categoryGrid = document.getElementById('category-grid');
    const backBtn = document.getElementById('back-to-categories');
    const title = document.getElementById('section-title');

    categoryGrid.classList.add('hidden');
    partsContainer.classList.remove('hidden');
    partsContainer.innerHTML = '';
    backBtn.style.display = 'flex';

    title.innerHTML = `<i data-lucide="${categoryData.icon}"></i> ${categoryData.label}`;
    lucide.createIcons();

    categoryData.items.forEach((item, index) => {
        const partEl = document.createElement('div');
        partEl.className = 'part-card';

        let compMsg = "";
        const check = checkCompatibility(item);
        if (!check.valid) {
            compMsg = `<span style="color:#ff3b30; font-size:0.8rem;">⚠️ ${check.msg}</span>`;
        }

        partEl.innerHTML = `
            <div class="part-image-container">
                <img src="${item.img}" alt="${item.name}">
            </div>
            <div class="part-details">
                <h3>${item.name}</h3>
                <div class="price">₱${item.price.toLocaleString()}</div>
                <div class="desc">${item.desc}</div>
                ${compMsg}
                <button class="add-btn" onclick="addToBuild('${categoryKey}', ${index})" ${!check.valid ? 'style="background:#ccc;cursor:not-allowed;"' : ''}>
                    Add to Build
                </button>
            </div>
        `;
        partsContainer.appendChild(partEl);
    });
}

function showCategories() {
    document.getElementById('category-grid').classList.remove('hidden');
    document.getElementById('parts-container').classList.add('hidden');
    document.getElementById('back-to-categories').style.display = 'none';
    const title = document.getElementById('section-title');
    title.innerHTML = `<i data-lucide="grid"></i> Categories`;
    lucide.createIcons();
}

// --- BUDGET & WATTAGE LOGIC ---
function setBudget() {
    let input = prompt("Enter your total budget (PHP):", userBudget || "");
    let parsed = parseFloat(input);
    if (!isNaN(parsed) && parsed > 0) {
        userBudget = parsed;
        saveToLocalStorage();
        showToast(`Budget set to ₱${userBudget.toLocaleString()}`);
        updateSummary();
    }
}

function updateSummary() {
    const buildList = document.getElementById('build-items');
    const totalEl = document.getElementById('build-total');
    const budgetEl = document.getElementById('budget-total');
    const remainingEl = document.getElementById('budget-remaining');
    const progressBar = document.getElementById('budget-progress');

    // 1. Render List
    buildList.innerHTML = '';
    if (buildItems.length === 0) {
        buildList.innerHTML = '<p style="text-align: center; color: #999; margin-top: 20px;">Your build is empty.<br>Select a category to start!</p>';
    } else {
        buildItems.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'build-item';
            div.innerHTML = `
                <div class="build-item-info">
                    <span class="build-item-name">${item.name}</span>
                    <span class="build-item-price">₱${item.price.toLocaleString()}</span>
                </div>
                <button class="remove-btn" onclick="removeItem(${index})"><i data-lucide="x" width="16"></i></button>
            `;
            buildList.appendChild(div);
        });
        lucide.createIcons();
    }

    // 2. Calculate Cost
    let totalCost = buildItems.reduce((acc, curr) => acc + curr.price, 0);
    let remaining = userBudget - totalCost;

    // 3. Calculate Wattage
    let totalWatts = 0;
    let psuCapacity = 0;

    buildItems.forEach(item => {
        if (item.wattage) totalWatts += item.wattage;
        if (item.type === 'psu') psuCapacity = item.wattageCapacity;
    });

    // Update Wattage UI
    const wattageEl = document.getElementById('wattage-display');
    if (wattageEl) {
        let wattColor = "var(--text-main)";
        let wattWarning = "";
        if (psuCapacity > 0) {
            if (totalWatts > psuCapacity) {
                wattColor = "var(--danger)"; // Red - Danger
                wattWarning = " (OVERLOAD!)";
            } else if (totalWatts > psuCapacity * 0.9) {
                wattColor = "var(--warning)"; // Orange - Warning
                wattWarning = " (High Load)";
            } else {
                wattColor = "var(--success)"; // Green - Good
                wattWarning = " (OK)";
            }
        }
        wattageEl.innerHTML = `
            <span>Est. Wattage:</span>
            <strong style="color: ${wattColor}">${totalWatts}W ${psuCapacity > 0 ? '/ ' + psuCapacity + 'W' : ''} ${wattWarning}</strong>
        `;
    }

    // 4. Update Text
    budgetEl.textContent = "₱" + userBudget.toLocaleString(undefined, { minimumFractionDigits: 2 });
    totalEl.textContent = "₱" + totalCost.toLocaleString(undefined, { minimumFractionDigits: 2 });
    remainingEl.textContent = "₱" + remaining.toLocaleString(undefined, { minimumFractionDigits: 2 });

    // 5. Progress Bar
    if (userBudget > 0) {
        let percentage = (totalCost / userBudget) * 100;
        if (percentage > 100) percentage = 100;
        progressBar.style.width = percentage + "%";
        if (remaining < 0) {
            remainingEl.style.color = "var(--danger)";
            progressBar.style.backgroundColor = "var(--danger)";
        } else {
            remainingEl.style.color = "var(--success)";
            progressBar.style.backgroundColor = "var(--success)";
        }
    } else {
        progressBar.style.width = "0%";
        remainingEl.style.color = "var(--text-main)";
    }
}

// --- STORAGE ---
function saveToLocalStorage() {
    const data = {
        budget: userBudget,
        items: buildItems
    };
    localStorage.setItem('pcBuilderData', JSON.stringify(data));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('pcBuilderData');
    if (saved) {
        const data = JSON.parse(saved);
        userBudget = data.budget || 0;
        buildItems = data.items || [];
        updateSummary();
        if (buildItems.length > 0) showToast("Previous build loaded");
    }
}

// --- HELPER: Toast Notification ---
function showToast(message, isError = false) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = "show";
    if (isError) toast.style.backgroundColor = "var(--danger)";
    else toast.style.backgroundColor = "#333";

    setTimeout(function () {
        toast.className = toast.className.replace("show", "");
        setTimeout(() => { toast.style.backgroundColor = "#333"; }, 300);
    }, 3000);
}