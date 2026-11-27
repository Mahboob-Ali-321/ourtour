export type AppRoute =
  | { page: 'home'; section?: string }
  | { page: 'packages'; initialCategory?: PackageCategory; initialDuration?: DurationFilter }
  | { page: 'destination'; slug: string };

export type PackageCategory =
  | 'all'
  | 'family'
  | 'honeymoon'
  | 'adventure'
  | 'group'
  | 'luxury'
  | 'budget';

export type DurationFilter = 'all' | 'short' | 'medium' | 'long';
export type BudgetFilter = 'all' | 'under20' | 'mid' | 'above35';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

export const IMAGES = {
  heroKanchenjunga:
    'https://lh3.googleusercontent.com/aida/ALJJyrDGCyXQUWks9APBgHLy_fxLWgODkbqsTO0X15dHi-1aTqdR7Om-7Ar8x93Hf4tGng8CCjVx7GBSjaR53h0CY-MTZ9fKFLG1M7uElp1cdhhm9KC7nwOeJQVw0acdGOkXaJ4VeLPz7TvjJnF34cUKNh8Ag2uFjZujovbSsgmlpehv6bFghMZ-7D4OWW3iP5pTcnD7e7sUioW8mqXca6O6t5LGDA59z3YjYz4FXaVdyGMajRJdthcH4lgXF0r48dfkTXQkCT4G',
  destGangtok:
    'https://lh3.googleusercontent.com/aida/ALJJyrAUBbGWI7ANxtTLMGBhHs7PnBMD7MHzznKXXHCNgV9MIz8-4oJuapJeFCTcj5WPvXX884Jc0GvJ8UaJ6zNrUQ0Te0jfe3YM6AKOfFPd4uUrtkEZD-9Uc0FUtTix7Mz5Uf1i7HXBuUcIJ9HeDB21Ez6_-YsTcprXtv2r7LkKkdxfccsx4lHGyK67hhrKBXeAf239ggbsaI133nPuMUKVUYy2kjCSXs8_ekYgX98PArx4-a-YiUb8fw',
  destPelling:
    'https://lh3.googleusercontent.com/aida/ALJJyrADpjdzbSdCWLSlXTw64OpX279wTI2GhoxfXxdKOy3vg3xhj5HhW_OV8MLakItBallX5kxc3XKN_QNG81zeRB-DmpnuPeumd5c60Cy3NCShskopI83C7GKDBuYVjr-lz8E2fJlgcRt8GRP7RPrhQ-WR4jA6TwsTOnEWcJ-AJfXNINQmkyMYQkiU_9jLVQ8S_yBb4BDQpYq1IBsuD7KppDSOi0bGh08ICUH7qsj8UISZevJV2L7i',
  destLachungYumthang:
    'https://lh3.googleusercontent.com/aida/ALJJyrAzhYDdn-P1xslt_B4y-LvWJQUfTOnRHuFO6GGTSGe__rWQH7fBZhOXSIGJuzCNFTH0UZv03od4qO7ImqsAggxCshYLyKDAM_zAWgOSU78QLxn8lWO0cTkan8EIBQVcxXMO2YgxOdzcLFU-EYmWyWONk9K_Iy1kQHcl054ix5MzljA9vyLl_N0u0_BWNHQloENy8LEUXj3XyTqhuENQryMLjqcdnifRnDfdbNVhmDQFgtqJTA7dtV1TK4srFS_2kuQ',
  destGurudongmar:
    'https://lh3.googleusercontent.com/aida/ALJJyrCmzMi6DjhKcP5jKHhdBOJGfynQV5fJUS3_4fRB9aTKDbFMEtACoPPfp0-A5DXY1f0kXVqR8M92h4TFk6WZ9MHTY85yB_FfNGE7T7aT-Qkx4OCvLYIdvvMRKMTTdDwrCIsTDTMWed24g0V6yqAqWxNckUgWgVupWaa4MUvuyC_e15aRtlhnOZrl_U1-fioj6t6Bm9l1s91cqPTMPR5MFiOwrT20hLw58ow43OwvfcbMxySvovuY-BqCHGNp',
  destTsomgo:
    'https://lh3.googleusercontent.com/aida/ALJJyrB3c7WKxZXtvpjFbVPkEq0xLsBthpdAvff8XgFDQDLwZysEvP9nGmFxDNvMOlMfpeuNwIzgtOf1uEft8Z6Qm4roTZDaOzDBw5SHI4QUZdp1A5nLrtvu023fm_7dQ-yhXLFZO6XoN4KHs66q5jQOMCoj7XzRhtokRHk-_P4Ox3xkSJGOlFBweNCJkHs0FsK9N4PKYiNMrQk-Bpdt3O2rTrRzeuPArxqg5lmvIYFzIFl8tDXQlI_l',
  destZuluk:
    'https://lh3.googleusercontent.com/aida/ALJJyrCa06Kc1OVkMMwjPfh12Ac7ExTrlr7B8bCb2YDCV838hkZzD7MlfltIjAmhwqzq03F8tOMySEmSgldHOWYGjfvKhMP666dORkKR8bHuTYx_QnSImYOgbNGi-DqSXhGA-kozvGljJsfjr0FFmqj6lPKLMugzRz87Jt00NztzV4mSo34krTzGG3ScnTk0zB2pj3XxS_sC2uqw2j0claUvOgNuYT0yKmEzjSd8pAS7UnBCIQ7yhW0',
  destRavangla:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFxEfeyiVRBk_vjYaWTP7R2BdagozCx7S0sinXAGhydb7D-bDsEE21nT6Cql8IuDpWfpevX166Ez3nSWFtCDqJOAJBbc2GDL50VMBqvhdNcs_Rb-sGb8UD0plQG19y7pOZIyZM3_8zDx0ltSNp5C-nft1snq1mIA6Hwr3Ght9lLSOOSMW-L9MJoYosaoe_nxq4AuauF9xL5eqf8scXJQCswTPmnYMdpr-HKmmGyXKuLjjuNLB04VMU',
  destNamchi:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTUx11bwlyjGphVERb2ArG2l2IvXY_s3GViJATJEM01Y6CwSzF2yfHDaXy8bvbkQviWc24blug_S61-2BYDx7EqkbFzEqs6I63T0aBYmGosWxuYLWv6-3cTCCR1dLMYQNnGN7_g9fI9qLBBoxh8CXHXQKxA1ACPPujCPsKyu2v2VrHjDA_YNcWjZ-h4W1O6IlBPlWLN48MC14miqUVPjV9n5k4mW-aZB6DOSjrTUCrz0XQd0zC',
  pkgHoneymoonPelling:
    'https://lh3.googleusercontent.com/aida/ALJJyrDlG6pWAXKBMLL32GutEAwkdmLLBeNc5a6cRRlp84NhbS4aocVMGgRd8dqSxZ6xXT-NbxYiafxYmg-7LYIQo-kTgsdfrRHDryQ9qXMYdc4VB0n_v6SHhS3BxowOr3lWMnDxGizFsnJ73aQ0CM0k5giVsDnafqUXyQgRD4fWb8_BemO0eYWnZSdAJOR-ZWdVBHuWVkR7o8tixy_i83u2pQGkW_jAUOZBz7eTcFZ6n49MUntmDfku11vrP0sQnbnsy8U',
  pkgNorthSikkimExpedition:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_hLsi9sB5l3N1IajTRw9gYmuJj9A6MwF7xsVrEmbfUuMdTPmNsaO1Cia3B20a0JYdYiaeAXpr9V6MDUtf_2ubRiqTs6NbeIo4IXMr_JwBVjsxW0c0vzs7a3OE_7vqQdUR7hYKBr38nktzKDsSyeb5JG3PL-RuhffDZy_XScN3amR4f09v1vrFXbGpzyX_PgW_xkjUshcBLX78-_SMhgb3u4grMmJPfExQi6icBYNpjrI4voLy5wAM9-8B-X8GxGYVV4gb-S0',
  detailZeroPointSnow:
    'https://lh3.googleusercontent.com/aida/ALJJyrBxhW9sWvr3eY-JD8GD5i0UWQAv2eP3XDzuzawZsnu1mAHusKy0GgMD_wExRl-EJ3dwvrcWduS42X55rpml6YbceAh9XLflQRV3c33S-8gM8jfjEsYMz8GGgpTsKsdIy06CayQT96tAKNDxR6HgHiaRRQxb7MraqQ6j-d2eauP7pwb-AwqCaNQzjnIP37N-DQb-83c5iNeTYpFXgD0uON_lXZ18bDhFvVtjmvGGrNfMymWr8d7nIADt8k4_EdTi0TI',
  detailLachungLodge:
    'https://lh3.googleusercontent.com/aida/ALJJyrAiULkn7L7NefNiiY4LFdFLTbwkH8H9ly7jyvXtLW2tUcrZjXDvMWyTJPLvTFL4teeGf8ibEqffvVLO7i_wciWBEzmwyIIKoetzju5ls1VAHAhjMNsrSb1zV4FlyeLZhGJF4RHSW7mbjs2YJn-MyEbjIg7jcBxgmLU4oG6t0MEo4JU_sRQFmnx2iQuZA088dumSf7IYd8GyTaMCkvyhrVLGQkqs-nEKDBDKK_z8xZl0F12mj-B3w7XrrVBhu9SPgg',
  galleryMonasteryFlags:
    'https://lh3.googleusercontent.com/aida/ALJJyrBlnQyzvNVtxPQWITTignsNK71CorkSR8o0YirZaveumHffndMWEQxPgIldvXg-OV3WXF92WUNhAuKJxN9UHDOIYEJkv0mwLvTG-YnHbia5q0iVBtpmi_Ns3U82BzmapIDu4WLwTko2oL6xfytTdWd4zdBEqSSU614X_A4uOX4Z-6MXRXpdLloXh9jL7-8KV-NMe7ZczqEjneYog7aKBSl-Sf1gdhsunPmqmja5hxEPMLWWwFUCYq_QFWBlY30bpn7D',
  plannerMountainRoad:
    'https://lh3.googleusercontent.com/aida/ALJJyrAbCuz2fMft83PcSOrkU2LpMoX8q2w_mUP6PkdjhuyoksJkF3hrhE_aE9RW_uMK_gO8tXsqLNfEmPCOV_38JQpjDz3kbBf0GAtWunTeV5--DwVXYtZyJltxbNSCCPOqQ4H9oWkJL2BksnK4yzuwfMgXiHuFTgLWpZwiMDvE7dXb7ImSnC2RCIuBjv7tJSrqrqBg33ITXr-9to8KnU4fVM4Gd0hcu35c_0aHTQi9Ri_gcqMiKP9xcIxHcW7j1OPmL-I',
  avatarTraveller1:
    'https://lh3.googleusercontent.com/aida/ALJJyrA54VAxHm5dSueT9SaHfz3y66ZDrHI7wiVlde6KgoAPkg2vHllFl43W0d9Dgkh4ePEq1_ZNb6GcMlpNWLSKBmOm4IOX8fUb9PijpEHZSrR4IhQNMeiXPZwiuszTKzlfhkG6nbj1V5Md7RlZCIuVCKTlSrWFuHMniHqG0QxQdaROOch9F0dXWZAGC3u3OpqVno8081duYEH1M565DN7vLoS556iPeNlivgi351qZ2SnNG8jEeu8-Hz_jjj0hsg',
  avatarTraveller2:
    'https://lh3.googleusercontent.com/aida/ALJJyrDKUScfE4HAPJ-mfvC-PnK_UKt89AZtuYZ8tahU19EmVHAi4PcgmPB6cqfaIVf4Wtk-jEf3zCIEp8x3lE0gu-Z6lGoYrPTEXG_9xz_UhjPCpN_TTaVE52dHXTUHZkSannIObh_TCjODbbE5KkuP0ILyGAQSvLPs_fJ4_Zh6C0552_5SmOmxfC47wVQ33AMkkPTzfRWW_THijOK53kwKvJg0ki3tCz7dJZ79ybBZHeZM1JIW9NPCJOG3XpenHHg',
  blogPermitGuide:
    'https://lh3.googleusercontent.com/aida/ALJJyrDjKSxNVEOfyKbAilT1DpCC-cJToc54eRBiD1m5cWcOT_MgFS2XpIf56xR3xkXIMLzgxiEHgOK_ChfHnYOweVVurAxnMSeBnTuFIosQuCaE1vwfyml3kvHYG7CLeXyVt2TdufKWB0pl6yn3-Rc9M5s0g-1QqEgbBNZQ41REnMrMBgiDojmZHtpGtBatV9rPC0rcrH2c04g2OEeyq7Gki3jOGyBEYRHPwqItP9h2a2OwhyG5Btu84qBCWQv_',
} as const;

