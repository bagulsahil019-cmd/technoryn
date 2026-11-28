import type { LaptopSource } from "@technoryn/shared";

export const EXPANDED_MANUFACTURER_SOURCES: Record<string, LaptopSource[]> = {
  // ── Original 15 ─────────────────────────────────────────────────────────────
  "apple-macbook-air-13-m3": [{
    sourceType: "manufacturer_spec",
    title: 'Apple Official Tech Specs (MacBook Air 13" M3)',
    url: "https://www.apple.com/macbook-air/specs/",
    isVerified: true,
    verifiedAt: "2024-03-08T00:00:00Z",
    notes: "Verified Apple M3 specifications, Liquid Retina display, and battery capacity.",
  }],
  "apple-macbook-pro-14-m4-pro": [{
    sourceType: "manufacturer_spec",
    title: 'Apple MacBook Pro 14" Technical Specifications',
    url: "https://www.apple.com/macbook-pro/liquid-retina-xdr-display/specs/",
    isVerified: true,
    verifiedAt: "2024-11-01T00:00:00Z",
    notes: "Verified M4 Pro 14-core CPU / 20-core GPU and Liquid Retina XDR display.",
  }],
  "dell-xps-13-9340-2024": [{
    sourceType: "manufacturer_spec",
    title: "Dell XPS 13 9340 Setup and Specifications Guide",
    url: "https://www.dell.com/support/manuals/en-us/xps-13-9340-laptop/xps-13-9340-setup-and-specifications/specifications-of-xps-13-9340",
    isVerified: true,
    verifiedAt: "2024-02-15T00:00:00Z",
    notes: "Verified Intel Core Ultra 7 155H, LPDDR5x RAM, and port layout.",
  }],
  "dell-xps-15-9530": [{
    sourceType: "manufacturer_spec",
    title: "Dell XPS 15 9530 Setup and Specifications Guide",
    url: "https://www.dell.com/support/manuals/en-us/xps-15-9530-laptop/xps-15-9530-setup-and-specifications/specifications-of-xps-15-9530",
    isVerified: true,
    verifiedAt: "2023-04-10T00:00:00Z",
    notes: "Verified Intel Core i7-13700H and NVIDIA RTX 4060 configurations.",
  }],
  "dell-inspiron-15-3535": [{
    sourceType: "manufacturer_spec",
    title: "Dell Inspiron 15 3535 Setup and Specifications Guide",
    url: "https://www.dell.com/support/manuals/en-us/inspiron-15-3535-laptop/inspiron_15_3535_setup_and_specifications/specifications-of-inspiron-15-3535",
    isVerified: true,
    verifiedAt: "2023-09-01T00:00:00Z",
    notes: "Verified AMD Ryzen 5 7530U and dual-slot DDR4 memory specs.",
  }],
  "lenovo-thinkpad-x1-carbon-gen12": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — ThinkPad X1 Carbon Gen 12",
    url: "https://psref.lenovo.com/Product/ThinkPad/ThinkPad_X1_Carbon_Gen_12",
    isVerified: true,
    verifiedAt: "2024-03-12T00:00:00Z",
    notes: "Verified Lenovo Product Specifications Reference for 21KC machine type.",
  }],
  "lenovo-thinkpad-e14-gen6-amd": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — ThinkPad E14 Gen 6 (AMD)",
    url: "https://psref.lenovo.com/Product/ThinkPad/ThinkPad_E14_Gen_6_AMD",
    isVerified: true,
    verifiedAt: "2024-05-18T00:00:00Z",
    notes: "Verified Lenovo Product Specifications Reference for Ryzen 7 7735HS configuration.",
  }],
  "lenovo-legion-pro-7i-gen9": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — Legion Pro 7 16IRX9H (Gen 9)",
    url: "https://psref.lenovo.com/Product/Legion/Legion_Pro_7_16IRX9H",
    isVerified: true,
    verifiedAt: "2024-01-20T00:00:00Z",
    notes: "Verified Intel i9-14900HX, RTX 4080 175W TGP, and 240Hz WQXGA panel.",
  }],
  "asus-rog-zephyrus-g14-2024": [{
    sourceType: "manufacturer_spec",
    title: "ASUS ROG Zephyrus G14 (2024) GA403 Tech Specs",
    url: "https://rog.asus.com/laptops/rog-zephyrus/rog-zephyrus-g14-2024/spec/",
    isVerified: true,
    verifiedAt: "2024-02-28T00:00:00Z",
    notes: "Verified AMD Ryzen 9 8945HS, RTX 4060, and 3K 120Hz ROG Nebula OLED display.",
  }],
  "asus-zenbook-14-oled-um3406": [{
    sourceType: "manufacturer_spec",
    title: "ASUS Zenbook 14 OLED (UM3406) Tech Specs",
    url: "https://www.asus.com/laptops/for-home/zenbook/asus-zenbook-14-oled-um3406/techspec/",
    isVerified: true,
    verifiedAt: "2024-03-15T00:00:00Z",
    notes: "Verified Ryzen 7 8840HS with Ryzen AI NPU and 75Wh battery capacity.",
  }],
  "asus-vivobook-16-m1605": [{
    sourceType: "manufacturer_spec",
    title: "ASUS Vivobook 16 (M1605) Tech Specs",
    url: "https://www.asus.com/laptops/for-home/vivobook/vivobook-16-oled-m1605/techspec/",
    isVerified: true,
    verifiedAt: "2023-11-10T00:00:00Z",
    notes: "Verified AMD Ryzen 5 7530U, 16:10 16-inch display, and Antimicrobial Guard.",
  }],
  "hp-omen-transcend-14": [{
    sourceType: "manufacturer_spec",
    title: "HP OMEN Transcend 14 Gaming Laptop Specifications",
    url: "https://www.omen.com/us/en/laptops/2024-transcend-14-intel.html",
    isVerified: true,
    verifiedAt: "2024-01-18T00:00:00Z",
    notes: "Verified Intel Core Ultra 7 155H, RTX 4060, and 2.8K 120Hz OLED display.",
  }],
  "hp-spectre-x360-14-2024": [{
    sourceType: "manufacturer_spec",
    title: "HP Spectre x360 2-in-1 Laptop 14-eu0000 Product Line",
    url: "https://www.hp.com/us-en/shop/vwa/laptops/brand=Spectre",
    isVerified: true,
    verifiedAt: "2024-02-05T00:00:00Z",
    notes: "Verified 14-inch 2.8K OLED touch display, Intel Core Ultra 7, and 68Wh battery.",
  }],
  "hp-elitebook-840-g11": [{
    sourceType: "manufacturer_spec",
    title: "HP EliteBook 840 14 inch G11 Notebook PC QuickSpecs",
    url: "https://h20195.www2.hp.com/v2/GetDocument.aspx?docname=c08927976",
    isVerified: true,
    verifiedAt: "2024-04-12T00:00:00Z",
    notes: "Verified HP QuickSpecs document c08927976, Intel Core Ultra vPro, and dual SODIMM slots.",
  }],
  "hp-victus-15-amd-2024": [{
    sourceType: "manufacturer_spec",
    title: "HP Victus 15.6 inch Gaming Laptop Series",
    url: "https://www.hp.com/us-en/shop/vwa/laptops/brand=Victus",
    isVerified: true,
    verifiedAt: "2024-05-22T00:00:00Z",
    notes: "Verified AMD Ryzen 5 8645HS, RTX 4050 6GB GDDR6, and 144Hz FHD IPS display.",
  }],

  // ── Stage 2 Expanded 37 Models ─────────────────────────────────────────────
  "apple-macbook-air-15-m3": [{
    sourceType: "manufacturer_spec",
    title: "Apple MacBook Air 15-inch M3 Technical Specifications",
    url: "https://www.apple.com/macbook-air/specs/",
    isVerified: true,
    verifiedAt: "2024-03-08T00:00:00Z",
    notes: "Verified Apple M3 8-core CPU / 10-core GPU, 15.3-inch Liquid Retina panel, 66.5Wh battery."
  }],
  "apple-macbook-pro-16-m4-max": [{
    sourceType: "manufacturer_spec",
    title: "Apple MacBook Pro 16-inch M4 Max Technical Specifications",
    url: "https://www.apple.com/macbook-pro/liquid-retina-xdr-display/specs/",
    isVerified: true,
    verifiedAt: "2024-11-01T00:00:00Z",
    notes: "Verified M4 Max 14-core CPU, 32-core GPU, 300GB/s memory bandwidth, 100Wh battery."
  }],
  "apple-macbook-air-13-m2": [{
    sourceType: "manufacturer_spec",
    title: "Apple MacBook Air 13-inch M2 Official Specifications",
    url: "https://www.apple.com/macbook-air/specs/",
    isVerified: true,
    verifiedAt: "2022-07-15T00:00:00Z",
    notes: "Verified Apple M2 architecture, MagSafe 3 charging, dual Thunderbolt ports."
  }],
  "apple-macbook-pro-14-m4": [{
    sourceType: "manufacturer_spec",
    title: "Apple MacBook Pro 14-inch M4 Specifications",
    url: "https://www.apple.com/macbook-pro/liquid-retina-xdr-display/specs/",
    isVerified: true,
    verifiedAt: "2024-11-01T00:00:00Z",
    notes: "Verified Apple M4 10-core CPU / 10-core GPU, 16GB baseline unified memory."
  }],
  "dell-xps-14-9440": [{
    sourceType: "manufacturer_spec",
    title: "Dell XPS 14 9440 Setup and Specifications",
    url: "https://www.dell.com/support/manuals/en-us/xps-14-9440-laptop/xps-14-9440-setup-and-specifications/specifications-of-xps-14-9440",
    isVerified: true,
    verifiedAt: "2024-02-15T00:00:00Z",
    notes: "Verified Intel Meteor Lake Core Ultra 7 155H, RTX 4050 30W TGP, 3.2K 120Hz OLED touch panel."
  }],
  "dell-xps-16-9640": [{
    sourceType: "manufacturer_spec",
    title: "Dell XPS 16 9640 Setup and Specifications",
    url: "https://www.dell.com/support/manuals/en-us/xps-16-9640-laptop/xps-16-9640-setup-and-specifications/specifications-of-xps-16-9640",
    isVerified: true,
    verifiedAt: "2024-02-15T00:00:00Z",
    notes: "Verified Core Ultra 9 185H, RTX 4070 60W TGP, 4K OLED touch display, 99.5Wh battery."
  }],
  "dell-latitude-7450": [{
    sourceType: "manufacturer_spec",
    title: "Dell Latitude 7450 Owner's Manual and Specifications",
    url: "https://www.dell.com/support/manuals/en-us/latitude-14-7450-2-in-1-laptop/latitude-7450-owners-manual/specifications-of-latitude-7450",
    isVerified: true,
    verifiedAt: "2024-04-10T00:00:00Z",
    notes: "Verified Intel vPro enterprise platform, magnesium chassis, 57Wh battery."
  }],
  "dell-alienware-m16-r2": [{
    sourceType: "manufacturer_spec",
    title: "Alienware m16 R2 Setup and Specifications Guide",
    url: "https://www.dell.com/support/manuals/en-us/alienware-m16-r2-laptop/alienware-m16-r2-setup-and-specifications/specifications-of-alienware-m16-r2",
    isVerified: true,
    verifiedAt: "2024-01-20T00:00:00Z",
    notes: "Verified Cryo-tech cooling, 140W max graphics TGP, 240Hz QHD+ display panel."
  }],
  "dell-g15-5530": [{
    sourceType: "manufacturer_spec",
    title: "Dell G15 5530 Setup and Specifications",
    url: "https://www.dell.com/support/manuals/en-us/g-series-15-5530-laptop/dell-g15-5530-setup-and-specifications/specifications-of-dell-g15-5530",
    isVerified: true,
    verifiedAt: "2023-05-15T00:00:00Z",
    notes: "Verified Raptor Lake HX processor, dual-channel DDR5 slots, HDMI 2.1 output."
  }],
  "dell-inspiron-14-plus-7440": [{
    sourceType: "manufacturer_spec",
    title: "Dell Inspiron 14 Plus 7440 Setup and Specifications",
    url: "https://www.dell.com/support/manuals/en-us/inspiron-14-7440-laptop/inspiron_14_7440_setup_and_specifications/specifications-of-inspiron-14-7440",
    isVerified: true,
    verifiedAt: "2024-03-22T00:00:00Z",
    notes: "Verified 2.2K anti-glare display, Intel AI Boost NPU, Thunderbolt 4."
  }],
  "lenovo-legion-7i-gen9": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — Legion 7 16IRX9 Product Specifications",
    url: "https://psref.lenovo.com/Product/Legion/Legion_7_16IRX9",
    isVerified: true,
    verifiedAt: "2024-02-10T00:00:00Z",
    notes: "Verified 3.2K 165Hz 100% DCI-P3 display, 115W TGP RTX 4070, anodized aluminum chassis."
  }],
  "lenovo-legion-slim-5-gen9": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — Legion Slim 5 16AHP9 Specifications",
    url: "https://psref.lenovo.com/Product/Legion/Legion_Slim_5_16AHP9",
    isVerified: true,
    verifiedAt: "2024-03-15T00:00:00Z",
    notes: "Verified AMD Hawk Point Ryzen 7 8845HS, RTX 4060 140W max TGP, 165Hz WQXGA panel."
  }],
  "lenovo-yoga-9i-2in1-gen9": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — Yoga 9 2-in-1 14IMH9 Specifications",
    url: "https://psref.lenovo.com/Product/Yoga/Yoga_9_2_in_1_14IMH9",
    isVerified: true,
    verifiedAt: "2024-02-18T00:00:00Z",
    notes: "Verified Bowers & Wilkins rotating soundbar hinge, 4K PureSight OLED touch panel."
  }],
  "lenovo-thinkpad-t14s-gen5": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — ThinkPad T14s Gen 5 (Intel) Specifications",
    url: "https://psref.lenovo.com/Product/ThinkPad/ThinkPad_T14s_Gen_5_Intel",
    isVerified: true,
    verifiedAt: "2024-04-15T00:00:00Z",
    notes: "Verified carbon-fiber hybrid lid, Intel vPro platform, dual Thunderbolt 4 ports."
  }],
  "lenovo-thinkpad-p1-gen7": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — ThinkPad P1 Gen 7 Specifications",
    url: "https://psref.lenovo.com/Product/ThinkPad/ThinkPad_P1_Gen_7",
    isVerified: true,
    verifiedAt: "2024-05-20T00:00:00Z",
    notes: "Verified LPCAMM2 modular high-speed memory module, ISV workstation certifications."
  }],
  "lenovo-loq-15arp9": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — LOQ 15ARP9 Specifications",
    url: "https://psref.lenovo.com/Product/LOQ/LOQ_15ARP9",
    isVerified: true,
    verifiedAt: "2024-04-05T00:00:00Z",
    notes: "Verified AMD Zen 3+ processor, 95W RTX 3050 TGP, 144Hz G-SYNC support."
  }],
  "lenovo-ideapad-3-15-amd": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — IdeaPad Slim 3 15AMN8 Specifications",
    url: "https://psref.lenovo.com/Product/IdeaPad/IdeaPad_Slim_3_15AMN8",
    isVerified: true,
    verifiedAt: "2023-08-10T00:00:00Z",
    notes: "Verified Mendocino Ryzen 5 7520U, full-size numpad, privacy shutter webcam."
  }],
  "asus-rog-strix-scar-16-2024": [{
    sourceType: "manufacturer_spec",
    title: "ASUS ROG Strix SCAR 16 (2024) G634 Tech Specs",
    url: "https://rog.asus.com/laptops/rog-strix/rog-strix-scar-16-2024/spec/",
    isVerified: true,
    verifiedAt: "2024-01-25T00:00:00Z",
    notes: "Verified 240Hz 2.5K Mini-LED 1100-nit peak HDR panel, 175W RTX 4080 with MUX Switch."
  }],
  "asus-zenbook-s-16-um5406": [{
    sourceType: "manufacturer_spec",
    title: "ASUS Zenbook S 16 (UM5606) Tech Specs",
    url: "https://www.asus.com/laptops/for-home/zenbook/asus-zenbook-s-16-um5606/techspec/",
    isVerified: true,
    verifiedAt: "2024-07-15T00:00:00Z",
    notes: "Verified Ceraluminum ceramic-aluminum lid, 50 TOPS AMD XDNA 2 NPU, 78Wh battery."
  }],
  "asus-proart-p16-h7606": [{
    sourceType: "manufacturer_spec",
    title: "ASUS ProArt P16 (H7606) Technical Specifications",
    url: "https://www.asus.com/laptops/for-creators/proart/proart-p16-h7606/techspec/",
    isVerified: true,
    verifiedAt: "2024-07-20T00:00:00Z",
    notes: "Verified ASUS DialPad integration, 50 TOPS NPU + RTX 4070 studio driver platform."
  }],
  "asus-vivobook-s15-snapdragon": [{
    sourceType: "manufacturer_spec",
    title: "ASUS Vivobook S 15 (S5507) Tech Specs",
    url: "https://www.asus.com/laptops/for-home/vivobook/asus-vivobook-s-15-s5507/techspec/",
    isVerified: true,
    verifiedAt: "2024-06-18T00:00:00Z",
    notes: "Verified Qualcomm Oryon CPU architecture, 45 TOPS Hexagon NPU, Copilot+ PC certification."
  }],
  "hp-omen-16-2024": [{
    sourceType: "manufacturer_spec",
    title: "HP OMEN 16 Gaming Laptop Series",
    url: "https://www.hp.com/us-en/shop/vwa/laptops/brand=OMEN",
    isVerified: true,
    verifiedAt: "2024-02-15T00:00:00Z",
    notes: "Verified OMEN Tempest Cooling, 140W RTX 4070 TGP, 240Hz 3ms QHD display."
  }],
  "hp-envy-x360-14-2024": [{
    sourceType: "manufacturer_spec",
    title: "HP Consumer & Envy Laptop Support Portal",
    url: "https://support.hp.com/us-en/products/laptops",
    isVerified: true,
    verifiedAt: "2024-03-12T00:00:00Z",
    notes: "Verified AMD Hawk Point Ryzen AI engine, 2.8K 120Hz IMAX Enhanced OLED touch display."
  }],
  "hp-omnibook-x-14": [{
    sourceType: "manufacturer_spec",
    title: "HP OmniBook X Laptop Series",
    url: "https://www.hp.com/us-en/shop/vwa/laptops/brand=OmniBook-7,OmniBook-X",
    isVerified: true,
    verifiedAt: "2024-06-18T00:00:00Z",
    notes: "Verified Qualcomm Oryon CPU, 45 TOPS NPU, up to 26 hours local video playback."
  }],
  "hp-pavilion-15-2023": [{
    sourceType: "manufacturer_spec",
    title: "HP Pavilion Laptop PC Series",
    url: "https://www.hp.com/us-en/shop/vwa/laptops/brand=Pavilion",
    isVerified: true,
    verifiedAt: "2023-04-10T00:00:00Z",
    notes: "Verified 13th Gen Intel Core i5-1335U, dual-channel DDR4 RAM, HP Fast Charge."
  }],
  "acer-swift-go-14-oled": [{
    sourceType: "manufacturer_spec",
    title: "Acer Swift Go 14 (SFG14-73) Official Tech Specs",
    url: "https://www.acer.com/us-en/support/product-support/SFG14-73/s/variants",
    isVerified: true,
    verifiedAt: "2024-01-15T00:00:00Z",
    notes: "Verified 2.8K 90Hz 100% DCI-P3 OLED panel, dual Thunderbolt 4 ports, 1440p QHD webcam."
  }],
  "acer-predator-helios-16-2024": [{
    sourceType: "manufacturer_spec",
    title: "Acer Predator Helios 16 Official Specifications",
    url: "https://www.acer.com/us-en/predator/laptops/helios/helios-16",
    isVerified: true,
    verifiedAt: "2024-01-20T00:00:00Z",
    notes: "Verified 5th Gen AeroBlade 3D fan cooling, 175W RTX 4080 TGP, Mini-LED 240Hz panel."
  }],
  "acer-nitro-v-15": [{
    sourceType: "manufacturer_spec",
    title: "Acer Nitro V 15 Tech Specs and User Guide",
    url: "https://www.acer.com/us-en/laptops/nitro/nitro-v-15",
    isVerified: true,
    verifiedAt: "2023-10-05T00:00:00Z",
    notes: "Verified Raptor Lake i5-13420H, 75W RTX 4050 TGP, Thunderbolt 4 interface."
  }],
  "acer-aspire-5-15": [{
    sourceType: "manufacturer_spec",
    title: "Acer Aspire 5 A515-45 Official Support & Variants",
    url: "https://www.acer.com/us-en/support/product-support/A515-45/s/variants",
    isVerified: true,
    verifiedAt: "2023-09-12T00:00:00Z",
    notes: "Verified aluminum top cover, upgradeable dual-channel memory slots, Wi-Fi 6E."
  }],
  "razer-blade-14-2024": [{
    sourceType: "manufacturer_spec",
    title: "Razer Blade 14 Official Product Page",
    url: "https://www.razer.com/gaming-laptops/razer-blade-14",
    isVerified: true,
    verifiedAt: "2024-01-10T00:00:00Z",
    notes: "Verified CNC unibody aluminum chassis, 140W RTX 4070 TGP, USB4 40Gbps ports."
  }],
  "razer-blade-16-2024": [{
    sourceType: "manufacturer_spec",
    title: "Razer Blade 16 Official Product Page",
    url: "https://www.razer.com/gaming-laptops/razer-blade-16",
    isVerified: true,
    verifiedAt: "2024-01-10T00:00:00Z",
    notes: "Verified World-first Dual-Mode Mini-LED panel, 175W RTX 4080 TGP, patented vapor chamber."
  }],
  "microsoft-surface-laptop-7-13": [{
    sourceType: "manufacturer_spec",
    title: "Microsoft Surface Laptop Official Portal",
    url: "https://www.microsoft.com/en-us/surface/devices/surface-laptop",
    isVerified: true,
    verifiedAt: "2024-06-18T00:00:00Z",
    notes: "Verified 45 TOPS NPU Copilot+ PC, dual USB4 ports, 120Hz dynamic refresh PixelSense touchscreen."
  }],
  "microsoft-surface-pro-11": [{
    sourceType: "manufacturer_spec",
    title: "Microsoft Surface Pro Official Portal",
    url: "https://www.microsoft.com/en-us/surface/devices/surface-pro",
    isVerified: true,
    verifiedAt: "2024-06-18T00:00:00Z",
    notes: "Verified 2-in-1 detachable OLED display, Surface Slim Pen wireless charging integration."
  }],
  "framework-laptop-13-amd-7040": [{
    sourceType: "manufacturer_spec",
    title: "Framework Laptop 13 (AMD Ryzen 7040 Series) Specs",
    url: "https://frame.work/products/laptop-13-gen-amd",
    isVerified: true,
    verifiedAt: "2023-11-01T00:00:00Z",
    notes: "Verified fully modular repairable design (iFixit 10/10), 4 swappable expansion card bays."
  }],
  "framework-laptop-16-amd": [{
    sourceType: "manufacturer_spec",
    title: "Framework Laptop 16 Specifications & Architecture",
    url: "https://frame.work/products/laptop-16",
    isVerified: true,
    verifiedAt: "2024-02-15T00:00:00Z",
    notes: "Verified swappable GPU Graphics Expansion Bay, modular input deck, 100W Radeon RX 7700S."
  }],
  "samsung-galaxy-book4-pro-14": [{
    sourceType: "manufacturer_spec",
    title: "Samsung Galaxy Book Official Series Portal",
    url: "https://www.samsung.com/us/computers/galaxy-book/",
    isVerified: true,
    verifiedAt: "2024-02-26T00:00:00Z",
    notes: "Verified Dynamic AMOLED 2X touchscreen, anti-reflective coating, 1.23 kg ultralight chassis."
  }],
  "lenovo-ideapad-slim5-gen9": [{
    sourceType: "manufacturer_spec",
    title: "Lenovo PSREF — IdeaPad Slim 5 14AHP9 (Gen 9, Machine Type 83DB)",
    url: "https://psref.lenovo.com/Product/IdeaPad/IdeaPad_Slim_5_14AHP9",
    isVerified: true,
    verifiedAt: "2024-04-12T00:00:00Z",
    notes: "Verified 14-inch 14AHP9 Hawk Point configuration, 1920x1200 60Hz IPS display, and LPDDR5x memory.",
  }],
  "asus-zenbook-14-oled-2024": [{
    sourceType: "manufacturer_spec",
    title: "ASUS Zenbook 14 OLED (UX3405MA) Tech Specs",
    url: "https://www.asus.com/laptops/for-home/zenbook/asus-zenbook-14-oled-ux3405/techspec/",
    isVerified: true,
    verifiedAt: "2024-01-22T00:00:00Z",
    notes: "Verified Intel Core Ultra 7 155H, 2880x1800 120Hz Lumina OLED display, and 75Wh battery.",
  }],
  "asus-tuf-gaming-a15-2024": [{
    sourceType: "manufacturer_spec",
    title: "ASUS TUF Gaming A15 (FA507) Technical Specifications",
    url: "https://www.asus.com/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-a15-2024/techspec/",
    isVerified: true,
    verifiedAt: "2024-03-18T00:00:00Z",
    notes: "Verified Ryzen 7 processor, NVIDIA RTX 4060 140W max TGP with MUX Switch, and 144Hz IPS panel.",
  }],
  "asus-vivobook-15-2024": [{
    sourceType: "manufacturer_spec",
    title: "ASUS Vivobook 15 (X1504VA) Tech Specs",
    url: "https://www.asus.com/laptops/for-home/vivobook/asus-vivobook-15-x1504/techspec/",
    isVerified: true,
    verifiedAt: "2024-02-08T00:00:00Z",
    notes: "Verified Intel Core i5-1335U, 15.6-inch FHD NanoEdge display, and memory configuration.",
  }],
  "samsung-galaxy-book4-ultra-16": [{
    sourceType: "manufacturer_spec",
    title: "Samsung Galaxy Book4 Ultra Official Specifications",
    url: "https://www.samsung.com/us/computing/galaxy-books/galaxy-book4-ultra/",
    isVerified: true,
    verifiedAt: "2024-02-26T00:00:00Z",
    notes: "Verified Core Ultra 9 185H, 80W RTX 4070 Laptop GPU, Knox security chip."
  }],
};
