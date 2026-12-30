/**
 * Official Mr. Sweet Product Catalog & Commercial Price List
 * Matched with official Master Price List PDF
 * Direct Trade Contact: Mr. Prince Ghai (+91 93500 60606)
 * Address: 130, Library Road, Azad Market, Delhi - 110006
 */

export const pdfMeta = {
  effectiveDate: '01-06-2026',
  contactPerson: 'Mr. Prince Ghai',
  phone: '+91 93500 60606',
  address: '130, Library Road, Azad Market, Delhi - 110006, India',
  activeOffer: '',
  termsAndConditions: [
    'ALL RATES ARE FOR WHOLESALE TRADE.',
    'NO FURTHER DISCOUNT WILL BE GIVEN AFTER THIS PRICE LIST.',
    'ALL RATES INCLUDING OF GST.',
    'PAYMENT SYSTEM BILL TO BILL.'
  ]
};

export const showcaseProducts = [
  // =========================================================================
  // 1. CREAM WAFFER
  // =========================================================================
  {
    id: 'cw-2-mango',
    srNo: 2,
    name: 'Swiss Waffer (Mango)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X9X60 PCS',
    format: 'Big Balti / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/cream-waffer/swiss-waffer-mango/swiss mango.webp'
  },
  {
    id: 'cw-2-chocolate',
    srNo: 2.1,
    name: 'Swiss Waffer (Chocolate)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X9X60 PCS',
    format: 'Big Balti / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/cream-waffer/swiss-waffer-chocolate/swiss chocolate.webp'
  },
  {
    id: 'cw-2-strawberry',
    srNo: 2.2,
    name: 'Swiss Waffer (Strawberry)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X9X60 PCS',
    format: 'Big Balti / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/cream-waffer/swiss-waffer-strawberry/swiss strawberry.webp'
  },
  {
    id: 'cw-2-orange',
    srNo: 2.3,
    name: 'Swiss Waffer (Orange)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X9X60 PCS',
    format: 'Big Balti / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/cream-waffer/swiss-waffer-orange/swiss orange.webp'
  },
  /* [Pending Image] {
    id: 'cw-3',
    srNo: 3,
    name: 'Dairy Waffer Jar',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X24X30 PCS',
    format: 'Jar / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: ''
  }, */
  /* [Pending Image] {
    id: 'cw-4',
    srNo: 4,
    name: 'Oorley Waffer Jar',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X24X30 PCS',
    format: 'Jar / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: ''
  }, */
  /* [Pending Image] {
    id: 'cw-5',
    srNo: 5,
    name: 'Cream Waffer Jar (4 Flavour)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X24X30 PCS',
    format: 'Jar / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: ''
  }, */

  // =========================================================================
  // 2. WAFFER STICKS
  // =========================================================================
  {
    id: 'ws-6-red',
    srNo: 6,
    name: 'Daily Rolls (Red)',
    category: 'Waffer Sticks',
    categorySlug: 'waffer-sticks',
    section: 'Waffer Sticks',
    packing: '1X32X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    rate: '72/-',
    image: '/products/waffer-sticks/dairy-roll-red/daily roll red.webp'
  },
  {
    id: 'ws-6-blue',
    srNo: 6.1,
    name: 'Daily Rolls (Blue)',
    category: 'Waffer Sticks',
    categorySlug: 'waffer-sticks',
    section: 'Waffer Sticks',
    packing: '1X32X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    rate: '72/-',
    image: '/products/waffer-sticks/dairy-roll-blue/daily roll blue.webp'
  },
  {
    id: 'ws-6-dark',
    srNo: 6.2,
    name: 'Daily Rolls (Dark)',
    category: 'Waffer Sticks',
    categorySlug: 'waffer-sticks',
    section: 'Waffer Sticks',
    packing: '1X32X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    rate: '72/-',
    image: '/products/waffer-sticks/dairy-roll-dark/daily roll dark.webp'
  },
  /* [Pending Image] {
    id: 'ws-7',
    srNo: 7,
    name: 'Romeo Rolls',
    category: 'Waffer Sticks',
    categorySlug: 'waffer-sticks',
    section: 'Waffer Sticks',
    packing: '1X32X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    rate: '72/-',
    image: ''
  }, */
  {
    id: 'ws-8',
    srNo: 8,
    name: 'Daily Rolls (Milky)',
    category: 'Waffer Sticks',
    categorySlug: 'waffer-sticks',
    section: 'Waffer Sticks',
    packing: '1X32X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    rate: '72/-',
    image: '/products/waffer-sticks/dairy-roll-milky/daily roll milky.webp'
  },
  {
    id: 'cw-1-mango',
    srNo: 1,
    name: 'Jumbo Fun Waffer (Mango)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X16X40 PCS',
    format: 'Jar / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹5',
    image: '/products/cream-waffer/jumbo-fun-mango/Jumbo Fun Mango Wafer Display.webp'
  },
  {
    id: 'cw-1-chocolate',
    srNo: 1.1,
    name: 'Jumbo Fun Waffer (Chocolate)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X16X40 PCS',
    format: 'Jar / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹5',
    image: '/products/cream-waffer/jumbo-fun-chococream/Mr Sweet Jumbo Fun Wafer Display.webp'
  },
  {
    id: 'cw-1-strawberry',
    srNo: 1.2,
    name: 'Jumbo Fun Waffer (Strawberry)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X16X40 PCS',
    format: 'Jar / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹5',
    image: '/products/cream-waffer/jumbo-fun-strawberry/Strawberry Waffer Stick Jar Showcase.webp'
  },
  {
    id: 'cw-1-orange',
    srNo: 1.3,
    name: 'Jumbo Fun Waffer (Orange)',
    category: 'Cream Waffer',
    categorySlug: 'cream-waffer',
    section: 'Cream Waffer',
    packing: '1X16X40 PCS',
    format: 'Jar / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹5',
    image: '/products/cream-waffer/jumbo-fun-orange/Jumbo Fun Orange Wafer Display.webp'
  },
  {
    id: 'ws-9',
    srNo: 9,
    name: 'Oorly 3 Stick',
    category: 'Waffer Sticks',
    categorySlug: 'waffer-sticks',
    section: 'Waffer Sticks',
    packing: '1X24X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/waffer-sticks/oorly-3-stick/orle3 stick.webp'
  },

  // =========================================================================
  // 3. CONES
  // =========================================================================
  {
    id: 'cn-12',
    srNo: 12,
    name: 'Dairy Cone Box (Small)',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X24X30 PCS',
    format: 'Small Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/cones/dairy-cone-box/My Sweet Choco Cone Delight.webp'
  },
  /* [Pending Image] {
    id: 'cn-13',
    srNo: 13,
    name: 'Dairy Cone Box (Big)',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X12X50 PCS',
    format: 'Big Box / 50 Pcs',
    boxMrp: 250,
    unitMrp: '₹5',
    kcPrice: 190,
    image: ''
  }, */
  {
    id: 'cn-14',
    srNo: 14,
    name: 'Dairy Cone Jar',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X12X60 PCS',
    format: 'Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    kcPrice: 240,
    image: '/products/cones/dairy-cone-jar/dairy cone jar.webp'
  },
  {
    id: 'cn-15',
    srNo: 15,
    name: 'Kick Cone Box (Small)',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X24X30 PCS',
    format: 'Small Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: '/products/cones/kick-cone-box/WhatsApp Image 2026-12-29 at 16.49.53.jpeg'
  },
  /* [Pending Image] {
    id: 'cn-16',
    srNo: 16,
    name: 'Kick Cone Box (Big)',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X12X50 PCS',
    format: 'Big Box / 50 Pcs',
    boxMrp: 250,
    unitMrp: '₹5',
    kcPrice: 190,
    image: ''
  }, */
  {
    id: 'cn-17',
    srNo: 17,
    name: 'Kick Cone Jar',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X12X60 PCS',
    format: 'Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/cones/kick-cone-jar/kick cone jar.webp'
  },
  {
    id: 'cn-18',
    srNo: 18,
    name: 'Romeo Cone Box (Small)',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X24X30 PCS',
    format: 'Small Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/cones/romeo-cone-box/WhatsApp Image 2026-12-29 at 15.27.00.jpeg'
  },
  /* [Pending Image] {
    id: 'cn-19',
    srNo: 19,
    name: 'Romeo Cone Box (Big)',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X12X50 PCS',
    format: 'Big Box / 50 Pcs',
    boxMrp: 250,
    unitMrp: '₹5',
    kcPrice: 190,
    image: ''
  }, */
  {
    id: 'cn-20',
    srNo: 20,
    name: 'Romeo Cone Jar',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X12X60 PCS',
    format: 'Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    kcPrice: 240,
    image: '/products/cones/romeo-cone-jar/romeo cone jar.webp'
  },
  {
    id: 'cn-21',
    srNo: 21,
    name: 'Spidy Cone Jar',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X12X60 PCS',
    format: 'Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    kcPrice: 240,
    image: '/products/cones/spidy-cone-jar/spidy cone jar.webp'
  },
  {
    id: 'cn-22',
    srNo: 22,
    name: 'Spidy Cone Box (Small Box)',
    category: 'Cones',
    categorySlug: 'cones',
    section: 'Cones',
    packing: '1X24X30 PCS',
    format: 'Small Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/cones/spidy-cone-box/spidy cone box.webp'
  },

  // =========================================================================
  // 4. SURPRISE EGGS CATEGORIES
  // =========================================================================
  {
    id: 'se-23',
    srNo: 23,
    name: 'Mr. Joe Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X16X60 PCS',
    format: 'Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    kcPrice: 235,
    image: '/products/surprise-eggs/mr-joe-jar/mr joe jar.webp'
  },
  {
    id: 'se-24',
    srNo: 24,
    name: 'Mr. Joe Box',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X30X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/mr-joe-box/mr joe box.webp'
  },
  {
    id: 'se-25',
    srNo: 25,
    name: 'Krispy Toy Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X16X60 PCS',
    format: 'Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/krispy-toy-jar/krispy toy jar.webp'
  },
  {
    id: 'se-26',
    srNo: 26,
    name: 'Krispy Toy Box',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X24X33 PCS',
    format: 'Box / 33 Pcs',
    boxMrp: 165,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/krispy-toy-box/krispy toy box with added text 33 pec box.webp'
  },
  {
    id: 'se-27',
    srNo: 27,
    name: 'Junior Joe Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X16X60 PCS',
    format: 'Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/junior-joe-jar/junior joe jar.webp'
  },
  /* [Pending Image] {
    id: 'se-28',
    srNo: 28,
    name: 'Super Heroes Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X16X60 PCS',
    format: 'Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    kcPrice: 220,
    image: ''
  }, */
  {
    id: 'se-30',
    srNo: 30,
    name: 'Krispy Toy Small Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X24X33 PCS',
    format: 'Small Jar / 33 Pcs',
    boxMrp: 160,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/krispy-toy-jar/krispy toy jar.webp'
  },
  {
    id: 'se-31',
    srNo: 31,
    name: 'Krispy Toy Big Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X12X60 PCS',
    format: 'Big Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/krispy-toy-big-jar/Krispy Toy Surprise Jar Promo.webp'
  },
  {
    id: 'se-32',
    srNo: 32,
    name: 'Kids Toy 25/- Pcs Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X12X15 PCS',
    format: 'PET Jar / 15 Pcs',
    boxMrp: 375,
    unitMrp: '₹25',
    image: '/products/surprise-eggs/kids-toy-jar/Mr. Sweet Kids Toy Candy Display.webp'
  },
  {
    id: 'se-33',
    srNo: 33,
    name: 'Kids Toy PVC Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X12X15 PCS',
    format: 'PVC Jar / 15 Pcs',
    boxMrp: 375,
    unitMrp: '₹25',
    image: '/products/surprise-eggs/kids-toy-pvc-jar/kids toy pvc jar.webp'
  },
  {
    id: 'se-34',
    srNo: 34,
    name: 'Mr. Joe PVC Jar',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X9X60 PCS',
    format: 'PVC Jar / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/mr-joe-pvc-jar/mr joe pvc jar.webp'
  },
  {
    id: 'se-34b',
    srNo: 34.5,
    name: 'Mr. Joe Plastic Container',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X12X60 PCS',
    format: 'Bucket / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/mr-joe-plastic-container/Mr. Joe Milky Choco Product Scene.webp'
  },
  {
    id: 'se-35',
    srNo: 35,
    name: 'Junior Joe Plastic Container',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X12X60 PCS',
    format: 'Bucket / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/junior-joe-plastic-container/Mr. Sweet Junior Joe Egg Display.webp'
  },
  {
    id: 'se-36',
    srNo: 36,
    name: 'Krispy Toy Plastic Container',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X12X60 PCS',
    format: 'Bucket / 60 Pcs',
    boxMrp: 300,
    unitMrp: '₹5',
    image: '/products/surprise-eggs/krispy-toy-plastic-container/Mr. Sweet Krispy Toy Surprise Tub.webp'
  },
  {
    id: 'se-37',
    srNo: 37,
    name: 'Double Enjoy Jar (Plastic Bucket)',
    category: 'Surprise Eggs',
    categorySlug: 'surprise-eggs',
    section: 'Surprise Eggs',
    packing: '1X12X60 PCS',
    format: 'Bucket / 30 Pcs',
    boxMrp: 450,
    unitMrp: '₹15',
    image: '/products/surprise-eggs/double-enjoy-jar/Mr. Sweet Double Enjoy Display.webp'
  },

  // =========================================================================
  // 5. CHOCOLATE COATED WAFFER
  // =========================================================================
  {
    id: 'cw-38',
    srNo: 38,
    name: 'Snak Break Box',
    category: 'Chocolate Coated Waffers',
    categorySlug: 'chocolate-waffer',
    section: 'Chocolate Coated Waffers',
    packing: '1X24X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/chocolate-waffer/snak-break-box/snak break box.webp'
  },
  {
    id: 'cw-38b',
    srNo: 38.5,
    name: 'Breaking Wafer Box',
    category: 'Molded Wafer',
    categorySlug: 'molded-wafer',
    section: 'Molded Wafer',
    packing: '1X24X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: '/products/chocolate-waffer/breaking-wafer-box/Mr. Sweet BREAKiNG Wafer Showcase.webp'
  },
  {
    id: 'cw-39',
    srNo: 39,
    name: 'Kick Long Size Plastic Container',
    category: 'Chocolate Coated Waffers',
    categorySlug: 'chocolate-waffer',
    section: 'Chocolate Coated Waffers',
    packing: '1X18X40 PCS',
    format: 'Tiffin Container / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹5',
    image: '/products/chocolate-waffer/kick-choco-waffer/Kick Crispy Chocolate Wafer Advertisement.webp'
  },
  {
    id: 'cw-41',
    srNo: 41,
    name: 'Snikar Long Size Plastic Container',
    category: 'Chocolate Coated Waffers',
    categorySlug: 'chocolate-waffer',
    section: 'Chocolate Coated Waffers',
    packing: '1X18X40 PCS',
    format: 'Tiffin Container / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹5',
    image: '/products/chocolate-waffer/snikar-waffer/SNIKAR Chocolate Wafer Delight.webp'
  },
  {
    id: 'cw-42',
    srNo: 42,
    name: 'Snackley Long Size Plastic Container',
    category: 'Chocolate Coated Waffers',
    categorySlug: 'chocolate-waffer',
    section: 'Chocolate Coated Waffers',
    packing: '1X18X40 PCS',
    format: 'Tiffin Container / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹5',
    image: '/products/chocolate-waffer/snackley-waffer/Snackley Chocolate Wafer Splash.webp'
  },
  {
    id: 'cw-43',
    srNo: 43,
    name: 'Too Much Long Size Plastic Container',
    category: 'Chocolate Coated Waffers',
    categorySlug: 'chocolate-waffer',
    section: 'Chocolate Coated Waffers',
    packing: '1X18X40 PCS',
    format: 'Tiffin Container / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹10',
    image: '/products/chocolate-waffer/toomuch-choco-waffer/Mr. Sweet Chocolatey Wafer Showcase.webp'
  },

  // =========================================================================
  // 6. CARAMEL COATED WAFFERS
  // =========================================================================
  {
    id: 'cw-40',
    srNo: 40,
    name: 'Oorley Long Size Plastic Container',
    category: 'Caramel + Chocolate Coated Waffers',
    categorySlug: 'caramel-waffers',
    section: 'Caramel + Chocolate Coated Waffers',
    packing: '1X18X40 PCS',
    format: 'Tiffin Container / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹10',
    image: '/products/caramel-waffers/orley-creamy-milky/Orléy Milky Wafer Splash Ad.webp'
  },
  {
    id: 'ccw-44',
    srNo: 44,
    name: 'Nuty Max 10/-',
    category: 'Caramel + Chocolate Coated Waffers',
    categorySlug: 'caramel-waffers',
    section: 'Caramel + Chocolate Coated Waffers',
    packing: '1X18X24 PCS',
    format: 'Box / 24 Pcs',
    boxMrp: 240,
    unitMrp: '₹10',
    kcPrice: 190,
    image: '/products/caramel-waffers/nuty-max-10/nuty max 10.webp'
  },
  {
    id: 'ccw-45',
    srNo: 45,
    name: 'Nuty Max 5/- Box',
    category: 'Caramel + Chocolate Coated Waffers',
    categorySlug: 'caramel-waffers',
    section: 'Caramel + Chocolate Coated Waffers',
    packing: '1X24X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/caramel-waffers/nuty-max-5-box/nuty max.webp'
  },
  {
    id: 'ccw-46',
    srNo: 46,
    name: 'Brawo 5/- Box',
    category: 'Caramel + Chocolate Coated Waffers',
    categorySlug: 'caramel-waffers',
    section: 'Caramel + Chocolate Coated Waffers',
    packing: '1X24X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/caramel-waffers/brawo-5-box/brawo box 5.webp'
  },
  {
    id: 'ccw-47',
    srNo: 47,
    name: 'Nuty Max Plastic Container',
    category: 'Caramel + Chocolate Coated Waffers',
    categorySlug: 'caramel-waffers',
    section: 'Caramel + Chocolate Coated Waffers',
    packing: '1X24X30 PCS',
    format: 'Tiffin Container / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: '/products/caramel-waffers/nuty-max-plastic-container/nuty max plastic container.webp'
  },
  {
    id: 'ccw-48',
    srNo: 48,
    name: 'Brawo Plastic Container',
    category: 'Caramel + Chocolate Coated Waffers',
    categorySlug: 'caramel-waffers',
    section: 'Caramel + Chocolate Coated Waffers',
    packing: '1X24X30 PCS',
    format: 'Tiffin Container / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: '/products/caramel-waffers/brawo-plastic-container/brawo plastic container.webp'
  },

  // =========================================================================
  // 7. CHEWING GUM
  // =========================================================================
  {
    id: 'cg-49',
    srNo: 49,
    name: 'Chewing Gum 10 Pcs Blister Pack',
    category: 'Chewing Gum',
    categorySlug: 'chewing-gum',
    section: 'Chewing Gum',
    packing: '1X60X72 PCS',
    format: 'Blister Petta / 72 Pcs',
    boxMrp: 70,
    unitMrp: '₹1',
    image: '/products/chewing-gum/chewing-gum-10-pcs/chewingum 10.webp'
  },
  {
    id: 'cg-50',
    srNo: 50,
    name: 'Chewing Gum 25 Pcs Blister Pack',
    category: 'Chewing Gum',
    categorySlug: 'chewing-gum',
    section: 'Chewing Gum',
    packing: '1X60X72 PCS',
    format: 'Blister Petta / 72 Pcs',
    boxMrp: 70,
    unitMrp: '₹1',
    image: '/products/chewing-gum/chewing-gum-25-pcs/chewingum 25 pec blister pack.webp'
  },
  {
    id: 'cg-51',
    srNo: 51,
    name: 'Extra Cool Chewing Gum',
    category: 'Chewing Gum',
    categorySlug: 'chewing-gum',
    section: 'Chewing Gum',
    packing: '1X18X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 115,
    image: '/products/chewing-gum/extra-cool-chewing-gum/extra cool chewing gum.webp'
  },

  // =========================================================================
  // 8. CANDIES / TOFFEE
  // =========================================================================
  {
    id: 'ct-52',
    srNo: 52,
    name: 'Gold Coin Jar',
    category: 'Candies / Toffee',
    categorySlug: 'candies-toffee',
    section: 'Candies / Toffee',
    packing: '1X40X150 PCS',
    format: 'Jar / 150 Pcs',
    boxMrp: 150,
    unitMrp: '₹1',
    image: '/products/candies-toffee/gold-coin-jar/gold coin jar.webp'
  },
  {
    id: 'ct-53',
    srNo: 53,
    name: 'Gold Coin Handbag Plastic Container',
    category: 'Candies / Toffee',
    categorySlug: 'candies-toffee',
    section: 'Candies / Toffee',
    packing: '1X48X150 PCS',
    format: 'Handbag Tiffin / 150 Pcs',
    boxMrp: 150,
    unitMrp: '₹1',
    image: '/products/candies-toffee/gold-coin-handbag-container/gold coin handbag plastic container.webp'
  },
  {
    id: 'ct-54',
    srNo: 54,
    name: 'Star Candy Blister Pack',
    category: 'Candies / Toffee',
    categorySlug: 'candies-toffee',
    section: 'Candies / Toffee',
    packing: '1X60X57 PCS',
    format: 'Blister Petta / 57 Pcs',
    boxMrp: 60,
    unitMrp: '₹1',
    image: '/products/candies-toffee/star-candy-blister-pack/candy 25.webp'
  },
  {
    id: 'ct-55',
    srNo: 55,
    name: 'Gems 21 Shots Blister Pack',
    category: 'Candies / Toffee',
    categorySlug: 'candies-toffee',
    section: 'Candies / Toffee',
    packing: '1X48X70 PCS',
    format: 'Petta / 70 Pcs',
    boxMrp: 70,
    unitMrp: '₹1',
    image: '/products/candies-toffee/gems-21-shots-blister-pack/gems 21 shades shots blister pack.webp'
  },

  // =========================================================================
  // 9. JELLIES
  // =========================================================================
  {
    id: 'jl-56',
    srNo: 56,
    name: 'Mr. Sour Belt (Sour Jelly Candy)',
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    rate: '72/-',
    image: '/products/jellies/mr-sour-belt/mr sour belt.webp',
    description: 'Tangy rainbow sugar-dusted sour belts. High-margin impulse confectionery.'
  },
  {
    id: 'jl-57',
    srNo: 57,
    name: 'New Crazy Lip (Tube Liquid Jelly)',
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/jellies/new-crazy-lip/new crazy lip.webp'
  },
  /* [Pending Image] {
    id: 'jl-58',
    srNo: 58,
    name: 'Dippers Gummy',
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X30 PCS',
    format: 'Jar / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    image: ''
  }, */
  {
    id: 'jl-59',
    srNo: 59,
    name: 'Fun Pops Jelly Pop (Teddy)',
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X30 PCS',
    format: 'Box / 30 Pcs',
    boxMrp: 150,
    unitMrp: '₹5',
    kcPrice: 120,
    image: '/products/jellies/fun-pops-jelly-pop/fun pops.webp'
  },
  {
    id: 'jl-60',
    srNo: 60,
    name: 'Ice Cream Jelly Pop',
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X24 PCS',
    format: 'Box / 24 Pcs',
    boxMrp: 120,
    unitMrp: '₹5',
    kcPrice: 95,
    packingOptions: [
      { label: '24 Pcs', packing: '1X24X24 PCS', format: 'Box / 24 Pcs', boxMrp: 120, kcPrice: 95 },
      { label: '30 Pcs', packing: '1X24X30 PCS', format: 'Box / 30 Pcs', boxMrp: 150, kcPrice: 120 }
    ],
    image: '/products/jellies/ice-cream-jelly-pop/ice cream jelly pop.webp'
  },
  {
    id: 'jl-61',
    srNo: 61,
    name: 'Hunny Bunny Jelly Pop',
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X24 PCS',
    format: 'Box / 24 Pcs',
    boxMrp: 120,
    unitMrp: '₹5',
    kcPrice: 95,
    packingOptions: [
      { label: '24 Pcs', packing: '1X24X24 PCS', format: 'Box / 24 Pcs', boxMrp: 120, kcPrice: 95 },
      { label: '30 Pcs', packing: '1X24X30 PCS', format: 'Box / 30 Pcs', boxMrp: 150, kcPrice: 120 }
    ],
    image: '/products/jellies/hunny-bunny-jelly-pop/hunny bunny jelly pop.webp'
  },
  {
    id: 'jl-62',
    srNo: 62,
    name: 'Cartoon Jelly Pop',
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X24 PCS',
    format: 'Box / 24 Pcs',
    boxMrp: 120,
    unitMrp: '₹5',
    kcPrice: 95,
    packingOptions: [
      { label: '24 Pcs', packing: '1X24X24 PCS', format: 'Box / 24 Pcs', boxMrp: 120, kcPrice: 95 },
      { label: '30 Pcs', packing: '1X24X30 PCS', format: 'Box / 30 Pcs', boxMrp: 150, kcPrice: 120 }
    ],
    image: '/products/jellies/cartoon-jelly-pop/cartoon jelly pop.webp'
  },
  {
    id: 'jl-63',
    srNo: 63,
    name: "Micky Pop Jelly Pop's",
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X24 PCS',
    format: 'Box / 24 Pcs',
    boxMrp: 120,
    unitMrp: '₹5',
    kcPrice: 95,
    packingOptions: [
      { label: '24 Pcs', packing: '1X24X24 PCS', format: 'Box / 24 Pcs', boxMrp: 120, kcPrice: 95 },
      { label: '30 Pcs', packing: '1X24X30 PCS', format: 'Box / 30 Pcs', boxMrp: 150, kcPrice: 120 }
    ],
    image: '/products/jellies/micky-pop-jelly-pop/micky pops.webp'
  },
  {
    id: 'jl-64',
    srNo: 64,
    name: 'Mr. Morning (Flavoured Jelly)',
    category: 'Jellies',
    categorySlug: 'jellies',
    section: 'Jellies',
    packing: '1X24X40 PCS',
    format: 'Box / 40 Pcs',
    boxMrp: 200,
    unitMrp: '₹5',
    image: '/products/jellies/mr-morning/WhatsApp Image 2026-12-26 at 15.22.48.jpeg',
    description: 'Assorted fruit-flavoured jelly in fun toothbrush & paste packs.'
  }
];

export const iconicProducts = showcaseProducts;
export const hauteProducts = showcaseProducts;
export const homeFeaturedProducts = showcaseProducts.filter((p) => Boolean(p.image));