export interface DestinationSummary {
  slug: string;
  name: string;
  tagline: string;
  region: string;
  elevation: string;
  permitNote: string;
  heroTitle: string;
  heroDescription: string;
  image: string;
  alt: string;
  quickFacts: {
    fromGangtok: string;
    idealDuration: string;
    bestSeason: string;
    permits: string;
  };
  overviewHeading: string;
  overviewParagraphs: string[];
  startingPrice: string;
  gallery: { src: string; alt: string; label: string; caption: string }[];
  itinerary: {
    day: string;
    title: string;
    description: string;
    tags: string[];
  }[];
  inclusions: string[];
  goodToKnow: string[];
}

export const DESTINATIONS: DestinationSummary[] = [
  {
    slug: 'gangtok',
    name: 'Gangtok',
    tagline: 'Monasteries, cafés & ridge views',
    region: 'East Sikkim',
    elevation: '5,410 ft',
    permitNote: 'Open Access',
    heroTitle: 'Gangtok, Rumtek & Ridge Monasteries',
    heroDescription:
      'Sikkim’s vibrant cliffside capital blends pine-scented promenades on MG Marg with centuries-old Kagyu monasteries and panoramic Kanchenjunga viewpoints.',
    image: IMAGES.destGangtok,
    alt: 'Gangtok hillside monastery and misty mountains',
    quickFacts: {
      fromGangtok: 'Base Hub (Pakyong 32 km)',
      idealDuration: '2N / 3D or 4N / 5D',
      bestSeason: 'Mar–Jun & Oct–Dec',
      permits: 'PAP for Tsomgo / Nathula',
    },
    overviewHeading: 'Monastery Ridgeways, Café Culture & Alpine Gateways',
    overviewParagraphs: [
      'Perched along a dramatic west-facing ridge at 5,410 feet, Gangtok is the cultural and logistical heart of Sikkim. Stroll the pedestrianized cobblestones of MG Marg, visit the Namgyal Institute of Tibetology, and watch morning prayer ceremonies at Enchey and Rumtek monasteries.',
      'Gangtok also serves as the acclimatization launchpad for East Sikkim’s alpine passes—Tsomgo Lake, Baba Mandir, and historic Nathula Pass at 14,140 feet.',
    ],
    startingPrice: '₹16,400',
    gallery: [
      {
        src: IMAGES.destGangtok,
        alt: 'Gangtok hillside monastery',
        label: 'Gangtok Ridge',
        caption: 'Misty Morning Over Gangtok Monastery',
      },
      {
        src: IMAGES.destTsomgo,
        alt: 'Tsomgo Lake',
        label: 'Tsomgo Lake',
        caption: 'Tsomgo Glacial Lake (12,310 ft)',
      },
      {
        src: IMAGES.galleryMonasteryFlags,
        alt: 'Prayer flags in Sikkim',
        label: 'Prayer Flags',
        caption: 'Prayer Flags Above the Eastern Ridge',
      },
      {
        src: IMAGES.blogPermitGuide,
        alt: 'Nathula Pass road',
        label: 'Nathula Approach',
        caption: 'High Mountain Drive Toward Nathula Pass',
      },
      {
        src: IMAGES.plannerMountainRoad,
        alt: 'Pine forest drive',
        label: 'Pine Corridor',
        caption: 'Cedars and Pines Along the East Sikkim Route',
      },
      {
        src: IMAGES.heroKanchenjunga,
        alt: 'Kanchenjunga sunrise',
        label: 'Tashi Viewpoint',
        caption: 'First Light on Mount Kanchenjunga',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival & MG Marg Heritage Stroll',
        description:
          'Scenic pickup from Bagdogra (IXB) or Pakyong along the Teesta River gorge. Check into your boutique hotel near MG Marg and enjoy Sikkimese momos and cardamom tea.',
        tags: ['124 km • ~4.5 hrs', 'Private SUV Transfer'],
      },
      {
        day: 'Day 02',
        title: 'Tsomgo Lake & Nathula Pass Excursion',
        description:
          'Ascend past Kyongnosla Alpine Sanctuary to glacial Tsomgo Lake (12,310 ft) and the historic Indo-China border pass at Nathula (14,140 ft).',
        tags: ['Permits Included', 'Breakfast Included'],
      },
      {
        day: 'Day 03',
        title: 'Rumtek Monastery, Tibetology & Ropeway',
        description:
          'Explore the 16th-century Karmapa seat at Rumtek, rare thangkas at the Institute of Tibetology, and aerial views from the Gangtok Ropeway.',
        tags: ['Local Heritage Guide', 'Private Sedan/SUV'],
      },
    ],
    inclusions: [
      'Private AC SUV/Sedan from Bagdogra or Pakyong Airport',
      'Boutique stay near MG Marg with daily breakfast',
      'Tsomgo Lake & Nathula Protected Area Permits',
      '24x7 Gangtok concierge & driver coordination',
    ],
    goodToKnow: [
      'Nathula Pass is closed on Mondays and Tuesdays',
      'Carry original Voter ID or Passport + 2 passport photos',
      'Gentle 5,410 ft elevation ideal for families and seniors',
    ],
  },
  {
    slug: 'pelling',
    name: 'Pelling',
    tagline: 'Closest Kanchenjunga panoramas',
    region: 'West Sikkim',
    elevation: '7,200 ft',
    permitNote: 'Open Access',
    heroTitle: 'Pelling, Pemayangtse & Kanchenjunga Terraces',
    heroDescription:
      'Wake up face-to-face with the world’s third-highest peak from glass skywalks, ancient Nyingma monasteries, and quiet forest lodges in West Sikkim.',
    image: IMAGES.destPelling,
    alt: 'Pelling overlooking Kanchenjunga massif',
    quickFacts: {
      fromGangtok: '115 km (~4.5 hrs)',
      idealDuration: '2N / 3D or 5N / 6D',
      bestSeason: 'Oct–Dec & Mar–May',
      permits: 'No Special Permit Needed',
    },
    overviewHeading: 'Unobstructed Kanchenjunga Sunrises & Sacred Monasteries',
    overviewParagraphs: [
      'Located in West Sikkim at 7,200 feet, Pelling sits closer to the Kanchenjunga massif than almost any other accessible town in India. On crisp autumn and spring mornings, the snow wall turns rose-gold directly outside your balcony.',
      'Explore India’s first glass skywalk at Chenrezig Statue, the 300-year-old Pemayangtse Monastery, the ruins of Rabdentse Palace, and sacred Khecheopalri Wishing Lake.',
    ],
    startingPrice: '₹21,800',
    gallery: [
      {
        src: IMAGES.destPelling,
        alt: 'Pelling Kanchenjunga view',
        label: 'Kanchenjunga Dawn',
        caption: 'Alpenglow Over Kanchenjunga from Pelling',
      },
      {
        src: IMAGES.pkgHoneymoonPelling,
        alt: 'Pelling honeymoon suite',
        label: 'Ridge Resort',
        caption: 'Kanchenjunga-Facing Mountain Suite',
      },
      {
        src: IMAGES.destRavangla,
        alt: 'Ravangla Buddha Park',
        label: 'Ravangla Stop',
        caption: 'Buddha Park En Route South & West Sikkim',
      },
      {
        src: IMAGES.heroKanchenjunga,
        alt: 'Himalayan sunrise',
        label: 'Rabdentse Ridge',
        caption: 'Golden Light on the Singalila Range',
      },
      {
        src: IMAGES.galleryMonasteryFlags,
        alt: 'Pemayangtse prayer flags',
        label: 'Pemayangtse',
        caption: 'Prayer Flags at West Sikkim Monasteries',
      },
      {
        src: IMAGES.plannerMountainRoad,
        alt: 'Forest drive',
        label: 'Khecheopalri Trail',
        caption: 'Cloud Forest Road Toward Khecheopalri Lake',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Drive to Pelling via Temi Tea & Ravangla',
        description:
          'Travel west across the Teesta River, pausing at Ravangla’s Buddha Park before arriving in Upper Pelling for sunset views over Kanchenjunga.',
        tags: ['115 km • ~4.5 hrs', 'Mountain-View Stay'],
      },
      {
        day: 'Day 02',
        title: 'Skywalk, Pemayangtse & Khecheopalri Lake',
        description:
          'Walk the Chenrezig Glass Skywalk at dawn, tour Pemayangtse Monastery and Rabdentse Ruins, then visit tranquil Khecheopalri Wishing Lake and Rimbi Falls.',
        tags: ['Breakfast Included', 'Private Chauffeur'],
      },
      {
        day: 'Day 03',
        title: 'Singshore Bridge & Yuksom Coronation Throne',
        description:
          'Optional heritage extension to Sikkim’s first capital at Yuksom and the suspension gorge of Singshore Bridge.',
        tags: ['Heritage Walks', 'Customizable Pace'],
      },
    ],
    inclusions: [
      'Private SUV or luxury sedan throughout West Sikkim',
      'Kanchenjunga-facing boutique rooms with breakfast',
      'Guided heritage walks at Rabdentse & Pemayangtse',
      'Direct Bagdogra or Gangtok transfer options',
    ],
    goodToKnow: [
      'Upper Pelling offers the clearest sunrise vistas of Kanchenjunga',
      'Ideal year-round elevation for families and honeymooners',
      'Pairs effortlessly with Gangtok or Darjeeling',
    ],
  },
  {
    slug: 'lachung-yumthang',
    name: 'Lachung & Yumthang',
    tagline: 'Valley of Flowers & Zero Point',
    region: 'North Sikkim',
    elevation: '8,600 – 17,800 ft',
    permitNote: 'PAP Permit Included',
    heroTitle: 'Lachung, Yumthang & Gurudongmar Lake',
    heroDescription:
      'Journey north from Gangtok through cascading Himalayan waterfalls to the Valley of Flowers, snow-laden Zero Point, and the sacred turquoise waters of Gurudongmar.',
    image: IMAGES.destLachungYumthang,
    alt: 'Yumthang Valley rhododendrons and river',
    quickFacts: {
      fromGangtok: '118 km (~5.5 hrs)',
      idealDuration: '3N / 4D or 5N / 6D',
      bestSeason: 'Mar–Jun & Oct–Dec',
      permits: 'PAP Arranged by Us',
    },
    overviewHeading: 'Alpine Rhododendrons, Glacial Lakes & Snow Passes',
    overviewParagraphs: [
      'Tucked near the Tibetan plateau border, North Sikkim feels worlds apart from the rest of the Himalayas. Lachung—a quiet Bhutia mountain village bisected by the Lachung Chu river—serves as your base for exploring the Shingba Rhododendron Sanctuary in Yumthang Valley and the year-round snowfields of Zero Point (Yumesamdong).',
      'Pair Lachung with Lachen to witness sunrise over Gurudongmar Lake at 17,800 feet, where turquoise glacial water mirrors stark, wind-sculpted peaks and fluttering prayer flags.',
    ],
    startingPrice: '₹28,500',
    gallery: [
      {
        src: IMAGES.destLachungYumthang,
        alt: 'Yumthang Valley rhododendrons',
        label: 'Yumthang Valley',
        caption: 'Yumthang Valley in Spring Bloom',
      },
      {
        src: IMAGES.detailZeroPointSnow,
        alt: 'Zero Point snowfields in North Sikkim',
        label: 'Zero Point Snowfields',
        caption: 'Zero Point (Yumesamdong) at 15,300 ft',
      },
      {
        src: IMAGES.destGurudongmar,
        alt: 'Gurudongmar Lake',
        label: 'Gurudongmar Lake',
        caption: 'Sacred Gurudongmar Lake at 17,800 ft',
      },
      {
        src: IMAGES.detailLachungLodge,
        alt: 'Boutique timber lodge in Lachung',
        label: 'Lachung Boutique Stay',
        caption: 'Boutique Mountain Lodge in Lachung',
      },
      {
        src: IMAGES.pkgNorthSikkimExpedition,
        alt: 'Expedition SUV on snow road',
        label: 'High-Altitude Drive',
        caption: 'Private 4x4 Expedition Along North Sikkim Passes',
      },
      {
        src: IMAGES.galleryMonasteryFlags,
        alt: 'Tibetan prayer flags in Sikkim',
        label: 'Monastery & Flags',
        caption: 'Prayer Flags Overlooking Himalayan Peaks',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Gangtok to Lachung via Seven Sisters & Naga Falls',
        description:
          'Depart Gangtok at 9:30 AM in your private SUV after permit verification. Pause at Tashi Viewpoint for Kanchenjunga glimpses, then trace the Teesta River gorge past Seven Sisters Waterfall and Naga Falls before checking into your boutique lodge in Lachung (8,600 ft).',
        tags: ['118 km • ~5.5 hrs', 'Dinner & Overnight in Lachung'],
      },
      {
        day: 'Day 02',
        title: 'Yumthang Valley of Flowers & Zero Point (15,300 ft)',
        description:
          'Early morning drive through Shingba Rhododendron Sanctuary into Yumthang Valley (11,800 ft). Continue higher to Zero Point (Yumesamdong) where three glacial rivers meet beneath year-round snow slopes. Return to Lachung for hot Himalayan thukpa and rest.',
        tags: ['Breakfast & Dinner Included', 'Hot Springs Stop'],
      },
      {
        day: 'Day 03',
        title: 'Lachen & Sacred Gurudongmar Lake Excursion (17,800 ft)',
        description:
          'Transfer via Chungthang to Lachen, then ascend at dawn across the Thangu Valley and Chopta plateau to Gurudongmar Lake. Spend unhurried time beside the turquoise glacial waters before descending to Lachen for a warm dinner.',
        tags: ['Portable Oxygen Carried', 'All Meals Included'],
      },
      {
        day: 'Day 04',
        title: 'Return to Gangtok via Singhik Viewpoint',
        description:
          'After a leisurely mountain breakfast, drive back toward Gangtok with a scenic tea stop at Singhik Viewpoint overlooking Mount Kanchenjunga and Mount Siniolchu. Evening drop at your Gangtok hotel or MG Marg.',
        tags: ['Singhik Tea Stop', 'Evening Drop in Gangtok'],
      },
    ],
    inclusions: [
      'Private SUV (Innova / Xylo) with mountain chauffeur',
      'Protected Area Permits (PAP) & toll charges',
      'Boutique stays in Lachung & Lachen with all meals',
      'Portable oxygen cylinder & 24x7 Gangtok support',
    ],
    goodToKnow: [
      'Zero Point road supplement (weather-dependent)',
      'Personal winter gear rentals & monastery donations',
      'ID required: Passport / Voter ID / DL + 4 photos',
      'Foreign guests require 2+ travellers for North Sikkim RAP',
    ],
  },
  {
    slug: 'gurudongmar',
    name: 'Gurudongmar Lake',
    tagline: 'Sacred glacial jewel at 17,800 ft',
    region: 'North Sikkim',
    elevation: '17,800 ft',
    permitNote: 'PAP Permit Included',
    heroTitle: 'Gurudongmar Lake & Lachen High Plateau',
    heroDescription:
      'Stand beside one of the highest sacred lakes on earth—a surreal expanse of turquoise glacial water cradled by the snow ridges of the Tibetan borderlands.',
    image: IMAGES.destGurudongmar,
    alt: 'Gurudongmar Lake turquoise glacial water',
    quickFacts: {
      fromGangtok: '175 km via Lachen',
      idealDuration: '2N / 3D or 5N / 6D',
      bestSeason: 'Apr–Jun & Oct–Nov',
      permits: 'PAP Arranged by Us',
    },
    overviewHeading: 'High-Altitude Solitude on the Northern Tibetan Plateau',
    overviewParagraphs: [
      'At 17,800 feet above sea level, Gurudongmar Lake remains sacred to Buddhists, Sikhs, and Hindus alike. Even in deep winter when surrounding slopes freeze solid, one small corner of the lake is said to remain miraculously unfrozen.',
      'Our itineraries pair gradual acclimatization in Lachen (8,800 ft) and Thangu Valley (13,000 ft) with early-morning departures and oxygen-equipped SUVs.',
    ],
    startingPrice: '₹34,500',
    gallery: [
      {
        src: IMAGES.destGurudongmar,
        alt: 'Gurudongmar Lake turquoise water',
        label: 'Gurudongmar Lake',
        caption: 'Morning Reflections at Gurudongmar (17,800 ft)',
      },
      {
        src: IMAGES.detailZeroPointSnow,
        alt: 'High snow plateau',
        label: 'Chopta Plateau',
        caption: 'Snowfields Approaching the Tibetan Plateau',
      },
      {
        src: IMAGES.pkgNorthSikkimExpedition,
        alt: 'Expedition SUV',
        label: '4x4 Expedition',
        caption: 'High-Clearance SUV Equipped for Mountain Passes',
      },
      {
        src: IMAGES.destLachungYumthang,
        alt: 'Yumthang river valley',
        label: 'Yumthang Pair',
        caption: 'Combine with Lachung & Yumthang Valley',
      },
      {
        src: IMAGES.detailLachungLodge,
        alt: 'Timber lodge',
        label: 'Lachen & Lachung Stays',
        caption: 'Warm Timber Lodges After High-Altitude Drives',
      },
      {
        src: IMAGES.galleryMonasteryFlags,
        alt: 'Prayer flags',
        label: 'Sacred Prayer Flags',
        caption: 'Prayer Flags Along the Lachen Ridge',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Gangtok to Lachen Village',
        description:
          'Ascend along the Teesta valley through Chungthang to Lachen (8,800 ft) for an early dinner and acclimatization rest.',
        tags: ['125 km • ~6 hrs', 'Acclimatization Night'],
      },
      {
        day: 'Day 02',
        title: 'Sunrise Ascent to Gurudongmar Lake',
        description:
          'Depart at 4:30 AM across Thangu and Gaigaon plains to Gurudongmar Lake (17,800 ft), returning to Lachen or continuing to Lachung.',
        tags: ['Oxygen Cylinder Onboard', 'All Meals Included'],
      },
      {
        day: 'Day 03',
        title: 'Kala Patthar or Yumthang Extension',
        description:
          'Continue toward Lachung and Yumthang Valley for rhododendron forests and hot springs before returning to Gangtok.',
        tags: ['Private Mountain SUV', 'PAP Included'],
      },
    ],
    inclusions: [
      'Private high-clearance SUV with experienced North Sikkim driver',
      'Protected Area Permits and Lachen accommodation with all meals',
      'Portable medical oxygen kit & pulse oximeter',
      '24x7 Gangtok operations desk monitoring road status',
    ],
    goodToKnow: [
      'Children under 6 and guests with heart/respiratory conditions should avoid 17,800 ft',
      'Keep afternoon ascent light and hydrate well in Lachen',
      'Original photo ID + 4 passport photos required',
    ],
  },
  {
    slug: 'tsomgo',
    name: 'Tsomgo Lake',
    tagline: 'Alpine reflections en route Nathula',
    region: 'East Sikkim',
    elevation: '12,310 ft',
    permitNote: 'PAP Permit Included',
    heroTitle: 'Tsomgo (Changu) Lake & Nathula Pass',
    heroDescription:
      'A dramatic one-day alpine climb from Gangtok to a sacred glacial lake framed by prayer flags, yak trails, and the historic Silk Road border at Nathula.',
    image: IMAGES.destTsomgo,
    alt: 'Tsomgo Lake surrounded by snow and prayer flags',
    quickFacts: {
      fromGangtok: '40 km (~2 hrs)',
      idealDuration: 'Full Day or 4N / 5D',
      bestSeason: 'Year-Round (Snow Nov–Apr)',
      permits: 'PAP Arranged by Us',
    },
    overviewHeading: 'Glacial Reflections Above the Clouds Just Two Hours from Gangtok',
    overviewParagraphs: [
      'Oval-shaped Tsomgo Lake mirrors shifting alpine skies at 12,310 feet—emerald-green in summer and locked beneath ice in winter. Prayer flags flutter along its stone embankments while decorated yaks trace the shoreline.',
      'Just 16 km beyond sits Nathula Pass (14,140 ft), an ancient Silk Road trade corridor connecting Sikkim and Tibet.',
    ],
    startingPrice: '₹16,400',
    gallery: [
      {
        src: IMAGES.destTsomgo,
        alt: 'Tsomgo Lake',
        label: 'Tsomgo Lake',
        caption: 'Sacred Glacial Waters of Tsomgo Lake',
      },
      {
        src: IMAGES.blogPermitGuide,
        alt: 'Nathula mountain pass road',
        label: 'Nathula Corridor',
        caption: 'Ascent Toward Nathula Pass (14,140 ft)',
      },
      {
        src: IMAGES.detailZeroPointSnow,
        alt: 'Snow slopes',
        label: 'Winter Snow',
        caption: 'Snow-Covered Ridges Above 12,000 ft',
      },
      {
        src: IMAGES.destGangtok,
        alt: 'Gangtok',
        label: 'Gangtok Base',
        caption: 'Return Evening to Gangtok’s MG Marg',
      },
      {
        src: IMAGES.galleryMonasteryFlags,
        alt: 'Prayer flags',
        label: 'Mountain Shrines',
        caption: 'Prayer Flags Along the High Pass',
      },
      {
        src: IMAGES.destZuluk,
        alt: 'Zuluk loops',
        label: 'Silk Route Link',
        caption: 'Optional Loop Onward to Zuluk Silk Route',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Gangtok to Tsomgo Lake & Baba Harbhajan Mandir',
        description:
          'Morning pickup from Gangtok after permit clearance. Ascend via Kyongnosla to Tsomgo Lake (12,310 ft) for yak rides and photography, then continue to Baba Mandir.',
        tags: ['40 km • ~2 hrs', 'PAP Included'],
      },
      {
        day: 'Day 02',
        title: 'Nathula Pass Indo-China Border Visit',
        description:
          'Climb to 14,140 ft at Nathula Pass (Wed–Sun) to walk the historic mountain border steps and panoramic ridge.',
        tags: ['Wed–Sun Open', 'Private SUV'],
      },
    ],
    inclusions: [
      'Private SUV from Gangtok hotel with hill chauffeur',
      'Tsomgo Lake, Baba Mandir & Nathula permit processing',
      'Flexible sightseeing pace for families and seniors',
    ],
    goodToKnow: [
      'Nathula Pass is open Wednesday to Sunday for Indian nationals',
      'Tsomgo Lake remains open all 7 days (subject to heavy snow)',
      'Carry warm windproof layers even in April–May',
    ],
  },
  {
    slug: 'zuluk',
    name: 'Zuluk Silk Route',
    tagline: '32 hairpin bends above the clouds',
    region: 'East Sikkim',
    elevation: '9,400 – 13,500 ft',
    permitNote: 'PAP Permit Included',
    heroTitle: 'Zuluk, Thambi Viewpoint & the Old Silk Route',
    heroDescription:
      'Trace the ancient Lhasa-Kalimpong trade caravan trail across 32 dramatic hairpin bends, high-altitude Nathang Valley, and sunrise horizons over Kanchenjunga.',
    image: IMAGES.destZuluk,
    alt: 'Zuluk Silk Route winding mountain road',
    quickFacts: {
      fromGangtok: '92 km (~4 hrs)',
      idealDuration: '4N / 5D Circuit',
      bestSeason: 'Sep–Dec & Mar–May',
      permits: 'PAP Arranged by Us',
    },
    overviewHeading: 'Historic Caravan Trails & Dramatic Mountain Switchbacks',
    overviewParagraphs: [
      'Once a bustling overnight halt for wool and spice caravans crossing the Jelep La pass, Zuluk offers one of the Himalayas’ most photogenic mountain drives—the famous Zigzag Road spiraling down from Thambi Viewpoint.',
      'Stay in warm eco-homestays in Sillery Gaon, Zuluk, and Nathang Valley (13,500 ft), where crisp mornings reveal Kanchenjunga floating above a sea of clouds.',
    ],
    startingPrice: '₹18,900',
    gallery: [
      {
        src: IMAGES.destZuluk,
        alt: 'Zuluk 32 hairpin bends',
        label: 'Zigzag Road',
        caption: 'Thambi Viewpoint Overlooking Zuluk’s 32 Hairpin Bends',
      },
      {
        src: IMAGES.destTsomgo,
        alt: 'Kupup and Tsomgo lake',
        label: 'Kupup & Tsomgo',
        caption: 'Glacial Lakes Along the Old Silk Route',
      },
      {
        src: IMAGES.plannerMountainRoad,
        alt: 'Sillery Gaon pine forest',
        label: 'Sillery Gaon',
        caption: 'Misty Pine Trails Near Sillery Gaon',
      },
      {
        src: IMAGES.heroKanchenjunga,
        alt: 'Sunrise over Kanchenjunga',
        label: 'Lungthung Dawn',
        caption: 'Sunrise Over the Kanchenjunga Massif from Lungthung',
      },
      {
        src: IMAGES.detailZeroPointSnow,
        alt: 'Nathang Valley snow',
        label: 'Nathang Valley',
        caption: 'Winter Snow Across Nathang Valley (13,500 ft)',
      },
      {
        src: IMAGES.galleryMonasteryFlags,
        alt: 'Prayer flags',
        label: 'Tukla Valley',
        caption: 'Prayer Flags Along Tukla & Kupup Passes',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Bagdogra / NJP to Sillery Gaon Pine Hamlet',
        description:
          'Ascend from the plains into the quiet pine forests of Sillery Gaon for village walks and mountain views.',
        tags: ['90 km • ~3.5 hrs', 'Eco Homestay'],
      },
      {
        day: 'Day 02',
        title: 'Sillery Gaon to Zuluk via Rongli Permit Check',
        description:
          'Collect Silk Route permits at Rongli and climb past Padamchen to Zuluk (9,400 ft) for a cozy evening.',
        tags: ['Permit Processed', 'All Meals Included'],
      },
      {
        day: 'Day 03',
        title: 'Thambi Viewpoint Sunrise, Nathang Valley & Kupup Lake',
        description:
          'Catch dawn over the Zigzag Road and Kanchenjunga, then cross Lungthung, Tukla, and Elephant Lake (Kupup) toward Tsomgo and Gangtok.',
        tags: ['4x4 SUV', 'Sunrise Departure'],
      },
    ],
    inclusions: [
      'Private 4x4 SUV with Silk Route specialist driver',
      'All meals at vetted eco-homestays in Sillery, Zuluk & Padamchen',
      'Complete Rongli & East Sikkim Silk Route permits',
    ],
    goodToKnow: [
      'Homestays in Zuluk & Nathang offer simple, warm mountain hospitality',
      'Carry Voter ID / Passport + 4 passport photos for Rongli permit desk',
      'Foreign guests can visit up to Padamchen/Zuluk subject to current RAP rules',
    ],
  },
  {
    slug: 'ravangla',
    name: 'Ravangla',
    tagline: 'Buddha Park & misty tea gardens',
    region: 'South Sikkim',
    elevation: '7,000 ft',
    permitNote: 'Open Access',
    heroTitle: 'Ravangla Buddha Park & Temi Tea Estates',
    heroDescription:
      'Serene South Sikkim hills home to the 130-foot Sakyamuni Buddha statue, organic Temi Tea gardens, and oak-forested birding ridges.',
    image: IMAGES.destRavangla,
    alt: 'Buddha Park in Ravangla South Sikkim',
    quickFacts: {
      fromGangtok: '68 km (~2.5 hrs)',
      idealDuration: '2N / 3D or 5N / 6D',
      bestSeason: 'Oct–May',
      permits: 'No Special Permit Needed',
    },
    overviewHeading: 'Tranquil Monasteries, Birding Trails & Organic Tea Slopes',
    overviewParagraphs: [
      'Nestled on a gentle ridge between Gangtok and Pelling, Ravangla is Sikkim’s sanctuary for slow travellers, birdwatchers, and monastery seekers. The iconic Tathagata Tsal (Buddha Park) frames a 130-foot golden Buddha against the distant Kanchenjunga range.',
      'A short scenic drive leads to Temi Tea Garden—Sikkim’s only tea estate—where cherry blossoms bloom every November.',
    ],
    startingPrice: '₹21,800',
    gallery: [
      {
        src: IMAGES.destRavangla,
        alt: 'Buddha Park Ravangla',
        label: 'Buddha Park',
        caption: 'Tathagata Tsal in Ravangla',
      },
      {
        src: IMAGES.destNamchi,
        alt: 'Namchi hill ridge',
        label: 'South Ridge',
        caption: 'Emerald Ridges Across South Sikkim',
      },
      {
        src: IMAGES.destPelling,
        alt: 'Kanchenjunga panorama',
        label: 'Maenam Views',
        caption: 'Clear Mountain Vistas from Ravangla',
      },
      {
        src: IMAGES.plannerMountainRoad,
        alt: 'Forest trails',
        label: 'Kewzing Forest',
        caption: 'Birding Trails Through Oak & Rhododendron Woods',
      },
      {
        src: IMAGES.galleryMonasteryFlags,
        alt: 'Ralang Monastery',
        label: 'Ralang Monastery',
        caption: 'Prayer Flags at Ralang Monastery',
      },
      {
        src: IMAGES.heroKanchenjunga,
        alt: 'Golden dawn',
        label: 'Temi Sunrise',
        caption: 'Sunrise Over Temi Tea Garden',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Gangtok to Ravangla via Temi Tea Garden',
        description:
          'Drive south through winding hills to walk the organic slopes of Temi Tea Estate before checking into your ridge resort in Ravangla.',
        tags: ['68 km • ~2.5 hrs', 'Tea Tasting Stop'],
      },
      {
        day: 'Day 02',
        title: 'Buddha Park, Ralang Monastery & Rayong Sunrise',
        description:
          'Experience peaceful morning light at Tathagata Tsal, visit sacred Ralang Monastery, and stroll Kewzing’s forest trails.',
        tags: ['Senior Friendly', 'Breakfast Included'],
      },
    ],
    inclusions: [
      'Private comfortable vehicle between Gangtok, Ravangla & Pelling',
      'Boutique hillside accommodation with breakfast',
      'Temi Tea Estate & Ralang Monastery guided circuit',
    ],
    goodToKnow: [
      'Gentle 7,000 ft altitude suitable for senior travellers and families',
      'November brings pink cherry blossoms along Temi Tea Estate roads',
    ],
  },
  {
    slug: 'namchi',
    name: 'Namchi',
    tagline: 'Char Dham & emerald hill ridges',
    region: 'South Sikkim',
    elevation: '5,500 ft',
    permitNote: 'Open Access',
    heroTitle: 'Namchi Char Dham, Samdruptse & Tea Ridges',
    heroDescription:
      'Commanding views over the Rangit valley, monumental hilltop shrines, and serene pine-clad ridges in South Sikkim.',
    image: IMAGES.destNamchi,
    alt: 'Namchi hilltop temple overlooking Sikkim valleys',
    quickFacts: {
      fromGangtok: '78 km (~3 hrs)',
      idealDuration: '4N / 5D South Circuit',
      bestSeason: 'Year-Round',
      permits: 'No Special Permit Needed',
    },
    overviewHeading: 'Hilltop Sanctuaries & Gentle South Sikkim Panorama',
    overviewParagraphs: [
      'Namchi—meaning “Sky High” in Sikkimese—looks out across emerald valleys toward Darjeeling and the Kanchenjunga range. Its hilltop Siddheshwar Dham (Char Dham) and towering Guru Padmasambhava statue at Samdruptse draw travellers seeking calm cultural immersion.',
      'Combined with Ravangla and Temi Tea Garden, Namchi offers a gentle, senior-friendly South Sikkim retreat.',
    ],
    startingPrice: '₹17,900',
    gallery: [
      {
        src: IMAGES.destNamchi,
        alt: 'Namchi hilltop temple',
        label: 'Char Dham',
        caption: 'Siddheshwar Dham Overlooking South Sikkim',
      },
      {
        src: IMAGES.destRavangla,
        alt: 'Ravangla Buddha Park',
        label: 'Buddha Park',
        caption: 'Pair with Nearby Ravangla Buddha Park',
      },
      {
        src: IMAGES.plannerMountainRoad,
        alt: 'Pine hill road',
        label: 'Tarey Bhir',
        caption: 'Scenic Ridge Drive Toward Tarey Bhir',
      },
      {
        src: IMAGES.destGangtok,
        alt: 'Monastery architecture',
        label: 'Samdruptse',
        caption: 'Samdruptse Hill Sanctuary',
      },
      {
        src: IMAGES.destPelling,
        alt: 'Kanchenjunga horizon',
        label: 'Horizon Ridge',
        caption: 'Distant Snow Peaks from Namchi',
      },
      {
        src: IMAGES.galleryMonasteryFlags,
        alt: 'Prayer flags',
        label: 'Hilltop Flags',
        caption: 'Prayer Flags Along Namchi Ridges',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival in Namchi & Samdruptse Hill',
        description:
          'Arrive from Bagdogra or Gangtok and ascend Samdruptse Hill for serene valley panoramas.',
        tags: ['Gentle Elevation', 'Private Vehicle'],
      },
      {
        day: 'Day 02',
        title: 'Char Dham, Tarey Bhir Ridge & Temi Tea',
        description:
          'Morning visit to Siddheshwar Dham, followed by the dramatic cliffwalk at Tarey Bhir and tea tasting at Temi.',
        tags: ['Senior Friendly', 'All Sightseeing Covered'],
      },
    ],
    inclusions: [
      'Private AC vehicle for transfers and hill sightseeing',
      'Selected boutique hotels in Namchi & Ravangla',
      'Breakfast and all local sightseeing tolls',
    ],
    goodToKnow: [
      'Mild climate year-round with comfortable 5,500 ft elevation',
      'Great match for multi-generational family holidays',
    ],
  },
];

