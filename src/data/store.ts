import type { CartItem, CategoryItem, Product, SocialPost } from '../types';

export const STORE_INFO = {
  name: 'Lord Shiv Collection',
  shortName: 'Lord Shiv',
  tagline: 'Sabse Saste Fashion Deals — Men, Women & Kids',
  phone: '9649055361',
  phoneIntl: '919649055361',
  address: 'RZD-79, Mahaveer Vihar, Dwarka Sector 1, New Delhi - 110045',
  shortAddress: 'RZD-79, Mahaveer Vihar, Dwarka Sec-1, Delhi',
  hours: 'Open 9 AM – 10 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=RZD-79+Mahaveer+Vihar+Dwarka+Sector+1+New+Delhi+110045',
  youtubeUrl: 'https://www.youtube.com/@lordshivcollection515',
  instagramUrl: 'https://www.instagram.com/lord_shiv_collection_/',
  facebookUrl: 'https://www.facebook.com/share/1cokv819Zb/',
  liveSlots: [
    { h: 10, m: 30, label: '10:30 AM' },
    { h: 15, m: 0, label: '3:00 PM SPECIAL' },
    { h: 18, m: 0, label: '6:00 PM' },
  ],
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.phoneIntl}?text=${encodeURIComponent(message)}`;
}

export const STORE_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCgE50Woy4lAe6tNlLyW6BytUCnf2z5yeXqxo0BlL3_-RtRE9ZPxFsFkkGRCJIcobl0DcIu4sU4T27iievy8ye7AxCkqFDiCb4spGcyvnvay3xzJpwfcOCU1jBh9N3rKYvhIMqfAWwf7Rl4NtmT6RW7v6hlXRs1jlMmE5DPyb6a27hb9eb-sZTlYQOJE-8_PxFfJ7bFyZGdzC6kfQcnYEMXc5siqOA95ErFp8kLYA',
  heroEditorial:
    'https://lh3.googleusercontent.com/aida/ALJJyrC2XMM5-Fd6zSCzP8KFXQvduqYKlZ9pSvLAzhm9Xa44WhduJWCcSvyMBhf_us-enAhedLxL87aCXdoe6W0kfA_EYJLYG-ONQWeq7QidcDAhu5lZkQNmlMH6m1tVpdo785C3H4N-ZL214EbMj6b57v21P1lRoknGrnU-TAmo8YpVll0gDGoZvloflGbqbf7vcv_20wTpBxF4iBQIjhBJgZ0zhfo7iaKTpGBRhn9_GgwfB7gk7N3KeE7avw',
  catWomen:
    'https://lh3.googleusercontent.com/aida/ALJJyrBL-xmQRn21fnylUYJTNCxOi0c4f33tezV5NtV9RgyFBFdNUf7W_5pwkFZt-mkCivDbhqQIIHOgTGq9SHl3DQp5W4hSElqNpiQc9U0FxQaRHe0ytwqCvhZ3JmhGUHksF4Mj3vPyjj1d_N6e2SIcO4t_mp4fOtWzgaL9l0WhOz8iIwygxGr2aEVbDC_9g_SKNmbgEw1-MZZwIwqBX9woc1IF4DLMowdhtkJKSOAKzoYlHOsWHA',
  catMen:
    'https://lh3.googleusercontent.com/aida/ALJJyrA2fUovMWrgASl03HCqK01NLE1VvzB9Cbc7E4E0JrAqO3th_EnTMS2-YZU-dkv9FMrL5LqVaQbfathxjDAcoKAOwpsJAnpC-APT0Pq8XzAe2Ah0mKPsvUeIIqrR3d2G9ilXg97kjRrgfvWVwNdbDQOUbnaSKEyEuYdMmMtMo2H91jNNb6QhI7mq6q17C630ynpU95_qr4et8vXLp7DTTDbDlM25A9YfSkQMknxiKsznoOk',
  catKids:
    'https://lh3.googleusercontent.com/aida/ALJJyrB5p5Ucoyoug787K9qC8gsq3iHDNiDGhQ4VS_ZMXpEDjO8GJXg4kcHviKFDaxtTwaG0OK0UC11syErtFqR_4hbQ0yzEGGklvD7WEaCO_dtoaXSTUkckYzSMNvJVfrCB_eVrl5yAnDzOB-L9hiNEgJj79qNUcKpEu7ZDdhusDfw1JRcFZStNMJS4TOnRCaNXDGyVhUiC01JzTzXi2oPVumNEYEUoSNJ0q_rsCCiuSkwHLBUv',
  catWinter:
    'https://lh3.googleusercontent.com/aida/ALJJyrCduNftzl07c0G5lE6VEVvApnGn5iwMDkzSgWiJkx0umxbo59WMThiTb8owdcNcZEFbC-ZuIe8CWldY_Hb29a0oXMaR-Nm5V0t1hdOyHVLiB3STyme52n-bz73-mmhh7NcEWmAWqmTetwwN4kSqcYsa1eIvdc9xduzv-FK_2dGzh9wufdm7ttUSWphq_Xyz8Pc4koTm73CdfFahryNWJFgc45TJM5fUvsIAAhSgIpvqImyxjEk',
  catParty:
    'https://lh3.googleusercontent.com/aida/ALJJyrBf4M7okjZlioiH2sAljYmLkIJ1jNp1uzwUfarFKhOqOPyUxWIJoKDBddgjbAQ5Bn89LhKjwvmd7yScCsakKNOUpSNBgEPaK_rKhHGJ-WQvfrZEXgVpvNikZS3b8fcYcu-5FZNxziTq-ZVhQ4bLSM1UfBiHUkQMRX_reaw_-s699GTE7LWarfeGjhbxF_ZyvMspyrf-U2G1OZ_6RRnxgYJ26xXpl75zX0R-yhsxty5mDR5Lzw',
  catDeals:
    'https://lh3.googleusercontent.com/aida/ALJJyrBwy2p0nN6yknl2RlJNokfkht2BqXh6KOqPqqrj0pfhz4qHYLKz4s5T9SeU8iS08V1gsyJygpVdWGGbkk7B813toOyeVh4aTMJ8Ip3btT5FeyJ4SaRXE4NaZ4e1wHZTjPP4mYZEhgMKOaK01WuMR968SA7PID0CrgVhuUBy7nZbTVx6hI7dBULsTzqrDcpvSgTMeLUjj0COVakJrKMn_AWlBG8Fb7_0n1uKs5yP0sLmmY-dMg',
  prodSuitMustard:
    'https://lh3.googleusercontent.com/aida/ALJJyrC5vSdVLzQsfyNQgylWc0Esu2hhwP2kYZK8TRdN4UIJo-KdmsfW919bGLYhlhHNiEmxIjK-UPJ-2TuA3GWL3pB7jggw_Z51eu8H2zwD4B_5c3XQmUIGaLCMgRF-7jMU3bxOELWGMN47HRbfVeXkf3fxtVzRySyYBi_fjsJzltE5y084pc5jbkypCo4qQsGO1pA8mk5IXNXFN6U4g5l3duMJSwGl5SAwDmI_OYxakhJpomfNq_Hqzpa_AkRE0w',
  prodPakistaniTeal:
    'https://lh3.googleusercontent.com/aida/ALJJyrBZz952QkbRhXnL6c0bUs4lDe5LePIwqn_otGwUEjEUdQG3r3DVKB7Wz9TG1uUNDMwDHP18E3MI_9WAQiTiXaQXjA8938B424hXLcY7w7CeH857_cgBWXbIVdKuvqKr-I6h5ixTuV7gDtBzy-OIrozWsF5cu-crgexq-xfHOA9AUfVg87cm_aK0I6hkB-xklm_l-9Q4Td0aqq5361SE_OXludFt3V75SaabsbxiFLUZIBZp2f8DFy_exPCejLlE',
  prodCoatPant:
    'https://lh3.googleusercontent.com/aida/ALJJyrBpFw3dSDXjwrWFRw3qx_3D1hHFlqvnMwIh6dDTZ2JL1QrpltdKV_2AbmgEX3I88RG89zhRDWu2hTJ3WpAvDdqCGsHZhu4ucDs_rtfinSgKd8P0BVx6AkFO0bUT1Y0dD5xt3fwlMPN1eSGy0PDGlbJTt_vQNnouXhUfPYeP4-4urxNsxwb12dh2ojAyVTjZsqJ9rnXAlQfm2d5iOhKsHxuGg644j4c-HXifqS2VJLwX63Wpy15UZZre',
  prodGirlsGown:
    'https://lh3.googleusercontent.com/aida/ALJJyrBxupWO4AxerbpnK1XXa5DCVbRBG-6v1Prjmk3d_eK8tQpDRDNvOmHMPFtndugjHN0frJTP7d_ouV8uCYKH2kRFTcOa2wZJHRXbi8LaMC2ry_swkFTP6blmE48DyluvyBs1k_EW8Pv2PZPDEuEb0XliWqTiJTipT4cZNy_ab7EMqrnjs7VG40OS965A6dCnf5-ynEfQ87qQhETV0pSF3fwkIcfuxivSnvYBTmW66Foew0Jm5Z5uhoByxg',
  prodKashmiriWine:
    'https://lh3.googleusercontent.com/aida/ALJJyrBM7Qg7SYe7taq8eCtKWUq9CP6raebxFUP2frGy2srrbE8jklA0ewrLygpMaf0h1GGYh0Su4YLHevQRfe1ZDTtPFHOvLB-foAYqWYPObPWirBzgUJPLkROMFzHim9gIKTZxpVqdKeuCKixIEjzduCx2YarEyKycDgnFcdWkGyKkAGvvYt1zKbE1RGHLOMFWAqSmFmvgyzr2xbExC3gOvOR1mTtoIjSIXJ-ilC7GsXQTgytz5-YOBDIO2SyhIuM',
  prodMensTshirt:
    'https://lh3.googleusercontent.com/aida/ALJJyrBzbBGCeSaPgA6ND75eYrJcWXJxTVuH9mADrNXD4JU73KB4kU0II8atRyx9svIPzNKHhjMCIot5k807vONvexlRGG2XE4rSB8mcDKWVLQFXbMkIo3DmsLLS0PZbCuEXNH67rY3dK81eBJere6izxnR95Fd8MaSp_bTfHHgLQdDqFnhxgvvhxT0d_qxsCbEJyqJ_t-FHj80wnFLyQ-ucxfNqb5mr9RkiZpGKHj11eJZ3QVU_TUyg9yEvvxzT',
  socialYtLive:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-5RWhd_-av_7u2RPzEy3wn13kWfG9myRzdM0moj-Sq5-ZysyLrfsA8MMyVTV5X-KQmWByDy4lMELr0Prq5kAQ7kmUD7ckt6sSFUlClRPP6jM322qFU0nrEC3QDc1orJG9YWqQRnDMunFwMAaItGx6Skgfm8DbAHm8UaAf_aWyW0AceKUk4VPhlQ8zE8Li7-d5nyxUYrVdShLTMNEyXSNiaNpj-E15C96KJKNnIlykkH8BqcfhFos9kw',
  socialIgSuits:
    'https://lh3.googleusercontent.com/aida/ALJJyrBQ46Z4bZiyDMV_YSWgHCgdMmUcbA48G-l1k4aFyKa_a8B-IhO9UTH0jmmHRSsAMNKBQrKRhoJPjDaUuIkC632pLMlb2-nNmkLXb3chKGRvrYFTe_fxXgmb4hrTTRmpR0g5ff5T3y6AWzMlws28z8_nMo2M0h70KjbryUU4X_3OX_B95HYyLSS4kRSwFgLs2tAvPuCW-uRVOlVnbxa9jXjaQAzwmJDGtLCahK2XjhEO9ia6wB1-KSbByA',
  socialIgDispatch:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLe20Xpms3S0d-ZRnXbvDsR6zLTh1wdJJaXROlYLgSy6Pm8LtiSF19Qs6rHDNOJULODd3E-4m044US1IXKaBOPQ2Ne2Rg2rybLufWx4MLXcaddQgSOY3H6l-_De6KfbQS_BPjVXROQPEunrdS9jUt6VdcOi2J-YNtCqh-kDRUc9WszkwLtQKCJu9TBCWEqNOm-lDLi62p3UreXhmQ3_uqMmQlaDuY88I0by1xDZb1I1fM-GaupfTSgwaTrKPc',
  socialYtCoatPant:
    'https://lh3.googleusercontent.com/aida/ALJJyrCs2VZ_06TW6F8kwQIFlhsLqtzcInhufcMEsesBNCy6LtDP6Nje8WMU3lrmxePf_nqHvD16sdbngOXusW8lfIU3wmt83mbT9cAsCbhX7V7XvZ5B1Hx4oYPQNs6-tqvy2zvA6Mv5F0PAZo-aK4NnvLTIZy70OMM9o9dptV6GQSIfMvUvUijngReqwXdD_HscTx58A3b4-S-FfoTg7xmLQJtokFcwTlf4UwlFpdSbGnlejeiztLSQNIB47ZS3asKR',
  socialFbKids:
    'https://lh3.googleusercontent.com/aida/ALJJyrBig-DkqzaDTdFKTsr_L0RZgQvifead3NbFifad9mRk2Oid63GCWKiqNZ78c1d6a-GzUw2NFWEYe64kBwtAzqU1WOEp3BA78KR07v9ZKY-eArBvft453G8YrMj-jgEupdN-RyzvSKYxx7hn71Jpbul5461RVK_ZVkfM6zqilR42ukeOLrCFrhHVSXRiaJQ5a_OTrXllhCPOUl3F6EslLCmYpiaU95MNbeknD4UC_bh6xTcbsJoFdcuK7Q',
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'women',
    label: 'Women',
    priceFrom: 'From ₹349',
    image: STORE_IMAGES.catWomen,
  },
  {
    id: 'men',
    label: 'Men',
    priceFrom: 'From ₹99',
    image: STORE_IMAGES.catMen,
  },
  {
    id: 'kids',
    label: 'Kids',
    priceFrom: 'From ₹485',
    image: STORE_IMAGES.catKids,
  },
  {
    id: 'winter',
    label: 'Winter Wear',
    priceFrom: 'From ₹549',
    image: STORE_IMAGES.catWinter,
  },
  {
    id: 'party',
    label: 'Party Wear',
    priceFrom: 'From ₹849',
    image: STORE_IMAGES.catParty,
  },
  {
    id: 'under-999',
    label: 'Under ₹999',
    priceFrom: 'From ₹99',
    image: STORE_IMAGES.catDeals,
    hot: true,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'suit-mustard',
    name: 'Embroidered Ladies Suit Set with Dupatta',
    shortName: 'Mustard Embroidered Suit Set',
    price: 649,
    mrp: 850,
    badge: '-24% OFF',
    categories: ['women', 'party', 'under-999'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: STORE_IMAGES.prodSuitMustard,
    description:
      'Festive mustard cotton-blend stitched kurta set with fine thread embroidery, matching salwar bottom, and lightweight dupatta.',
    fabric: 'Cotton Silk Blend',
    featured: true,
  },
  {
    id: 'pakistani-teal',
    name: 'Pakistani Designer Party Wear Suit',
    shortName: 'Pakistani Designer Suit',
    price: 849,
    mrp: 1199,
    badge: '-29% OFF',
    categories: ['women', 'party', 'under-999'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: STORE_IMAGES.prodPakistaniTeal,
    description:
      'Teal Pakistani-style straight suit featuring delicate lace detailing, embroidered neckline, and scalloped party dupatta.',
    fabric: 'Georgette with Lining',
    featured: true,
  },
  {
    id: 'coat-pant',
    name: "Men's Formal & Party Coat Pant 2-Piece",
    shortName: "Men's Coat Pant 2-Piece",
    price: 1499,
    mrp: 4599,
    badge: '-67% OFF',
    categories: ['men', 'party'],
    sizes: ['38', '40', '42', '44'],
    image: STORE_IMAGES.prodCoatPant,
    description:
      'Tailored slim-fit 2-piece blazer and trouser set crafted for weddings, receptions, and formal office occasions.',
    fabric: 'Premium Poly-Viscose Suiting',
    featured: true,
  },
  {
    id: 'girls-gown',
    name: 'Girls Princess Party Wear Gown',
    shortName: 'Girls Princess Gown',
    price: 799,
    mrp: 1199,
    badge: '-33% OFF',
    categories: ['kids', 'party', 'under-999'],
    sizes: ['22', '24', '26', '28', '30'],
    image: STORE_IMAGES.prodGirlsGown,
    description:
      'Soft-lined layered net birthday and wedding gown for girls with satin bow waist and gentle flare.',
    fabric: 'Net with Soft Cotton Lining',
    featured: true,
  },
  {
    id: 'kashmiri-wine',
    name: 'Kashmiri Warm Winter Woollen Suit',
    shortName: 'Kashmiri Winter Suit',
    price: 1099,
    mrp: 1499,
    badge: '-27% OFF',
    categories: ['women', 'winter', 'party'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: STORE_IMAGES.prodKashmiriWine,
    description:
      'Cozy wine-shaded Kashmiri woven winter suit with traditional zari-style border and warm shawl-cut stole.',
    fabric: 'Heavy Spun Wool Blend',
    featured: true,
  },
  {
    id: 'mens-tshirt',
    name: "Men's Everyday Cotton T-Shirt",
    shortName: "Men's Everyday Cotton T-Shirt",
    price: 99,
    mrp: 249,
    badge: 'LOOT ₹99',
    categories: ['men', 'under-499', 'under-999'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: STORE_IMAGES.prodMensTshirt,
    description:
      'Breathable everyday round-neck cotton T-shirt directly at Delhi wholesale rate. Easy wash and soft feel.',
    fabric: '100% Cotton Bio-Wash',
    featured: true,
  },
  {
    id: 'daily-kurti',
    name: 'Printed Daily Wear Cotton Kurti',
    shortName: 'Daily Cotton Kurti',
    price: 349,
    mrp: 599,
    badge: '-42% OFF',
    categories: ['women', 'under-499', 'under-999'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: STORE_IMAGES.catWomen,
    description:
      'Lightweight straight-cut daily wear kurti suited for office, college, and home comfort with colorfast print.',
    fabric: 'Pure Cambric Cotton',
    featured: false,
  },
  {
    id: 'kids-winter-set',
    name: 'Kids Warm Party & Winter Set',
    shortName: 'Kids Winter Set',
    price: 485,
    mrp: 899,
    badge: '-46% OFF',
    categories: ['kids', 'winter', 'under-499', 'under-999'],
    sizes: ['22', '24', '26', '28'],
    image: STORE_IMAGES.catKids,
    description:
      'Soft fleece-lined kids top and bottom set in bright cheerful hues for winter outings and family gatherings.',
    fabric: 'Brushed Cotton Fleece',
    featured: false,
  },
  {
    id: 'winter-hoodie-jacket',
    name: 'Unisex Fleece Hoodie & Winter Layer',
    shortName: 'Fleece Winter Hoodie',
    price: 549,
    mrp: 1199,
    badge: '-54% OFF',
    categories: ['men', 'women', 'winter', 'under-999'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: STORE_IMAGES.catWinter,
    description:
      'Warm heavyweight winter hoodie with drawstring hood, ribbed cuffs, and deep kangaroo pocket.',
    fabric: '320 GSM Cotton Fleece',
    featured: false,
  },
  {
    id: 'festive-anarkali',
    name: 'Festive Wedding Anarkali Suit Set',
    shortName: 'Festive Anarkali Set',
    price: 949,
    mrp: 1799,
    badge: '-47% OFF',
    categories: ['women', 'party', 'under-999'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: STORE_IMAGES.catParty,
    description:
      'Flared festive Anarkali suit with rich metallic print trim and contrast sheer dupatta.',
    fabric: 'Rayon Blend Festive Weave',
    featured: false,
  },
  {
    id: 'mens-casual-combo',
    name: "Men's Casual Shirt & Tee Value Pack",
    shortName: "Men's Casual Value Pack",
    price: 449,
    mrp: 999,
    badge: '-55% OFF',
    categories: ['men', 'under-499', 'under-999'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: STORE_IMAGES.catMen,
    description:
      'Everyday smart-casual menswear pick straight from our Dwarka Sector 1 wholesale rack.',
    fabric: 'Cotton Twill & Jersey',
    featured: false,
  },
  {
    id: 'budget-haul-box',
    name: 'Under ₹999 Live Sale Combo Deal',
    shortName: 'Live Sale Combo Deal',
    price: 899,
    mrp: 1999,
    badge: 'LIVE DEAL',
    categories: ['women', 'winter', 'under-999'],
    sizes: ['M', 'L', 'XL'],
    image: STORE_IMAGES.catDeals,
    description:
      'Limited wholesale live-sale pick bundling trending seasonal tops with free All-India delivery.',
    fabric: 'Assorted Cotton Blend',
    featured: false,
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'yt-live-haul',
    platform: 'youtube',
    platformLabel: 'YouTube Live',
    badgeText: 'YouTube',
    title: "Today's Live Store Haul — Ladies Suits & Kurtis",
    offer: 'LIVE DAILY 10:30 AM • SUITS FROM ₹499',
    offerTone: 'red',
    image: STORE_IMAGES.socialYtLive,
    alt: 'Shopkeeper holding folded embroidered ladies suits inside Dwarka store',
    featured: true,
  },
  {
    id: 'ig-suits-reel',
    platform: 'instagram',
    platformLabel: 'Instagram Reel',
    badgeText: 'Instagram',
    title: 'Embroidered Suit Sets — Counter Reel',
    offer: '₹850 WALA JUST ₹649',
    offerTone: 'red',
    image: STORE_IMAGES.socialIgSuits,
    alt: 'Bright folded embroidered suit sets on shop counter',
  },
  {
    id: 'ig-dispatch',
    platform: 'instagram',
    platformLabel: 'Instagram Reel',
    badgeText: 'Instagram',
    title: "Today's All-India Dispatch Parcels",
    offer: 'DAILY PARCEL DISPATCH • DWARKA SEC-1',
    offerTone: 'green',
    image: STORE_IMAGES.socialIgDispatch,
    alt: 'Packed and taped shipping parcels stacked on store counter',
  },
  {
    id: 'yt-coat-pant',
    platform: 'youtube',
    platformLabel: 'YouTube Short',
    badgeText: 'YouTube',
    title: "Men's Coat Pant & Winter Rack",
    offer: 'COAT PANT ₹1,499 (MRP ₹4,599)',
    offerTone: 'amber',
    image: STORE_IMAGES.socialYtCoatPant,
    alt: "Inside-shop rack display of men's coat-pant sets and winter jackets",
  },
  {
    id: 'fb-kids-gowns',
    platform: 'facebook',
    platformLabel: 'Facebook Update',
    badgeText: 'Facebook',
    title: 'Kids Party Gowns & Winter Sets',
    offer: 'KIDS WEAR FROM ₹485',
    offerTone: 'amber',
    image: STORE_IMAGES.socialFbKids,
    alt: 'Colorful kids party wear gowns and winter sets on store racks',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    productId: 'suit-mustard',
    name: 'Mustard Embroidered Suit Set',
    price: 649,
    size: 'L',
    image: STORE_IMAGES.prodSuitMustard,
    qty: 1,
  },
  {
    productId: 'mens-tshirt',
    name: "Men's Everyday Cotton T-Shirt",
    price: 99,
    size: 'XL',
    image: STORE_IMAGES.prodMensTshirt,
    qty: 1,
  },
];
