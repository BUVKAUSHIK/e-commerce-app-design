export type Category = "Laptops" | "Earbuds" | "Monitors" | "Keyboards" | "Mice"

export interface Highlight {
  title: string
  text: string
}

export interface SpecGroup {
  title: string
  rows: [label: string, value: string][]
}

export interface Product {
  /** Used in the page address, analytics and Stripe metadata. */
  id: string
  brand: string
  name: string
  /** The maker's model or part number, when it publishes one. */
  model?: string
  description: string
  /** US dollars, before tax. The maker's own US price, not a sale price. */
  price: number
  category: Category
  /** The makers' own photos, main photo first. */
  images: string[]
  /** The main photo has its own background, so it fills its tile instead of sitting on white. */
  photoFillsTile?: boolean
  /** Up to three facts that separate this product from the others in its category. */
  specs: string[]
  highlights: Highlight[]
  specGroups: SpecGroup[]
  colors: string[]
  inTheBox: string[]
  /** Pages on the maker's own site that the price and specifications come from. */
  sources: { label: string; url: string }[]
}

export const categories: Category[] = ["Laptops", "Earbuds", "Monitors", "Keyboards", "Mice"]

/** When the prices and specifications were last checked against the sources. */
export const catalogChecked = "December 2026"

/** Rows of the comparison table. Each label must match a label in specGroups. */
export const compareLabels: Record<Category, string[]> = {
  Laptops: ["Processor", "Memory", "Storage", "Screen", "Resolution", "Battery", "Weight", "Ports"],
  Earbuds: ["Battery, earbuds", "Battery, with case", "Water resistance", "Bluetooth", "Codecs", "Weight per earbud"],
  Monitors: ["Resolution", "Refresh rate", "Panel", "Brightness", "Laptop charging", "Warranty"],
  Keyboards: ["Layout", "Switches", "Battery", "Connection", "Body", "Weight"],
  Mice: ["Best for", "Maximum DPI", "Polling rate", "Battery", "Connection", "Weight"],
}