export interface TourPackage {
  id: string;
  title: string;
  durationLabel: string;
  days: number;
  route: string;
  categories: Exclude<PackageCategory, 'all'>[];
  highlights: string[];
  highlightFeaturedTag?: string;
  price: number;
  priceFormatted: string;
  rating: string;
  ratingNum: number;
  image: string;
  alt: string;
  destinationSlug: string;
  featuredOnHome: boolean;
}

export const PACKAGES: TourPackage[] = [
  {
    id: 'north-sikkim-alpine-trail',
    title: 'North Sikkim Alpine Trail',
    durationLabel: '5N / 6D',
    days: 6,
    route: 'Gangtok • Lachung • Yumthang • Gurudongmar',
    categories: ['family', 'luxury'],
    highlights: ['PAP Permits', 'Private Innova', 'Boutique Stays'],
    price: 28500,
    priceFormatted: '₹28,500',
    rating: '4.9',
    ratingNum: 4.9,
    image: IMAGES.destLachungYumthang,
    alt: 'North Sikkim Alpine Trail',
    destinationSlug: 'lachung-yumthang',
    featuredOnHome: true,
  },
  {
    id: 'kanchenjunga-honeymoon-retreat',
    title: 'Kanchenjunga Honeymoon Retreat',
    durationLabel: '6N / 7D',
    days: 7,
    route: 'Gangtok • Tsomgo • Pelling Skywalk • Ravangla',
    categories: ['honeymoon', 'luxury'],
    highlights: ['Candlelight Dinner', 'Mountain Suites', 'Private Sedan'],
    highlightFeaturedTag: 'Candlelight Dinner',
    price: 36900,
    priceFormatted: '₹36,900',
    rating: '5.0',
    ratingNum: 5.0,
    image: IMAGES.pkgHoneymoonPelling,
    alt: 'Kanchenjunga Honeymoon Retreat',
    destinationSlug: 'pelling',
    featuredOnHome: true,
  },
  {
    id: 'zuluk-silk-route-odyssey',
    title: 'Zuluk Silk Route Odyssey',
    durationLabel: '4N / 5D',
    days: 5,
    route: 'Sillery Gaon • Zuluk • Nathang Valley • Kupup',
    categories: ['adventure', 'group'],
    highlights: ['4x4 Mountain SUV', 'Eco Homestays', 'Sunrise Pass'],
    price: 18900,
    priceFormatted: '₹18,900',
    rating: '4.8',
    ratingNum: 4.8,
    image: IMAGES.destZuluk,
    alt: 'Zuluk Old Silk Route Odyssey',
    destinationSlug: 'zuluk',
    featuredOnHome: true,
  },
  {
    id: 'gangtok-nathula-heritage',
    title: 'Gangtok & Nathula Heritage',
    durationLabel: '4N / 5D',
    days: 5,
    route: 'Gangtok • Tsomgo Lake • Nathula Pass • Rumtek',
    categories: ['family', 'budget'],
    highlights: ['Nathula Permit', 'MG Marg Hotel', 'Breakfast Included'],
    price: 16400,
    priceFormatted: '₹16,400',
    rating: '4.9',
    ratingNum: 4.9,
    image: IMAGES.destTsomgo,
    alt: 'Essential Gangtok and Nathula Escape',
    destinationSlug: 'tsomgo',
    featuredOnHome: true,
  },
  {
    id: 'grand-sikkim-360-expedition',
    title: 'Grand Sikkim 360° Expedition',
    durationLabel: '8N / 9D',
    days: 9,
    route: 'Gangtok • Lachen • Lachung • Pelling • Namchi',
    categories: ['adventure', 'group', 'luxury'],
    highlights: ['All Permits', 'Expert Driver', 'Oxygen Kit'],
    price: 42000,
    priceFormatted: '₹42,000',
    rating: '4.9',
    ratingNum: 4.9,
    image: IMAGES.pkgNorthSikkimExpedition,
    alt: 'Grand Sikkim 360 Expedition',
    destinationSlug: 'lachung-yumthang',
    featuredOnHome: true,
  },
  {
    id: 'west-south-monastery-trail',
    title: 'West & South Monastery Trail',
    durationLabel: '5N / 6D',
    days: 6,
    route: 'Ravangla • Pelling • Pemayangtse • Yuksom',
    categories: ['family', 'budget', 'honeymoon'],
    highlights: ['Heritage Walks', 'Tea Estate Visit', 'Bagdogra Pickup'],
    price: 21800,
    priceFormatted: '₹21,800',
    rating: '4.8',
    ratingNum: 4.8,
    image: IMAGES.destRavangla,
    alt: 'South & West Sikkim Monastery Trail',
    destinationSlug: 'pelling',
    featuredOnHome: true,
  },
  {
    id: 'zero-point-gurudongmar-quest',
    title: 'Zero Point & Gurudongmar Quest',
    durationLabel: '6N / 7D',
    days: 7,
    route: 'Gangtok • Lachen • Gurudongmar • Zero Point',
    categories: ['adventure', 'luxury'],
    highlights: ['High-Altitude SUV', 'All Meals'],
    price: 34500,
    priceFormatted: '₹34,500',
    rating: '4.9',
    ratingNum: 4.9,
    image: IMAGES.detailZeroPointSnow,
    alt: 'Zero Point & Gurudongmar Snow Quest',
    destinationSlug: 'gurudongmar',
    featuredOnHome: false,
  },
  {
    id: 'namchi-ravangla-spiritual-escape',
    title: 'Namchi & Ravangla Spiritual Escape',
    durationLabel: '4N / 5D',
    days: 5,
    route: 'Namchi Char Dham • Buddha Park • Temi Tea',
    categories: ['family', 'group', 'budget'],
    highlights: ['Senior Friendly', 'Gentle Elevations'],
    price: 17900,
    priceFormatted: '₹17,900',
    rating: '4.7',
    ratingNum: 4.7,
    image: IMAGES.destNamchi,
    alt: 'Namchi & Ravangla Spiritual Escape',
    destinationSlug: 'namchi',
    featuredOnHome: false,
  },
  {
    id: 'sikkim-boutique-luxury-signature',
    title: 'Sikkim Boutique Luxury Signature',
    durationLabel: '7N / 8D',
    days: 8,
    route: 'Gangtok • Lachung • Pelling Heritage Lodges',
    categories: ['honeymoon', 'luxury'],
    highlights: ['5-Star & Heritage', 'Innova Crysta'],
    highlightFeaturedTag: '5-Star & Heritage',
    price: 48500,
    priceFormatted: '₹48,500',
    rating: '5.0',
    ratingNum: 5.0,
    image: IMAGES.detailLachungLodge,
    alt: 'Boutique Luxury Sikkim Signature',
    destinationSlug: 'lachung-yumthang',
    featuredOnHome: false,
  },
];

