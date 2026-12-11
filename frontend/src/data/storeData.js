export const FREE_SHIPPING_THRESHOLD = 799;
export const SHIPPING_FEE = 49;

export const PROMO_CODES = {
  WELCOME15: { type: 'percent', value: 15, minSubtotal: 0, label: 'WELCOME15 (15% OFF)' },
  FESTIVE20: { type: 'percent', value: 20, minSubtotal: 999, label: 'FESTIVE20 (20% OFF â‚¹999+)' },
  KIKI25: { type: 'percent', value: 25, minSubtotal: 0, label: 'KIKI25 (25% OFF First Order)' }
};

export const CATEGORIES = [
  { id: 'All', name: 'All Accessories', emoji: 'âœ¨', bg: '#fdf2f8' },
  { id: 'Jewelry', name: 'Jewelry', emoji: 'ðŸ’', bg: '#fce7f3' },
  { id: 'Hair', name: 'Hair', emoji: 'ðŸŽ€', bg: '#f3e8ff' },
  { id: 'Bags', name: 'Bags', emoji: 'ðŸ‘œ', bg: '#e0f2fe' },
  { id: 'Sunglasses', name: 'Sunglasses', emoji: 'ðŸ•¶ï¸', bg: '#fef3c7' },
  { id: 'Watches', name: 'Watches', emoji: 'âŒš', bg: '#dcfce7' }
];

export const COLOR_FILTERS = [
  { name: 'All', hex: 'conic-gradient(#ff3e8a, #fbbf24, #06b6d4, #7c3aed, #ff3e8a)' },
  { name: 'Pink', hex: '#ff6b9d' },
  { name: 'Gold', hex: '#f59e0b' },
  { name: 'Purple', hex: '#8b5cf6' },
  { name: 'Mint', hex: '#10b981' },
  { name: 'Black', hex: '#1f2937' }
];