export const products: Product[] = [
  {
    id: "apple-macbook-air-13-m5",
    brand: "Apple",
    name: "MacBook Air 13-inch (M5)",
    description: "A 2.7 lb laptop with the M5 chip, 16GB of memory and up to 18 hours of video streaming",
    price: 1099,
    category: "Laptops",
    images: ["/products/apple-macbook-air-13-m5/1.webp", "/products/apple-macbook-air-13-m5/2.webp", "/products/apple-macbook-air-13-m5/3.webp"],
    specs: ["M5 chip", "16GB / 512GB", "2.7 lb"],
    highlights: [
      { title: "Up to 18 hours of video", text: "Apple rates it for up to 18 hours of video streaming, or 15 hours of web browsing over Wi-Fi." },
      { title: "Easy to carry", text: "It weighs 2.7 lb and is 0.44 inches thick." },
      { title: "Sharp, bright screen", text: "The 13.6-inch Liquid Retina display reaches 500 nits and covers the P3 wide color range." },
      { title: "Keeps you in frame", text: "The 12MP Center Stage camera follows you on video calls, and Desk View shows what is in front of you." },
    ],
    specGroups: [
      { title: "Performance", rows: [["Processor", "Apple M5, 10-core CPU, 8-core GPU"], ["Memory", "16GB"], ["Storage", "512GB SSD"]] },
      { title: "Display", rows: [["Screen", "13.6-inch Liquid Retina (IPS), 500 nits"], ["Resolution", "2560 x 1664"], ["Color", "P3 wide color, True Tone"]] },
      { title: "Battery and connections", rows: [["Battery", "53.8 Wh, up to 18 hours of video streaming"], ["Ports", "2 Thunderbolt 4 (USB-C), MagSafe 3, headphone jack"], ["Wireless", "Wi-Fi 7, Bluetooth 6, Thread"], ["Camera", "12MP Center Stage"]] },
      { title: "Size and weight", rows: [["Dimensions", "11.97 x 8.46 x 0.44 in"], ["Weight", "2.7 lb (1.23 kg)"]] },
    ],
    colors: ["Sky Blue", "Silver", "Starlight", "Midnight"],
    inTheBox: ["MacBook Air", "40W Dynamic Power Adapter", "USB-C to MagSafe 3 cable (2 m)"],
    sources: [
      { label: "Apple tech specs", url: "https://support.apple.com/en-us/126320" },
      { label: "Apple price announcement", url: "https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/" },
    ],
  },
  {
    id: "dell-xps-14-da14260",
    brand: "Dell",
    name: "XPS 14",
    model: "DA14260",
    description: "A 14-inch Windows laptop with a 1 to 120Hz screen and three Thunderbolt 4 ports",
    price: 1399.99,
    category: "Laptops",
    images: ["/products/dell-xps-14-da14260/1.webp"],
    specs: ["Core Ultra 7 355", "16GB / 512GB", "3.05 lb"],
    highlights: [
      { title: "Smooth 120Hz screen", text: "The 14-inch display changes its refresh rate from 1 to 120Hz and reaches 500 nits." },
      { title: "Three Thunderbolt 4 ports", text: "Every USB-C port can charge the laptop, drive a display or connect fast storage." },
      { title: "Large 70Whr battery", text: "It has the largest battery of the laptops in this store, in a body 0.60 inches thick." },
    ],
    specGroups: [
      { title: "Performance", rows: [["Processor", "Intel Core Ultra 7 355, 8 cores, up to 4.7 GHz"], ["Memory", "16GB LPDDR5X"], ["Storage", "512GB SSD"], ["Graphics", "Intel integrated graphics"], ["Operating system", "Windows 11 Home"]] },
      { title: "Display", rows: [["Screen", "14.0-inch, 1 to 120Hz, 500 nits, non-touch"], ["Resolution", "1920 x 1200"]] },
      { title: "Battery and connections", rows: [["Battery", "70 Wh"], ["Ports", "3 Thunderbolt 4 (USB-C), headphone jack"], ["Wireless", "Wi-Fi 7, Bluetooth 6.0"]] },
      { title: "Size and weight", rows: [["Dimensions", "12.19 x 8.26 x 0.60 in"], ["Weight", "3.05 lb (1.38 kg)"]] },
    ],
    colors: ["Graphite"],
    inTheBox: [],
    sources: [{ label: "Dell product page", url: "https://www.dell.com/en-us/shop/laptop-computers/spd/xps14da14260" }],
  },
  {
    id: "framework-laptop-13-ryzen-ai-300",
    brand: "Framework",
    name: "Laptop 13 (AMD Ryzen AI 300)",
    description: "A 13.5-inch laptop with ports you choose and swap yourself",
    price: 1049,
    category: "Laptops",
    images: ["/products/framework-laptop-13-ryzen-ai-300/1.webp"],
    photoFillsTile: true,
    specs: ["Ryzen AI 5 340", "16GB / 256GB", "2.9 lb"],
    highlights: [
      { title: "Pick your own ports", text: "Four Expansion Card slots take USB-C, USB-A, HDMI, DisplayPort, Ethernet, SD, microSD or extra storage." },
      { title: "Taller screen for work", text: "The 13.5-inch display has a 3:2 shape, so more of a document or page fits on screen." },
      { title: "Privacy switch for the camera", text: "A hardware switch turns off the 1080p webcam." },
    ],
    specGroups: [
      { title: "Performance", rows: [["Processor", "AMD Ryzen AI 5 340, 6 cores, up to 4.8 GHz"], ["Memory", "16GB DDR5-5600 (2 x 8GB)"], ["Storage", "256GB"], ["Operating system", "Windows 11 Home"]] },
      { title: "Display", rows: [["Screen", "13.5-inch 3:2 matte, 60Hz, over 400 nits"], ["Resolution", "2256 x 1504"], ["Color", "100% sRGB"]] },
      { title: "Battery and connections", rows: [["Battery", "61 Wh"], ["Ports", "4 Expansion Card slots, headphone jack"], ["Wireless", "Wi-Fi 7"], ["Camera", "1080p with hardware privacy switch"]] },
      { title: "Size and weight", rows: [["Dimensions", "296.63 x 228.98 x 15.85 mm"], ["Weight", "2.9 lb (1.3 kg)"]] },
      { title: "Support", rows: [["Warranty", "1-year limited"]] },
    ],
    colors: [],
    inTheBox: [],
    sources: [
      { label: "Framework specifications", url: "https://frame.work/laptop13?tab=specs" },
      { label: "Framework prices and configurations", url: "https://frame.work/products/laptop13-amd-ai300/comparison" },
    ],
  },
  {
    id: "apple-airpods-pro-3",
    brand: "Apple",
    name: "AirPods Pro 3",
    model: "MFHP4LL/A",
    description: "Noise-cancelling earbuds with heart rate sensing and IP57 dust and water resistance",
    price: 249,
    category: "Earbuds",
    images: ["/products/apple-airpods-pro-3/1.webp"],
    specs: ["8 hr with ANC", "IP57", "Heart rate sensor"],
    highlights: [
      { title: "8 hours with noise cancelling on", text: "The case brings the total to 24 hours, and five minutes of charging gives about an hour of listening." },
      { title: "Heart rate while you train", text: "A built-in sensor reads your heart rate during workouts." },
      { title: "Made for sweat and dust", text: "Both the earbuds and the case are rated IP57." },
      { title: "Five ear tip sizes", text: "XXS to L tips are in the box, so you can find a good seal." },
    ],
    specGroups: [
      { title: "Sound", rows: [["Noise control", "Active Noise Cancellation, Adaptive Audio, Transparency"], ["Chip", "Apple H2"]] },
      { title: "Battery and charging", rows: [["Battery, earbuds", "Up to 8 hours with ANC on"], ["Battery, with case", "Up to 24 hours with ANC on"], ["Charging", "USB-C, MagSafe, Apple Watch charger, Qi"]] },
      { title: "Connection", rows: [["Bluetooth", "5.3"]] },
      { title: "Build", rows: [["Water resistance", "IP57, earbuds and case"], ["Weight per earbud", "5.55 g"], ["Case weight", "43.99 g"]] },
    ],
    colors: ["White"],
    inTheBox: ["AirPods Pro 3", "MagSafe Charging Case (USB-C)", "Silicone ear tips in five sizes", "Charging cable not included"],
    sources: [
      { label: "Apple tech specs", url: "https://support.apple.com/en-us/125135" },
      { label: "Apple store price", url: "https://www.apple.com/shop/buy-airpods/airpods-pro-3" },
    ],
  },
  {
    id: "sony-wf-1000xm6",
    brand: "Sony",
    name: "WF-1000XM6",
    model: "WF-1000XM6",
    description: "Noise-cancelling earbuds with LDAC high-resolution audio and connection to two devices at once",
    price: 329.99,
    category: "Earbuds",
    images: ["/products/sony-wf-1000xm6/1.webp"],
    specs: ["8 hr with ANC", "LDAC", "IPX4"],
    highlights: [
      { title: "Up to 12 hours per charge", text: "You get 8 hours with noise cancelling on, or 12 hours with it off." },
      { title: "High-resolution wireless", text: "LDAC sends more audio data over Bluetooth to phones that support it." },
      { title: "Two devices at once", text: "Stay connected to a phone and a laptop, and switch between them without pairing again." },
    ],
    specGroups: [
      { title: "Sound", rows: [["Noise control", "Noise cancelling with the QN3e processor"], ["Driver", "0.33 in"], ["Codecs", "SBC, AAC, LDAC, LC3"]] },
      { title: "Battery and charging", rows: [["Battery, earbuds", "Up to 8 hours with ANC on"], ["Battery, with case", "Up to 24 hours"], ["Charging", "USB-C or wireless"], ["Charge time", "About 1.5 hours, earbuds"]] },
      { title: "Connection", rows: [["Bluetooth", "5.3"], ["Multipoint", "2 devices"]] },
      { title: "Build", rows: [["Water resistance", "IPX4"], ["Weight per earbud", "6.5 g"], ["Case weight", "47 g"]] },
    ],
    colors: ["Platinum Silver", "Black"],
    inTheBox: ["Earbuds", "Charging case", "USB cable", "Noise isolation earbud tips", "Reference guide and warranty card"],
    sources: [
      { label: "Sony specifications", url: "https://www.sony.com/electronics/support/wireless-headphones-bluetooth-headphones/wf-1000xm6/specifications" },
      { label: "Sony store price", url: "https://electronics.sony.com/audio/headphones/truly-wireless-earbuds/p/wf1000xm6-s" },
    ],
  },
  {
    id: "bose-quietcomfort-ultra-earbuds-2",
    brand: "Bose",
    name: "QuietComfort Ultra Earbuds (2nd Gen)",
    description: "Noise-cancelling earbuds with Immersive Audio and eight microphones for calls",
    price: 299,
    category: "Earbuds",
    images: ["/products/bose-quietcomfort-ultra-earbuds-2/1.webp"],
    specs: ["6 hr per charge", "aptX Adaptive", "IPX4"],
    highlights: [
      { title: "Clearer calls", text: "Eight microphones and noise suppression separate your voice from what is around you." },
      { title: "Adapts to sudden noise", text: "Noise cancelling adjusts more smoothly when the sound around you spikes." },
      { title: "Wireless charging case", text: "The case holds up to three more charges, and 20 minutes gives up to 2 hours of playback." },
    ],
    specGroups: [
      { title: "Sound", rows: [["Noise control", "Adaptive noise cancellation, Aware Mode"], ["Codecs", "SBC, AAC, aptX Adaptive"], ["Microphones", "4 in each earbud"]] },
      { title: "Battery and charging", rows: [["Battery, earbuds", "Up to 6 hours, or 4 with Immersive Audio"], ["Battery, with case", "Up to 24 hours"], ["Charging", "USB-C or wireless"], ["Charge time", "2 hours, earbuds"]] },
      { title: "Connection", rows: [["Bluetooth", "5.3"], ["Multipoint", "2 devices"]] },
      { title: "Build", rows: [["Water resistance", "IPX4, earbuds only"]] },
    ],
    colors: ["Black", "White Smoke", "Deep Plum"],
    inTheBox: [],
    sources: [
      { label: "Bose announcement and price", url: "https://www.bose.com/pressroom/bose-announces-the-quietcomfort-ultra-earbuds-2nd-gen" },
      { label: "Bose specifications", url: "https://support.bose.co.uk/article/quietcomfort-ultra-earbuds-gen-2-specifications" },
    ],
  },
  {
    id: "nothing-ear-3",
    brand: "Nothing",
    name: "Ear (3)",
    description: "Noise-cancelling earbuds with LDAC and up to 38 hours of total battery life",
    price: 149,
    category: "Earbuds",
    images: ["/products/nothing-ear-3/1.webp"],
    specs: ["38 hr with case", "LDAC", "IP54"],
    highlights: [
      { title: "38 hours with the case", text: "That is with noise cancelling off. With it on, you get up to 22 hours." },
      { title: "High-resolution audio for less", text: "It supports LDAC and has a 12 mm driver, at the lowest price of the earbuds in this store." },
      { title: "Protected case", text: "The IP54 dust and water rating covers the case as well as the earbuds." },
    ],
    specGroups: [
      { title: "Sound", rows: [["Noise control", "ANC, up to 45 dB in Nothing's lab tests"], ["Driver", "12 mm dynamic"], ["Codecs", "AAC, SBC, LDAC"]] },
      { title: "Battery and charging", rows: [["Battery, with case", "Up to 22 hours with ANC on, 38 with it off"], ["Battery capacity", "55 mAh per earbud, 500 mAh case"]] },
      { title: "Connection", rows: [["Bluetooth", "5.4"]] },
      { title: "Build", rows: [["Water resistance", "IP54, earbuds and case"], ["Weight per earbud", "5.2 g"], ["Weight with case", "71.4 g"]] },
    ],
    colors: ["White", "Black"],
    inTheBox: ["Earbuds", "Charging case", "3 pairs of ear tips", "USB-C cable", "User guide"],
    sources: [{ label: "Nothing product page", url: "https://us.nothing.tech/products/ear-3" }],
  },
  {
    id: "dell-ultrasharp-27-u2725qe",
    brand: "Dell",
    name: "UltraSharp 27 4K Thunderbolt Hub",
    model: "U2725QE",
    description: "A 27-inch 4K monitor that charges your laptop and connects everything through one cable",
    price: 849.99,
    category: "Monitors",
    images: ["/products/dell-ultrasharp-27-u2725qe/1.webp", "/products/dell-ultrasharp-27-u2725qe/2.webp", "/products/dell-ultrasharp-27-u2725qe/3.webp", "/products/dell-ultrasharp-27-u2725qe/4.webp"],
    specs: ["4K 120Hz", "IPS Black", "140W charging"],
    highlights: [
      { title: "One cable for everything", text: "Thunderbolt 4 carries video and data, and charges a laptop with up to 140W." },
      { title: "Deeper blacks", text: "The IPS Black panel has a 3,000:1 contrast ratio, twice that of the Dell 27 Plus." },
      { title: "A dock built in", text: "It has 2.5Gb Ethernet, five USB-A ports and extra USB-C ports, so you can skip a separate hub." },
    ],
    specGroups: [
      { title: "Picture", rows: [["Resolution", "3840 x 2160 (4K)"], ["Refresh rate", "120Hz"], ["Panel", "27-inch IPS Black"], ["Brightness", "450 nits, 600 nits peak in HDR"], ["Contrast", "3,000:1"], ["Color", "99% DCI-P3, 100% sRGB"], ["HDR", "VESA DisplayHDR 600"]] },
      { title: "Connections", rows: [["Laptop charging", "Up to 140W"], ["Video", "Thunderbolt 4, HDMI, DisplayPort 1.4"], ["USB", "5 USB-A and 3 USB-C, all 10Gbps"], ["Ethernet", "2.5Gb"]] },
      { title: "Size and weight", rows: [["Dimensions with stand", "24.11 x 21.09 x 7.44 in, stand raised"], ["Weight", "15.56 lb with stand"]] },
      { title: "Support", rows: [["Warranty", "3 years, with Advanced Exchange"]] },
    ],
    colors: [],
    inTheBox: [],
    sources: [{ label: "Dell product page", url: "https://www.dell.com/en-us/shop/monitors/apd/dell-ultrasharp-27-4k-thunderbolt-hub-monitor-u2725qe/u2725qe_monitor/-" }],
  },
  {
    id: "apple-studio-display-2026",
    brand: "Apple",
    name: "Studio Display (2026)",
    description: "A 27-inch 5K display with a 12MP camera, six speakers and Thunderbolt 5",
    price: 1599,
    category: "Monitors",
    images: ["/products/apple-studio-display-2026/1.webp"],
    specs: ["5K Retina", "Thunderbolt 5", "Camera built in"],
    highlights: [
      { title: "5K sharpness", text: "At 218 pixels per inch, it is the sharpest monitor in this store, which helps with text and photo work." },
      { title: "Ready for calls", text: "A 12MP Center Stage camera, three microphones and six speakers are built in." },
      { title: "Charges your laptop", text: "One Thunderbolt 5 cable carries the picture and up to 96W of power." },
    ],
    specGroups: [
      { title: "Picture", rows: [["Resolution", "5120 x 2880 (5K)"], ["Panel", "27-inch Retina, standard glass"], ["Brightness", "600 nits"], ["Color", "P3 wide color, True Tone"]] },
      { title: "Camera and sound", rows: [["Camera", "12MP Center Stage with Desk View"], ["Speakers", "Six, with Spatial Audio"], ["Microphones", "Three"]] },
      { title: "Connections", rows: [["Laptop charging", "Up to 96W"], ["Video", "Thunderbolt 5"], ["USB", "2 USB-C, up to 10Gbps, plus 1 more Thunderbolt 5"]] },
      { title: "Size and weight", rows: [["Dimensions with stand", "24.5 x 18.8 x 6.6 in"], ["Weight", "13.9 lb with tilt stand"], ["Stand", "Tilt only"]] },
    ],
    colors: [],
    inTheBox: ["Studio Display", "Thunderbolt 5 Pro cable (1 m)"],
    sources: [
      { label: "Apple tech specs", url: "https://support.apple.com/en-us/126324" },
      { label: "Apple store price", url: "https://www.apple.com/shop/buy-mac/studio-display" },
    ],
  },
  {
    id: "dell-27-plus-s2725qc",
    brand: "Dell",
    name: "27 Plus 4K USB-C",
    model: "S2725QC",
    description: "An affordable 27-inch 4K monitor with a 120Hz screen, speakers and USB-C charging",
    price: 349.99,
    category: "Monitors",
    images: ["/products/dell-27-plus-s2725qc/1.webp", "/products/dell-27-plus-s2725qc/2.webp", "/products/dell-27-plus-s2725qc/3.webp", "/products/dell-27-plus-s2725qc/4.webp"],
    specs: ["4K 120Hz", "IPS", "65W charging"],
    highlights: [
      { title: "4K at 120Hz for less", text: "It has the same resolution and refresh rate as the UltraSharp 27, for $500 less." },
      { title: "USB-C with charging", text: "One cable shows your laptop's screen and charges it with up to 65W." },
      { title: "Speakers included", text: "Two built-in speakers cover calls and video." },
    ],
    specGroups: [
      { title: "Picture", rows: [["Resolution", "3840 x 2160 (4K)"], ["Refresh rate", "120Hz"], ["Panel", "27-inch IPS"], ["Brightness", "350 nits"], ["Contrast", "1,500:1"], ["Color", "99% sRGB"]] },
      { title: "Connections", rows: [["Laptop charging", "Up to 65W"], ["Video", "USB-C, 2 HDMI"], ["USB", "2 USB-A and 1 USB-C, 5Gbps"], ["Speakers", "2 built in"]] },
      { title: "Size and weight", rows: [["Dimensions with stand", "24.08 x 20.42 x 7.89 in"], ["Weight", "14.79 lb with stand"]] },
      { title: "Support", rows: [["Warranty", "1 year, with Advanced Exchange"]] },
    ],
    colors: [],
    inTheBox: [],
    sources: [{ label: "Dell product page", url: "https://www.dell.com/en-us/shop/dell-27-plus-4k-usb-c-monitor-s2725qc/apd/210-brnc" }],
  },
  {
    id: "keychron-q1-max",
    brand: "Keychron",
    name: "Q1 Max",
    description: "A 75% wireless mechanical keyboard with a full aluminum body and hot-swappable switches",
    price: 229.99,
    category: "Keyboards",
    images: ["/products/keychron-q1-max/1.webp", "/products/keychron-q1-max/2.webp", "/products/keychron-q1-max/3.webp", "/products/keychron-q1-max/4.webp"],
    specs: ["Aluminum body", "Hot-swappable", "2.4GHz + Bluetooth"],
    highlights: [
      { title: "Solid aluminum body", text: "The CNC-machined case weighs 1.7 kg, so the keyboard stays put while you type." },
      { title: "Change the feel yourself", text: "Switches pull out without soldering, and QMK and VIA let you remap every key." },
      { title: "Three ways to connect", text: "Use 2.4GHz for low delay, Bluetooth for up to three devices, or a USB-C cable." },
    ],
    specGroups: [
      { title: "Typing", rows: [["Layout", "75% ANSI with knob"], ["Switches", "Gateron Jupiter Brown, Red or Banana, hot-swappable"], ["Keycaps", "Double-shot PBT"], ["Software", "QMK and VIA"]] },
      { title: "Battery and connection", rows: [["Battery", "4000 mAh, up to 180 hours with backlight off"], ["Connection", "2.4GHz, Bluetooth 5.1, USB-C"], ["Polling rate", "1000Hz on 2.4GHz and wired, 90Hz on Bluetooth"]] },
      { title: "Build", rows: [["Body", "CNC 6063 aluminum"], ["Dimensions", "327.5 x 145 mm"], ["Weight", "1,724 g"]] },
    ],
    colors: ["Carbon Black", "Shell White", "Purple"],
    inTheBox: [],
    sources: [{ label: "Keychron product page", url: "https://www.keychron.com/products/keychron-q1-max-qmk-via-wireless-custom-mechanical-keyboard" }],
  },
  {
    id: "keychron-v1-max",
    brand: "Keychron",
    name: "V1 Max",
    description: "The Q1 Max layout and wireless features in a lighter, lower-priced body",
    price: 114.99,
    category: "Keyboards",
    images: ["/products/keychron-v1-max/1.webp", "/products/keychron-v1-max/2.webp", "/products/keychron-v1-max/3.webp"],
    specs: ["75% layout", "Hot-swappable", "2.4GHz + Bluetooth"],
    highlights: [
      { title: "Half the price of the Q1 Max", text: "You keep the 75% layout, knob and hot-swappable switches. The body is plastic instead of aluminum." },
      { title: "Up to 190 hours of battery", text: "That is with the backlight off. With RGB at its lowest brightness, it lasts up to 100 hours." },
      { title: "Three ways to connect", text: "Use 2.4GHz for low delay, Bluetooth, or a USB-C cable." },
    ],
    specGroups: [
      { title: "Typing", rows: [["Layout", "75% ANSI with knob"], ["Switches", "Gateron Jupiter Brown, Red or Banana, hot-swappable"], ["Keycaps", "Double-shot PBT"], ["Software", "QMK and VIA"]] },
      { title: "Battery and connection", rows: [["Battery", "4000 mAh, up to 190 hours with backlight off"], ["Connection", "2.4GHz, Bluetooth 5.1, USB-C"], ["Polling rate", "1000Hz on 2.4GHz and wired, 90Hz on Bluetooth"], ["Charge time", "About 5 hours"]] },
      { title: "Build", rows: [["Body", "ABS plastic"], ["Dimensions", "328.5 x 148.7 mm"], ["Weight", "770 g"]] },
    ],
    colors: ["Carbon Black"],
    inTheBox: [],
    sources: [{ label: "Keychron product page", url: "https://www.keychron.com/products/keychron-v1-max-qmk-via-wireless-custom-mechanical-keyboard" }],
  },
  {
    id: "logitech-mx-keys-s",
    brand: "Logitech",
    name: "MX Keys S",
    model: "920-011406",
    description: "A slim, full-size wireless keyboard for the office that switches between three devices",
    price: 129.99,
    category: "Keyboards",
    images: ["/products/logitech-mx-keys-s/1.webp", "/products/logitech-mx-keys-s/2.webp", "/products/logitech-mx-keys-s/3.webp"],
    specs: ["Full size", "Backlit", "3 devices"],
    highlights: [
      { title: "Switch between three devices", text: "Easy-Switch keys move your typing between a laptop, tablet and phone." },
      { title: "Months between charges", text: "A full charge lasts up to 10 days with the backlight, or up to 5 months with it off." },
      { title: "Works with what you have", text: "It connects over Bluetooth or the included Logi Bolt receiver." },
    ],
    specGroups: [
      { title: "Typing", rows: [["Layout", "Full size with number pad"]] },
      { title: "Battery and connection", rows: [["Battery", "1500 mAh, up to 10 days, or 5 months with backlight off"], ["Connection", "Bluetooth Low Energy, Logi Bolt receiver"], ["Devices", "Up to 3"], ["Range", "33 ft (10 m)"]] },
      { title: "Build", rows: [["Dimensions", "430.2 x 131.6 x 20.5 mm"], ["Weight", "810 g"]] },
    ],
    colors: ["Black", "Graphite", "Pale Gray"],
    inTheBox: ["Keyboard", "Logi Bolt USB receiver", "USB-A to USB-C charging cable", "User documentation"],
    sources: [
      { label: "Logitech specifications", url: "https://logitech.com/en-us/products/keyboards/mx-keys-s-b.html" },
      { label: "Logitech store price", url: "https://www.logitech.com/en-us/shop/p/mx-keys-s" },
    ],
  },
  {
    id: "logitech-mx-master-4",
    brand: "Logitech",
    name: "MX Master 4",
    description: "A work mouse with haptic feedback, a fast metal scroll wheel and quiet clicks",
    price: 119.99,
    category: "Mice",
    images: ["/products/logitech-mx-master-4/1.webp", "/products/logitech-mx-master-4/2.webp", "/products/logitech-mx-master-4/3.webp"],
    specs: ["8,000 DPI", "70-day battery", "Haptic feedback"],
    highlights: [
      { title: "Feedback you can feel", text: "Haptics confirm scrolling, navigation and selections under your thumb." },
      { title: "Fast scrolling", text: "The MagSpeed wheel moves through up to 1,000 lines a second." },
      { title: "Charge for a minute, work for hours", text: "One minute gives up to 3 hours of use. A full charge lasts up to 70 days." },
    ],
    specGroups: [
      { title: "Control", rows: [["Best for", "Office and creative work"], ["Maximum DPI", "8,000"], ["Buttons", "8"], ["Scroll wheel", "MagSpeed, up to 1,000 lines a second"]] },
      { title: "Battery and connection", rows: [["Battery", "650 mAh, up to 70 days"], ["Connection", "Bluetooth Low Energy, Logi Bolt USB-C receiver"], ["Devices", "Up to 3"]] },
      { title: "Build", rows: [["Dimensions", "128.2 x 88.4 x 50.8 mm"], ["Weight", "150 g"]] },
    ],
    colors: ["Graphite", "Black"],
    inTheBox: ["Mouse", "Logi Bolt USB-C receiver", "User documentation", "Charging cable not included"],
    sources: [
      { label: "Logitech announcement and price", url: "https://news.logitech.com/press-releases/news-details/2025/Remastering-an-Icon-Introducing-Logitech-MX-Master-4/default.aspx" },
      { label: "Logitech datasheet", url: "https://www.logitech.com/content/dam/logitech/en/business/pdf/mx-master-4-business-datasheet.pdf" },
    ],
  },
  {
    id: "razer-deathadder-v4-pro",
    brand: "Razer",
    name: "DeathAdder V4 Pro",
    model: "RZ01-05330100-R3U1",
    description: "A 56 g right-handed wireless gaming mouse with an 8000Hz polling rate",
    price: 169.99,
    category: "Mice",
    images: ["/products/razer-deathadder-v4-pro/1.webp"],
    photoFillsTile: true,
    specs: ["56 g", "45,000 DPI", "150 hr battery"],
    highlights: [
      { title: "Very light", text: "At 56 g, it is the lightest mouse in this store." },
      { title: "150 hours of play", text: "Razer rates the battery for up to 150 hours at a 1000Hz polling rate." },
      { title: "Shaped for the right hand", text: "The ergonomic shape is made for right-handed use." },
    ],
    specGroups: [
      { title: "Control", rows: [["Best for", "Gaming, right-handed"], ["Maximum DPI", "45,000"], ["Sensor", "Razer Focus Pro 45K Optical Gen-2"], ["Switches", "Optical Gen-4, rated for 100 million clicks"], ["Maximum speed", "900 IPS"]] },
      { title: "Battery and connection", rows: [["Battery", "Up to 150 hours at 1000Hz"], ["Connection", "HyperSpeed Wireless Gen-2, wired"], ["Polling rate", "Up to 8000Hz"]] },
      { title: "Build", rows: [["Weight", "56 g"]] },
    ],
    colors: ["Black"],
    inTheBox: [],
    sources: [
      { label: "Razer announcement", url: "https://www.razer.com/newsroom/product-news/razer-unveils-the-ultra-lightweight-deathadder-v4-pro" },
      { label: "Razer store price", url: "https://www.razer.com/gaming-mice/razer-deathadder-v4-pro/RZ01-05330100-R3U1" },
    ],
  },
  {
    id: "logitech-g-pro-x-superlight-2",
    brand: "Logitech",
    name: "G PRO X SUPERLIGHT 2",
    description: "A 60 g wireless gaming mouse with a 44,000 DPI sensor and a 95-hour battery",
    price: 159.99,
    category: "Mice",
    images: ["/products/logitech-g-pro-x-superlight-2/1.webp", "/products/logitech-g-pro-x-superlight-2/2.webp", "/products/logitech-g-pro-x-superlight-2/3.webp", "/products/logitech-g-pro-x-superlight-2/4.webp"],
    specs: ["60 g", "44,000 DPI", "95 hr battery"],
    highlights: [
      { title: "Quick and precise", text: "The HERO 2 sensor tracks up to 44,000 DPI and reports its position up to 8,000 times a second." },
      { title: "95 hours of motion", text: "Logitech rates the battery for up to 95 hours of constant movement." },
      { title: "Extras in the box", text: "Grip tape and an extension adapter for the wireless receiver are included." },
    ],
    specGroups: [
      { title: "Control", rows: [["Best for", "Gaming"], ["Maximum DPI", "44,000"], ["Sensor", "HERO 2"], ["Switches", "LIGHTFORCE hybrid"], ["Maximum speed", "Over 888 IPS"]] },
      { title: "Battery and connection", rows: [["Battery", "Up to 95 hours of constant motion"], ["Connection", "LIGHTSPEED wireless, wired"], ["Polling rate", "Up to 8000Hz"]] },
      { title: "Build", rows: [["Dimensions", "125 x 63.5 x 40 mm"], ["Weight", "60 g"]] },
    ],
    colors: ["White"],
    inTheBox: ["Mouse", "LIGHTSPEED USB adapter", "Receiver extension adapter", "USB-A to USB-C cable (1.8 m)", "Optional grip tape", "User manual"],
    sources: [
      { label: "Logitech specifications", url: "https://support.logi.com/hc/en-ch/articles/15235304069783-Specification-G-PRO-X-Superlight-2-Lightspeed-Gaming-Mouse" },
      { label: "Logitech G store price", url: "https://www.logitechg.com/en-us/shop/p/pro-x2-superlight-wireless-mouse" },
    ],
  },
]

export const brands = [...new Set(products.map((product) => product.brand))].sort()

/** Brand and name together, for places that show the product on its own. */
export function fullName(product: Product) {
  return `${product.brand} ${product.name}`
}

export function getSpec(product: Product, label: string) {
  for (const group of product.specGroups) {
    const row = group.rows.find(([rowLabel]) => rowLabel === label)
    if (row) return row[1]
  }
  return undefined
}

/** $1,099 or $349.99: cents only when there are some. */
export function formatPrice(amount: number) {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  })
}