export const EXPERIENCES = [
  {
    title: 'Honeymoon',
    description: 'Private Kanchenjunga-view suites, fireside dining, and unhurried mountain drives.',
    icon: 'favorite',
    iconBgClass: 'bg-tertiary-soft text-tertiary',
    hoverTitleClass: 'group-hover:text-tertiary',
    filterCategory: 'honeymoon' as PackageCategory,
  },
  {
    title: 'Family Holidays',
    description: 'Kid-friendly pacing, spacious SUVs, and comfortable elevations in Gangtok and Pelling.',
    icon: 'family_restroom',
    iconBgClass: 'bg-accent-soft text-on-accent-soft',
    hoverTitleClass: 'group-hover:text-accent',
    filterCategory: 'family' as PackageCategory,
  },
  {
    title: 'Adventure & Trekking',
    description: 'Goechala trails, high-altitude passes, and 4x4 expeditions across North Sikkim.',
    icon: 'hiking',
    iconBgClass: 'bg-primary/10 text-primary',
    hoverTitleClass: 'group-hover:text-accent',
    filterCategory: 'adventure' as PackageCategory,
  },
  {
    title: 'Monastery & Culture',
    description: 'Morning chants at Rumtek, Pemayangtse, and Tashiding with local heritage guides.',
    icon: 'temple_buddhist',
    iconBgClass: 'bg-accent-soft text-on-accent-soft',
    hoverTitleClass: 'group-hover:text-accent',
    filterCategory: 'all' as PackageCategory,
  },
  {
    title: 'Wildlife & Birding',
    description: 'Red panda habitats in Barsey and rare Himalayan pheasants in Kewzing forests.',
    icon: 'flutter_dash',
    iconBgClass: 'bg-primary/10 text-primary',
    hoverTitleClass: 'group-hover:text-accent',
    filterCategory: 'group' as PackageCategory,
  },
  {
    title: 'Offbeat Sikkim',
    description: 'Dzongu Lepcha reserve, Yuksom village homestays, and misty Kaluk ridges.',
    icon: 'explore',
    iconBgClass: 'bg-tertiary-soft text-tertiary',
    hoverTitleClass: 'group-hover:text-tertiary',
    filterCategory: 'adventure' as PackageCategory,
  },
];