export const PRODUCTS = [
  {
    id: 'kiki-1',
    title: 'Candy Enamel Hoop Earrings',
    category: 'Jewelry',
    price: 299,
    origPrice: 499,
    bogo: true,
    flash: true,
    desc: 'Lightweight 18k gold-plated hoops dipped in glossy pastel enamel.',
    fullDesc: 'Designed for all-day comfort, these glossy enamel-dipped hoops add an effortless pop of color to casual tees or festive kurtis. Crafted on a hypoallergenic brass base with 18k gold plating.',
    highlights: ['Material: 18k gold-plated brass & glossy enamel', 'Diameter: 2.4 cm (featherlight 6g pair)', 'Care: Store in dry pouch; avoid direct perfume'],
    gallery: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#ffe4f2',
    variants: [
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Purple', hex: '#8b5cf6' },
      { name: 'Gold', hex: '#f59e0b' }
    ],
    reviews: [
      { author: 'Sneha R.', rating: 5, date: '2 days ago', comment: 'Super cute and so light! Wore them for 8 hours without any ear pain.' },
      { author: 'Meera V.', rating: 5, date: '1 week ago', comment: 'The pastel pink shade looks even prettier in natural light.' }
    ]
  },
  {
    id: 'kiki-2',
    title: 'Butterfly Matte Hair Claw Set',
    category: 'Hair',
    price: 249,
    origPrice: 449,
    bogo: true,
    flash: true,
    desc: 'Strong-grip matte claw clips (pack of 3) for thick or fine hair.',
    fullDesc: 'Upgrade your everyday messy bun or half-up hairstyle with our velvety matte butterfly claw clips. Built with a heavy-duty metal spring that holds thick hair securely without pulling.',
    highlights: ['Set of 3 matching pastel matte claws', 'Non-slip soft-touch acrylic finish', 'Suitable for thick, wavy, and straight hair'],
    gallery: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#f3e8ff',
    variants: [
      { name: 'Purple', hex: '#8b5cf6' },
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Mint', hex: '#10b981' }
    ],
    reviews: [
      { author: 'Kavya N.', rating: 5, date: '3 days ago', comment: 'Finally a claw clip that holds all my thick hair in place!' },
      { author: 'Aarti S.', rating: 4, date: '2 weeks ago', comment: 'Love the matte texture and got 1 free with the BOGO deal.' }
    ]
  },
  {
    id: 'kiki-3',
    title: 'Pastel Quilted Mini Crossbody',
    category: 'Bags',
    price: 899,
    origPrice: 1499,
    bogo: false,
    flash: true,
    desc: 'Vegan leather mini crossbody bag with gold chain strap.',
    fullDesc: 'Chic, compact, and surprisingly roomy! Fits your phone, lip gloss, keys, and cards effortlessly. Features diamond quilting, a magnetic flap closure, and a detachable gold-tone chain.',
    highlights: ['Material: Soft cruelty-free vegan PU leather', 'Dimensions: 19 cm Ã— 13 cm Ã— 7 cm', 'Includes 2 inner pockets + detachable chain'],
    gallery: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#e0f2fe',
    variants: [
      { name: 'Mint', hex: '#10b981' },
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Black', hex: '#1f2937' }
    ],
    reviews: [
      { author: 'Riya M.', rating: 5, date: '5 days ago', comment: 'Looks so luxe! Fits my iPhone and wallet easily for brunch outings.' }
    ]
  },
  {
    id: 'kiki-4',
    title: 'Retro Cat-Eye UV400 Sunglasses',
    category: 'Sunglasses',
    price: 499,
    origPrice: 899,
    bogo: true,
    flash: true,
    desc: 'Bold 90s-inspired cat-eye frames with 100% UV400 sun protection.',
    fullDesc: 'Turn heads under the sun with our sleek retro cat-eye frames. Engineered with scratch-resistant UV400 polycarbonate lenses that block 100% of harmful UVA and UVB rays.',
    highlights: ['Lens: UV400 polarized-grade protection', 'Frame: Lightweight sculpted acetate', 'Includes: Microfiber pouch & cleaning cloth'],
    gallery: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#fef3c7',
    variants: [
      { name: 'Black', hex: '#1f2937' },
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Gold', hex: '#f59e0b' }
    ],
    reviews: [
      { author: 'Divya P.', rating: 5, date: '4 days ago', comment: 'Super flattering shape and really blocks harsh afternoon glare.' }
    ]
  },
  {
    id: 'kiki-5',
    title: 'Aurora Mesh Strap Analog Watch',
    category: 'Watches',
    price: 1199,
    origPrice: 1999,
    bogo: false,
    flash: false,
    desc: 'Iridescent dial watch with adjustable stainless steel mesh strap.',
    fullDesc: 'A dreamy everyday timepiece featuring a subtle mother-of-pearl shimmer dial paired with a breathable stainless steel Milanese mesh strap that adjusts to any wrist size without tools.',
    highlights: ['Movement: Precision Japanese quartz', 'Water Resistance: 3 ATM splash-resistant', 'Strap: Adjustable stainless steel mesh'],
    gallery: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#dcfce7',
    variants: [
      { name: 'Gold', hex: '#f59e0b' },
      { name: 'Purple', hex: '#8b5cf6' },
      { name: 'Black', hex: '#1f2937' }
    ],
    reviews: [
      { author: 'Neha T.', rating: 5, date: '1 week ago', comment: 'Looks like a designer watch! Gifted one to my sister too.' }
    ]
  },
  {
    id: 'kiki-6',
    title: 'Layered Pearl & Charm Necklace',
    category: 'Jewelry',
    price: 399,
    origPrice: 699,
    bogo: true,
    flash: false,
    desc: 'Double-layered pearl chain with detachable sun & heart charms.',
    fullDesc: 'Two trends in one effortless piece. Features a delicate freshwater-style pearl strand layered with a sleek snake chain and a removable gold-toned charm.',
    highlights: ['Length: 38 cm + 43 cm with 5 cm extender', 'Clasp: Anti-tarnish lobster clasp', 'Style tip: Pair with open-neck tops or dresses'],
    gallery: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#fff1f2',
    variants: [
      { name: 'Gold', hex: '#f59e0b' },
      { name: 'Pink', hex: '#ff6b9d' }
    ],
    reviews: [
      { author: 'Tanvi G.', rating: 4, date: '6 days ago', comment: 'Very dainty and layers nicely without tangling.' }
    ]
  },
  {
    id: 'kiki-7',
    title: 'Silk Satin Scrunchie Trio',
    category: 'Hair',
    price: 199,
    origPrice: 349,
    bogo: true,
    flash: false,
    desc: 'Anti-frizz, crease-free satin scrunchies in vibrant sorbet shades.',
    fullDesc: 'Protect your hair from breakage and ponytail dents with our ultra-smooth satin scrunchies. Gentle enough for overnight wear and cute enough as a wrist accessory.',
    highlights: ['Pack of 3 oversized satin scrunchies', 'Gentle elastic core prevents hair fall', 'Machine-washable cold delicate cycle'],
    gallery: [
      'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#fae8ff',
    variants: [
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Mint', hex: '#10b981' },
      { name: 'Purple', hex: '#8b5cf6' }
    ],
    reviews: [
      { author: 'Ishita B.', rating: 5, date: '3 days ago', comment: 'Zero hair breakage and the colors are super vibrant!' }
    ]
  },
  {
    id: 'kiki-8',
    title: 'Rainbow Beaded Phone & Bag Charm',
    category: 'Jewelry',
    price: 229,
    origPrice: 399,
    bogo: true,
    flash: false,
    desc: 'Hand-strung pastel bead strap for phone cases, keys, or tote bags.',
    fullDesc: 'Bring instant Y2K joy to your everyday carry! Hand-strung on reinforced nylon cord with glossy acrylic pastel beads, smiley charms, and a universal loop clasp.',
    highlights: ['Length: 18 cm wrist loop', 'Universal loop fits any phone case or bag', 'Reinforced double-knotted cord'],
    gallery: [
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#cffafe',
    variants: [
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Purple', hex: '#8b5cf6' },
      { name: 'Mint', hex: '#10b981' }
    ],
    reviews: [
      { author: 'Zoya K.', rating: 5, date: '5 days ago', comment: 'So cheerful! Everyone asks where I got my phone strap.' }
    ]
  },
  {
    id: 'kiki-9',
    title: 'Canvas Pop-Art Tote Bag',
    category: 'Bags',
    price: 549,
    origPrice: 899,
    bogo: false,
    flash: false,
    desc: 'Roomy everyday cotton-canvas tote with inner zip pocket.',
    fullDesc: 'Built for college, work, or weekend shopping runs. Heavyweight 12oz organic cotton canvas holds up to 8 kg with wide shoulder straps and a secure inner zip pocket for valuables.',
    highlights: ['Dimensions: 38 cm Ã— 34 cm Ã— 10 cm', 'Fits a 14-inch laptop + water bottle', '100% washable heavyweight cotton canvas'],
    gallery: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#ffedd5',
    variants: [
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Black', hex: '#1f2937' }
    ],
    reviews: [
      { author: 'Pooja D.', rating: 5, date: '2 weeks ago', comment: 'Thick canvas and the inner zip pocket is super handy.' }
    ]
  },
  {
    id: 'kiki-10',
    title: 'Candy Tint Square Sunglasses',
    category: 'Sunglasses',
    price: 449,
    origPrice: 799,
    bogo: true,
    flash: false,
    desc: 'Translucent frame sunglasses with gradient rose/amber lenses.',
    fullDesc: 'Softly tinted square lenses let you rock indoor-to-outdoor street style with full UV400 protection. Ultra-lightweight frame sits comfortably without nose-bridge marks.',
    highlights: ['UV400 gradient tinted lenses', 'Crystal-clear translucent acetate frame', 'Includes hard-shell Kiki travel case'],
    gallery: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#fef9c3',
    variants: [
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Gold', hex: '#f59e0b' },
      { name: 'Purple', hex: '#8b5cf6' }
    ],
    reviews: [
      { author: 'Sana A.', rating: 5, date: '1 week ago', comment: 'Obsessed with the rose tintâ€”looks amazing in photos!' }
    ]
  },
  {
    id: 'kiki-11',
    title: 'Pastel Silicone Digital Watch',
    category: 'Watches',
    price: 699,
    origPrice: 1199,
    bogo: false,
    flash: false,
    desc: 'Ultra-light digital watch with LED backlight & soft-touch strap.',
    fullDesc: 'Sporty meets pastel aesthetic. Features crisp LED time & date display, daily alarm, stopwatch, and a sweat-proof silky silicone strap.',
    highlights: ['LED backlight for night readability', '5 ATM water-resistant casing', 'Silky hypoallergenic silicone strap'],
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#ede9fe',
    variants: [
      { name: 'Mint', hex: '#10b981' },
      { name: 'Pink', hex: '#ff6b9d' },
      { name: 'Black', hex: '#1f2937' }
    ],
    reviews: [
      { author: 'Nidhi L.', rating: 4, date: '9 days ago', comment: 'Very comfortable strap and love the mint color.' }
    ]
  },
  {
    id: 'kiki-12',
    title: 'Stackable Crystal Ring Set (5 Pcs)',
    category: 'Jewelry',
    price: 349,
    origPrice: 599,
    bogo: true,
    flash: false,
    desc: 'Mix-and-match midi & statement rings with colorful CZ stones.',
    fullDesc: 'Create endless finger-stack combinations with 5 coordinated rings featuring pastel cubic zirconia stones and smooth 18k gold-plated bands.',
    highlights: ['5 rings in assorted sizes (US 6â€“8 + midi)', 'Sparkling AAAAA-grade cubic zirconia', 'Nickel-free & skin-friendly finish'],
    gallery: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80'
    ],
    bg: '#fce7f3',
    variants: [
      { name: 'Gold', hex: '#f59e0b' },
      { name: 'Purple', hex: '#8b5cf6' }
    ],
    reviews: [
      { author: 'Anjali K.', rating: 5, date: '4 days ago', comment: 'So sparkly! I wear 2 or 3 together every day.' }
    ]
  }
];

export const POLICIES = {
  shipping: {
    title: 'Shipping Information',
    body: `<p><strong>Dispatch Time:</strong> Orders are packed and dispatched within 24â€“48 hours.</p>
           <p><strong>Delivery Time:</strong> 3â€“5 business days across India.</p>
           <p><strong>Shipping Cost:</strong> Flat â‚¹49 on orders under â‚¹799. <strong>FREE Shipping</strong> on all orders â‚¹799 and above!</p>`
  },
  returns: {
    title: 'Return & Exchange Policy',
    body: `<p><strong>7-Day Easy Exchange:</strong> Unused accessories with original tags can be exchanged within 7 days of delivery.</p>
           <p><strong>Damaged Items:</strong> Share an unboxing photo on WhatsApp within 48 hours for an instant free replacement.</p>`
  },
  contact: {
    title: 'Contact Kiki Support',
    body: `<p><strong>Email:</strong> hello@kikiaccessories.in</p>
           <p><strong>WhatsApp Support:</strong> +91 99999 99999 (Monâ€“Sat, 10 AM â€“ 7 PM)</p>
           <p>Have a custom gift box or bulk party order? Message us anytime!</p>`
  }
};

// App State