export const SEASONS = [
  {
    id: 'spring',
    tabLabel: 'Spring (Mar – May)',
    badge: 'Peak Rhododendron Bloom',
    badgeClass: 'bg-tertiary-soft text-tertiary',
    title: 'Spring: Blossoms & Melting Snow',
    description:
      'Yumthang Valley and Barsey Sanctuary burst into crimson, pink, and white rhododendrons while snow still crowns Zero Point and Gurudongmar Lake.',
    metrics: [
      { label: 'Temp (Gangtok):', value: '10°C – 20°C', valueClass: 'text-primary tabular-nums' },
      { label: 'High Passes:', value: 'All Open', valueClass: 'text-success' },
      { label: 'Best For:', value: 'Families & Couples', valueClass: 'text-primary' },
    ],
  },
  {
    id: 'summer',
    tabLabel: 'Summer (Jun)',
    badge: 'Alpine Meadow Season',
    badgeClass: 'bg-accent-soft text-on-accent-soft',
    title: 'Early Summer: Crisp Escapes',
    description:
      'Escape the plains for cool misty mornings in Pelling and Ravangla, with lush green valleys and comfortable daytime temperatures.',
    metrics: [
      { label: 'Temp (Gangtok):', value: '14°C – 22°C', valueClass: 'text-primary tabular-nums' },
      { label: 'High Passes:', value: 'Open (Early Jun)', valueClass: 'text-success' },
      { label: 'Best For:', value: 'School Holidays', valueClass: 'text-primary' },
    ],
  },
  {
    id: 'monsoon',
    tabLabel: 'Monsoon (Jul – Aug)',
    badge: 'Quiet Monastery Retreats',
    badgeClass: 'bg-primary/10 text-primary',
    title: 'Monsoon: Emerald Hills & Tea Estates',
    description:
      'Ideal for slow travel in Gangtok, Temi Tea Garden, and Namchi with dramatic mist, cascading waterfalls, and off-season boutique resort rates.',
    metrics: [
      { label: 'Temp (Gangtok):', value: '15°C – 21°C', valueClass: 'text-primary tabular-nums' },
      { label: 'High Passes:', value: 'Weather Dependent', valueClass: 'text-tertiary' },
      { label: 'Best For:', value: 'Wellness & Culture', valueClass: 'text-primary' },
    ],
  },
  {
    id: 'autumn',
    tabLabel: 'Autumn (Sep – Nov)',
    badge: 'Crystal Clear Kanchenjunga',
    badgeClass: 'bg-accent-soft text-on-accent-soft',
    title: 'Autumn: Golden Light & Festivals',
    description:
      'Post-monsoon skies deliver razor-sharp views of Kanchenjunga from Pelling and Zuluk, alongside vibrant Pang Lhabsol festivities.',
    metrics: [
      { label: 'Temp (Gangtok):', value: '8°C – 18°C', valueClass: 'text-primary tabular-nums' },
      { label: 'High Passes:', value: 'All Open', valueClass: 'text-success' },
      { label: 'Best For:', value: 'Photography & Treks', valueClass: 'text-primary' },
    ],
  },
  {
    id: 'winter',
    tabLabel: 'Winter (Dec – Feb)',
    badge: 'Snowfall & Frozen Lakes',
    badgeClass: 'bg-primary/10 text-primary',
    title: 'Winter: White Himalayan Wonderland',
    description:
      'Fresh snowfall blankets Lachung, Tsomgo Lake, and Zuluk. Cozy fireplace lodges and crisp blue skies make winter magical for snow lovers.',
    metrics: [
      { label: 'Temp (Gangtok):', value: '2°C – 11°C', valueClass: 'text-primary tabular-nums' },
      { label: 'Snowfall:', value: 'Lachung & Tsomgo', valueClass: 'text-primary' },
      { label: 'Best For:', value: 'Snow & Honeymoon', valueClass: 'text-primary' },
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Rohan & Meera Kapoor',
    location: 'Mumbai',
    trip: '6N/7D Honeymoon Retreat',
    avatar: IMAGES.avatarTraveller1,
    quote:
      '“Our Kanchenjunga sunrise in Pelling and the drive to Gurudongmar felt effortless. Every permit was ready at our Gangtok hotel before we even unpacked.”',
  },
  {
    name: 'Clara Lindqvist',
    location: 'Stockholm',
    trip: '8N/9D Grand Sikkim Expedition',
    avatar: IMAGES.avatarTraveller2,
    quote:
      '“As an international solo traveller, getting ILP and North Sikkim permits seemed daunting—Our Sikkim handled everything seamlessly and matched me with an incredible monastery guide.”',
  },
];

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  readTime: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    id: 'nathula-permits-2026',
    category: 'Permits & Logistics',
    title: '2026 Guide to Nathula & North Sikkim Permits',
    summary:
      'Documents needed for Indian and foreign visitors, lead times, and altitude advisories.',
    image: IMAGES.blogPermitGuide,
    alt: 'Nathula mountain pass road',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Protected Area Permits (PAP) for Indian Citizens',
        body: 'Indian travellers visiting Tsomgo Lake, Nathula Pass, Zuluk, Lachen, Gurudongmar, or Lachung-Yumthang require a Sikkim Police Protected Area Permit. Submit clear scans of Passport, Voter ID, or Driving License along with passport-sized photos at least 72 hours prior to departure. Note that Aadhaar cards are valid for hotels and flights, while Voter ID or Passport is strongly preferred at Nathula and North Sikkim checkpoints.',
      },
      {
        heading: 'Inner Line & Restricted Area Permits (ILP / RAP)',
        body: 'International visitors require an Inner Line Permit (ILP) to enter Sikkim (issued free at Rangpo, Melli, or Pakyong/Bagdogra checkpoints, or online). For North Sikkim valleys such as Lachung and Yumthang, international guests need a Restricted Area Permit (RAP) issued only for groups of two or more travellers booked through a registered Sikkim agency.',
      },
      {
        heading: 'Closed Days & Altitude Notes',
        body: 'Nathula Pass remains closed every Monday and Tuesday for maintenance. We schedule East Sikkim loops Wednesday through Sunday and build gentle overnight stops in Gangtok or Lachen before crossing 14,000 ft.',
      },
    ],
  },
  {
    id: 'rhododendrons-yumthang-barsey',
    category: 'Seasonal Notes',
    title: 'Chasing Rhododendrons in Yumthang & Barsey',
    summary:
      'When 30+ Himalayan rhododendron species bloom across North and West Sikkim.',
    image: IMAGES.destLachungYumthang,
    alt: 'Yumthang rhododendrons in spring',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Bloom Calendar Across Elevations',
        body: 'From late March through mid-May, Sikkim’s hillsides transform into living tapestries of scarlet, rose, and ivory. Lower trails in Barsey Rhododendron Sanctuary (West Sikkim) peak in early April, while higher groves inside Shingba Sanctuary near Yumthang Valley reach full bloom from late April into May.',
      },
      {
        heading: 'Combining Blossoms With Snow at Zero Point',
        body: 'Spring offers a rare contrast: lush floral meadows along the Lachung Chu river in the morning, followed by fresh snowfields just 45 minutes higher at Yumesamdong (Zero Point, 15,300 ft).',
      },
    ],
  },
  {
    id: 'luxury-stays-kanchenjunga',
    category: 'Boutique Stays',
    title: '7 Quiet Luxury Stays Facing Mount Kanchenjunga',
    summary:
      'From heritage Pelling ridge lodges to intimate Lepcha retreats in Dzongu.',
    image: IMAGES.destPelling,
    alt: 'Pelling sunrise over Kanchenjunga',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Wake Up Directly Opposite the Singalila Massif',
        body: 'Upper Pelling and Kaluk offer uninterrupted eastern and northern exposures to Mount Kanchenjunga (28,169 ft). We curate timber-framed boutique suites with private cedar decks, heated beds, and locally sourced organic Sikkimese breakfasts.',
      },
      {
        heading: 'Intimate Village & Tea Estate Retreats',
        body: 'Beyond Pelling, boutique heritage bungalows inside Temi Tea Garden and Lepcha eco-lodges beside the Teesta tributaries in Dzongu provide quiet cultural immersion far from tour buses.',
      },
    ],
  },
];

export const FAQS = [
  {
    question: 'How do permits for Nathula, Tsomgo, and Gurudongmar work?',
    answer:
      'Protected Area Permits (PAP) are issued by Sikkim Police and Tourism authorities. Simply send us clear scans of your ID (Passport/Voter ID/Driving License—note Aadhaar is accepted for domestic flights/hotels, while Voter ID or Passport is preferred for Nathula) and passport photos 3 days prior. We handle all submissions.',
  },
  {
    question: 'What is the best season to see snow and clear Kanchenjunga views?',
    answer:
      'October–November offers the clearest Kanchenjunga views. March–May brings rhododendron blooms plus lingering snow at Zero Point and Gurudongmar. December–February is ideal if you want fresh snowfall in Lachung, Tsomgo, and Zuluk.',
  },
  {
    question: 'Is Sikkim safe for senior citizens and families with young children?',
    answer:
      'Yes—Gangtok, Pelling, Ravangla, and Namchi sit at gentle elevations (5,400–6,800 ft) and are very comfortable for all ages. For high-altitude trips like Gurudongmar (17,800 ft), we recommend consulting your doctor for children under 6 and senior guests.',
  },
  {
    question: 'What vehicle options are available for mountain circuits?',
    answer:
      'We provide private Toyota Innova Crysta, Mahindra Xylo, Scorpio, and luxury sedans depending on the terrain. North Sikkim and Zuluk circuits mandate sturdy high-clearance SUVs driven by licensed hill chauffeurs.',
  },
  {
    question: 'What are your payment and cancellation policies?',
    answer:
      'Book with a 25% advance via UPI, bank transfer, or international card; the balance is payable 14 days before arrival. Free rescheduling or 90% refund is available up to 21 days prior to travel.',
  },
];
